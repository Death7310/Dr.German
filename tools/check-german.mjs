#!/usr/bin/env node
// Checks every German noun in the content (article/gender and plural) against Wiktionary data.
// Needs .cache/de-nouns.tsv — build it once with tools/build-noun-lexicon.py (see that file).
// Usage: node tools/check-german.mjs [file ...]     Exit code 1 if any mismatch is found.
// A mismatch is a prompt to look, not proof of an error: Wiktionary has gaps and some nouns have two genders.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const TSV = join(ROOT, '.cache/de-nouns.tsv')
if (!existsSync(TSV)) { console.error('missing .cache/de-nouns.tsv — see tools/build-noun-lexicon.py'); process.exit(2) }
const lex = new Map()
for (const line of readFileSync(TSV, 'utf8').split('\n')) {
  const [w, g, p] = line.split('\t')
  if (w) lex.set(w, { g: g.split(','), p: p ? p.split(',') : [] })
}
const ART = { der: 'm', die: 'f', das: 'n' }
const cap = s => s.charAt(0).toUpperCase() + s.slice(1)

/** Exact entry, or the head (last part) of a compound: gender and plural ending come from the head. */
function lookup(word) {
  if (lex.has(word)) return { ...lex.get(word), head: null }
  for (let i = 1; i < word.length - 3; i++) {
    const head = cap(word.slice(i))
    const first = word.slice(0, i)
    // a real compound: the first part (minus a linking -s/-n/-en/-es/-e) is a known noun too
    const firstOk = [first, first.replace(/(es|en|s|n|e)$/, '')].some(x => x.length > 2 && lex.has(x))
    if (lex.has(head) && firstOk) return { ...lex.get(head), head, prefix: first }
  }
  return null
}

function walk(dir) {
  return readdirSync(dir).flatMap(f => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : (f.endsWith('.json') && !['index.json', 'curriculum.json', 'briefs.json'].includes(f) ? [p] : [])
  })
}

const files = process.argv.slice(2).length ? process.argv.slice(2) : walk(join(ROOT, 'content'))
let mismatches = 0, unknown = 0, checked = 0
for (const f of files) {
  const u = JSON.parse(readFileSync(f, 'utf8'))
  const out = []
  const check = (id, phrase, gender, plural) => {
    const m = phrase.match(/^(der|die|das) (.+)$/)
    if (!m) return
    const noun = m[2]
    if (/\s/.test(noun)) return // multi-word terms (arterielle Hypertonie) are not looked up
    if (gender === 'pl') return // plural-only headwords have no singular gender to check
    const e = lookup(noun)
    checked++
    if (!e) { unknown++; out.push(`  ?  ${id} ${phrase}: not in Wiktionary data`); return }
    // "das Herzrasen", "das Erbrechen": a nominalised infinitive is always neuter, whatever the look-alike noun is
    if (e.head && gender === 'n' && /en$/.test(noun) && !e.g.includes('n')) return
    if (!e.g.includes(gender)) { mismatches++; out.push(`  ✗  ${id} ${phrase}: gender ${gender}, Wiktionary says ${e.g.join('/')}${e.head ? ' (via ' + e.head + ')' : ''}`) }
    if (plural && plural !== '-') {
      const pl = plural.replace(/^die /, '')
      const expected = e.head ? e.p.map(x => e.prefix + x.charAt(0).toLowerCase() + x.slice(1)) : e.p
      if (expected.length && !expected.includes(pl)) { mismatches++; out.push(`  ✗  ${id} ${phrase}: plural "${pl}", Wiktionary says ${expected.join(' / ')}`) }
    } else if (plural === '-' && e.p.length && !e.head) {
      out.push(`  ·  ${id} ${phrase}: marked no plural, Wiktionary lists ${e.p.join(' / ')} (fine if the plural is rare)`)
    }
  }
  for (const v of u.vocab || []) {
    if (v.pos === 'n') check(v.id, v.de, v.g, v.pl)
    if (v.fach) { const m = v.fach.match(/^(der|die|das) /); if (m && v.g !== 'pl') check(v.id + ' fach', v.fach, ART[m[1]], null) }
  }
  if (out.length) { console.log(f.replace(ROOT + '/', '')); for (const l of out) console.log(l) }
}
console.log(`\n${checked} nouns checked: ${mismatches} mismatches, ${unknown} not found`)
process.exit(mismatches ? 1 : 0)

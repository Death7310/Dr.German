#!/usr/bin/env node
// Validates every unit file under content/. Exit code 1 if any error is found.
// Usage: node tools/validate-content.mjs [file ...]
// The schema is documented in docs/CONTENT-GUIDE.md.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, dirname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const AR = /[؀-ۿ]/
const LATIN = /[A-Za-zÄÖÜäöüß]/
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'MED']
const MSA = /(^|[^\u0600-\u06FF])(ليس|ليست|سوف|الذي|التي|الذين|لماذا|ماذا|أين|هذا|هذه|هؤلاء|نحن|لديك|لدي|أريد|تريد|الآن|أيضاً|أيضا|هل)(?![\u0600-\u06FF])/
const ART = { m: 'der', f: 'die', n: 'das' }
const POS = ['n', 'name', 'v', 'adj', 'adv', 'prep', 'pron', 'conj', 'num', 'det', 'part', 'interj', 'phrase']
const TERMS = /\b(CEFR|A1|A2|B1|B2|C1|C2|FSP|EKG|CT|MRT|OP|I|II|Nominativ|Akkusativ|Dativ|Genitiv|Perfekt|Präteritum|Plusquamperfekt|Präsens|Futur|Konjunktiv|Passiv|Aktiv|Partizip|Infinitiv|Imperativ|Singular|Plural|Deklination|Goethe|telc|TestDaF|Approbation|Latein)\b/g

function walk(dir) {
  const out = []
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (f.endsWith('.json') && !['index.json', 'curriculum.json', 'briefs.json'].includes(f)) out.push(p)
  }
  return out
}

export function validateUnit(u, file = '') {
  const errors = [], warnings = []
  const err = m => errors.push(m), warn = m => warnings.push(m)
  const isStr = v => typeof v === 'string' && v.trim().length > 0
  const needAr = (v, where) => {
    if (!isStr(v) || !AR.test(v)) return err(`${where}: Arabic text missing`)
    const m = !/ar_tech$/.test(where) && v.match(MSA)
    if (m) err(`${where}: Modern Standard Arabic word "${m[2]}" — write Egyptian Arabic (see docs/CONTENT-GUIDE.md)`)
  }
  const needDe = (v, where) => {
    if (!isStr(v) || !LATIN.test(v)) return err(`${where}: German text missing`)
    if (AR.test(v)) err(`${where}: German field contains Arabic script`)
    if (/\s{2,}/.test(v) || v !== v.trim()) err(`${where}: stray whitespace in "${v}"`)
  }
  const tri = (o, where, enRequired = false) => {
    if (!o || typeof o !== 'object') return err(`${where}: missing`)
    needDe(o.de, where + '.de'); needAr(o.ar, where + '.ar')
    if (enRequired && !isStr(o.en)) err(`${where}.en: English missing`)
  }

  if (!isStr(u.id) || !/^[a-z0-9]+-\d{2}$/.test(u.id)) err(`id "${u.id}" must look like a1-01 or med-01`)
  if (file && basename(file, '.json') !== u.id) err(`file name ${basename(file)} does not match id ${u.id}`)
  if (!LEVELS.includes(u.level)) err(`level "${u.level}" invalid`)
  if (!['general', 'medical'].includes(u.track)) err(`track "${u.track}" invalid`)
  if ((u.track === 'medical') !== (u.level === 'MED')) err('track/level mismatch')
  tri(u.title, 'title', true)
  if (!Array.isArray(u.goals) || !u.goals.length) err('goals: at least one can-do goal required')
  for (const [i, g] of (u.goals || []).entries()) needAr(g.ar, `goals[${i}].ar`)

  const ids = new Set()
  const id = (x, where, tag) => {
    if (!isStr(x.id)) return err(`${where}: id missing`)
    if (!x.id.startsWith(u.id + '-' + tag)) err(`${where}: id "${x.id}" must start with "${u.id}-${tag}"`)
    if (ids.has(x.id)) err(`${where}: duplicate id ${x.id}`)
    ids.add(x.id)
  }

  const seenDe = new Map()
  for (const [i, v] of (u.vocab || []).entries()) {
    const w = `vocab[${i}] (${v.de})`
    id(v, w, 'v'); needDe(v.de, w + '.de'); needAr(v.ar, w + '.ar')
    if (!isStr(v.en)) err(`${w}: en missing`)
    if (!POS.includes(v.pos)) err(`${w}: pos "${v.pos}" invalid (${POS.join('/')})`)
    if (v.pos === 'n') {
      if (v.g === 'pl') { if (!/^die /.test(v.de)) err(`${w}: plural-only noun must start with "die "`) }
      else if (!ART[v.g]) err(`${w}: noun needs g = m/f/n/pl`)
      else if (!v.de.startsWith(ART[v.g] + ' ')) err(`${w}: article does not match gender ${v.g}`)
      if (v.g !== 'pl' && !isStr(v.pl)) err(`${w}: noun needs pl (plural with article, or "-" if none)`)
      if (isStr(v.pl) && v.pl !== '-' && !/^die /.test(v.pl)) err(`${w}: plural "${v.pl}" must start with "die "`)
      const bare = v.de.replace(/^(der|die|das) /, '')
      if (/^[a-zäöü]/.test(bare)) err(`${w}: German nouns are capitalised`)
    } else if (v.g) warn(`${w}: g set on a non-noun`)
    if (v.pos === 'v' && /^[A-ZÄÖÜ]/.test(v.de) && !/^sich /.test(v.de)) warn(`${w}: verb starts with a capital letter`)
    if (!v.ex) err(`${w}: example sentence missing`)
    else { tri(v.ex, w + '.ex'); if (!/[.!?]$/.test(v.ex.de)) warn(`${w}: example has no final punctuation`) }
    if (v.forms !== undefined) needDe(v.forms, w + '.forms')
    if (v.say !== undefined) needDe(v.say, w + '.say')
    if (v.fach !== undefined) { needDe(v.fach, w + '.fach'); if (v.fach === v.de) err(`${w}: fach equals the lay term`) }
    if (v.ex_fach) tri(v.ex_fach, w + '.ex_fach')
    if (v.ar_tech !== undefined) needAr(v.ar_tech, w + '.ar_tech')
    if (seenDe.has(v.de)) err(`${w}: duplicate German entry (also ${seenDe.get(v.de)})`)
    seenDe.set(v.de, v.id)
  }
  if (u.track === 'medical' && !(u.vocab || []).some(v => v.fach) && !(u.phrases || []).length) warn('medical unit without any fach terms or phrases')

  for (const [i, p] of (u.phrases || []).entries()) {
    const w = `phrases[${i}]`
    id(p, w, 'p'); needDe(p.de, w + '.de'); needAr(p.ar, w + '.ar')
    if (!isStr(p.en)) err(`${w}: en missing`)
    if (seenDe.has(p.de)) err(`${w}: duplicate German entry "${p.de}"`)
    seenDe.set(p.de, p.id)
  }
  const nItems = (u.vocab || []).length + (u.phrases || []).length
  if (nItems < 8) err(`only ${nItems} vocab+phrase items; a unit needs at least 8`)

  const gids = new Set()
  for (const [i, g] of (u.grammar || []).entries()) {
    const w = `grammar[${i}]`
    id(g, w, 'g'); gids.add(g.id)
    if (!g.title || !isStr(g.title.ar)) err(`${w}.title.ar missing`)
    if (!Array.isArray(g.explain) || !g.explain.length) err(`${w}.explain: at least one Arabic paragraph`)
    for (const [k, p] of (g.explain || []).entries()) needAr(p, `${w}.explain[${k}]`)
    if (g.contrast !== undefined) needAr(g.contrast, w + '.contrast')
    if (g.table) {
      if (!Array.isArray(g.table.rows) || !g.table.rows.length) err(`${w}.table.rows missing`)
      const width = g.table.head?.length || g.table.rows[0]?.length
      for (const r of g.table.rows || []) if (r.length !== width) err(`${w}.table: ragged row ${JSON.stringify(r)}`)
    }
    if (!Array.isArray(g.examples) || g.examples.length < 2) err(`${w}.examples: at least two`)
    for (const [k, x] of (g.examples || []).entries()) tri(x, `${w}.examples[${k}]`)
    for (const p of [...(g.explain || []), g.contrast || '']) {
      if ((p.match(/\{\{/g) || []).length !== (p.match(/\}\}/g) || []).length) err(`${w}: unbalanced {{ }}`)
      const outside = p.replace(/\{\{.*?\}\}/g, '')
      if (/[A-Za-zÄÖÜäöüß]{2,}/.test(outside.replace(TERMS, ''))) warn(`${w}: Latin-script text outside {{ }} in "${p.slice(0, 50)}…"`)
    }
  }

  for (const [i, d] of (u.drills || []).entries()) {
    const w = `drills[${i}] (${d.id})`
    id(d, w, 'd')
    if (d.g && !gids.has(d.g)) err(`${w}: g "${d.g}" is not a grammar id of this unit`)
    if (d.why !== undefined) needAr(d.why, w + '.why')
    if (d.type === 'cloze') {
      needDe(d.de, w + '.de')
      if (!/_{3}/.test(d.de || '') || (d.de.match(/_{3,}/g) || []).length !== 1) err(`${w}: cloze needs exactly one ___ gap`)
      if (!Array.isArray(d.answer) || !d.answer.length) err(`${w}: answer[] missing`)
      if (d.options) {
        if (d.options.length < 2) err(`${w}: options need at least 2`)
        if (!d.options.includes(d.answer?.[0])) err(`${w}: options must include answer[0]`)
        if (new Set(d.options).size !== d.options.length) err(`${w}: duplicate options`)
      }
      needAr(d.ar, w + '.ar')
    } else if (d.type === 'order') {
      if (!Array.isArray(d.tokens) || d.tokens.length < 3) err(`${w}: tokens need at least 3`)
      needAr(d.ar, w + '.ar')
    } else if (d.type === 'choice') {
      if (!d.q || (!isStr(d.q.de) && !isStr(d.q.ar))) err(`${w}: q.de or q.ar required`)
      if (!Array.isArray(d.options) || d.options.length < 2) err(`${w}: options need at least 2`)
      if (!Number.isInteger(d.answer) || d.answer < 0 || d.answer >= (d.options || []).length) err(`${w}: answer index out of range`)
      if (new Set(d.options).size !== (d.options || []).length) err(`${w}: duplicate options`)
    } else if (d.type === 'translate') {
      needAr(d.ar, w + '.ar')
      if (!Array.isArray(d.answer) || !d.answer.length) err(`${w}: answer[] missing`)
      for (const a of d.answer || []) needDe(a, w + '.answer')
    } else err(`${w}: unknown drill type "${d.type}"`)
  }
  for (const g of u.grammar || []) {
    if (!(u.drills || []).some(d => d.g === g.id)) err(`grammar ${g.id} has no drills`)
  }

  if (u.dialogue) {
    if (!Array.isArray(u.dialogue.lines) || u.dialogue.lines.length < 4) err('dialogue: at least 4 lines')
    for (const [i, l] of (u.dialogue.lines || []).entries()) {
      if (!isStr(l.s)) err(`dialogue.lines[${i}].s (speaker) missing`)
      needDe(l.de, `dialogue.lines[${i}].de`); needAr(l.ar, `dialogue.lines[${i}].ar`)
    }
  } else warn('no dialogue')

  for (const [i, p] of (u.pron || []).entries()) {
    if (!isStr(p.focus)) err(`pron[${i}].focus missing`)
    for (const [k, x] of (p.explain || []).entries()) needAr(x, `pron[${i}].explain[${k}]`)
  }
  for (const [i, c] of (u.culture || []).entries()) needAr(c, `culture[${i}]`)
  return { errors, warnings }
}

function main() {
  const args = process.argv.slice(2)
  const files = args.length ? args : walk(join(ROOT, 'content'))
  let bad = 0, warned = 0
  const allIds = new Map()
  for (const f of files) {
    if (!existsSync(f)) { console.error(`✗ ${f}: not found`); bad++; continue }
    let u
    try { u = JSON.parse(readFileSync(f, 'utf8')) } catch (e) { console.error(`✗ ${f}: invalid JSON: ${e.message}`); bad++; continue }
    const { errors, warnings } = validateUnit(u, f)
    if (allIds.has(u.id)) errors.push(`unit id ${u.id} also used by ${allIds.get(u.id)}`)
    allIds.set(u.id, f)
    const rel = f.replace(ROOT + '/', '')
    if (errors.length) { bad++; console.error(`✗ ${rel}`); for (const e of errors) console.error('    error: ' + e) }
    else console.log(`✓ ${rel}  (${(u.vocab || []).length} vocab, ${(u.phrases || []).length} phrases, ${(u.grammar || []).length} grammar, ${(u.drills || []).length} drills)`)
    for (const w of warnings) { warned++; console.error('    warn:  ' + w) }
  }
  console.log(`\n${files.length - bad}/${files.length} units valid, ${warned} warnings`)
  process.exit(bad ? 1 : 0)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()

#!/usr/bin/env node
// Regenerates the derived files after any content or code change:
//   content/index.json  – catalogue of levels and units (from content/curriculum.json + the unit files)
//   precache.json       – list of files the service worker caches for offline use
//   sw.js VERSION       – bumped so installed copies pick up the change
// Usage: node tools/build.mjs

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { partsOf } from '../js/lesson.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const rd = p => readFileSync(join(ROOT, p), 'utf8')
const sha = buf => createHash('sha1').update(buf).digest('hex')

function walk(dir, filter) {
  const out = []
  if (!existsSync(join(ROOT, dir))) return out
  for (const f of readdirSync(join(ROOT, dir)).sort()) {
    const rel = dir + '/' + f
    if (statSync(join(ROOT, rel)).isDirectory()) out.push(...walk(rel, filter))
    else if (!filter || filter(rel)) out.push(rel)
  }
  return out
}

// ---- catalogue
const curriculum = JSON.parse(rd('content/curriculum.json'))
let ready = 0, planned = 0
const levels = curriculum.levels.map(lvl => ({
  ...lvl,
  units: lvl.units.map(u => {
    const file = `${lvl.dir}/${u.id}.json`
    if (!existsSync(join(ROOT, 'content', file))) { planned++; return { ...u, ready: false } }
    const data = JSON.parse(rd('content/' + file))
    const parts = partsOf(data)
    const audioIdx = `audio/${u.id}.json`
    ready++
    return {
      id: u.id, title: data.title, focus: u.focus, ready: true, file,
      parts: parts.length, hasWrap: parts.at(-1)?.kind === 'wrap',
      counts: { vocab: (data.vocab || []).length, phrases: (data.phrases || []).length, grammar: (data.grammar || []).length, drills: (data.drills || []).length },
      audio: existsSync(join(ROOT, audioIdx)) ? JSON.parse(rd(audioIdx)).v : null,
    }
  }),
}))
writeFileSync(join(ROOT, 'content/index.json'), JSON.stringify({ generated: 'by tools/build.mjs — do not edit', levels }, null, 1) + '\n')

// ---- precache list
const shell = [
  'index.html', 'manifest.webmanifest',
  ...walk('css'), ...walk('js'), ...walk('vendor', f => f.endsWith('.mjs')),
  ...walk('fonts', f => f.endsWith('.woff2')), ...walk('icons'),
  'content/index.json',
  ...levels.flatMap(l => l.units.filter(u => u.ready).map(u => 'content/' + u.file)),
]
const version = sha(shell.map(f => f + ':' + sha(readFileSync(join(ROOT, f)))).join('\n')).slice(0, 10)
writeFileSync(join(ROOT, 'precache.json'), JSON.stringify({ version, files: shell }, null, 1) + '\n')

const swPath = join(ROOT, 'sw.js')
const sw = readFileSync(swPath, 'utf8')
const next = sw.replace(/const VERSION = '[^']*'/, `const VERSION = '${version}'`)
if (next !== sw) writeFileSync(swPath, next)

const totals = levels.flatMap(l => l.units).filter(u => u.ready).reduce((a, u) => { a.v += u.counts.vocab; a.p += u.counts.phrases; a.g += u.counts.grammar; a.d += u.counts.drills; return a }, { v: 0, p: 0, g: 0, d: 0 })
console.log(`catalogue: ${ready} units ready, ${planned} planned | ${totals.v} vocab, ${totals.p} phrases, ${totals.g} grammar notes, ${totals.d} drills`)
console.log(`precache: ${shell.length} files, version ${version}`)
for (const l of levels) console.log(`  ${l.id.padEnd(4)} ${l.units.filter(u => u.ready).length}/${l.units.length} units`)

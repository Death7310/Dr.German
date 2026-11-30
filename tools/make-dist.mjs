#!/usr/bin/env node
// Copies exactly the files the app needs at runtime into one folder, for packaging (Android, desktop)
// or for uploading to a static web host.   Usage: node tools/make-dist.mjs [output-dir]   (default: dist/www)

import { cpSync, rmSync, mkdirSync, existsSync, statSync, readdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = resolve(process.argv[2] || join(ROOT, 'dist/www'))
const INCLUDE = ['index.html', 'manifest.webmanifest', 'sw.js', 'precache.json', 'css', 'js', 'vendor', 'fonts', 'icons', 'content', 'audio']
const SKIP = new Set(['content/briefs.json', 'content/curriculum.json'])

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
for (const name of INCLUDE) {
  const src = join(ROOT, name)
  if (!existsSync(src)) { console.error('missing: ' + name); process.exit(1) }
  cpSync(src, join(OUT, name), { recursive: true, filter: s => !SKIP.has(s.slice(ROOT.length + 1).replace(/\\/g, '/')) })
}
const size = d => readdirSync(d).reduce((n, f) => { const p = join(d, f); const s = statSync(p); return n + (s.isDirectory() ? size(p) : s.size) }, 0)
console.log(`app files copied to ${OUT} (${(size(OUT) / 1048576).toFixed(1)} MB)`)

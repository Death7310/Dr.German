#!/usr/bin/env node
// Pre-renders German audio for every ready unit and packs it for offline use.
//   audio/<unit>.pack  – all clips of the unit concatenated (MP3, mono, 32 kbit/s)
//   audio/<unit>.json  – { v, mime, de: { "<exact German text>": [offset, length] } }
// Clips are cached by text+voice+lexicon in .audio-cache/, so re-runs only synthesise what changed.
//
// One-time setup (needs internet once, ~130 MB):
//   python3 -m venv .venv-tts && .venv-tts/bin/pip install piper-tts
//   mkdir -p .voices && cd .voices && ../.venv-tts/bin/python -m piper.download_voices de_DE-thorsten-medium de_DE-kerstin-low
// Usage: node tools/gen-audio.mjs [unit-id ...]      (env: PIPER_PYTHON, VOICE_M, VOICE_F to override paths)
// Voices: thorsten (male) and kerstin (female), both trained on CC0 recordings. Piper itself is GPL-3 and is
// used only as a build tool; it is not shipped in the app.

import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { spawnSync, spawn } from 'node:child_process'
import { tmpdir } from 'node:os'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PY = process.env.PIPER_PYTHON || join(ROOT, '.venv-tts/bin/python')
const VOICE_M = process.env.VOICE_M || join(ROOT, '.voices/de_DE-thorsten-medium.onnx')
const VOICE_F = process.env.VOICE_F || join(ROOT, '.voices/de_DE-kerstin-low.onnx')
const LEX = join(ROOT, 'tools/tts/lexicon.json')
const CACHE = join(ROOT, '.audio-cache')
const sha = s => createHash('sha1').update(s).digest('hex')
const lexVersion = sha(readFileSync(LEX) + readFileSync(join(ROOT, 'tools/tts/synth.py'))).slice(0, 8)
const hasF = existsSync(VOICE_F)

/** Every German string the app may speak for this unit, with the voice (m/f) that should say it. */
export function germanTexts(u) {
  const out = new Map() // displayed text -> { voice, say }
  const add = (text, voice, say) => {
    if (!text || typeof text !== 'string') return
    const t = text.trim()
    if (!t || out.has(t)) return
    out.set(t, { voice: voice || (parseInt(sha(t).slice(0, 2), 16) % 2 ? 'm' : 'f'), say: say || t })
  }
  if (u.dialogue) {
    const speakers = [...new Set(u.dialogue.lines.map(l => l.s))]
    const voices = u.dialogue.voices || {}
    for (const l of u.dialogue.lines) add(l.de, voices[l.s] || (speakers.indexOf(l.s) % 2 ? 'f' : 'm'))
  }
  for (const v of u.vocab || []) {
    add(v.de, null, v.say)
    if (v.pl && v.pl !== '-') add(v.pl)
    add(v.ex?.de); add(v.fach); add(v.ex_fach?.de)
  }
  for (const p of u.phrases || []) add(p.de, null, p.say)
  for (const g of u.grammar || []) for (const x of g.examples || []) add(x.de)
  for (const d of u.drills || []) {
    if (d.type === 'cloze') add(d.de.replace(/_{2,}/, d.answer[0]))
    else if (d.type === 'order') add(d.tokens.join(' ').replace(/\s+([.,!?;:])/g, '$1'))
    else if (d.type === 'translate') add(d.answer[0])
    else if (d.type === 'choice') { add(d.q?.de); if (d.optionsLang !== 'ar') add(d.options[d.answer]) }
  }
  for (const p of u.pron || []) { for (const w of p.words || []) add(w); for (const pair of p.pairs || []) for (const w of pair) add(w) }
  return out
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] })
    let err = ''
    p.stderr.on('data', d => { err += d })
    p.on('close', code => (code === 0 ? resolve() : reject(new Error(`${cmd} failed: ${err.slice(-400)}`))))
  })
}

async function pool(items, n, fn) {
  let i = 0
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) await fn(items[i++]) }))
}

async function main() {
  if (!existsSync(PY) || !existsSync(VOICE_M)) {
    console.error('Piper is not set up. See the setup notes at the top of tools/gen-audio.mjs.')
    process.exit(2)
  }
  mkdirSync(CACHE, { recursive: true }); mkdirSync(join(ROOT, 'audio'), { recursive: true })
  const cat = JSON.parse(readFileSync(join(ROOT, 'content/index.json'), 'utf8'))
  const only = process.argv.slice(2)
  const units = cat.levels.flatMap(l => l.units).filter(u => u.ready && (!only.length || only.includes(u.id)))
  const plan = []
  for (const meta of units) {
    const u = JSON.parse(readFileSync(join(ROOT, 'content', meta.file), 'utf8'))
    const texts = [...germanTexts(u)].map(([text, { voice, say }]) => {
      const v = hasF ? voice : 'm'
      return { text, say, voice: v, key: sha([v, lexVersion, say].join('|')) }
    })
    plan.push({ id: meta.id, texts })
  }
  const missing = new Map()
  for (const p of plan) for (const t of p.texts) if (!existsSync(join(CACHE, t.key + '.mp3'))) missing.set(t.key, t)
  console.log(`${plan.length} units, ${plan.reduce((a, p) => a + p.texts.length, 0)} clips, ${missing.size} to synthesise (voices: ${hasF ? 'male + female' : 'male only'})`)

  if (missing.size) {
    const tmp = mkdtempSync(join(tmpdir(), 'drg-tts-'))
    const jobs = [...missing.values()].map(t => ({ text: t.say, voice: t.voice, out: join(tmp, t.key + '.wav') }))
    writeFileSync(join(tmp, 'jobs.jsonl'), jobs.map(j => JSON.stringify(j)).join('\n') + '\n')
    const args = [join(ROOT, 'tools/tts/synth.py'), '--jobs', join(tmp, 'jobs.jsonl'), '--voice-m', VOICE_M, '--lexicon', LEX]
    if (hasF) args.push('--voice-f', VOICE_F)
    const r = spawnSync(PY, args, { encoding: 'utf8', maxBuffer: 1 << 26 })
    if (r.status !== 0) { console.error(r.stderr.slice(-2000)); process.exit(1) }
    const stress = r.stdout.split('\n').filter(l => l.startsWith('stress:'))
    if (stress.length) { console.log(`stress corrections applied to ${stress.length} words:`); for (const l of stress) console.log('  ' + l.slice(8)) }
    await pool([...missing.keys()], 4, key => run('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(tmp, key + '.wav'),
      '-ac', '1', '-ar', '22050', '-c:a', 'libmp3lame', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', join(CACHE, key + '.mp3')]))
    rmSync(tmp, { recursive: true, force: true })
  }

  let total = 0
  for (const p of plan) {
    const index = {}
    const chunks = []
    let off = 0
    for (const t of p.texts) {
      const buf = readFileSync(join(CACHE, t.key + '.mp3'))
      index[t.text] = [off, buf.length]
      chunks.push(buf); off += buf.length
    }
    const pack = Buffer.concat(chunks)
    writeFileSync(join(ROOT, 'audio', p.id + '.pack'), pack)
    writeFileSync(join(ROOT, 'audio', p.id + '.json'), JSON.stringify({ v: sha(pack).slice(0, 10), mime: 'audio/mpeg', voices: hasF ? ['de_DE-thorsten-medium', 'de_DE-kerstin-low'] : ['de_DE-thorsten-medium'], de: index }))
    total += pack.length
    console.log(`  ${p.id}: ${p.texts.length} clips, ${(pack.length / 1024).toFixed(0)} KB`)
  }
  console.log(`total ${(total / 1048576).toFixed(1)} MB. Now run: node tools/build.mjs`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()

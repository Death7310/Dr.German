#!/usr/bin/env node
// End-to-end smoke test in a real browser (Playwright + Chromium):
//   1. home screen renders the catalogue
//   2. a full lesson can be played to the end and creates review cards
//   3. the review queue works
//   4. after the first load the app works with the network switched off
// Usage: node tools/test-e2e.mjs [--shots dir]

import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PORT = 8137
const BASE = `http://localhost:${PORT}/`
const shotsIdx = process.argv.indexOf('--shots')
const SHOTS = shotsIdx > 0 ? process.argv[shotsIdx + 1] : null
if (SHOTS) mkdirSync(SHOTS, { recursive: true })

const server = spawn(process.execPath, [join(ROOT, 'tools/serve.mjs'), String(PORT)], { stdio: 'ignore' })
const sleep = ms => new Promise(r => setTimeout(r, ms))
let failures = 0
const check = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) failures++ }

/** Plays whatever exercise is on screen until the session ends. Answers are deliberately naive. */
async function playSession(page, maxSteps = 400) {
  let steps = 0
  while (steps++ < maxSteps) {
    if (!(await page.locator('.session').count())) return steps
    const state = await page.evaluate(() => {
      const q = s => document.querySelector(s)
      if (q('.sfooter .feedback')) return 'feedback'
      if (q('.rates')) return 'rates'
      if (q('.opt:not(:disabled)')) return 'choice'
      if (q('.bank .tok') && q('.buildline')) return 'order'
      if (q('.ginput:not(:disabled)')) return 'type'
      if (q('.sfooter .btn.primary:not(:disabled)')) return 'next'
      return 'wait'
    })
    if (state === 'feedback' || state === 'next') await page.locator('.sfooter .btn.primary').first().click()
    else if (state === 'rates') await page.locator('.rates .btn.r3').click()
    else if (state === 'choice') await page.locator('.opt:not(:disabled)').first().click()
    else if (state === 'order') { while (await page.locator('.bank .tok').count()) await page.locator('.bank .tok').first().click(); await page.locator('.sfooter .btn.primary').click() }
    else if (state === 'type') { await page.locator('.ginput').fill('Test'); await page.locator('.sfooter .btn.primary').click() }
    else await sleep(50)
  }
  return steps
}

try {
  await sleep(600)
  const browser = await chromium.launch()
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'ar-EG', serviceWorkers: 'allow' })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })

  console.log('home')
  await page.goto(BASE)
  await page.waitForSelector('.item.level')
  check((await page.locator('.item.level').count()) === 7, 'seven level cards (A1–C2 + medical)')
  check((await page.getAttribute('html', 'dir')) === 'rtl', 'document is right-to-left')
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '01-home.png'), fullPage: true })

  console.log('level + unit')
  await page.goto(BASE + '#/level/A1'); await page.waitForSelector('.item')
  check((await page.locator('.item').count()) === 12, 'A1 lists 12 units')
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '02-level.png'), fullPage: true })
  await page.goto(BASE + '#/unit/a1-01'); await page.waitForSelector('.vrow')
  check((await page.locator('.vrow').count()) > 20, 'unit page lists vocabulary')
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '03-unit.png') })

  console.log('lesson')
  await page.goto(BASE + '#/lesson/a1-01/0'); await page.waitForSelector('.session')
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '04-present.png') })
  await page.locator('.sfooter .btn.primary').click(); await page.locator('.sfooter .btn.primary').click(); await page.locator('.sfooter .btn.primary').click()
  await page.waitForSelector('.opt')
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '05-choice.png') })
  const n = await playSession(page)
  await page.waitForSelector('.hero .big')
  check(true, `lesson finished after ${n} interactions`)
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '06-done.png') })
  const cards = await page.evaluate(() => new Promise(res => { const r = indexedDB.open('drgerman'); r.onsuccess = () => { const q = r.result.transaction('cards').objectStore('cards').count(); q.onsuccess = () => res(q.result) } }))
  check(cards >= 12, `lesson created ${cards} review cards`)

  console.log('every lesson part of every ready unit builds and plays')
  // E2E_UNITS=a1-01,med-03 limits the long part of the test to those units
  const onlyUnits = (process.env.E2E_UNITS || '').split(',').filter(Boolean)
  const units = (await page.evaluate(async () => (await (await fetch('content/index.json')).json()).levels.flatMap(l => l.units.filter(u => u.ready).map(u => [u.id, u.parts])))).filter(([id]) => !onlyUnits.length || onlyUnits.includes(id))
  for (const [id, parts] of units) {
    for (let p = 0; p < parts; p++) {
      await page.goto(BASE + '#/'); await page.waitForSelector('.item.level') // same-hash navigation would not re-route
      await page.goto(BASE + `#/lesson/${id}/${p}`)
      await page.waitForSelector('.session')
      if (SHOTS && id.startsWith('med') && p === 0) { await sleep(200); await page.screenshot({ path: join(SHOTS, '07-med-present.png') }) }
      await playSession(page)
      await page.waitForSelector('.hero .big', { timeout: 8000 })
    }
    check(true, `${id}: ${parts} parts`)
  }

  console.log('review')
  await page.evaluate(() => new Promise(res => { // make every card due now
    const r = indexedDB.open('drgerman'); r.onsuccess = () => { const t = r.result.transaction('cards', 'readwrite'); const s = t.objectStore('cards'); s.openCursor().onsuccess = e => { const c = e.target.result; if (c) { c.update({ ...c.value, due: Date.now() - 1000 }); c.continue() } }; t.oncomplete = res } }))
  await page.goto(BASE + '#/review'); await page.waitForSelector('.session')
  if (SHOTS) { await sleep(200); await page.screenshot({ path: join(SHOTS, '08-review.png') }) }
  await playSession(page)
  await page.waitForSelector('.hero .big')
  check(true, 'review session completed')

  console.log('glossary, method, settings')
  await page.goto(BASE + '#/glossary/medical'); await page.waitForSelector('.vrow')
  await page.locator('.search').fill('Dyspnoe'); await sleep(150)
  check((await page.locator('.vrow').count()) >= 1, 'glossary finds a technical term')
  await page.locator('.search').fill('صفرا'); await sleep(150)
  check((await page.locator('.vrow').count()) >= 1, 'glossary finds an Arabic term')
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '09-glossary.png') })
  await page.goto(BASE + '#/method'); await page.waitForSelector('.gtable')
  if (SHOTS) await page.screenshot({ path: join(SHOTS, '10-method.png'), fullPage: true })
  await page.goto(BASE + '#/settings'); await page.waitForSelector('.form')
  check(true, 'settings render')

  console.log('bundled audio')
  await page.goto(BASE); await page.waitForSelector('.item.level')
  const dur = await page.evaluate(async () => {
    const idx = await (await fetch('audio/a1-01.json')).json()
    const blob = await (await fetch('audio/a1-01.pack?v=' + idx.v)).blob()
    const [off, len] = idx.de['Guten Morgen!']
    const ac = new AudioContext()
    return (await ac.decodeAudioData(await blob.slice(off, off + len).arrayBuffer())).duration
  })
  check(dur > 0.5 && dur < 4, `clip "Guten Morgen!" decodes from the pack (${dur.toFixed(2)} s)`)

  console.log('offline')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await sleep(1500)
  await ctx.setOffline(true)
  await page.reload(); await page.waitForSelector('.item.level', { timeout: 8000 })
  check(true, 'home loads with the network off')
  await page.goto(BASE + '#/lesson/med-03/0'); await page.waitForSelector('.session', { timeout: 8000 })
  check(true, 'a lesson opens with the network off')
  const packOffline = await page.evaluate(async () => { const idx = await (await fetch('audio/a1-01.json')).json(); return (await fetch('audio/a1-01.pack?v=' + idx.v)).ok })
  check(packOffline, 'previously played audio pack is served with the network off')
  await ctx.setOffline(false)

  const real = errors.filter(e => !/favicon|ERR_INTERNET_DISCONNECTED|Failed to load resource/.test(e))
  check(real.length === 0, 'no JavaScript errors' + (real.length ? ': ' + real.slice(0, 5).join(' | ') : ''))
  await browser.close()
} catch (e) {
  console.error('FATAL', e)
  failures++
} finally {
  server.kill()
}
console.log(failures ? `\n${failures} check(s) failed` : '\nall checks passed')
process.exit(failures ? 1 : 0)

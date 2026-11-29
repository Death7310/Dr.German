// Audio in two layers:
//   1. bundled, pre-rendered clips: audio/<unit>.json (index) + audio/<unit>.pack (clips concatenated)
//   2. the device's own speech synthesis (Web Speech API) when a clip is missing
// Clips are played from Blob URLs, never straight from the network, so the service-worker cache can
// serve them offline on every browser (Safari refuses media from a cache without HTTP range support).

import { kv } from './db.js'

const packs = new Map() // unitId -> Promise<null | {idx, blob}>
let player = null
let lastUrl = null
let voicesReady = null
let settings = { rate: 1, voiceDe: '', voiceAr: '' }

export async function initAudio() {
  settings = { ...settings, ...(await kv.get('audio', {})) }
}
export const audioSettings = () => ({ ...settings })
export async function setAudioSettings(patch) {
  settings = { ...settings, ...patch }
  await kv.set('audio', settings)
}

function loadPack(unitId) {
  if (!unitId) return Promise.resolve(null)
  if (!packs.has(unitId)) {
    packs.set(unitId, fetch(`audio/${unitId}.json`).then(r => (r.ok ? r.json() : null)).then(idx => (idx ? { idx, blob: null } : null)).catch(() => null))
  }
  return packs.get(unitId)
}

async function clipUrl(unitId, lang, text) {
  const p = await loadPack(unitId)
  const ent = p?.idx?.[lang]?.[text]
  if (!ent) return null
  if (!p.blob) {
    const r = await fetch(`audio/${unitId}.pack?v=${p.idx.v || 0}`)
    if (!r.ok) return null
    p.blob = await r.blob()
  }
  return URL.createObjectURL(p.blob.slice(ent[0], ent[0] + ent[1], p.idx.mime || 'audio/mpeg'))
}

/** Does this unit ship recorded/pre-rendered audio? */
export async function hasPack(unitId) {
  return !!(await loadPack(unitId))
}

export function voices() {
  if (!('speechSynthesis' in window)) return Promise.resolve([])
  if (!voicesReady) {
    voicesReady = new Promise(resolve => {
      const got = () => { const v = speechSynthesis.getVoices(); if (v.length) resolve(v) }
      got()
      speechSynthesis.addEventListener?.('voiceschanged', got)
      setTimeout(() => resolve(speechSynthesis.getVoices()), 1500)
    })
  }
  return voicesReady
}

export async function voicesFor(lang) {
  const v = await voices()
  return v.filter(x => x.lang && x.lang.toLowerCase().replace('_', '-').startsWith(lang))
}

async function synth(text, lang, rate) {
  if (!('speechSynthesis' in window)) return false
  const list = await voicesFor(lang)
  const want = lang === 'de' ? settings.voiceDe : settings.voiceAr
  // For Arabic prefer an Egyptian voice when the device has one.
  const voice = list.find(v => v.voiceURI === want)
    || (lang === 'ar' && list.find(v => /eg/i.test(v.lang)))
    || list.find(v => v.localService) || list[0]
  if (!voice && lang !== 'de') return false
  return new Promise(resolve => {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = voice?.lang || (lang === 'de' ? 'de-DE' : 'ar-EG')
    if (voice) u.voice = voice
    u.rate = rate
    u.onend = () => resolve(true)
    u.onerror = () => resolve(false)
    speechSynthesis.cancel()
    speechSynthesis.speak(u)
    setTimeout(() => resolve(true), 15000)
  })
}

export function stop() {
  if (player) { player.pause(); player.onended = null }
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}

/**
 * Speak a text. Resolves when playback ends (true) or when nothing could be played (false).
 * @param {string} text
 * @param {{lang?:'de'|'ar', unit?:string, slow?:boolean}} o
 */
export async function speak(text, o = {}) {
  const lang = o.lang || 'de'
  if (!text) return false
  stop()
  const rate = settings.rate * (o.slow ? 0.75 : 1)
  let url = null
  try { url = await clipUrl(o.unit, lang, text) } catch { url = null }
  if (!url) return synth(text.replace(/_+/g, ' '), lang, rate)
  if (!player) player = new Audio()
  if (lastUrl) URL.revokeObjectURL(lastUrl)
  lastUrl = url
  player.src = url
  player.playbackRate = rate
  return new Promise(resolve => {
    player.onended = () => resolve(true)
    player.onerror = () => resolve(false)
    player.play().catch(() => resolve(false))
  })
}

/** Minimal record-and-compare for shadowing. Returns null where recording is unavailable. */
export async function recorder() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return null
  let stream
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { return null }
  const rec = new MediaRecorder(stream)
  const chunks = []
  rec.ondataavailable = e => chunks.push(e.data)
  return {
    start: () => rec.start(),
    stop: () => new Promise(resolve => {
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop())
        resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))
      }
      rec.stop()
    }),
  }
}

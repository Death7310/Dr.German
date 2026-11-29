// Spaced-repetition scheduling. Uses FSRS (Free Spaced Repetition Scheduler; Ye, Su & Cao 2022)
// through the vendored open-source ts-fsrs library (MIT).
//
// A "card" is one way of retrieving one content item:
//   rec  = recognition  (see/hear German  -> recall the meaning)
//   prod = production   (see the Arabic   -> produce the German)
//   reg  = register     (medical technical term <-> patient-language term)
//   drill= an authored grammar drill

import { fsrs, generatorParameters, createEmptyCard, Rating, State } from '../vendor/ts-fsrs.mjs'
import { db } from './db.js'

export { Rating, State }

const scheduler = fsrs(generatorParameters({
  request_retention: 0.9, // target 90% recall at review time
  maximum_interval: 365,
  enable_fuzz: true,
}))

const DATE_FIELDS = ['due', 'last_review']
const freeze = c => { const o = { ...c }; for (const k of DATE_FIELDS) if (o[k] instanceof Date) o[k] = o[k].toISOString(); return o }
const thaw = c => { const o = { ...c }; for (const k of DATE_FIELDS) if (o[k]) o[k] = new Date(o[k]); return o }

export const cardId = (itemId, mode) => itemId + '|' + mode
export const unitOf = itemId => itemId.split('-').slice(0, 2).join('-')
export const trackOf = itemId => (itemId.startsWith('med-') ? 'medical' : 'general')

/** Put a just-learned item into the schedule. firstTry = answered correctly on first attempt in the lesson. */
export async function introduce(itemId, mode, firstTry, now = new Date()) {
  const id = cardId(itemId, mode)
  const existing = await db.get('cards', id)
  if (existing) return existing
  const res = scheduler.next(createEmptyCard(now), now, firstTry ? Rating.Good : Rating.Again)
  const rec = { id, item: itemId, unit: unitOf(itemId), track: trackOf(itemId), mode, fsrs: freeze(res.card), due: res.card.due.getTime() }
  await db.put('cards', rec)
  return rec
}

/** Apply a review rating; returns the updated record. */
export async function answer(rec, rating, now = new Date()) {
  const res = scheduler.next(thaw(rec.fsrs), now, rating)
  const next = { ...rec, fsrs: freeze(res.card), due: res.card.due.getTime() }
  await db.put('cards', next)
  await db.add('log', { t: now.getTime(), card: rec.id, rating, state: rec.fsrs.state, ivl: res.card.scheduled_days })
  return next
}

/** What each button would do, for showing the next interval on the buttons. */
export function preview(rec, now = new Date()) {
  const out = {}
  const card = thaw(rec.fsrs)
  for (const r of [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy]) {
    out[r] = scheduler.next(card, now, r).card.due.getTime() - now.getTime()
  }
  return out
}

export async function dueCards(now = Date.now(), track = null) {
  const cards = await db.dueCards(now)
  return track ? cards.filter(c => c.track === track) : cards
}

export async function stats() {
  const cards = await db.all('cards')
  const now = Date.now()
  const s = { total: cards.length, due: 0, learning: 0, young: 0, mature: 0, byUnit: {}, items: new Set() }
  for (const c of cards) {
    if (c.due <= now) s.due++
    if (c.fsrs.state !== State.Review) s.learning++
    else if (c.fsrs.scheduled_days >= 21) s.mature++
    else s.young++
    s.items.add(c.item)
    const u = (s.byUnit[c.unit] ||= { total: 0, mature: 0, due: 0 })
    u.total++
    if (c.fsrs.state === State.Review && c.fsrs.scheduled_days >= 21) u.mature++
    if (c.due <= now) u.due++
  }
  s.itemCount = s.items.size
  delete s.items
  return s
}

/** Reviews done per local day, for the streak and the daily count. */
export async function activity() {
  const log = await db.all('log')
  const days = {}
  for (const l of log) {
    const d = new Date(l.t)
    const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
    days[key] = (days[key] || 0) + 1
  }
  const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
  const today = new Date()
  let streak = 0
  const cur = new Date(today)
  if (!days[key(cur)]) cur.setDate(cur.getDate() - 1) // today not done yet does not break the streak
  while (days[key(cur)]) { streak++; cur.setDate(cur.getDate() - 1) }
  return { today: days[key(today)] || 0, streak, days }
}

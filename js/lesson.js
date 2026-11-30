// Turns unit data into a sequence of exercise steps.
// Content authors write data only; the practice sequence is generated here so that every unit
// follows the same evidence-based pattern:
//   present -> recognise -> recall with options -> gender -> produce (typed) -> grammar note -> drills
// (retrieval immediately after presentation, increasing difficulty, production last).

import { learnables, isNoun, bareNoun, findItem } from './content.js'
import { shuffle } from './ui.js'
import { T } from './exercises.js'

const CHUNK = 6

/** A unit is split into short lessons ("parts") of roughly ten minutes. */
export function partsOf(u) {
  const items = learnables(u)
  const chunks = []
  for (let i = 0; i < items.length; i += CHUNK) chunks.push(items.slice(i, i + CHUNK))
  if (chunks.length > 1 && chunks.at(-1).length < 3) chunks[chunks.length - 2].push(...chunks.pop())
  const G = u.grammar || []
  const n = Math.max(chunks.length, G.length)
  const parts = []
  for (let i = 0; i < n; i++) parts.push({ kind: 'core', n: i, items: chunks[i] || [], grammar: G[i] ? [G[i]] : [] })
  if (u.dialogue || (u.pron || []).length || looseDrills(u).length) parts.push({ kind: 'wrap', n: parts.length })
  return parts
}

function looseDrills(u) {
  const ids = new Set((u.grammar || []).map(g => g.id))
  return (u.drills || []).filter(d => !d.g || !ids.has(d.g))
}

function distractors(it, pool, field, n = 3) {
  const seen = new Set([it[field]])
  const same = shuffle(pool.filter(x => x.kind === it.kind && x.pos === it.pos))
  const rest = shuffle(pool.filter(x => x.kind === it.kind && x.pos !== it.pos))
  const other = shuffle(pool.filter(x => x.kind !== it.kind))
  const out = []
  for (const x of [...same, ...rest, ...other]) {
    if (out.length >= n) break
    if (!x[field] || seen.has(x[field])) continue
    seen.add(x[field]); out.push(x)
  }
  return out
}

function recChoice(it, pool) {
  const opts = shuffle([it, ...distractors(it, pool, 'ar')])
  return { t: 'choice', key: it.id, title: T.pickMeaning, prompt: { de: it.de }, options: opts.map(o => ({ ar: o.ar })), answer: opts.indexOf(it) }
}

function prodChoice(it, pool) {
  const opts = shuffle([it, ...distractors(it, pool, 'de')])
  return { t: 'choice', key: it.id, title: T.pickGerman, prompt: { ar: it.ar, sub: it.en || null }, options: opts.map(o => ({ de: o.de })), answer: opts.indexOf(it), reveal: it.de }
}

function regChoice(it, pool) {
  const medical = pool.filter(x => x.fach)
  const opts = shuffle([it, ...distractors(it, medical.length > 3 ? medical : pool, 'de')])
  return { t: 'choice', key: it.id, title: T.toPatient, prompt: { de: it.fach, sub: it.en || null }, options: opts.map(o => ({ de: o.de })), answer: opts.indexOf(it), reveal: it.de }
}

const words = s => s.trim().split(/\s+/)

function prodStep(it) {
  const n = words(it.de).length
  if (it.kind === 'p' && n >= 4) return { t: 'order', key: it.id, d: { tokens: words(it.de), ar: it.ar, alt: (it.alt || []).map(words) } }
  return {
    t: 'type', key: it.id, title: T.translate, ar: it.ar, en: it.en,
    answers: [it.de, ...(it.alt || [])],
    hint: isNoun(it) ? 'مع الأداة: {{der / die / das}}' : null,
  }
}

function regStep(it) {
  return { t: 'type', key: it.id, title: T.toPatient, promptDe: it.fach, ar: '', en: it.en, answers: [it.de, bareNoun(it), ...(it.alt || [])] }
}

export function drillStep(d) {
  const t = d.type === 'choice' ? 'mc' : d.type
  return { t, key: d.id, d }
}

/** Steps for one part of a unit. */
export function buildPart(u, idx) {
  const part = partsOf(u)[idx]
  const pool = learnables(u)
  const steps = []
  if (!part) return steps
  if (part.kind === 'core') {
    const items = part.items
    // Present in pairs/triples and quiz straight away, rather than presenting everything first:
    // short retention intervals at the start, then longer ones (expanding retrieval within the lesson).
    for (let i = 0; i < items.length; i += 3) {
      const group = items.slice(i, i + 3)
      for (const it of group) steps.push({ t: 'present', item: it })
      for (const it of shuffle(group)) steps.push(recChoice(it, pool))
    }
    for (const it of shuffle(items)) steps.push(prodChoice(it, pool))
    for (const it of shuffle(items.filter(isNoun))) steps.push({ t: 'gender', key: it.id, item: it })
    for (const it of shuffle(items.filter(x => x.fach))) steps.push(regChoice(it, pool))
    for (const it of shuffle(items)) steps.push(prodStep(it))
    for (const g of part.grammar) {
      steps.push({ t: 'info', g })
      for (const d of (u.drills || []).filter(x => x.g === g.id)) steps.push(drillStep(d))
    }
  } else {
    for (const p of u.pron || []) {
      steps.push({ t: 'pron', p })
      // two listening trials per minimal pair, in random order
      const trials = (p.pairs || []).flatMap(pair => pair.map(target => ({ t: 'minpair', pair, target })))
      steps.push(...shuffle(trials))
    }
    if (u.dialogue) {
      steps.push({ t: 'dialogue', dlg: u.dialogue })
      const short = u.dialogue.lines.filter(l => words(l.de).length <= 7 && words(l.de).length >= 2)
      for (const l of shuffle(short).slice(0, 3)) steps.push({ t: 'dictation', text: l.de, ar: l.ar })
    }
    for (const d of looseDrills(u)) steps.push(drillStep(d))
  }
  return steps
}

/** Which cards a finished part creates: [itemId, mode] pairs. */
export function cardsForPart(u, idx) {
  const part = partsOf(u)[idx]
  const out = []
  if (!part) return out
  if (part.kind === 'core') {
    for (const it of part.items) {
      out.push([it.id, 'rec'], [it.id, 'prod'])
      if (it.fach) out.push([it.id, 'reg'])
    }
    for (const g of part.grammar) for (const d of (u.drills || []).filter(x => x.g === g.id)) out.push([d.id, 'drill'])
  } else {
    for (const d of looseDrills(u)) out.push([d.id, 'drill'])
  }
  return out
}

/** The exercise used when a scheduled card comes up for review. Null if the content was removed. */
export async function reviewStep(card) {
  const found = await findItem(card.item)
  if (!found) return null
  const { item, unit, type } = found
  let step
  if (type === 'drill') step = drillStep(item)
  else if (card.mode === 'rec') step = { t: 'flash', item }
  else if (card.mode === 'reg') step = regStep(item)
  else step = prodStep(item)
  return { ...step, key: card.id, card, unit: unit.id }
}

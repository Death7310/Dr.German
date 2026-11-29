// Content access. All content is static JSON under content/, cached by the service worker.

let catalogP = null
const units = new Map()

export function catalog() {
  if (!catalogP) catalogP = fetch('content/index.json').then(r => { if (!r.ok) throw new Error('catalog'); return r.json() })
  return catalogP
}

export async function unitMeta(id) {
  const cat = await catalog()
  for (const lvl of cat.levels) for (const u of lvl.units) if (u.id === id) return { ...u, level: lvl.id, track: lvl.track }
  return null
}

export function unit(id) {
  if (!units.has(id)) {
    units.set(id, unitMeta(id).then(m => {
      if (!m || !m.ready) throw new Error('unit not available: ' + id)
      return fetch('content/' + m.file).then(r => { if (!r.ok) throw new Error('unit ' + id); return r.json() })
    }).catch(e => { units.delete(id); throw e }))
  }
  return units.get(id)
}

/** Everything in a unit that gets its own flashcards: vocabulary/terms and phrases. */
export function learnables(u) {
  return [
    ...(u.vocab || []).map(x => ({ ...x, kind: 'v' })),
    ...(u.phrases || []).map(x => ({ ...x, kind: 'p' })),
  ]
}

const unitIdOf = itemId => itemId.split('-').slice(0, 2).join('-')

/** Resolve any item or drill id to its object. Returns null if the content no longer has it. */
export async function findItem(itemId) {
  let u
  try { u = await unit(unitIdOf(itemId)) } catch { return null }
  const it = learnables(u).find(x => x.id === itemId)
  if (it) return { item: it, unit: u, type: 'item' }
  const d = (u.drills || []).find(x => x.id === itemId)
  if (d) return { item: d, unit: u, type: 'drill' }
  return null
}

export async function readyUnits(track = null) {
  const cat = await catalog()
  const out = []
  for (const lvl of cat.levels) {
    if (track && lvl.track !== track) continue
    for (const u of lvl.units) if (u.ready) out.push({ ...u, level: lvl.id, track: lvl.track })
  }
  return out
}

export const isNoun = it => it.pos === 'n' && ['m', 'f', 'n'].includes(it.g)
export const ARTICLE = { m: 'der', f: 'die', n: 'das' }

/** "der Arzt" -> "Arzt" */
export function bareNoun(it) {
  return it.de.replace(/^(der|die|das)\s+/i, '')
}

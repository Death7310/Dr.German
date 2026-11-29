// Local-only persistence (IndexedDB). No accounts, no network: progress never leaves the device
// unless the learner exports it as a file.

const DB_NAME = 'drgerman'
const DB_VERSION = 1
let dbp = null

function open() {
  if (dbp) return dbp
  dbp = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains('cards')) {
        const s = db.createObjectStore('cards', { keyPath: 'id' })
        s.createIndex('due', 'due')
        s.createIndex('unit', 'unit')
      }
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv')
      if (!db.objectStoreNames.contains('log')) db.createObjectStore('log', { autoIncrement: true })
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbp
}

function tx(store, mode, fn) {
  return open().then(db => new Promise((resolve, reject) => {
    const t = db.transaction(store, mode)
    const s = t.objectStore(store)
    let out
    Promise.resolve(fn(s)).then(v => { out = v })
    t.oncomplete = () => resolve(out)
    t.onerror = () => reject(t.error)
    t.onabort = () => reject(t.error)
  }))
}

const p = req => new Promise((res, rej) => { req.onsuccess = () => res(req.result); req.onerror = () => rej(req.error) })

export const db = {
  get: (store, key) => tx(store, 'readonly', s => p(s.get(key))),
  all: store => tx(store, 'readonly', s => p(s.getAll())),
  put: (store, value, key) => tx(store, 'readwrite', s => p(key === undefined ? s.put(value) : s.put(value, key))),
  putMany: (store, values) => tx(store, 'readwrite', s => { for (const v of values) s.put(v) }),
  del: (store, key) => tx(store, 'readwrite', s => p(s.delete(key))),
  clear: store => tx(store, 'readwrite', s => p(s.clear())),
  add: (store, value) => tx(store, 'readwrite', s => p(s.add(value))),
  /** Cards with due <= now, oldest first. */
  dueCards: now => tx('cards', 'readonly', s => p(s.index('due').getAll(IDBKeyRange.upperBound(now)))),
  kvAll: () => tx('kv', 'readonly', s => new Promise((res, rej) => {
    const out = {}
    const c = s.openCursor()
    c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue() } else res(out) }
    c.onerror = () => rej(c.error)
  })),
}

export const kv = {
  get: async (key, fallback = null) => (await db.get('kv', key)) ?? fallback,
  set: (key, value) => db.put('kv', value, key),
}

/** Everything the learner has done, as one JSON-serialisable object. */
export async function exportAll() {
  return {
    app: 'Dr.German',
    format: 1,
    exported: new Date().toISOString(),
    cards: await db.all('cards'),
    kv: await db.kvAll(),
    log: await db.all('log'),
  }
}

export async function importAll(data) {
  if (!data || data.app !== 'Dr.German' || !Array.isArray(data.cards)) throw new Error('not a Dr.German backup')
  await db.clear('cards'); await db.clear('kv'); await db.clear('log')
  await db.putMany('cards', data.cards)
  for (const [k, v] of Object.entries(data.kv || {})) await db.put('kv', v, k)
  await tx('log', 'readwrite', s => { for (const l of data.log || []) s.add(l) })
}

export async function resetAll() {
  await db.clear('cards'); await db.clear('kv'); await db.clear('log')
}

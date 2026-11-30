// Service worker: makes the app work with no network at all.
// - App shell and all lesson text (listed in precache.json) are cached at install time.
// - Audio packs are large, so they are cached when first used or via "download everything" in settings.
// The VERSION line is rewritten by tools/build.mjs whenever any shell or content file changes.

const VERSION = '0fec07c178'
const SHELL = 'drg-shell-' + VERSION
const AUDIO = 'drg-audio-v1'

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const res = await fetch('precache.json', { cache: 'no-store' })
    const { files } = await res.json()
    const cache = await caches.open(SHELL)
    // Add one by one so a single missing file cannot abort the whole install.
    await Promise.all(files.map(f => cache.add(new Request(f, { cache: 'reload' })).catch(() => null)))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('drg-shell-') && key !== SHELL) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

async function shellFirst(request, url) {
  const cache = await caches.open(SHELL)
  const isNav = request.mode === 'navigate'
  const hit = await cache.match(isNav ? 'index.html' : request, { ignoreSearch: true })
  if (hit) return hit
  try {
    const res = await fetch(request)
    if (res.ok && res.type === 'basic') cache.put(request, res.clone())
    return res
  } catch (e) {
    if (isNav) { const idx = await cache.match('index.html'); if (idx) return idx }
    return new Response('offline', { status: 503, statusText: 'offline' })
  }
}

// Audio index: prefer the network so new recordings show up, fall back to the cached copy offline.
async function networkFirst(request) {
  const cache = await caches.open(AUDIO)
  try {
    const res = await fetch(request)
    if (res.ok) cache.put(request, res.clone())
    return res
  } catch (e) {
    return (await cache.match(request)) || new Response('offline', { status: 503 })
  }
}

// Audio pack: immutable per ?v= hash, so cache first; drop older versions of the same pack.
async function packFirst(request, url) {
  const cache = await caches.open(AUDIO)
  const hit = await cache.match(request)
  if (hit) return hit
  try {
    const res = await fetch(request)
    if (res.ok && res.status === 200) {
      for (const k of await cache.keys()) {
        const u = new URL(k.url)
        if (u.pathname === url.pathname && u.search !== url.search) await cache.delete(k)
      }
      await cache.put(request, res.clone())
    }
    return res
  } catch (e) {
    const any = await cache.match(request, { ignoreSearch: true })
    return any || new Response('offline', { status: 503 })
  }
}

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.includes('/audio/')) {
    event.respondWith(url.pathname.endsWith('.pack') ? packFirst(request, url) : networkFirst(request))
    return
  }
  event.respondWith(shellFirst(request, url))
})

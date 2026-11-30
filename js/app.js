// Boot + hash router.

import { h, clear, $ } from './ui.js'
import { initAudio, stop } from './audio.js'
import * as V from './views.js'

const routes = [
  [/^\/?$/, root => V.home(root), 'home'],
  [/^\/level\/([\w-]+)$/, (root, id) => V.level(root, id), 'home'],
  [/^\/unit\/([\w-]+)$/, (root, id) => V.unitView(root, id), 'home'],
  [/^\/lesson\/([\w-]+)\/(\d+)$/, (root, id, part) => V.lesson(root, id, part), 'home'],
  [/^\/review(?:\/(\w+))?$/, (root, track) => V.review(root, track), 'review'],
  [/^\/medical$/, root => V.level(root, 'MED'), 'medical'],
  [/^\/glossary(?:\/(\w+))?$/, (root, track) => V.glossary(root, track), 'glossary'],
  [/^\/method$/, root => V.method(root), 'home'],
  [/^\/settings$/, root => V.settings(root), 'settings'],
]

let token = 0
async function route() {
  const path = location.hash.replace(/^#/, '') || '/'
  const root = $('#view')
  const mine = ++token
  stop()
  document.body.classList.remove('in-session')
  for (const [re, fn, tab] of routes) {
    const m = path.match(re)
    if (!m) continue
    document.querySelectorAll('nav.tabs a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab))
    $('#back').classList.toggle('hidden', path === '/')
    try {
      await fn(root, ...m.slice(1))
    } catch (e) {
      console.error(e)
      if (mine === token) clear(root).append(h('section', { class: 'hero center' }, h('h1', null, 'حصلت مشكلة'), h('p', { class: 'muted', dir: 'ltr' }, String(e.message || e)),
        h('button', { class: 'btn primary', type: 'button', onclick: () => { location.hash = '#/' } }, 'الرئيسية')))
    }
    if (mine === token) window.scrollTo(0, 0)
    return
  }
  location.hash = '#/'
}

async function boot() {
  await initAudio()
  $('#back').addEventListener('click', () => (history.length > 1 ? history.back() : (location.hash = '#/')))
  window.addEventListener('hashchange', route)
  await route()
  // Packaged builds (Android wrapper, desktop wrapper) ship every file locally: no service worker needed there.
  const packaged = !!window.Capacitor?.isNativePlatform?.() || /Electron/i.test(navigator.userAgent)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !packaged) {
    try {
      const reg = await navigator.serviceWorker.register('sw.js')
      reg.addEventListener('updatefound', () => {
        const sw = reg.installing
        sw?.addEventListener('statechange', () => {
          if (sw.state === 'installed' && navigator.serviceWorker.controller) $('#update').classList.remove('hidden')
        })
      })
    } catch (e) { console.warn('service worker', e) }
  }
  $('#update').addEventListener('click', () => location.reload())
}

boot()

// Tiny DOM helpers. No framework: the whole app is plain ES modules.

export const $ = (sel, root = document) => root.querySelector(sel)

/** Hyperscript: h('div', {class:'x', onclick: fn}, child, 'text', [more]) */
export function h(tag, attrs, ...children) {
  const el = document.createElement(tag)
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue
      if (k === 'class') el.className = v
      else if (k === 'html') el.innerHTML = v
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v)
      else if (k === 'dataset') Object.assign(el.dataset, v)
      else el.setAttribute(k, v === true ? '' : v)
    }
  }
  append(el, children)
  return el
}

function append(el, children) {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue
    if (Array.isArray(c)) append(el, c)
    else el.append(c instanceof Node ? c : document.createTextNode(String(c)))
  }
}

/** German text: always left-to-right, isolated from the surrounding Arabic. */
export function de(text, cls = '') {
  return h('span', { class: 'de ' + cls, lang: 'de', dir: 'ltr' }, text)
}

/** English bridge term. */
export function en(text, cls = '') {
  return h('span', { class: 'en ' + cls, lang: 'en', dir: 'ltr' }, text)
}

/**
 * Arabic prose that may embed German fragments written as {{so}}.
 * Returns a DocumentFragment with the German parts isolated as LTR spans.
 */
export function rich(text) {
  const frag = document.createDocumentFragment()
  const parts = String(text ?? '').split(/(\{\{.*?\}\})/g)
  for (const p of parts) {
    if (!p) continue
    if (p.startsWith('{{') && p.endsWith('}}')) frag.append(de(p.slice(2, -2), 'inline'))
    else frag.append(p)
  }
  return frag
}

/** Replace an element's children. Unlike native append(), skips null/false and flattens arrays. */
export function mount(el, ...children) {
  clear(el)
  append(el, children)
  return el
}

export function clear(el) {
  while (el.firstChild) el.removeChild(el.firstChild)
  return el
}

let toastTimer = null
export function toast(msg, ms = 2600) {
  let t = $('#toast')
  if (!t) {
    t = h('div', { id: 'toast', role: 'status', 'aria-live': 'polite' })
    document.body.append(t)
  }
  t.textContent = msg
  t.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => t.classList.remove('show'), ms)
}

export function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function sample(arr, n) {
  return shuffle(arr).slice(0, n)
}

/** Arabic-locale number, Western digits (the common choice in Egyptian apps). */
export const num = n => String(n)

export function fmtInterval(ms) {
  const min = ms / 60000
  if (min < 60) return Math.max(1, Math.round(min)) + ' د'
  const hr = min / 60
  if (hr < 24) return Math.round(hr) + ' س'
  const d = hr / 24
  if (d < 30) return Math.round(d) + ' يوم'
  if (d < 365) return Math.round(d / 30) + ' شهر'
  return (d / 365).toFixed(1) + ' سنة'
}

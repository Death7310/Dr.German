// Runs a queue of exercise steps: progress bar, re-queuing of missed items, and the summary.

import { h, clear } from './ui.js'
import { renderStep } from './exercises.js'
import { stop } from './audio.js'

/**
 * @param {object} o
 * @param {HTMLElement} o.root
 * @param {Array} o.steps
 * @param {string} [o.unit]            default unit id for audio lookup
 * @param {string} o.title
 * @param {function} [o.onResult]      async (step, result) => true to re-queue the step at the end
 * @param {function} [o.preview]       (step) => interval preview for self-rating buttons
 * @param {function} o.onExit          called when the learner leaves early
 * @returns {Promise<{firstTry:Object, answered:number, wrong:number, completed:boolean}>}
 */
export async function runSession(o) {
  const queue = o.steps.slice()
  const firstTry = {}
  let answered = 0, wrong = 0, done = 0, total = queue.length, exited = false

  const bar = h('div', { class: 'pbar' }, h('div', { class: 'pfill' }))
  const stage = h('div', { class: 'stage' })
  const footer = h('div', { class: 'sfooter' })
  const close = h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'خروج', onclick: () => { exited = true; stop(); o.onExit?.() } }, '✕')
  clear(o.root).append(h('div', { class: 'session' },
    h('div', { class: 'stop' }, close, bar, h('span', { class: 'stitle muted' }, o.title)),
    stage, footer))
  document.body.classList.add('in-session')

  while (queue.length && !exited) {
    const step = queue.shift()
    bar.firstChild.style.width = Math.round((done / total) * 100) + '%'
    const ctx = { stage, footer, unit: step.unit || o.unit, preview: o.preview ? () => o.preview(step) : null }
    stage.scrollTop = 0
    const res = await renderStep(step, ctx)
    if (exited) break
    clear(footer) // nothing stale to tap while the result is being saved
    done++
    if (res.correct !== null && res.correct !== undefined) {
      answered++
      if (step.key && !(step.key in firstTry)) firstTry[step.key] = res.correct
      if (!res.correct) {
        wrong++
        if (step.key) firstTry[step.key] = false
      }
    }
    let requeue = false
    if (o.onResult) requeue = await o.onResult(step, res)
    else if (res.correct === false && (step.tries || 0) < 2) requeue = true
    if (requeue) {
      const again = { ...step, tries: (step.tries || 0) + 1 }
      queue.splice(Math.min(3, queue.length), 0, again)
      total++
    }
  }
  stop()
  // Leave nothing clickable behind while the caller saves progress and draws the summary.
  clear(footer)
  clear(stage).append(h('p', { class: 'muted center' }, '…'))
  document.body.classList.remove('in-session')
  bar.firstChild.style.width = '100%'
  return { firstTry, answered, wrong, completed: !exited }
}

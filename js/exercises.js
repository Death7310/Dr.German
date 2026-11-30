// Exercise renderers. Each takes (step, ctx) and returns a Promise that resolves with
// { correct: boolean|null, rating?: number } once the learner has finished the step.
// ctx = { stage: HTMLElement, footer: HTMLElement, unit: string, review: boolean, preview?: fn }

import { h, de, en, rich, clear, shuffle, fmtInterval } from './ui.js'
import { speak, recorder } from './audio.js'
import { grade, diffWords } from './check.js'
import { isNoun, ARTICLE, bareNoun } from './content.js'
import { Rating } from './srs.js'

const T = {
  next: 'كمّل',
  check: 'تأكّد',
  show: 'ورّيني الإجابة',
  right: 'صح! 👏',
  wrong: 'مش مظبوط',
  answerIs: 'الإجابة الصح:',
  typo: 'كانت غلطة كتابة بس',
  listen: 'اسمع',
  slow: 'بالراحة',
  typeGerman: 'اكتب بالألماني…',
  caseNote: 'صح، بس خد بالك من الحروف الكبيرة: الأسماء في الألماني بتبدأ بحرف كبير.',
  umlautNote: 'صح. الكتابة الأدق:',
  again: 'تاني', hard: 'صعب', good: 'كويس', easy: 'سهل',
  pickMeaning: 'يعني إيه؟',
  pickGerman: 'بالألماني؟',
  pickArticle: 'der ولا die ولا das؟',
  buildSentence: 'رتّب الجملة',
  fillGap: 'كمّل الفراغ',
  dictation: 'اكتب اللي سمعته',
  translate: 'قولها بالألماني',
  toPatient: 'قولها للمريض بألماني بسيط',
  toDoctor: 'المصطلح الطبي؟',
  repeat: 'اسمع وكرّر بصوت عالي',
  whichWord: 'سمعت أنهي كلمة؟',
  record: 'سجّل صوتك', stopRec: 'وقّف', mine: 'صوتي',
  example: 'مثال',
  plural: 'الجمع',
  term: 'المصطلح الطبي',
  why: 'ليه؟',
  contrast: 'الفرق عن العربي',
}

const GENDER_CLASS = { m: 'g-m', f: 'g-f', n: 'g-n' }

export function speakerBtn(text, unit, opts = {}) {
  return h('button', { class: 'spk' + (opts.big ? ' big' : ''), type: 'button', 'aria-label': T.listen, title: T.listen,
    onclick: e => { e.stopPropagation(); speak(text, { unit, lang: opts.lang || 'de', slow: e.shiftKey || opts.slow }) } }, opts.slow ? '🐢' : '🔊')
}

/** German headword with gender colouring for nouns. */
export function headword(it, big = false) {
  const cls = 'hw' + (big ? ' big' : '')
  if (isNoun(it)) {
    const art = ARTICLE[it.g]
    return h('span', { class: cls + ' de', lang: 'de', dir: 'ltr' }, h('span', { class: 'art ' + GENDER_CLASS[it.g] }, art + ' '), bareNoun(it))
  }
  return de(it.de, cls)
}

function setFooter(ctx, ...nodes) { clear(ctx.footer).append(...nodes.filter(Boolean)) }

function primary(label, onclick, attrs = {}) {
  return h('button', { class: 'btn primary', type: 'button', onclick, ...attrs }, label)
}

/** Feedback banner + Continue. resolve() fires when the learner moves on. */
function conclude(ctx, ok, resolve, { detail = null, canOverride = false, result = {} } = {}) {
  const banner = h('div', { class: 'feedback ' + (ok ? 'ok' : 'bad') },
    h('strong', null, ok ? T.right : T.wrong), detail)
  const go = correct => { document.removeEventListener('keydown', onKey); resolve({ correct, ...result }) }
  const onKey = e => { if (e.key === 'Enter') { e.preventDefault(); go(ok) } }
  setTimeout(() => document.addEventListener('keydown', onKey), 50)
  const cont = primary(T.next, () => go(ok))
  setFooter(ctx, banner,
    h('div', { class: 'row' }, cont, !ok && canOverride ? h('button', { class: 'btn ghost', type: 'button', onclick: () => go(true) }, T.typo) : null))
  cont.focus()
}

function answerLine(text, unit) {
  return h('div', { class: 'answerline' }, h('span', { class: 'muted' }, T.answerIs + ' '), de(text, 'strong'), ' ', speakerBtn(text, unit))
}

function whyBox(why) {
  return why ? h('div', { class: 'why' }, h('span', { class: 'tag' }, T.why), ' ', rich(why)) : null
}

/** Text input with ä ö ü ß helper keys (Arabic phone keyboards do not have them). */
function germanInput(onEnter) {
  const input = h('input', { class: 'ginput de', type: 'text', lang: 'de', dir: 'ltr', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: T.typeGerman })
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onEnter() } })
  const keys = h('div', { class: 'umlauts', dir: 'ltr' }, ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch =>
    h('button', { type: 'button', class: 'key', tabindex: '-1', onclick: () => {
      const s = input.selectionStart ?? input.value.length, e = input.selectionEnd ?? input.value.length
      input.value = input.value.slice(0, s) + ch + input.value.slice(e)
      input.focus(); input.setSelectionRange(s + 1, s + 1)
    } }, ch)))
  return { input, node: h('div', { class: 'gwrap' }, input, keys) }
}

function typedNote(g) {
  if (g.note === 'case') return h('div', { class: 'note' }, T.caseNote, ' ', de(g.best, 'strong'))
  if (g.note === 'umlaut' || g.note === 'punct') return h('div', { class: 'note' }, T.umlautNote, ' ', de(g.best, 'strong'))
  return null
}

function wrongDiff(input, correct, unit) {
  const parts = diffWords(input, correct)
  return h('div', { class: 'answerline' }, h('span', { class: 'muted' }, T.answerIs + ' '),
    h('span', { class: 'de strong', lang: 'de', dir: 'ltr' }, parts.flatMap((p, i) => [i ? ' ' : '', h('span', { class: p.ok ? '' : 'miss' }, p.w)])),
    ' ', speakerBtn(correct, unit))
}

// ---------------------------------------------------------------- renderers

/** First encounter with an item: form, sound, meaning, example. Ungraded. */
function present(step, ctx) {
  const it = step.item
  return new Promise(resolve => {
    clear(ctx.stage).append(
      h('div', { class: 'card present' },
        h('div', { class: 'row center' }, headword(it, true), speakerBtn(it.de, ctx.unit, { big: true }), speakerBtn(it.de, ctx.unit, { slow: true })),
        it.pl && it.pl !== '-' ? h('div', { class: 'sub' }, h('span', { class: 'tag' }, T.plural), ' ', de(it.pl)) : null,
        it.forms ? h('div', { class: 'sub' }, de(it.forms, 'muted')) : null,
        it.fach ? h('div', { class: 'sub' }, h('span', { class: 'tag med' }, T.term), ' ', de(it.fach, 'strong'), ' ', speakerBtn(it.fach, ctx.unit)) : null,
        h('div', { class: 'meaning' }, it.ar),
        it.ar_tech ? h('div', { class: 'sub muted' }, it.ar_tech) : null,
        it.en ? h('div', { class: 'sub' }, en(it.en)) : null,
        it.ex ? h('div', { class: 'example' }, h('span', { class: 'tag' }, T.example),
          h('div', { class: 'row' }, de(it.ex.de), speakerBtn(it.ex.de, ctx.unit)), h('div', { class: 'muted' }, it.ex.ar)) : null,
        it.note ? h('div', { class: 'why' }, rich(it.note)) : null,
      ))
    setFooter(ctx, primary(T.next, () => resolve({ correct: null })))
    speak(it.de, { unit: ctx.unit })
  })
}

/** Grammar explanation page (Arabic), with table, contrast note and examples. Ungraded. */
function info(step, ctx) {
  const g = step.g
  return new Promise(resolve => {
    clear(ctx.stage).append(h('div', { class: 'card info' },
      h('h2', null, g.title.ar, ' ', g.title.de ? de(g.title.de, 'muted small') : null),
      (g.explain || []).map(p => h('p', null, rich(p))),
      g.table ? h('div', { class: 'tablewrap' }, h('table', { class: 'gtable', dir: 'ltr' },
        g.table.head ? h('thead', null, h('tr', null, g.table.head.map(c => h('th', null, c)))) : null,
        h('tbody', null, g.table.rows.map(r => h('tr', null, r.map(c => h('td', { lang: 'de' }, c))))))) : null,
      g.contrast ? h('div', { class: 'contrast' }, h('span', { class: 'tag' }, T.contrast), h('p', null, rich(g.contrast))) : null,
      (g.examples || []).length ? h('ul', { class: 'examples' }, g.examples.map(x => h('li', null,
        h('div', { class: 'row' }, de(x.de), speakerBtn(x.de, ctx.unit)), h('div', { class: 'muted' }, x.ar)))) : null,
    ))
    setFooter(ctx, primary(T.next, () => resolve({ correct: null })))
  })
}

/** Multiple choice. step = { title, prompt:{de?,ar?,audio?}, options:[{de?|ar?}], answer:idx, reveal?, why? } */
function choice(step, ctx) {
  return new Promise(resolve => {
    const buttons = step.options.map((o, i) => h('button', { class: 'opt', type: 'button', onclick: () => pick(i) }, o.de ? de(o.de) : o.ar))
    let done = false
    function pick(i) {
      if (done) return
      done = true
      buttons[step.answer].classList.add('correct')
      if (i !== step.answer) buttons[i].classList.add('incorrect')
      buttons.forEach(b => { b.disabled = true })
      const ok = i === step.answer
      if (step.reveal) speak(step.reveal, { unit: ctx.unit })
      conclude(ctx, ok, resolve, { detail: h('div', null, step.reveal && !step.prompt.de ? answerLine(step.reveal, ctx.unit) : null, whyBox(step.why)) })
    }
    clear(ctx.stage).append(h('div', { class: 'card' },
      h('div', { class: 'qtitle' }, step.title),
      h('div', { class: 'prompt row center' },
        step.prompt.de ? [de(step.prompt.de, 'hw'), speakerBtn(step.prompt.audio || step.prompt.de, ctx.unit)] : null,
        step.prompt.ar ? h('span', { class: 'arprompt' }, step.prompt.ar) : null),
      step.prompt.sub ? h('div', { class: 'sub muted center' }, step.prompt.sub) : null,
      h('div', { class: 'opts' + (step.cols ? ' cols' + step.cols : '') }, buttons)))
    setFooter(ctx)
    if (step.prompt.de && step.autoplay !== false) speak(step.prompt.audio || step.prompt.de, { unit: ctx.unit })
  })
}

/** Typed production. step = { title, ar, en?, answers:[..], hint? } */
function type(step, ctx) {
  return new Promise(resolve => {
    const { input, node } = germanInput(() => submit())
    let done = false
    function submit(giveUp = false) {
      if (done) return
      if (!giveUp && !input.value.trim()) return
      done = true
      input.disabled = true
      const g = giveUp ? { ok: false, best: step.answers[0] } : grade(input.value, step.answers)
      speak(g.best, { unit: ctx.unit })
      if (g.ok) { input.classList.add('ok'); conclude(ctx, true, resolve, { detail: h('div', null, typedNote(g), whyBox(step.why)) }) }
      else { input.classList.add('bad'); conclude(ctx, false, resolve, { detail: h('div', null, wrongDiff(input.value, g.best, ctx.unit), whyBox(step.why)), canOverride: !giveUp }) }
    }
    clear(ctx.stage).append(h('div', { class: 'card' },
      h('div', { class: 'qtitle' }, step.title || T.translate),
      step.promptDe ? h('div', { class: 'prompt row center' }, de(step.promptDe, 'hw'), speakerBtn(step.promptDe, ctx.unit)) : null,
      h('div', { class: 'prompt arprompt center' }, step.ar),
      step.en ? h('div', { class: 'sub center' }, en(step.en)) : null,
      step.hint ? h('div', { class: 'sub muted center' }, rich(step.hint)) : null,
      node))
    setFooter(ctx, h('div', { class: 'row' }, primary(T.check, () => submit()), h('button', { class: 'btn ghost', type: 'button', onclick: () => submit(true) }, T.show)))
    input.focus()
  })
}

/** Gap fill. d = { de:'Ich ___ Arzt.', answer:[..], options?:[..], ar?, why? } */
function cloze(step, ctx) {
  const d = step.d
  const full = d.de.replace(/_{2,}/, d.answer[0])
  if (d.options && d.options.length) {
    const opts = shuffle(d.options)
    return choice({ title: T.fillGap, prompt: { de: d.de, audio: full, sub: d.ar }, options: opts.map(o => ({ de: o })), answer: opts.indexOf(d.answer[0]), reveal: full, why: d.why, autoplay: false }, ctx)
      .then(r => r)
  }
  return new Promise(resolve => {
    const { input, node } = germanInput(() => submit())
    let done = false
    function submit(giveUp = false) {
      if (done) return
      if (!giveUp && !input.value.trim()) return
      done = true
      input.disabled = true
      const g = giveUp ? { ok: false, best: d.answer[0] } : grade(input.value, d.answer)
      speak(full, { unit: ctx.unit })
      conclude(ctx, g.ok, resolve, { detail: h('div', null, g.ok ? typedNote(g) : null, answerLine(full, ctx.unit), whyBox(d.why)), canOverride: !g.ok && !giveUp })
    }
    clear(ctx.stage).append(h('div', { class: 'card' },
      h('div', { class: 'qtitle' }, T.fillGap),
      h('div', { class: 'prompt center' }, de(d.de, 'hw')),
      d.ar ? h('div', { class: 'sub muted center' }, d.ar) : null,
      node))
    setFooter(ctx, h('div', { class: 'row' }, primary(T.check, () => submit()), h('button', { class: 'btn ghost', type: 'button', onclick: () => submit(true) }, T.show)))
    input.focus()
  })
}

/** Sentence building from shuffled tokens: practises German word order (verb second / verb final). */
function order(step, ctx) {
  const d = step.d
  const target = d.tokens
  return new Promise(resolve => {
    let pool = shuffle(target.map((w, i) => ({ w, i })))
    if (pool.length > 1 && pool.every((p, k) => p.i === k)) pool.reverse()
    const picked = []
    const line = h('div', { class: 'buildline de', lang: 'de', dir: 'ltr' })
    const bank = h('div', { class: 'bank', dir: 'ltr' })
    let done = false
    function draw() {
      clear(line).append(...picked.map((p, k) => h('button', { class: 'tok', type: 'button', onclick: () => { if (done) return; pool.push(picked.splice(k, 1)[0]); draw() } }, p.w)))
      clear(bank).append(...pool.map((p, k) => h('button', { class: 'tok', type: 'button', onclick: () => { if (done) return; picked.push(pool.splice(k, 1)[0]); draw() } }, p.w)))
      checkBtn.disabled = pool.length > 0
    }
    const sentence = x => (Array.isArray(x) ? x.join(' ') : String(x)).replace(/\s+([.,!?;:])/g, '$1').trim()
    const checkBtn = primary(T.check, () => {
      if (done) return
      done = true
      const full = sentence(target)
      const alts = [full, ...(d.alt || []).map(sentence)]
      const ok = alts.includes(sentence(picked.map(p => p.w)))
      speak(full, { unit: ctx.unit })
      conclude(ctx, ok, resolve, { detail: h('div', null, ok ? null : answerLine(full, ctx.unit), whyBox(d.why)) })
    })
    clear(ctx.stage).append(h('div', { class: 'card' },
      h('div', { class: 'qtitle' }, T.buildSentence),
      h('div', { class: 'prompt arprompt center' }, d.ar),
      line, bank))
    setFooter(ctx, checkBtn)
    draw()
  })
}

/** der / die / das. Gender has to be memorised with each noun; Arabic gender does not predict it. */
function gender(step, ctx) {
  const it = step.item
  const order3 = ['m', 'f', 'n']
  return choice({
    title: T.pickArticle,
    prompt: { de: bareNoun(it), audio: it.de, sub: it.ar },
    options: order3.map(g => ({ de: ARTICLE[g] })),
    answer: order3.indexOf(it.g),
    reveal: it.de, cols: 3, autoplay: false,
  }, ctx)
}

/** Listen and type. */
function dictation(step, ctx) {
  return new Promise(resolve => {
    const { input, node } = germanInput(() => submit())
    let done = false
    function submit(giveUp = false) {
      if (done) return
      if (!giveUp && !input.value.trim()) return
      done = true
      input.disabled = true
      const g = giveUp ? { ok: false, best: step.text } : grade(input.value, [step.text])
      conclude(ctx, g.ok, resolve, { detail: h('div', null, g.ok ? typedNote(g) : wrongDiff(input.value, step.text, ctx.unit), step.ar ? h('div', { class: 'muted' }, step.ar) : null), canOverride: !g.ok && !giveUp })
    }
    clear(ctx.stage).append(h('div', { class: 'card' },
      h('div', { class: 'qtitle' }, T.dictation),
      h('div', { class: 'row center' }, speakerBtn(step.text, ctx.unit, { big: true }), speakerBtn(step.text, ctx.unit, { slow: true })),
      node))
    setFooter(ctx, h('div', { class: 'row' }, primary(T.check, () => submit()), h('button', { class: 'btn ghost', type: 'button', onclick: () => submit(true) }, T.show)))
    speak(step.text, { unit: ctx.unit })
    input.focus()
  })
}

/** Review card: see and hear the German, recall the meaning, then self-rate. */
function flash(step, ctx) {
  const it = step.item
  return new Promise(resolve => {
    const back = h('div', { class: 'back hidden' },
      h('div', { class: 'meaning' }, it.ar),
      it.en ? h('div', { class: 'sub' }, en(it.en)) : null,
      it.fach ? h('div', { class: 'sub' }, h('span', { class: 'tag med' }, T.term), ' ', de(it.fach)) : null,
      it.ex ? h('div', { class: 'example' }, h('div', { class: 'row' }, de(it.ex.de), speakerBtn(it.ex.de, ctx.unit)), h('div', { class: 'muted' }, it.ex.ar)) : null)
    clear(ctx.stage).append(h('div', { class: 'card present' },
      h('div', { class: 'qtitle' }, T.pickMeaning),
      h('div', { class: 'row center' }, headword(it, true), speakerBtn(it.de, ctx.unit, { big: true })),
      back))
    const reveal = () => {
      back.classList.remove('hidden')
      const pv = ctx.preview ? ctx.preview() : null
      const mk = (label, rating, cls) => h('button', { class: 'btn rate ' + cls, type: 'button', onclick: () => resolve({ correct: rating !== Rating.Again, rating }) },
        label, pv ? h('small', null, fmtInterval(pv[rating])) : null)
      setFooter(ctx, h('div', { class: 'rates' }, mk(T.again, Rating.Again, 'r1'), mk(T.hard, Rating.Hard, 'r2'), mk(T.good, Rating.Good, 'r3'), mk(T.easy, Rating.Easy, 'r4')))
    }
    setFooter(ctx, primary(T.show, reveal))
    speak(it.de, { unit: ctx.unit })
  })
}

/** Dialogue: read and listen, then shadow each line (optionally record yourself and compare). Ungraded. */
function dialogue(step, ctx) {
  const dlg = step.dlg
  return new Promise(resolve => {
    let stopped = false
    const lines = dlg.lines.map(l => {
      const tr = h('div', { class: 'muted tr hidden' }, l.ar)
      const row = h('div', { class: 'dline', onclick: () => tr.classList.toggle('hidden') },
        h('span', { class: 'who' }, l.s), h('div', { class: 'grow' }, de(l.de), tr), speakerBtn(l.de, ctx.unit), speakerBtn(l.de, ctx.unit, { slow: true }))
      return { l, row }
    })
    async function playAll() {
      stopped = false
      for (const x of lines) {
        if (stopped) break
        lines.forEach(y => y.row.classList.remove('playing'))
        x.row.classList.add('playing')
        x.row.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
        await speak(x.l.de, { unit: ctx.unit })
        await new Promise(r => setTimeout(r, 350))
      }
      lines.forEach(y => y.row.classList.remove('playing'))
    }
    const recBox = h('div', { class: 'recbox' })
    let rec = null
    const recBtn = h('button', { class: 'btn ghost', type: 'button', onclick: async () => {
      if (!rec) {
        rec = await recorder()
        if (!rec) { recBtn.disabled = true; return }
        rec.start(); recBtn.textContent = '⏹ ' + T.stopRec
      } else {
        const url = await rec.stop(); rec = null
        recBtn.textContent = '🎙 ' + T.record
        clear(recBox).append(h('span', { class: 'muted' }, T.mine + ': '), h('audio', { controls: true, src: url }))
      }
    } }, '🎙 ' + T.record)
    clear(ctx.stage).append(h('div', { class: 'card' },
      h('h2', null, dlg.title?.ar || '', ' ', dlg.title?.de ? de(dlg.title.de, 'muted small') : null),
      h('p', { class: 'muted' }, T.repeat + ' — دوس على السطر عشان تشوف الترجمة.'),
      h('div', { class: 'dialogue' }, lines.map(x => x.row)),
      h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: playAll }, '▶ ' + T.listen), recBtn),
      recBox))
    setFooter(ctx, primary(T.next, () => { stopped = true; resolve({ correct: null }) }))
  })
}

/** Pronunciation focus: explanation in Arabic plus tappable words and minimal pairs. Ungraded. */
function pron(step, ctx) {
  const p = step.p
  return new Promise(resolve => {
    clear(ctx.stage).append(h('div', { class: 'card info' },
      h('h2', null, 'النطق: ', de(p.focus)),
      (p.explain || []).map(x => h('p', null, rich(x))),
      (p.pairs || []).length ? h('div', { class: 'pairs', dir: 'ltr' }, p.pairs.map(pair => h('div', { class: 'pair' }, pair.map(w => h('button', { class: 'tok', type: 'button', onclick: () => speak(w, { unit: ctx.unit }) }, '🔊 ' + w))))) : null,
      (p.words || []).length ? h('div', { class: 'bank', dir: 'ltr' }, p.words.map(w => h('button', { class: 'tok', type: 'button', onclick: () => speak(w, { unit: ctx.unit }) }, '🔊 ' + w))) : null))
    setFooter(ctx, primary(T.next, () => resolve({ correct: null })))
  })
}

/** Minimal-pair listening: hear one word, decide which of two similar words it was (perception before production). */
function minpair(step, ctx) {
  return new Promise(resolve => {
    let done = false
    const buttons = step.pair.map(w => h('button', { class: 'opt', type: 'button', onclick: () => pick(w) }, de(w)))
    function pick(w) {
      if (done) return
      done = true
      const ok = w === step.target
      buttons.forEach((b, i) => { b.disabled = true; if (step.pair[i] === step.target) b.classList.add('correct'); else if (step.pair[i] === w) b.classList.add('incorrect') })
      conclude(ctx, ok, resolve, { detail: h('div', { class: 'row', dir: 'ltr' }, step.pair.map(x => h('button', { class: 'tok', type: 'button', onclick: () => speak(x, { unit: ctx.unit }) }, '🔊 ' + x))) })
    }
    clear(ctx.stage).append(h('div', { class: 'card' },
      h('div', { class: 'qtitle' }, T.whichWord),
      h('div', { class: 'row center' }, speakerBtn(step.target, ctx.unit, { big: true }), speakerBtn(step.target, ctx.unit, { slow: true })),
      h('div', { class: 'opts cols2', dir: 'ltr' }, buttons)))
    setFooter(ctx)
    speak(step.target, { unit: ctx.unit })
  })
}

/** Authored multiple-choice drill. d = { q:{de?,ar?}, options:[..german..], answer:idx, why } */
function mc(step, ctx) {
  const d = step.d
  const idx = d.options.map((_, i) => i)
  const sh = shuffle(idx)
  return choice({ title: d.title || T.pickGerman, prompt: { de: d.q.de, ar: d.q.ar }, options: sh.map(i => (d.optionsLang === 'ar' ? { ar: d.options[i] } : { de: d.options[i] })), answer: sh.indexOf(d.answer), why: d.why, reveal: d.optionsLang === 'ar' ? null : d.options[d.answer], autoplay: !!d.q.de }, ctx)
}

const RENDER = {
  present, info, choice, type, cloze, order, gender, dictation, flash, dialogue, pron, minpair, mc,
  translate: (step, ctx) => type({ title: T.translate, ar: step.d.ar, en: step.d.en, answers: step.d.answer, why: step.d.why, hint: step.d.hint }, ctx),
}

export function renderStep(step, ctx) {
  const fn = RENDER[step.t]
  if (!fn) return Promise.resolve({ correct: null })
  return fn(step, ctx)
}

export { T }

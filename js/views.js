// Screens. Each view renders into `root`. UI language: Egyptian Arabic (right-to-left); German is isolated left-to-right.

import { h, de, en, rich, mount, toast, shuffle, fmtInterval } from './ui.js'
import { catalog, unit, learnables, readyUnits } from './content.js'
import { partsOf, buildPart, cardsForPart, reviewStep } from './lesson.js'
import { runSession } from './session.js'
import * as srs from './srs.js'
import { db, kv, exportAll, importAll, resetAll } from './db.js'
import { speak, voicesFor, audioSettings, setAudioSettings, hasPack } from './audio.js'
import { headword, speakerBtn } from './exercises.js'

const go = hash => { location.hash = hash }
const unitProgress = id => kv.get('u:' + id, { done: [] })

async function nextLesson(track) {
  for (const u of await readyUnits(track)) {
    const pr = await unitProgress(u.id)
    for (let i = 0; i < u.parts; i++) if (!pr.done.includes(i)) return { u, part: i }
  }
  return null
}

function progressBar(frac) {
  return h('div', { class: 'pbar small' }, h('div', { class: 'pfill', style: `width:${Math.round(frac * 100)}%` }))
}

function partLabel(u, i, total) {
  return i === total - 1 && total > 1 && u.hasWrap ? 'حوار وتطبيق' : 'الجزء ' + (i + 1)
}

// ------------------------------------------------------------------ home

export async function home(root) {
  const [cat, st, act, nextGen, nextMed] = await Promise.all([catalog(), srs.stats(), srs.activity(), nextLesson('general'), nextLesson('medical')])
  const levels = await Promise.all(cat.levels.map(async lvl => {
    let done = 0, total = 0
    for (const u of lvl.units) if (u.ready) { total += u.parts; done += (await unitProgress(u.id)).done.length }
    return { lvl, done, total, ready: lvl.units.filter(u => u.ready).length }
  }))
  const lessonCard = (next, label) => next ? h('button', { class: 'cta', type: 'button', onclick: () => go(`#/lesson/${next.u.id}/${next.part}`) },
    h('span', { class: 'ctamain' }, label), h('span', { class: 'ctasub' }, next.u.title.ar, ' · ', de(next.u.title.de))) : null

  mount(root, 
    h('section', { class: 'hero' },
      h('h1', null, 'أهلاً بيك 👋'),
      h('div', { class: 'statrow' },
        h('div', { class: 'stat' }, h('b', null, st.due), h('span', null, 'مراجعة مستنياك')),
        h('div', { class: 'stat' }, h('b', null, st.itemCount), h('span', null, 'كلمة وجملة اتعلمتها')),
        h('div', { class: 'stat' }, h('b', null, act.streak), h('span', null, 'يوم ورا بعض')))),
    st.due ? h('button', { class: 'cta review', type: 'button', onclick: () => go('#/review') },
      h('span', { class: 'ctamain' }, `ابدأ المراجعة (${st.due})`), h('span', { class: 'ctasub' }, 'المراجعة أول حاجة: هي اللي بتثبّت اللي اتعلمته')) : null,
    lessonCard(nextGen, 'كمّل الدرس'),
    lessonCard(nextMed, 'كمّل الألماني الطبي'),
    h('h2', null, 'المستويات'),
    h('div', { class: 'list' }, levels.map(({ lvl, done, total, ready }) =>
      h('button', { class: 'item level ' + (lvl.track === 'medical' ? 'med' : ''), type: 'button', onclick: () => go('#/level/' + lvl.id) },
        h('span', { class: 'badge' }, lvl.badge || lvl.id),
        h('span', { class: 'grow' }, h('b', null, lvl.title.ar), h('small', { class: 'muted' }, lvl.tagline?.ar || ''),
          total ? progressBar(done / total) : null),
        h('small', { class: 'muted' }, ready ? `${ready}/${lvl.units.length} وحدة` : 'قريّب')))),
    h('button', { class: 'item', type: 'button', onclick: () => go('#/method') }, h('span', { class: 'badge' }, '؟'),
      h('span', { class: 'grow' }, h('b', null, 'المنهج والطريقة'), h('small', { class: 'muted' }, 'يعني إيه A1 و B2؟ والتطبيق ماشي إزاي؟'))),
  )
}

// ------------------------------------------------------------------ level

export async function level(root, id) {
  const cat = await catalog()
  const lvl = cat.levels.find(l => l.id === id)
  if (!lvl) return go('#/')
  const rows = await Promise.all(lvl.units.map(async (u, i) => ({ u, i, pr: u.ready ? await unitProgress(u.id) : null })))
  mount(root, 
    h('section', { class: 'hero' }, h('h1', null, lvl.title.ar), h('p', null, lvl.summary?.ar || ''),
      lvl.facts ? h('ul', { class: 'facts' }, lvl.facts.map(f => h('li', null, rich(f)))) : null),
    h('div', { class: 'list' }, rows.map(({ u, i, pr }) =>
      h('button', { class: 'item' + (u.ready ? '' : ' planned'), type: 'button', disabled: !u.ready, onclick: () => go('#/unit/' + u.id) },
        h('span', { class: 'badge' }, i + 1),
        h('span', { class: 'grow' }, h('b', null, u.title.ar), de(u.title.de, 'block muted'),
          u.focus ? h('small', { class: 'muted' }, rich(u.focus)) : null,
          pr ? progressBar(pr.done.length / u.parts) : null),
        h('small', { class: 'muted' }, u.ready ? (pr.done.length >= u.parts ? '✓' : '') : 'قريّب')))),
  )
}

// ------------------------------------------------------------------ unit

export async function unitView(root, id) {
  let u
  try { u = await unit(id) } catch { return go('#/') }
  const parts = partsOf(u)
  const pr = await unitProgress(id)
  const packed = await hasPack(id)
  const items = learnables(u)
  const meta = { hasWrap: parts.at(-1)?.kind === 'wrap' }
  const firstOpen = parts.findIndex((_, i) => !pr.done.includes(i))
  mount(root, 
    h('section', { class: 'hero' }, h('h1', null, u.title.ar), de(u.title.de, 'block'),
      (u.goals || []).length ? h('ul', { class: 'facts' }, u.goals.map(g => h('li', null, g.ar))) : null,
      packed ? null : h('p', { class: 'muted small' }, 'الصوت في الوحدة دي من صوت جهازك (مش تسجيل مرفق).')),
    h('h2', null, 'الدروس'),
    h('div', { class: 'list' }, parts.map((p, i) =>
      h('button', { class: 'item' + (i === firstOpen ? ' current' : ''), type: 'button', onclick: () => go(`#/lesson/${id}/${i}`) },
        h('span', { class: 'badge' }, pr.done.includes(i) ? '✓' : i + 1),
        h('span', { class: 'grow' }, h('b', null, partLabel(meta, i, parts.length)),
          h('small', { class: 'muted' }, p.kind === 'core'
            ? [p.items.length ? p.items.length + ' كلمة/جملة' : '', p.grammar.length ? ' · قواعد: ' + p.grammar[0].title.ar : ''].join('')
            : 'نطق، حوار، وتمارين'))))),
    h('h2', null, 'الكلمات والجمل'),
    h('div', { class: 'vocab' }, items.map(it => h('div', { class: 'vrow', onclick: () => speak(it.de, { unit: id }) },
      h('div', { class: 'grow' }, headword(it), it.fach ? [' ', de('(' + it.fach + ')', 'muted small')] : null,
        it.pl && it.pl !== '-' ? de(' · ' + it.pl, 'muted small') : null,
        h('div', { class: 'muted' }, it.ar, it.en ? [' · ', en(it.en)] : null)),
      speakerBtn(it.de, id)))),
    (u.grammar || []).length ? [h('h2', null, 'القواعد'), ...u.grammar.map(g => h('details', { class: 'card' },
      h('summary', null, g.title.ar, ' ', g.title.de ? de(g.title.de, 'muted small') : null),
      (g.explain || []).map(p => h('p', null, rich(p))),
      g.table ? h('div', { class: 'tablewrap' }, h('table', { class: 'gtable', dir: 'ltr' },
        g.table.head ? h('thead', null, h('tr', null, g.table.head.map(c => h('th', null, c)))) : null,
        h('tbody', null, g.table.rows.map(r => h('tr', null, r.map(c => h('td', { lang: 'de' }, c))))))) : null,
      g.contrast ? h('div', { class: 'contrast' }, h('p', null, rich(g.contrast))) : null,
      h('ul', { class: 'examples' }, (g.examples || []).map(x => h('li', null, h('div', { class: 'row' }, de(x.de), speakerBtn(x.de, id)), h('div', { class: 'muted' }, x.ar))))))] : null,
    (u.culture || []).length ? [h('h2', null, 'ملاحظات عن الحياة والشغل في ألمانيا'), h('div', { class: 'card' }, u.culture.map(c => h('p', null, rich(c))))] : null,
  )
}

// ------------------------------------------------------------------ lesson

export async function lesson(root, unitId, partIdx) {
  let u
  try { u = await unit(unitId) } catch { return go('#/') }
  const idx = Number(partIdx) || 0
  const steps = buildPart(u, idx)
  if (!steps.length) return go('#/unit/' + unitId)
  const res = await runSession({ root, steps, unit: u.id, title: u.title.de, onExit: () => go('#/unit/' + unitId) })
  if (!res.completed) return
  for (const [itemId, mode] of cardsForPart(u, idx)) await srs.introduce(itemId, mode, res.firstTry[itemId] !== false)
  const pr = await unitProgress(unitId)
  if (!pr.done.includes(idx)) { pr.done.push(idx); await kv.set('u:' + unitId, pr) }
  const total = partsOf(u).length
  const next = idx + 1 < total ? `#/lesson/${unitId}/${idx + 1}` : null
  const acc = res.answered ? Math.round(((res.answered - res.wrong) / res.answered) * 100) : 100
  mount(root, h('section', { class: 'hero center' },
    h('div', { class: 'big' }, '🎉'), h('h1', null, 'خلصت الدرس'),
    h('p', null, `دقة الإجابات: ${acc}%`),
    h('p', { class: 'muted' }, 'الكلمات دي حترجعلك في المراجعة بعد شوية، وبعدين على فترات أطول كل مرة. ده اللي بيخليها تثبت.'),
    h('div', { class: 'col' },
      next ? h('button', { class: 'btn primary', type: 'button', onclick: () => go(next) }, 'الدرس اللي بعده') : null,
      h('button', { class: 'btn ghost', type: 'button', onclick: () => go('#/unit/' + unitId) }, 'ارجع للوحدة'),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => go('#/') }, 'الرئيسية'))))
}

// ------------------------------------------------------------------ review

const SESSION_CAP = 40

export async function review(root, track) {
  const due = (await srs.dueCards(Date.now(), track || null)).sort((a, b) => a.due - b.due).slice(0, SESSION_CAP)
  let cards = shuffle(due)
  for (let i = 1; i < cards.length; i++) { // keep the two directions of one item apart
    if (cards[i].item === cards[i - 1].item && i + 1 < cards.length) [cards[i], cards[i + 1]] = [cards[i + 1], cards[i]]
  }
  const steps = (await Promise.all(cards.map(reviewStep))).filter(Boolean)
  if (!steps.length) {
    const all = await db.all('cards')
    const nextDue = all.length ? Math.min(...all.map(c => c.due)) : null
    mount(root, h('section', { class: 'hero center' }, h('div', { class: 'big' }, '✅'),
      h('h1', null, 'مافيش مراجعات دلوقتي'),
      h('p', { class: 'muted' }, nextDue ? 'أقرب مراجعة بعد ' + fmtInterval(Math.max(60000, nextDue - Date.now())) : 'ابدأ أول درس وحتلاقي المراجعات هنا.'),
      h('button', { class: 'btn primary', type: 'button', onclick: () => go('#/') }, 'الرئيسية')))
    return
  }
  const res = await runSession({
    root, steps, title: 'مراجعة',
    preview: step => srs.preview(step.card),
    onResult: async (step, r) => {
      if (r.correct === null || r.correct === undefined) return false
      const rating = r.rating ?? (r.correct ? srs.Rating.Good : srs.Rating.Again)
      step.card = await srs.answer(step.card, rating)
      return step.card.due - Date.now() < 10 * 60 * 1000 && (step.tries || 0) < 2
    },
    onExit: () => go('#/'),
  })
  if (!res.completed) return
  const left = (await srs.dueCards(Date.now(), track || null)).length
  mount(root, h('section', { class: 'hero center' }, h('div', { class: 'big' }, '💪'),
    h('h1', null, 'خلصت المراجعة'),
    h('p', null, `${res.answered} إجابة · ${res.answered - res.wrong} صح`),
    h('div', { class: 'col' },
      left ? h('button', { class: 'btn primary', type: 'button', onclick: () => review(root, track) }, `كمّل (${left})`) : null,
      h('button', { class: 'btn ghost', type: 'button', onclick: () => go('#/') }, 'الرئيسية'))))
}

// ------------------------------------------------------------------ glossary

const foldAr = s => String(s || '').replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
const foldDe = s => String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')

export async function glossary(root, track) {
  const input = h('input', { class: 'search', type: 'search', placeholder: 'دوّر بالعربي أو الألماني أو الإنجليزي…', autocomplete: 'off' })
  const medOnly = h('input', { type: 'checkbox', checked: track === 'medical' })
  const out = h('div', { class: 'vocab' })
  mount(root, h('section', { class: 'hero' }, h('h1', null, 'القاموس'), input,
    h('label', { class: 'chk' }, medOnly, ' المصطلحات الطبية بس')), out, h('p', { class: 'muted center' }, 'بيحمّل…'))
  const unitsMeta = await readyUnits()
  const all = []
  for (const m of unitsMeta) {
    try {
      const u = await unit(m.id)
      for (const it of learnables(u)) all.push({ it, unit: m.id, track: m.track, key: [foldDe(it.de), foldDe(it.fach), foldAr(it.ar), foldAr(it.ar_tech), (it.en || '').toLowerCase()].join(' | ') })
    } catch { /* unit missing: skip */ }
  }
  root.lastChild.remove()
  function draw() {
    const q = input.value.trim()
    const qd = foldDe(q), qa = foldAr(q)
    let list = all.filter(x => !medOnly.checked || x.track === 'medical')
    if (q) list = list.filter(x => x.key.includes(qd) || x.key.includes(qa))
    const shown = list.slice(0, 80)
    mount(out, 
      h('p', { class: 'muted small' }, `${list.length} نتيجة` + (list.length > shown.length ? ` (ظاهر أول ${shown.length})` : '')),
      ...shown.map(({ it, unit: uid }) => h('div', { class: 'vrow', onclick: () => speak(it.de, { unit: uid }) },
        h('div', { class: 'grow' }, headword(it), it.fach ? [' ', h('span', { class: 'tag med' }, de(it.fach))] : null,
          it.pl && it.pl !== '-' ? de(' · ' + it.pl, 'muted small') : null,
          h('div', { class: 'muted' }, it.ar, it.ar_tech ? ' (' + it.ar_tech + ')' : '', it.en ? [' · ', en(it.en)] : null),
          it.ex ? h('div', { class: 'small' }, de(it.ex.de, 'muted')) : null),
        speakerBtn(it.de, uid))))
  }
  input.addEventListener('input', draw)
  medOnly.addEventListener('change', draw)
  draw()
}

// ------------------------------------------------------------------ method (the framework explained)

export async function method(root) {
  const cat = await catalog()
  mount(root, 
    h('section', { class: 'hero' }, h('h1', null, 'المنهج والطريقة'),
      h('p', null, 'التطبيق ماشي على الإطار الأوروبي المرجعي للغات (CEFR). ده المقياس اللي كل امتحانات الألماني المعترف بيها معمولة عليه: Goethe و telc و ÖSD و TestDaF.')),
    h('h2', null, 'المستويات الستة'),
    h('div', { class: 'card' },
      h('p', null, 'أقل مستوى هو A1 وأعلى مستوى C2. الترتيب: A1 ← A2 ← B1 ← B2 ← C1 ← C2.'),
      h('div', { class: 'tablewrap' }, h('table', { class: 'gtable rtl' },
        h('thead', null, h('tr', null, ['المستوى', 'تقدر تعمل إيه', 'الامتحان'].map(c => h('th', null, c)))),
        h('tbody', null, cat.levels.filter(l => l.track === 'general').map(l => h('tr', null,
          h('td', null, h('b', null, l.id)), h('td', null, l.summary?.ar || ''), h('td', { dir: 'ltr' }, l.exam || ''))))))),
    h('h2', null, 'لو إنت دكتور'),
    h('div', { class: 'card' },
      h('p', null, 'عشان تاخد ترخيص مزاولة المهنة في ألمانيا (Approbation) محتاج حاجتين في اللغة:'),
      h('ul', null,
        h('li', null, 'ألماني عام مستوى B2 (شهادة معترف بيها).'),
        h('li', null, rich('امتحان اللغة الطبية {{Fachsprachprüfung}} في نقابة الأطباء بتاعة الولاية، وده على مستوى C1 في اللغة الطبية.'))),
      h('p', null, 'الامتحان ده مش بيمتحن معلوماتك الطبية؛ بيمتحن إنك تاخد تاريخ مرضي من مريض بألماني بسيط، تكتب تقرير، وتعرض الحالة على زميل بالمصطلحات. عشان كده القسم الطبي هنا مبني على التحويل بين لغة المريض ولغة الدكتور.'),
      h('p', { class: 'muted' }, 'التفاصيل بتختلف من ولاية للتانية؛ راجع دايماً موقع النقابة (Landesärztekammer) اللي حتمتحن فيها.')),
    h('h2', null, 'التطبيق بيعلّمك إزاي'),
    h('div', { class: 'card' }, h('ul', null,
      h('li', null, h('b', null, 'استرجاع مش قراية: '), 'كل كلمة لازم تفتكرها بنفسك، مش بس تشوفها. الاسترجاع بيثبّت أكتر من إعادة القراية.'),
      h('li', null, h('b', null, 'مراجعة متباعدة: '), 'الكلمة بترجعلك قبل ما تنساها بشوية، وكل مرة الفترة بتطول.'),
      h('li', null, h('b', null, 'شرح قواعد صريح ومقارنة بالعربي: '), 'بنقولك القاعدة وبنوريك هي مختلفة عن المصري في إيه.'),
      h('li', null, h('b', null, 'الصوت مع كل حاجة: '), 'اسمع وكرّر بصوت عالي.'),
      h('li', null, h('b', null, 'إنتاج: '), 'بتكتب وبتركّب جمل، مش بس بتختار.'),
      h('li', null, h('b', null, 'الإنجليزي كوبري: '), 'الكلمة الإنجليزي موجودة جنب المعنى عشان تربط بسرعة.'))),
    h('h2', null, 'تنبيه مهم'),
    h('div', { class: 'card warn' },
      h('p', null, 'الترجمة العربي في التطبيق مكتوبة بمساعدة الذكاء الاصطناعي ولسه محتاجة مراجعة من متكلم مصري، والمحتوى الطبي محتاج مراجعة من دكتور شغال في ألمانيا. لو لقيت غلطة، بلّغ.'),
      h('p', null, 'التطبيق للتعليم بس، ومش مرجع طبي.')),
  )
}

// ------------------------------------------------------------------ settings

export async function settings(root) {
  const s = audioSettings()
  const deVoices = await voicesFor('de')
  const arVoices = await voicesFor('ar')
  const voiceSel = (list, cur, key) => h('select', { onchange: e => setAudioSettings({ [key]: e.target.value }) },
    h('option', { value: '' }, 'تلقائي'), list.map(v => h('option', { value: v.voiceURI, selected: v.voiceURI === cur }, `${v.name} (${v.lang})`)))
  const rate = h('input', { type: 'range', min: '0.6', max: '1.2', step: '0.05', value: s.rate, onchange: e => setAudioSettings({ rate: Number(e.target.value) }) })
  let persisted = null
  try { persisted = await navigator.storage?.persisted?.() } catch { /* unsupported */ }
  const est = await navigator.storage?.estimate?.().catch(() => null)
  const offline = h('p', { class: 'muted small' })
  const file = h('input', { type: 'file', accept: 'application/json', class: 'hidden', onchange: async e => {
    const f = e.target.files[0]
    if (!f) return
    try {
      await importAll(JSON.parse(await f.text()))
      toast('اترجّع التقدم بتاعك')
      go('#/')
    } catch { toast('الملف ده مش نسخة من Dr.German') }
  } })

  mount(root, 
    h('section', { class: 'hero' }, h('h1', null, 'الإعدادات')),
    h('h2', null, 'الصوت'),
    h('div', { class: 'card form' },
      h('label', null, 'الصوت الألماني (لما مافيش تسجيل مرفق)', voiceSel(deVoices, s.voiceDe, 'voiceDe')),
      deVoices.length ? null : h('p', { class: 'warn' }, 'جهازك مافيهوش صوت ألماني. نزّل لغة ألمانية من إعدادات تحويل النص لكلام في الموبايل.'),
      h('label', null, 'الصوت العربي', voiceSel(arVoices, s.voiceAr, 'voiceAr')),
      h('label', null, 'سرعة الكلام', rate),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => speak('Guten Tag, ich bin Ärztin. Was führt Sie zu uns?') }, '🔊 جرّب')),
    h('h2', null, 'يشتغل من غير نت'),
    h('div', { class: 'card form' },
      h('p', null, 'التطبيق بيشتغل أوفلاين بعد أول فتحة. دوس هنا عشان تنزّل كل الدروس والصوت على الجهاز.'),
      h('button', { class: 'btn primary', type: 'button', onclick: async e => {
        e.target.disabled = true
        const n = await downloadAll(msg => { offline.textContent = msg })
        offline.textContent = `اتحفظ ${n} ملف على الجهاز.`
        e.target.disabled = false
      } }, 'نزّل كله للأوفلاين'),
      offline,
      persisted === false ? h('button', { class: 'btn ghost', type: 'button', onclick: async e => {
        const ok = await navigator.storage.persist()
        toast(ok ? 'تمام، البيانات محمية من المسح' : 'المتصفح رفض. ثبّت التطبيق على الشاشة الرئيسية.')
        if (ok) e.target.remove()
      } }, 'احمي بياناتي من المسح التلقائي') : null,
      est ? h('p', { class: 'muted small' }, `المساحة المستخدمة: ${(est.usage / 1048576).toFixed(1)} ميجا`) : null),
    h('h2', null, 'التقدم بتاعك'),
    h('div', { class: 'card form' },
      h('p', { class: 'muted' }, 'كل حاجة محفوظة على جهازك بس. اعمل نسخة احتياطية كل فترة.'),
      h('button', { class: 'btn ghost', type: 'button', onclick: async () => {
        const json = JSON.stringify(await exportAll())
        const name = `drgerman-backup-${new Date().toISOString().slice(0, 10)}.json`
        const cap = window.Capacitor
        if (cap?.isNativePlatform?.() && cap.Plugins?.Filesystem && cap.Plugins?.Share) {
          // Android app: a web download link does nothing inside the app's web view, so write a file and open the share sheet.
          try {
            const r = await cap.Plugins.Filesystem.writeFile({ path: name, data: json, directory: 'CACHE', encoding: 'utf8' })
            await cap.Plugins.Share.share({ title: name, url: r.uri })
          } catch (e) { toast('ماعرفتش أحفظ النسخة') }
          return
        }
        const blob = new Blob([json], { type: 'application/json' })
        const a = h('a', { href: URL.createObjectURL(blob), download: name })
        document.body.append(a); a.click(); a.remove()
      } }, '⬇ نسخة احتياطية'),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => file.click() }, '⬆ رجّع نسخة'), file,
      h('button', { class: 'btn danger', type: 'button', onclick: async () => {
        if (!confirm('متأكد؟ كل التقدم حيتمسح.')) return
        await resetAll(); toast('اتمسح'); go('#/')
      } }, 'امسح كل التقدم')),
    h('h2', null, 'عن التطبيق'),
    h('div', { class: 'card' },
      h('p', null, 'Dr.German — ألماني للمصريين، من A1 لحد C2، وقسم خاص للدكاترة.'),
      h('p', { class: 'muted small', dir: 'ltr', lang: 'en' }, 'Scheduling: FSRS via ts-fsrs (MIT). Font: Noto Sans Arabic (SIL OFL 1.1). Content © the project, machine-drafted, pending native-speaker and physician review. Not a medical reference.')),
  )
}

/** Fetch every content and audio file once so the service worker caches it. */
async function downloadAll(report) {
  const cat = await catalog()
  const urls = []
  for (const lvl of cat.levels) for (const u of lvl.units) if (u.ready) {
    urls.push('content/' + u.file)
    if (u.audio) urls.push(`audio/${u.id}.json`, `audio/${u.id}.pack`)
  }
  let n = 0
  for (const url of urls) {
    try { const r = await fetch(url); if (r.ok) { await r.blob(); n++ } } catch { /* offline or missing */ }
    report(`${n} / ${urls.length}`)
  }
  try { await navigator.storage?.persist?.() } catch { /* optional */ }
  return n
}

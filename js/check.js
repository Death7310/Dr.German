// Answer checking for typed German.
// Policy: meaning-bearing letters must be right (no fuzzy matching: "einen" vs "einem" matters),
// but we forgive what a phone keyboard makes hard: ae/oe/ue/ss spellings, final punctuation, extra spaces.
// A capitalisation slip is accepted and pointed out, because noun capitals are a real German rule.

const tidy = s => String(s ?? '')
  .normalize('NFC')
  .replace(/[‘’‚´`]/g, "'")
  .replace(/[“”„]/g, '"')
  .replace(/\s+/g, ' ')
  .trim()
  .replace(/\s+([.,!?;:])/g, '$1')
  .replace(/[.!?…]+$/g, '')
  .trim()

const ascii = s => s
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
  .replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue')
  .replace(/ß/g, 'ss')

const loose = s => ascii(tidy(s)).toLowerCase().replace(/[,;:"'()]/g, '').replace(/\s+/g, ' ').trim()

/**
 * @returns {{ok:boolean, exact:boolean, note:null|'case'|'umlaut'|'punct', best:string}}
 */
export function grade(input, answers) {
  const list = (Array.isArray(answers) ? answers : [answers]).filter(Boolean)
  const a = tidy(input)
  for (const ans of list) if (tidy(ans) === a) return { ok: true, exact: true, note: null, best: ans }
  for (const ans of list) if (ascii(tidy(ans)) === ascii(a)) return { ok: true, exact: false, note: 'umlaut', best: ans }
  for (const ans of list) if (tidy(ans).toLowerCase() === a.toLowerCase()) return { ok: true, exact: false, note: 'case', best: ans }
  for (const ans of list) if (loose(ans) === loose(a)) return { ok: true, exact: false, note: 'punct', best: ans }
  return { ok: false, exact: false, note: null, best: list[0] || '' }
}

/** Word-level diff for showing the learner where the answer went wrong. Returns [{w, ok}] for the correct answer. */
export function diffWords(input, correct) {
  const got = loose(input).split(' ')
  return tidy(correct).split(' ').map((w, i) => ({ w, ok: loose(w) === got[i] }))
}

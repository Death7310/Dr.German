export const meta = {
  name: 'dr-german-write-units',
  description: 'Draft Dr.German content units (one author agent per unit), each validated against the schema and style lint',
  whenToUse: 'Pass args {units: ["a2-01", ...], model?: "opus"}. Every unit id must exist in content/curriculum.json and have a brief in content/briefs.json.',
  phases: [{ title: 'Write', detail: 'one author per unit writes and validates the unit file' }],
}

const REPO = '/home/user/Dr.German'
const units = (args && args.units) || []
const MODEL = (args && args.model) || undefined

const SCHEMA = {
  type: 'object',
  properties: {
    unit: { type: 'string' },
    file: { type: 'string' },
    valid: { type: 'boolean' },
    counts: { type: 'string' },
    doubts: { type: 'array', maxItems: 12, items: { type: 'string' } },
  },
  required: ['unit', 'file', 'valid'],
}

function prompt(id) {
  const medical = id.startsWith('med-')
  const dir = id.split('-')[0]
  const file = REPO + '/content/' + dir + '/' + id + '.json'
  return [
    'You are a senior author of German-as-a-foreign-language teaching material who is also a native-level writer of Egyptian (Cairene) Arabic' + (medical ? ' and a physician familiar with German hospital language and the Fachsprachpruefung' : '') + '. You are writing one unit for "Dr.German", an offline app that teaches German to Egyptian Arabic speakers (many of them physicians).',
    '',
    'YOUR UNIT: ' + id + '   ->   write the file ' + file,
    '',
    'Read these first, in this order:',
    '1. ' + REPO + '/docs/CONTENT-GUIDE.md  (schema, sizes, Egyptian Arabic house style, German rules, originality rule)',
    '2. ' + REPO + '/content/' + (medical ? 'med/med-03.json' : 'a1/a1-01.json') + '  (the hand-written reference unit: match its structure, tone and quality exactly)',
    '3. ' + REPO + '/content/briefs.json  -> the entry for "' + id + '" is your scope',
    '4. ' + REPO + '/content/curriculum.json  -> your unit title and focus, and which units come before yours (only rely on grammar and vocabulary from earlier units plus your own)',
    '',
    'Requirements:',
    '- Use the exact "title" (de, ar) from curriculum.json and add an English title. Set id, track ("' + (medical ? 'medical' : 'general') + '") and level ("' + (medical ? 'MED' : dir.toUpperCase()) + '") correctly.',
    '- Follow the size targets in the guide. Every grammar section needs at least 3 drills linked with "g"; add a few drills without "g" that mix the whole unit.',
    '- German must be flawless: correct gender, plural, verb forms, word order, spelling (ß vs ss, umlauts, capitalised nouns). If you are not certain of a gender or plural, choose a different word you are certain of. Give "forms" for every verb.',
    '- Arabic must be natural educated Cairene exactly per the house style (future with ح, negation ما...ش, مش, عايز, ده/دي, إيه, فين ...). No Modern Standard Arabic function words. The explanations (grammar "explain", "contrast", "why", notes, culture) are the heart of the unit: write them the way a good Egyptian teacher explains, short and concrete, naming the typical mistake of Arabic speakers and of people who think via English.',
    medical
      ? '- Medical accuracy: "de" is what a German patient says, "fach" is what German clinicians say and write; only give "fach" when clinicians really use a different term. "ar" is what an Egyptian patient says, "ar_tech" the formal Arabic term. Give "ex" in patient register and, for about half of the fach items, "ex_fach" in colleague register. Do not include dosing or treatment advice; this is language teaching.'
      : '- Keep examples at the level of the unit: short sentences, only structures taught so far.',
    '- Add "voices" to the dialogue (m/f per speaker) and make the dialogue realistic' + (medical ? ' clinical talk.' : '; where natural, set it in situations an Egyptian doctor newly arrived in Germany would meet.'),
    '- Write everything yourself; do not copy from textbooks, word lists or websites.',
    '',
    'Then validate and fix until clean:',
    '  cd ' + REPO + ' && node tools/validate-content.mjs content/' + dir + '/' + id + '.json',
    'It must print a check mark with zero errors; fix warnings too where they point at real problems. After it passes, re-read your whole file once as a critical reviewer: check every noun gender and plural, every verb form, every Arabic sentence for MSA drift or unnatural phrasing, and that each drill has exactly one defensible answer (add alternative correct answers to "answer"/"alt" where several word orders are right). Fix what you find and validate again.',
    '',
    'Do not edit any other file. Do not run tools/build.mjs, git, or the audio tools. Return the structured summary; in "doubts" list any item where you are not fully sure of the German, the Arabic or the medical term, so a human reviewer can check it.',
  ].join('\n')
}

if (!units.length) { log('No units given: pass args {units: [...]}'); return { written: [], failed: [] } }
const results = await parallel(units.map(id => () => agent(prompt(id), { label: 'write:' + id, phase: 'Write', schema: SCHEMA, model: MODEL })))
const written = results.filter(Boolean)
const failed = units.filter((u, i) => !results[i])
log('Units written: ' + written.length + '/' + units.length + (failed.length ? ' | failed: ' + failed.join(', ') : ''))
return { written, failed }

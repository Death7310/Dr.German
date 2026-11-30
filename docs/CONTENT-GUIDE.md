# Content guide

How to write a unit for Dr.German. The two hand-written reference units are the specification by
example — read one fully before writing anything:

- general: `content/a1/a1-01.json`
- medical: `content/med/med-03.json`

The plan of all units (ids, titles, grammar focus) is `content/curriculum.json`.
A unit goes live by saving `content/<dir>/<id>.json`, then running:

```
node tools/validate-content.mjs content/<dir>/<id>.json   # must print ✓ with zero errors
node tools/build.mjs                                      # refreshes catalogue + offline cache list
```

## Who the learner is

A native speaker of Egyptian Arabic, adult, usually a physician trained in English. Knows Latin
script and English. Does **not** know German. Explanations are in Egyptian Arabic; the English
gloss is a bridge and a cross-check, never the main explanation.

## Unit anatomy and size

| Section | General unit | Medical unit | Notes |
|---|---|---|---|
| `goals` | 3–4 | 3–4 | can-do statements in Arabic |
| `vocab` | 28–35 | 26–34 | one sense per entry, each with an example sentence |
| `phrases` | 12–17 | 12–18 | whole usable sentences/chunks |
| `grammar` | 2–3 | 1–3 | each needs ≥2 examples and ≥3 drills (`"g": "<grammar id>"`) |
| `drills` | 14–18 | 12–16 | mix of `cloze`, `order`, `choice`, `translate`; a few without `g` |
| `dialogue` | 8–16 lines | 12–18 lines | realistic, reuses the unit's vocabulary |
| `pron` | 1–3 (A1–A2), optional later | optional | one sound contrast each |
| `culture` | 2–3 | 2–3 | life/work in Germany, exam tips |

Only use vocabulary and grammar the learner has met in this or earlier units (see curriculum
order); new words in examples are allowed sparingly when the meaning is obvious from the Arabic.

## Field reference

`vocab[]`
- `id` `<unit>-vNN`; `de` headword; `pos` one of `n name v adj adv prep pron conj num det part interj phrase`
- nouns: `de` **with article** (`der Arzt`), `g` = `m|f|n` (or `pl` for plural-only nouns, written `die …`),
  `pl` = plural with article (`die Ärzte`) or `"-"` if none
- verbs: infinitive, plus `forms` (A1: `ich …, du …, er …`; from A2: `er … · Präteritum · hat/ist …`)
- `ar` Egyptian Arabic meaning (short; add a bracketed hint only when needed); `en` English
- `ex` `{de, ar, en}` one natural sentence; `note` optional Arabic tip (German inside `{{…}}`)
- `alt` optional array of other correct German answers
- medical only: `fach` = technical term with article (`die Dyspnoe`) when `de` is the patient-language
  term; `ar_tech` = formal Arabic medical term; `ex_fach` `{de, ar}` = a sentence in colleague register

`phrases[]` `id` `<unit>-pNN`, `de`, `ar`, `en`, optional `note`, `alt`

`grammar[]` `id` `<unit>-gNN`, `title {de, ar}`, `explain[]` (Arabic paragraphs), optional
`table {head[], rows[][]}` (German cells), `contrast` (Arabic: how this differs from Egyptian Arabic
or from English, and the typical mistake), `examples[] {de, ar, en}`

`drills[]` `id` `<unit>-dNN`, optional `g`, optional `why` (Arabic, one line), and by `type`:
- `cloze`: `de` with exactly one `___`, `answer[]`, optional `options[]` (must include `answer[0]`), `ar`
- `order`: `tokens[]` in correct order (punctuation attached to the word), `ar`
- `choice`: `q {ar}` or `q {de}`, `options[]` (German), `answer` = index of the correct option
- `translate`: `ar`, `answer[]` (all acceptable German sentences)

`dialogue` `title {de, ar}`, `lines[] {s, de, ar}` (`s` = one-letter speaker), optional
`voices {"A": "m", "P": "f"}` for audio

`pron[]` `focus`, `explain[]` (Arabic), optional `pairs[][]` (minimal pairs), `words[]`

## Egyptian Arabic house style

Educated Cairene, the way a doctor talks to a colleague — not Modern Standard Arabic.

- Arabic script only; no transliteration. No vowel marks except a shadda where it prevents misreading.
- Etymological consonants: ق stays ق (قلب), ج stays ج.
- Prefixes attached: present `ب` (بيكتب), future **`ح`** (حيكتب — not هيكتب).
- Negation: verbal `ما…ش` attached (ماكتبش، مافيش، ماعنديش); non-verbal `مش` separate (مش كويس).
- Fixed spellings: ده / دي / دول · إيه · فين · إزاي · ليه · إمتى · كده · عشان · عايز/عايزة · دلوقتي · اللي · برضه · كمان · أوي · بتاع.
- Never: ليس، سوف، الذي/التي، لماذا، ماذا، أين، هذا/هذه، نحن، لديك، أريد، الآن، أيضاً، هل.
  (The validator rejects these outside `ar_tech`.)
- Formal German `Sie` ↔ `حضرتك`; informal `du` ↔ `إنت/إنتي`. Patient dialogues: translate as an
  Egyptian doctor would actually say it.
- German or English inside Arabic prose goes in `{{double braces}}` so it renders left-to-right.
- Western digits.
- Medical: `ar` = what an Egyptian patient says (سخونية، ترجيع، نهجان، الصفرا); `ar_tech` = the formal
  term (حمى، قيء، ضيق التنفس، يرقان). Give both when they differ.

## German rules

- Standard German of Germany, new orthography (ß after long vowels: heißen, groß).
- Nouns capitalised, always stored with article and plural.
- Example sentences: short, natural, something a person would really say. A1 examples ≤ 8 words.
- Patient-facing medical German must be lay German (`Atemnot`, not `Dyspnoe`); colleague-register
  sentences use the technical term.
- Do not invent technical terms. If German clinicians simply use the everyday word (e.g. `Fieber`,
  `Husten`), leave `fach` out.

## Originality and licences

Write everything yourself. Do not copy word lists, sentences or tables from Goethe/telc lists,
textbooks, DocCheck, AMBOSS, Wikipedia or any other source. Facts and vocabulary are free; other
people's selections and sentences are not.

## Review status

All Arabic is machine-drafted until a native Egyptian reviewer signs it off; all medical content
additionally needs a physician practising in Germany. Never present content as reviewed when it is not.

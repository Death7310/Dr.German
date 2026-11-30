# Dr.German

An offline-first app that teaches **German to native speakers of Egyptian Arabic**, graded on the
CEFR scale (A1 → C2), with a separate **medical German module** for physicians preparing for the
German *Fachsprachprüfung* (FSP) and for clinical work.

> This file is also the project **checkpoint**. The section
> [Checkpoint](#checkpoint--done-not-done-next) is kept current so that anyone, human or AI, can
> resume the work from the repository alone.

## Run it

```
node tools/serve.mjs          # then open http://localhost:8080
```

No build step, no dependencies, no backend. Any static web host works (for example GitHub Pages:
publish the repository root). On a phone, open the hosted address once and choose
*Add to Home screen*; after that it runs with no network. Settings → «نزّل كله للأوفلاين» stores every
lesson and all audio on the device. Progress stays on the device and can be exported to a file.

## Installable packages (Android, Windows, macOS)

The packages are built by GitHub Actions (`.github/workflows/build-apps.yml`), not stored in the
repository. To get them: repository → **Actions** → **Build apps** → latest green run → **Artifacts**.

| File | For | First launch |
|---|---|---|
| `Dr.German-1.0.0.apk` | Android 7.0 or newer | allow "install unknown apps" for the browser or file manager you open it with; Play Protect may ask to confirm |
| `Dr.German-Setup-1.0.0.exe` (installer), `Dr.German-Portable-1.0.0.exe` (no install) | Windows 10/11, 64-bit | SmartScreen: **More info → Run anyway** |
| `Dr.German-1.0.0-arm64.dmg` (Apple silicon), `Dr.German-1.0.0-x64.dmg` (Intel) | macOS | open once, then System Settings → Privacy & Security → **Open Anyway** |

- **Rebuild after content changes:** Actions → Build apps → **Run workflow**. Artifacts always download
  as zips (a GitHub rule). For the bare `.apk`/`.exe`/`.dmg` files, type a name such as `v1.0.1` into the
  *draft_release* field when starting the run: the files are then attached to a **draft release**
  (Releases page), visible only to people with write access until you press *Publish*. Pushing a tag
  such as `v1.0.1` builds and publishes a public release directly.
- **Why the warnings:** the packages are not signed with paid publisher certificates (Apple Developer
  ID, a Windows code-signing certificate, a Google Play account). The operating systems therefore
  ask the user to confirm. Removing the warnings means buying those and adding them to the workflow.
- **Android signing key:** `packaging/android/drgerman.keystore` is committed with a public password
  so that every build has the same signature and installs over the previous one without losing
  progress. Anyone with the repository can sign with it. Before distributing beyond people who get
  the file from you directly, create a private key and keep it in GitHub secrets.
- **What was tested:** the Windows and macOS builds were each started on GitHub's Windows and macOS
  machines and had to show the home screen, load a unit and an audio pack and open local storage.
  The APK was built and its signature verified, but it has **not been run on a phone or emulator**.
- **iPhone/iPad:** there is no installable file without Apple's developer programme. Use the web
  app in Safari and choose *Add to Home Screen*.

## The grading scale

The Common European Framework of Reference for Languages (CEFR; Council of Europe 2001, Companion
Volume 2020) has six levels. **A1 is the bottom**, then A2, B1, B2, C1, and **C2 is the top**
(A = basic user, B = independent user, C = proficient user).

| Level | Typical requirement in Germany | Main exams |
|---|---|---|
| A1 | spouse visa | Goethe-Zertifikat A1 (Start Deutsch 1), telc A1 |
| A2 | — | Goethe A2, telc A2 |
| B1 | settlement, naturalisation | Goethe B1, telc B1, DTZ |
| B2 | general-language requirement for physicians | Goethe B2, telc B2 |
| C1 | university study; medical language exam is set at this level | Goethe C1, telc C1, TestDaF, DSH |
| C2 | — | Goethe C2 (Großes Deutsches Sprachdiplom) |

A physician trained outside the EU needs general German at **B2** plus medical German at **C1**,
proven in the *Fachsprachprüfung* of the regional medical chamber (three parts of about 20 minutes:
taking a history from a simulated patient, written documentation, presenting the case to a
colleague). The exam tests language, not medical knowledge. Details differ between the federal
states and change; always check the chamber you will sit with. So the realistic route for the
doctor persona is **A1 → B2 general German, with the medical module from about B1**. C1/C2 general
German is beyond what licensing requires. Full detail and sources: `docs/research/01` and `07`.

## How the app teaches, and why

| Principle | In the app | Evidence (see `docs/research/03`, `04`, `05`) |
|---|---|---|
| Retrieval practice | every item is recalled, not just re-read; missed items come back within the lesson | testing effect (Karpicke & Roediger 2008; Dunlosky et al. 2013) |
| Spaced repetition | FSRS scheduler, 90 % target retention, separate cards for recognition and production | spacing effect (Cepeda et al. 2006; Kim & Webb 2022); FSRS (Ye, Su & Cao 2022) |
| Explicit, contrastive grammar | short Egyptian-Arabic explanation that names the typical Arabic-speaker mistake | explicit instruction (Norris & Ortega 2000; Spada & Tomita 2010); contrastive analysis in `05` |
| L1 glosses plus English bridge | Egyptian Arabic meaning, English term as cross-check | Laufer & Girsai 2008; Yanagisawa, Webb & Uchihara 2020 |
| Sound first | audio on every German item, dictation, minimal-pair listening, shadowing with self-recording | pronunciation instruction (Saito & Plonsky 2019); high-variability training (Thomson 2018) |
| Production | typed recall with articles, sentence building for verb position | skill-acquisition theory (DeKeyser); output hypothesis (Swain) |
| Register switching (medical) | patient term ↔ technical term cards and drills, history-taking scripts | FSP assessment criteria of the chambers (`07`, `08`) |
| No punitive gamification | a quiet day counter, no streak loss, no leaderboards | `04` |

The research dossier in `docs/research/` has nine reports. An independent audit re-checked 160 of
their references and confirmed 143; the rest were corrected, downgraded or marked
`COULD-NOT-VERIFY` in place, and several popular effect-size figures were removed because no
primary source supported them. Read the verification log at the end of each report before quoting it.

## Repository map

```
index.html, css/, js/        the app (plain ES modules)
sw.js, precache.json         offline support (precache.json and the sw.js version are generated)
vendor/ts-fsrs.js            scheduler library (MIT)
fonts/                       Noto Sans Arabic (SIL OFL 1.1)
content/curriculum.json      plan of all 76 units (A1–C2 + medical): ids, titles, grammar focus
content/briefs.json          scope note per unit for authors
content/<level>/<id>.json    the units; content/index.json is generated
audio/<id>.pack + .json      bundled German audio per unit (generated)
docs/CONTENT-GUIDE.md        schema, sizes, Egyptian Arabic house style
docs/research/               research dossier
tools/validate-content.mjs   schema + style checks        tools/build.mjs      catalogue + offline list
tools/gen-audio.mjs          German audio (Piper)         tools/test-e2e.mjs   browser test incl. offline
tools/check-german.mjs       gender/plural check against Wiktionary data
tools/workflows/write-units.js   multi-agent script that drafts units
packaging/android, packaging/desktop   wrappers for the installable packages (built in GitHub Actions)
tools/make-dist.mjs          collects the runtime files for packaging or static hosting
```

After any change: `node tools/validate-content.mjs && node tools/build.mjs && node tools/test-e2e.mjs`.

## Honest limits

- **Arabic is machine-drafted.** Egyptian Arabic has no official spelling, and language models
  drift toward Modern Standard Arabic (`docs/research/06`). The house style and the validator
  reduce that; they do not replace a native Egyptian reviewer.
- **Medical content is unreviewed.** It needs a physician who practises in Germany. The app is a
  language course, not a medical reference.
- **German audio is synthetic** (Piper voices trained on CC0 recordings). Stress in Greek/Latin
  medical terms is corrected by rule (`tools/tts/synth.py`, `tools/tts/lexicon.json`), but nobody
  has checked the clips by ear yet.
- **No Egyptian Arabic audio is bundled.** No openly licensed, dialect-authentic Egyptian TTS
  exists (`docs/research/09`); the honest route is recording native speakers. The app uses the
  device's Arabic voice where one is installed.
- **Not legal advice.** Licensing rules for physicians and exam formats change; the summaries here
  are dated November 2026.

## Checkpoint — done, not done, next

_Last updated: 2026-11-30, end of session 1_

| Area | Status |
|---|---|
| Research dossier | Done: 9 reports, audited. Not covered: app-landscape survey and architecture survey (dropped to save budget) |
| App shell, offline, RTL UI | Done and browser-tested (lessons, review, glossary, settings, offline) |
| Scheduler (FSRS) | Done |
| Content schema, validator, style lint, German noun check | Done |
| German audio pipeline | Done: 2,723 clips for all 18 ready units (18.5 MB) |
| Curriculum plan | Done for all 76 units |
| **A1 content** | **Drafted, 12 of 12 units** (a1-01 hand-written, the rest machine-drafted) |
| **Medical content** | **Drafted, 6 of 18 units**: hospital, body and organs, and the complete history-taking block (med-01 … med-06). med-07 … med-18 not started |
| A2 – C2 content | Not started (plan only): 46 units |
| Egyptian Arabic audio | Not started — needs recorded native speakers |
| Native-speaker / physician review | Not started — needs humans. `docs/REVIEW-NOTES.md` lists 157 points the drafting agents flagged themselves |

Totals so far: 18 units, 611 vocabulary entries, 300 phrases, 54 grammar notes, 308 authored drills.

Quality gates the drafted units have passed: schema and style validator (no Modern Standard Arabic
function words), 422 nouns checked against Wiktionary data with no gender or plural mismatch, and a
manual spot check. The browser test (`node tools/test-e2e.mjs`) played every lesson of all 18 units
(about 170 lessons), the review queue, the glossary and offline mode with no failures. None of this
is a substitute for human review.

Cost guide: drafting 16 units took about 2.2 million model tokens (roughly 140 thousand per unit).
The remaining 58 units would take about 8 million at the same rate. Review what exists before
spending that.

### Next steps, in priority order

1. **Review what exists.** Native Egyptian reviewer for all Arabic; physician in Germany for the
   medical units. Each drafting agent listed its own doubts; collect them per unit first.
2. **Finish the medical module** (med-07 … med-18): write briefs in `content/briefs.json` (the existing
   16 briefs show the level of detail), then run the workflow in `tools/workflows/write-units.js`
   with those unit ids.
3. **A2, then B1, then B2** the same way (12 + 12 + 10 units). C1/C2 last; they are outside the
   licensing requirement.
4. **After each batch:** `node tools/validate-content.mjs`, `node tools/check-german.mjs`,
   `node tools/gen-audio.mjs`, `node tools/build.mjs`, `node tools/test-e2e.mjs`, commit.
5. **Listen to the audio**, especially medical terms and abbreviations; add fixes to
   `tools/tts/lexicon.json`.
6. **Feature gaps found by the research, not yet built:** placement test; two-step feedback (hint
   before the answer); timed FSP simulations (20-minute history, documentation, case presentation);
   per-state exam notes; graded reading and listening texts; error tagging by type (gender, case,
   verb position).
7. **Egyptian Arabic audio:** record native Cairene speakers under a written full-rights agreement.

### Resuming with an AI agent

Tell it: *"Read README.md and docs/CONTENT-GUIDE.md, add briefs for units X…Y to
content/briefs.json, then run tools/workflows/write-units.js for those ids, validate, check German,
generate audio, build, test, commit."* The piper setup commands are at the top of `tools/gen-audio.mjs`.

## Licences

App code: to be chosen by the owner. Vendored: ts-fsrs (MIT), Noto Sans Arabic (SIL OFL 1.1).
Audio: generated with Piper (GPL-3 tool, not shipped) using voices trained on CC0 datasets
(Thorsten-Voice; Kerstin). Content is original to this project; nothing was copied from Goethe/telc
word lists, textbooks or medical reference sites.

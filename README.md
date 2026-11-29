# Dr.German

An offline-first app that teaches **German to native speakers of Egyptian Arabic**, graded on the
CEFR scale (A1 → C2), with a separate **medical German module** for physicians preparing for the
German *Fachsprachprüfung* (FSP) and clinical work.

> This file doubles as the project **checkpoint**: the section [Checkpoint](#checkpoint--what-is-done-and-what-is-not)
> is kept current so that anyone (human or AI) can resume the work from the repository alone.

## The grading scale in one paragraph

The Common European Framework of Reference for Languages (CEFR, Council of Europe 2001; Companion
Volume 2020) has six levels. **A1 is the bottom**, then A2, B1, B2, C1, and **C2 is the top**.
A = basic user, B = independent user, C = proficient user. A physician trained outside the EU needs,
for the German licence to practise (*Approbation*), general German at **B2** plus medical German at
**C1**, proven in the *Fachsprachprüfung* of the regional medical chamber. So the realistic target
for the doctor persona is **A1 → B2 general German, then the medical module**; C1/C2 general German
is beyond what licensing requires.

## Design principles (and the evidence they rest on)

| Principle | What the app does | Basis |
|---|---|---|
| Retrieval practice over re-reading | Every item is recalled, not just shown | Karpicke & Roediger 2008; Dunlosky et al. 2013 |
| Spaced repetition | FSRS scheduler decides when each item returns | Cepeda et al. 2006; Ye, Su & Cao 2022 |
| Explicit, contrastive grammar | Short Arabic explanations that name the Arabic–German difference | Norris & Ortega 2000; Spada & Tomita 2010 |
| L1 glosses for vocabulary | Egyptian Arabic meaning + English bridge term | Laufer & Girsai 2008; Yanagisawa, Webb & Uchihara 2020 |
| Sound first | Audio on every German item, listening and dictation drills | Saito & Plonsky 2019 |
| Productive use | Typed recall, sentence building, shadowing | Swain's output hypothesis; DeKeyser's skill-acquisition theory |
| Register switching (medical) | Technical term ↔ patient term drills, history-taking scripts | FSP assessment criteria of the Landesärztekammern |

These citations are the canonical ones recalled by the author; the verified, fully referenced
research dossier is in `docs/research/` once that work item is complete (see checkpoint).

## Architecture decisions

- **Progressive Web App, no backend, no build step.** Plain HTML/CSS/ES modules. Installable on
  Android, iOS and desktop; works offline through a service worker; progress stays on the device
  (IndexedDB) and can be exported/imported as a file.
- **Content is data.** Each unit is a JSON file under `content/`, validated by `tools/validate-content.mjs`.
  Adding or correcting content never requires touching app code.
- **Trilingual entries**: German, Egyptian Arabic (Arabic script), English. Egyptian doctors are
  trained in English, so the English/Latin term is a reliable anchor and a cross-check on the Arabic.
- **Audio in layers**: pre-rendered clips bundled per unit where available; otherwise the device's
  own German voice (Web Speech API) is used so the app is never silent.
- **Right-to-left UI** in Arabic with German shown left-to-right inside it.

## Honest limits

- Egyptian Arabic has no official spelling and machine-drafted dialect text drifts toward Modern
  Standard Arabic. **All Arabic in this repo is machine-drafted and needs review by a native
  Egyptian speaker** before it is trusted. Medical content additionally needs review by a physician
  who works in German.
- A complete A1→C2 course is thousands of items. The framework is complete; content depth is
  tracked per level in the checkpoint below.

## Checkpoint — what is done and what is not

_Last updated: 2026-11-29 (session 1, restart after usage limit)_

| Area | Status |
|---|---|
| Research dossier (`docs/research/`) | **In progress** — first attempt lost to a usage limit; re-running in consolidated form |
| App shell (PWA, offline, RTL UI) | Not started |
| Spaced-repetition engine | Not started |
| Content schema + validator | Not started |
| A1 content | Not started |
| A2 – C2 content | Not started |
| Medical module content | Not started |
| German audio | Blocked: voice models live on hosts this cloud environment does not allow (huggingface.co) — access requested |
| Egyptian Arabic audio | Not started (no good openly licensed Egyptian TTS confirmed yet) |
| Native-speaker review of Arabic | Not started — needs a human |

### Next steps, in order

1. Finish research dossier.
2. Build app core, test offline in a real browser.
3. Write gold-standard exemplar units (one general, one medical), then fill A1 and the medical core.
4. Audio pipeline.
5. A2 → B2, then C1/C2.

# 09 — Audio: open recordings and text-to-speech for German and Egyptian Arabic

Status: research report, 2026-11-29. Scope: where legally redistributable audio can come from, and how to generate per-item audio (words and sentences) for bundling in the offline app. Includes a hands-on test run in this container.

Evidence tags: **[VERIFIED]** = seen in a search result, page, API response or downloaded file during this run. **[UNVERIFIED-MEMORY]** = from training knowledge, not confirmed this run. "Non-scholarly lead" = Tier 3, never evidence for a pedagogical claim.

Limitation: the web-search budget for this run ran out partway through. Some commercial-API terms (ElevenLabs, Google, Amazon Polly), the Common Voice Arabic figures and the MagicHub corpus could not be checked, and are tagged as unverified below.

---

## 1. Executive summary

1. **German, primary choice: pre-generate audio at build time with Piper (VITS), using CC0-data voices.** Use `de_DE-thorsten-high/medium` and `de_DE-kerstin-medium`, plus `thorsten_emotional` for variety. All three voice datasets are CC0 according to their primary MODEL_CARD files [PIPER-CARDS]. On this 4-vCPU Xeon, piper-tts 1.8.0 synthesised German sentences at a **real-time factor (RTF) of 0.027 to 0.039**, about 30 times faster than real time. 10,000 words plus 10,000 sentences take roughly 30 to 40 CPU-minutes.
2. **The licence risk sits in the voices and in what you embed, not in the audio.** Piper moved from rhasspy/piper (MIT, archived) to OHF-Voice/piper1-gpl (GPL-3.0-or-later). The package metadata confirms this. Even the old MIT Piper linked eSpeak NG, which is GPL-3.0. Pre-generated audio files are program output, and the GPL generally does not cover output [UNVERIFIED-MEMORY: GNU GPL FAQ]. Do **not** embed the Piper engine in the app unless the app is GPL-compatible.
3. **Avoid these for redistributable German audio:**
   - Piper `pavoque` (CC BY-NC-SA 4.0)
   - MMS-TTS `deu` (CC-BY-NC-4.0)
   - F5-TTS and its German fine-tune (CC-BY-NC-4.0)
   - XTTS-v2 (Coqui Public Model Licence: non-commercial only, outputs included) [VERIFIED].
   Official Kokoro-82M has **no German voice** (VOICES.md lists only en-US, en-GB, ja, zh, es, fr, hi, it, pt-BR) [VERIFIED]. A community `Thorsten-Voice/Kokoro` fine-tune under Apache-2.0 (July 2026) is worth a quality bake-off.
4. **Human German recordings that can be reused:**
   - **Lingua Libre:** 26,364 German files (Commons category count) [VERIFIED].
   - **Tatoeba:** 32,940 German sentence recordings, of which only 5,334 are CC BY 4.0, 11,262 are CC BY-NC 4.0, and **16,344 have no licence and may not be reused outside Tatoeba** [VERIFIED, computed from the export].
   - **Common Voice German Scripted Speech 25.0:** CC0, 1,388.85 validated hours from 20,466 speakers, now distributed only via the Mozilla Data Collective [VERIFIED].
5. **Egyptian Arabic has no clean, open, dialect-authentic TTS.**
   - `facebook/mms-tts-arz` does not exist; the HF API returns not-found [VERIFIED].
   - Piper's Arabic voices are `ar_JO-kareem` (dataset licence "See URL") and `ar_JO-clartts`, which reads Classical Arabic with full case endings [VERIFIED]. Neither is Egyptian.
   - The XTTS-based EGTTS model inherits the CPML licence (non-commercial) [VERIFIED].
   - NileTTS (EACL/AbjadNLP 2026) is synthetic data generated with NotebookLM [VERIFIED].
   - Chatterbox-based Egyptian fine-tunes are MIT-licensed but do not disclose their training data [VERIFIED].

   **Recommendation: record the Egyptian Arabic support audio with paid native Egyptian speakers under a written CC0 or full-rights agreement.** Fallback: a paid-tier commercial voice (Azure `ar-EG-SalmaNeural` or `ar-EG-ShakirNeural`), after a legal review of the Product Terms.
6. **Pedagogy.**
   - L2 (German) audio is essential.
   - Modern TTS is about as comprehensible as a human voice, but is rated less natural (Bione & Cardoso 2020, n = 29) [BIONE2020].
   - Mobile TTS supported gains in French liaison (Liakin et al. 2017) [LIAKIN2017].
   - Several voices help, because high-variability phonetic training has meta-analytic support [THOMSON2018; UCHIHARA2024; UCHIHARA2025].
   - No peer-reviewed evidence was found in this run on whether **L1** audio helps. Hands-free lessons and low-literacy access are plausible use cases, not established ones.
7. **Encoding.** Normalise loudness to about −16 LUFS integrated with a −1.5 dBTP ceiling, using ffmpeg two-pass `loudnorm`. Then encode mono 24 kHz in one of two ways:
   - **Opus 24 kbps** (measured 3.1 KB/s). WebM or CAF containers are needed for Safari reliability.
   - **MP3 32 kbps** (measured 4.2 KB/s) as a universal fallback.

   Estimated size for 10k words plus 10k sentences: **about 140 MB as Opus or 190 MB as MP3**.

---

## 2. Findings by sub-question

### (a) Open German speech recordings

| Source | Size (as verified) | Licence | Use in app |
|---|---|---|---|
| Mozilla Common Voice German, Scripted Speech 25.0 (released 2026-03-24) | 1,015,951 clips; 1,485.74 h recorded, 1,388.85 h validated; 20,466 speakers | CC0-1.0 | Possible source of sentence audio where the text matches. Quality varies, so curate by vote count and listen. Since October 2025 it is distributed **only through the Mozilla Data Collective**; the HF copies are deprecated. [CV-MDC] [CV-HF-NOTICE] [ARDILA2020] |
| Thorsten-Voice (neutral 2021.02; 2022.10 on Zenodo; emotional set on OpenSLR 110) | 2021.02: more than 23 h, 22,668 phrases, one male speaker, 22.05 kHz | CC0 (Zenodo record). One third-party docs page claims 2022.10 is tagged CC BY 4.0; check before use. | Training data behind the Piper thorsten voices. [THORSTEN-ZENODO] |
| HUI-Audio-Corpus-German | 326 h, 44.1 kHz, 122 speakers | CC0 per Table 1 of the paper; the iisys hosting page was not reached | High-quality LibriVox-derived material for TTS training, not lesson audio. [PUCHTLER2021] |
| M-AILABS German | about 237 h; five main speakers (19, 24, 29, 40 and 68 h) | "BSD" per the HUI paper's comparison table; the caito.de primary page was not reached | Source of the Piper eva_k, karlsson and ramona voices. Get the primary licence text before relying on them. [PUCHTLER2021] |
| Multilingual LibriSpeech (MLS) German | HF dataset card licence cc-by-4.0 [VERIFIED]. The German hour count (about 1,966 h) is [UNVERIFIED-MEMORY]. | CC BY 4.0 | Read audiobooks. Source of the Piper `mls` voice (236 speakers). [PRATAP2020] |
| Tatoeba audio (export `sentences_with_audio.csv`, downloaded 2026-11-29) | 1,241,049 recordings across all languages. German: 32,940 (top contributors: mramosch 6,883; Oblomov 6,434; driini 5,876; gretelen 4,736; MisterTrouser 3,557) | Per recording: CC BY 4.0 = 5,334; CC BY-NC 4.0 = 11,262; **empty = 16,344, which "you may not reuse outside the Tatoeba project"** (downloads page) | Use only the CC BY items, with attribution to each recorder's attribution URL. The NC items need a policy decision. [TATOEBA-DL] |
| Lingua Libre (via Wikimedia Commons) | Category "Lingua Libre pronunciation-deu": **26,364 files**. Project-wide: more than 1.4 million recordings in more than 315 languages. | Per file; the default is CC BY-SA 4.0 [UNVERIFIED-MEMORY]. Read each file's licence from `extmetadata`. | The best human source for single-word audio. Query with the MediaWiki API: `action=query&list=categorymembers&cmtitle=Category:Lingua_Libre_pronunciation-deu`, then `prop=imageinfo&iiprop=url|extmetadata`. Commons rate-limits anonymous clients hard; this run got HTTP 429 more than once. Send a descriptive User-Agent and throttle. [LL-COMMONS] [LL-META] |
| Wiktionary audio via kaikki.org | Not counted this run | kaikki's wiktextract JSONL lists `sounds[].ogg_url`/`mp3_url` pointing to Commons files. Each file keeps its own Commons licence (mostly CC BY-SA or CC BY) [UNVERIFIED-MEMORY]. | Useful way to map lemmas to Commons files. Licence and attribution still have to be pulled per file from Commons. |

The general Commons category "German pronunciation" holds only 306 files directly, with 15 subcategories [VERIFIED]. Most German word audio sits in the Lingua Libre and "De-…" file sets.

### (b) German TTS that runs offline on CPU

**The Piper engine (tested).**
- `pip install piper-tts` installed **version 1.8.0**.
- Metadata: `License: GPL-3.0-or-later`, `Home-page: http://github.com/OHF-voice/piper1-gpl`, `Author: The Home Assistant Authors`. Dependencies: `onnxruntime` (1.32.0 installed) and `pathvalidate`.
- Console entry point: `piper`. Modules: `python -m piper` and `python -m piper.download_voices`.
- The wheel bundles `piper/espeak-ng-data/*` (eSpeak NG phonemiser, GPL-3.0).
- Inline phonemes are supported with `[[ … ]]` blocks, which matters for medical lexicon overrides; this was confirmed in `piper/voice.py`.
- The old rhasspy/piper repo was archived on 2025-10-06 under MIT. This comes from a third-party search snippet, so it is a non-scholarly lead.

[PIPER-PYPI] [PIPER-GPL]

**Piper German voices** (from `voices.json` and each voice's `MODEL_CARD` on huggingface.co/rhasspy/piper-voices, fetched this run):

| Voice | Quality / sample rate | Speakers | Dataset licence (MODEL_CARD) | Verdict |
|---|---|---|---|---|
| de_DE-thorsten-high | high, 22.05 kHz, 113.9 MB onnx | 1 male | CC0 (fine-tuned from en_US lessac, whose Blizzard-derived licence is debated; see rhasspy discussion #271, a non-scholarly lead) | **Primary** |
| de_DE-thorsten-medium | medium, 22.05 kHz, 63.2 MB | 1 male | CC0 (fine-tuned from CC0 nl_BE "rdh" base: clean lineage) | **Primary (cleanest lineage)** |
| de_DE-thorsten_emotional-medium | medium | 8 emotions | CC0 | Dialogue variety |
| de_DE-kerstin-low/medium | medium, 22.05 kHz | 1 female | CC0 (OHF-Voice/voice-datasets; base hifi_tts_92) | **Primary female** |
| de_DE-eva_k-x_low | x_low, 16 kHz | 1 female | M-AILABS ("See URL") | Low quality; avoid |
| de_DE-karlsson-low, ramona-low | low, 16 kHz | 1 each | M-AILABS ("See URL") | Fallback only |
| de_DE-pavoque-low | low, 16 kHz | 1 | **CC BY-NC-SA 4.0** | **Avoid** |
| de_DE-mls-medium | medium, 22.05 kHz, 77 MB | 236 | CC BY 4.0 (OpenSLR 94) | Multi-talker variability (needs attribution) |

Arabic Piper voices in the same index: `ar_JO-kareem-low/medium` (dataset github.com/AliMokhammad/arabicttstrain, licence "See URL") and `ar_JO-clartts-medium` (ClArTTS, CC BY 4.0, "Classical Arabic audiobook … full case endings"). **No Egyptian Piper voice exists.** [PIPER-CARDS]

**Other engines:**
- **Coqui TTS:** maintained fork `coqui-tts` 0.28.0, code MPL-2.0 [VERIFIED PyPI]. Model licences vary.
- **XTTS-v2:** CPML 1.0, "allows only non-commercial use of a machine learning model and its outputs" [VERIFIED LICENSE.txt]. Coqui the company shut down in early 2024, so no commercial licence can be bought [UNVERIFIED-MEMORY]. **Avoid** for shipped audio. [CASANOVA2024]
- **MMS-TTS** (`facebook/mms-tts-deu`, `mms-tts-ara`): CC-BY-NC-4.0 [VERIFIED HF API]. VITS models trained largely on religious readings [PRATAP2023]. **Avoid.**
- **Chatterbox** (ResembleAI): MIT, about 0.5B parameters. Multilingual V3 covers 23+ languages including `ar` and `de`. **Every output carries a Perth neural watermark** that survives MP3 compression [VERIFIED README]. Practical only on a GPU [UNVERIFIED-MEMORY; not tested on CPU here]. Usable licence-wise; the watermark is harmless for learners.
- **F5-TTS:** code MIT [VERIFIED PyPI]. Weights CC-BY-NC-4.0 (trained on Emilia); `aihpi/F5-TTS-German` is also CC-BY-NC-4.0 [VERIFIED HF API]. **Avoid.** [CHEN2025]
- **Kokoro-82M:** Apache-2.0, no official German [VERIFIED]. `Thorsten-Voice/Kokoro` is a German Apache-2.0 fine-tune on CC0 Thorsten data [VERIFIED card]. Candidate for a listening bake-off against Piper.
- **Orpheus** (`canopylabs/orpheus-3b-0.1-ft`): Apache-2.0 card, but the base is Llama-3.2-3B, so the Llama licence applies. Gated, 3B parameters, too heavy for a CPU batch job. Not recommended.
- **eSpeak NG:** GPL-3.0, formant synthesis, robotic. Tested via the PyPI wheel `espeakng-loader` 0.2.4, which bundles `libespeak-ng.so.1.52.0` plus `de_dict` and `ar_dict`. It synthesised the test sentence at RTF below 0.002. Use only for an emergency fallback or a phoneme preview.
- **SVOX Pico:** supports de-DE, no Arabic [UNVERIFIED-MEMORY]. Not testable here (see the hands-on section).

**Medical-term pronunciation (tested, Piper espeak-ng `de` phonemiser):**

| Input | Piper phonemes | Expected | Verdict |
|---|---|---|---|
| EKG | `ˈɛkk` | eː-kaː-geː | **Wrong** |
| 3x tgl. | "drei iks te ge el" | "dreimal täglich" | **Wrong** |
| Tbl. | "te be el" | "Tablette(n)" | **Wrong** |
| Cholezystitis | `kˈoːleːtsˌʏstiːtˌɪs` | stress on -ti- | Wrong stress |
| Appendizitis | `ˈapəndˌiːtsiːtˌɪs` | stress on -ti- | Wrong stress |
| Dyspnoe | `dˈʏspnoːə` | dʏsˈpnoːə | Wrong stress |
| Myokardinfarkt | `mˈyːoːk…` | stress on -kard- | Wrong stress |
| CRP | correct spelled letters | | Acceptable |
| s.c. | correct spelled letters | | Acceptable |
| i.v. | correct spelled letters | | Acceptable |
| Hämoglobin | | | Acceptable |
| Approbation | | | Acceptable |
| Arteria carotis communis | approximate | | Acceptable |

A text normaliser plus an IPA override lexicon is mandatory for the medical module.

### (c) Egyptian Arabic audio

**Corpora.** All are usable for training or research. **None** is suitable for redistributing as lesson audio.

- **CALLHOME Egyptian Arabic Speech** (LDC97S45), **CALLFRIEND Egyptian Arabic 2nd ed.** (LDC2019S04, about 25 h) and **BOLT CTS CALLFRIEND/CALLHOME Egyptian Arabic Audio** (LDC2025S09, October 2025, 116.32 h): LDC user agreement, no redistribution [VERIFIED via search result summaries].
- **MGB-3:** about 16 h of Egyptian YouTube speech from 80 programmes, each transcribed by four transcribers. Built for an ASR challenge; the audio is YouTube-sourced [ALI2017].
- **MASC:** 1,000 h at 16 kHz from more than 700 YouTube channels, multi-dialect, with a dialect field per clip. Licence conflict: the HF mirror YAML says CC-BY-NC-4.0, while prose sources say "CC 4.0" [ALFETYANI2023].
- **ArzEn-ST** (code-switched Egyptian Arabic–English speech translation) [HAMED2022]. The licence was not checked.
- **NileTTS** (`KickItLikeShika/NileTTS-dataset`, Apache-2.0 per the HF API): 38 h, two speakers, medical, sales and general domains, 24 kHz. It is **synthetic**: the text was written by an LLM and the speech generated with NotebookLM. Google's terms may restrict this use, and the voices are not real Egyptian speakers [KHAMIS2026].
- **ClArTTS:** Classical Arabic, CC BY 4.0. Not Egyptian.
- **MagicHub Egyptian conversational corpus:** not found in this run; licence unverified.
- **Common Voice Arabic:** prompts are predominantly MSA [UNVERIFIED-MEMORY; not checked].

**Small open recordings:**
- Tatoeba `arz`: only **3** recordings, all unlicensed (not reusable). Tatoeba `ara`: 483, all from one contributor, all unlicensed. The text side has 1,603 `arz` sentences [VERIFIED, computed from the export].
- Lingua Libre `arz`: **995 files** [VERIFIED]. The sampled titles are family names ("آل حجي", "آل عطيف"), so they are of little lexical value. Lingua Libre `ara`: 13,803 files.

**Egyptian TTS options** (HF API licence fields, checked 2026-11-29):

| Model | Base | Licence | Problem |
|---|---|---|---|
| OmarSamir/EGTTS-V0.1 | XTTS-v2 | `coqui-public-model-license` | Non-commercial; outputs restricted |
| KickItLikeShika/NileTTS-XTTS | XTTS-v2 | card says Apache-2.0 | **Licence conflict**: an XTTS-v2 derivative cannot relicense the CPML base; the training data is NotebookLM output |
| NAMAA-Space/NAMAA-Egyptian-TTS (2026-03) | Chatterbox | MIT | Training data undisclosed; the card itself warns that "ق" may be mispronounced |
| oddadmix/chatterbox-egyptian-v0 (2026-04) | Chatterbox | MIT | Training data undisclosed; voice-cloning risk |
| masterofaudio2077/Nabra-82M-Egyptian (2026-10) | Kokoro-style | Apache-2.0 | Unknown provenance and quality |
| ehabnegm/lahgtna-omnivoice-egyptian-v3 (2026-06) | OmniVoice | Apache-2.0 | Unknown provenance |
| MAdel121/f5-tts-egyptian-arabic, Trelis/egyptian-arabic-tts-research | F5 / VoxCPM2 | CC-BY-NC-4.0 | Avoid |

**Commercial voices:**
- **Azure** offers Egyptian-locale neural voices (`ar-EG-SalmaNeural`, `ar-EG-ShakirNeural`) [UNVERIFIED-MEMORY for the voice list]. Microsoft Q&A answers quote the Product Terms as granting output-use rights, including commercial use, to **paid-tier** customers, with disclosure requirements and a ban on using outputs to train competing TTS. The free tier is disputed. These answers are a non-scholarly lead: confirm against the Product Terms [AZURE-QA].
- **Google Cloud TTS** offers only `ar-XA` (MSA-like) and **Amazon Polly** offers Zeina (MSA) and Hala/Zayd (ar-AE Gulf) [UNVERIFIED-MEMORY]. Neither is Egyptian.
- **ElevenLabs** terms were not verified.

**Dialect authenticity, honestly assessed.**
- Egyptian Arabic has no standard orthography. MGB-3 needed four transcribers per programme for exactly this reason [ALI2017].
- TTS front ends that expect MSA spelling or diacritics will push output toward MSA or Levantine.
- Of the open options, only native recordings or a commercial ar-EG voice will reliably produce Cairene /ʔ/ for ق, /g/ for ج, and Egyptian prosody.
- Every synthetic Egyptian output should pass an Egyptian native-speaker QA check before shipping.

### (d) Pedagogy: L1 versus L2 audio, and synthetic versus human voices

- **L2 audio is essential.** Listening and pronunciation cannot be learned from text, which is uncontroversial.
- **TTS as L2 input.**
  - Bione & Cardoso (2020, *LLT*): 29 Brazilian EFL learners. Comprehensibility ratings were similar for TTS and human voices, but **naturalness was lower** for TTS. Comprehension, dictation and aural identification scores were similar [BIONE2020].
  - Earlier comparisons: Cardoso, Smith & Garcia Fuentes (2015) and Grimshaw, Bione & Cardoso (2018) [CARDOSO2015; GRIMSHAW2018].
  - Liakin, Cardoso & Liakina (2017, *CALL* 30(3–4)): three groups learning L2 French liaison over two months, pretest–posttest design. Mobile TTS practice supported liaison gains [LIAKIN2017]. Effect sizes were not retrieved.
  - **Caveats.** These are small studies with English or French targets, built on older concatenative or neural voices. No meta-analysis of TTS as input was found. Evidence for German is absent. Strength: weak to moderate, consistent in direction.
- **Multiple voices.** The high-variability phonetic training (HVPT) literature supports exposure to multiple talkers for perceptual learning [THOMSON2018]. Uchihara, Karas & Thomson have published meta-analyses on whether perceptual HVPT improves L2 production (2024) and on HVPT for perception (2025) [UCHIHARA2024; UCHIHARA2025]; their pooled effects were not retrieved this run. This argues for 2 to 4 distinct German voices rather than one, and the CC0 Piper voices plus human clips make that affordable.
- **Pronunciation feedback.** ASR-based pronunciation training shows g = 0.69 (15 studies, 38 effect sizes) [NGO2023]. CAPT review: [AMRATE2024]. This concerns speech recognition, not TTS, so it does not support TTS directly.
- **L1 (Egyptian Arabic) audio.** No peer-reviewed study was found in this run that tests L1-support audio in L2 apps. Plausible use cases:
  - hands-free audio lessons with Egyptian Arabic instructions and German targets;
  - accessibility for learners with low Arabic literacy (Egyptian Arabic is mostly spoken, and the secondary persona may read it poorly);
  - pronouncing Arabic glosses for words without a standard spelling.

  Classification: **plausible, not established.** Priority: lower than German audio. Keep the L1 audio volume small (instructions, gloss words, about 1 to 3k items).

### (e) Engineering

- **Sample rate.** Piper outputs 22.05 kHz (16 kHz for x_low and low voices). Resample to **24 kHz mono**, which Opus handles natively, using `aresample`. Wideband speech needs no more.
- **Loudness.**
  - EBU R128 targets −23 LUFS for broadcast. For mobile and streaming speech, around −16 LUFS is the common practice, with a true-peak ceiling of −1 dBTP or lower [UNVERIFIED-MEMORY: AES TD1004]. This matters because learners will play clips on phone speakers.
  - Measured: the raw eSpeak clip was −20.7 LUFS with −0.03 dBTP (clipping risk). After two-pass `loudnorm` it was −16.6 LUFS.
  - Normalise words and sentences to the same target so that loudness does not jump between items.
  - Add 100 to 150 ms of silence padding before and after each clip.
- **Codec support.**
  - MP3: universal.
  - AAC in .m4a: universal.
  - Opus in WebM: Chrome, Firefox and Edge. Safari's WebM Opus support was inconsistent until about Safari 17.4.
  - **Ogg Opus is still unreliable in Safari 18.4** (non-scholarly lead).
  - **Opus in CAF** has worked on iOS 11+ for constant bit-rate streams [CANIUSE-OPUS / WebKit bugs; non-scholarly leads].
  - Recommendation: either MP3 32 kbps for everything (simplest), or Opus 24 kbps in WebM with a CAF variant for iOS, selected by `canPlayType`. Test on real iOS hardware either way.
  - Native Capacitor or React Native players avoid the browser codec matrix (AVPlayer and ExoPlayer).
- **Measured sizes** for the 3.15 s Piper sentence after normalisation:

  | Format | Size | Data rate |
  |---|---|---|
  | WAV 24 kHz | 151 KB | |
  | MP3 32k | 13.1 KB | 4.2 KB/s |
  | Opus 24k (Ogg) | 9.9 KB | 3.1 KB/s |
  | Opus 24k (CAF) | 9.8 KB | |
  | Opus 16k | 6.9 KB | 2.2 KB/s |
  | AAC 32k m4a (ffmpeg native encoder) | 14.2 KB | |

- **Size estimate.** Assumptions: words average 1.2 s including padding, sentences 3.5 s.
  - 10k words × 1.2 s = 12,000 s; 10k sentences × 3.5 s = 35,000 s; total ≈ 47,000 s (13 h).
  - Opus 24k: **about 147 MB**. Opus 16k: **about 103 MB**. MP3 32k: **about 197 MB**.
  - Add about 5 to 10 MB for 2k Egyptian Arabic items.
  - Ship per-level packs (A1, A2, …, Medical) as downloadable bundles that are then cached offline.
- **Medical lexicon handling.**
  1. Expand abbreviations from a curated table: `EKG`→"E-K-G", `tgl.`→"täglich", `3x`→"dreimal", `Tbl.`→"Tablette", `i.v.`→"intravenös" (or spelled out, depending on the teaching goal), `z. B.`→"zum Beispiel".
  2. Override wrongly stressed Latin and Greek terms (-itis, -oe, compounds) with IPA in Piper `[[ ]]` blocks.
  3. Maintain the lexicon as a reviewed TSV (term, normalised text, IPA, reviewer, date). A German-speaking physician should review it.
  4. Regenerate the affected clips whenever the lexicon changes, keyed by a hash of text, voice, lexicon version and engine version.

---

## 3. Hands-on test (commands and results)

All work was done in `/tmp/claude-0/-home-user-Dr-German/ef8c2cb0-4c4f-5e7e-a335-daafbac129b5/scratchpad/audio-test`, inside a Python 3.13 venv.

1. **Installing Piper.** `pip install piper-tts` gave piper-tts **1.8.0** (GPL-3.0-or-later, OHF-voice/piper1-gpl) with onnxruntime 1.32.0. Entry points: `piper`, `python -m piper.download_voices`.
2. **Downloading a voice.**
   - `python -m piper.download_voices de_DE-thorsten-medium` **failed**: `Tunnel connection failed: 403 Forbidden`.
   - Hosts contacted:
     - `huggingface.co`: **allowed**. `voices.json` (262 KB), `*.onnx.json` and `MODEL_CARD` all downloaded.
     - `huggingface.co` answers `.onnx` requests with a 302 redirect to **`us.aws.cdn.hf.co`** (Xet bridge): **blocked (403)**.
     - `cas-bridge.xethub.hf.co` and `cdn-lfs.hf.co`: also **blocked**.
   - Workaround that worked: the k2-fsa sherpa-onnx mirror on GitHub Releases.
     ```
     curl -L -o th.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-de_DE-thorsten-medium.tar.bz2
     ```
     This goes through **`github.com` → `release-assets.githubusercontent.com`, both allowed**. Result: 67.2 MB archive, 79 MB unpacked, onnx SHA-256 `2d98b40b…5be5e0`. The bundled MODEL_CARD is identical to the HF one (CC0). The hash could not be compared with HF's copy because the HF CDN is blocked; do so before production.
3. **Synthesis.**
   - CLI: `echo "Guten Morgen, ich bin Doktor Hassan. Was führt Sie zu uns?" | python -I -m piper -m de_DE-thorsten-medium.onnx -f de_piper.wav` produced 3.15 s at 22.05 kHz. Wall time including model load: 0.60 s.
   - Python API (`PiperVoice.load` then `synthesize_wav`, 8 runs over 4 sentences including medical ones): **RTF 0.027 to 0.039** on 4 vCPUs (Intel Xeon 2.10 GHz).
   - Umlauts were handled; `führt` came out correctly.
4. **Encoding** with ffmpeg 6.1.1 (libmp3lame, libopus and the native aac encoder all available). Sizes are in §2(e).
5. **Packages that bundle voices.**
   - **No PyPI or npm package was found that bundles a German or Arabic *neural* voice.**
   - `npm view`/`npm pack`: `piper-tts-web` 1.1.2 (MIT, 160 MB unpacked) contains only the ONNX runtime, WASM and phonemizer data. `@mintplex-labs/piper-tts-web` 1.0.5 and `@diffusionstudio/piper-wasm` 1.0.0 are both MIT. `kokoro-js` 1.2.1 is Apache-2.0. `sherpa-onnx-node` 2.0.3 is Apache-2.0. All of them fetch models at runtime from HF or GitHub.
   - `mespeak` 2.0.2 (GPL) and `espeak-ng` 1.0.2 (GPL-3.0, 18.7 MB) bundle **eSpeak** voices only.
   - PyPI: `espeakng-loader` 0.2.4 bundles eSpeak NG 1.52.0 with `de` and `ar` data; German and Arabic synthesis worked offline.
   - `kokoro-onnx` 0.6.1, `sherpa-onnx` 2.0.3, `chatterbox-tts` 0.1.7 (MIT), `f5-tts` 1.2.0 (code MIT) and `coqui-tts` 0.28.0 (MPL-2.0) all download weights separately.
6. **Distro TTS.** `apt-cache policy espeak-ng libttspico-utils` printed nothing because `/var/lib/apt/lists` is empty (no `apt update` has run). The fallback status could not be determined. Use the `espeakng-loader` wheel instead.

**Hosts that need to be allowed for each model source:**

| Source | Hosts |
|---|---|
| HF models | `huggingface.co` plus `us.aws.cdn.hf.co` (and possibly `cas-bridge.xethub.hf.co`, `cdn-lfs.hf.co`) |
| GitHub release mirrors | `github.com`, `release-assets.githubusercontent.com` (already work) |
| Tatoeba | `downloads.tatoeba.org`, `audio.tatoeba.org` (audio files, untested) |
| Commons / Lingua Libre | `commons.wikimedia.org`, `upload.wikimedia.org` (media, untested) |
| Common Voice | `datacollective.mozillafoundation.org` (sign-in required) |
| Already reachable | `pypi.org`, `registry.npmjs.org` |

---

## 4. Implications for the app design (ranked recommendations)

**German audio**
1. **Primary: human audio where it exists and is licence-clean**, with TTS everywhere else.
   - Words: Lingua Libre or Commons, CC BY or CC BY-SA, with per-file attribution stored.
   - Sentences: Tatoeba CC BY 4.0 and Common Voice CC0 clips whose text exactly matches app sentences, after manual QA.
2. **TTS: Piper, pre-generated at build time**, with thorsten-medium (male), kerstin-medium (female), thorsten-high and thorsten_emotional. Never ship the Piper engine inside a non-GPL app.
   - Also produce a slow variant (`--length-scale 1.3`) for A1 and A2 items.
   - Run a blind listening bake-off of Piper against Thorsten-Voice/Kokoro (Apache-2.0) with 5 to 10 German raters, MOS 1 to 5.
3. **Medical module:** commission recordings of about 1 to 2k key phrases, such as anamnesis questions and Arztbrief phrases, from a native German clinician under CC0 or full rights. TTS with the lexicon covers the rest.
4. **Avoid:**
   - pavoque, MMS-TTS, F5-TTS and its German fine-tunes, XTTS-v2 and its derivatives (all NC);
   - Tatoeba clips with an empty licence field;
   - Common Voice clips used without QA;
   - eSpeak output except as a last resort.

**Egyptian Arabic audio**
1. **Primary:** a native Cairene speaker, or one male and one female, recording about 1 to 3k support items under a written CC0 or work-for-hire agreement. Store the dialect spelling convention used (see report 06).
2. **Fallback:** Azure `ar-EG` neural voices, paid tier only, after a legal review of the Product Terms, with a synthetic-voice disclosure in the app credits. Second fallback: MIT Chatterbox Egyptian fine-tunes (NAMAA, oddadmix), only after native QA and with the provenance risk documented.
3. **Avoid:**
   - Piper `ar_JO-*` (not Egyptian; clartts is Classical Arabic);
   - MMS `ara` (NC licence, MSA Bible register);
   - EGTTS and NileTTS-XTTS (CPML lineage);
   - F5 and VoxCPM Egyptian models (NC).

**Licence table (for the credits screen)**

| Asset | Licence | Obligations |
|---|---|---|
| Piper engine 1.8.0 | GPL-3.0-or-later | Build-time tool only; output not covered [UNVERIFIED-MEMORY GPL FAQ] |
| Thorsten / Kerstin data and voices | CC0 data; voice repo README states MIT | Credit as courtesy |
| Piper `mls` voice | CC BY 4.0 data | Attribution |
| Common Voice German | CC0 | No attempt to re-identify speakers (MDC terms) [UNVERIFIED-MEMORY] |
| Tatoeba audio | CC BY 4.0 / CC BY-NC 4.0 / none | Per-clip attribution URL; drop "none" |
| Lingua Libre / Commons | per file, typically CC BY-SA 4.0 | Attribution and share-alike for the audio files |
| Chatterbox | MIT, watermarked output | Keep the notice |
| Azure ar-EG | Microsoft Product Terms (paid tier) | Disclosure; no TTS training |

**Pipeline (step by step)**
1. Export items from the content database as `id, lang, text, voice, speed, lexicon_version`.
2. Normalise text by expanding abbreviations from `lexicon_de_med.tsv` and injecting `[[IPA]]` overrides.
3. Synthesise:
   ```
   python -m piper -m de_DE-thorsten-medium.onnx -i items.txt -d out/ --length-scale 1.0
   ```
   Or call the Python API in a loop, with the hash of text, voice, lexicon version and engine version as the filename.
4. Trim and pad:
   ```
   ffmpeg -i in.wav -af "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,adelay=120,apad=pad_dur=0.15" t.wav
   ```
5. Run two-pass loudness normalisation:
   ```
   ffmpeg -i t.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null -
   ffmpeg -i t.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=…:measured_TP=…:measured_LRA=…:measured_thresh=…:offset=…:linear=true,aresample=24000" -ac 1 n.wav
   ```
6. Encode to one or both formats:
   ```
   ffmpeg -i n.wav -c:a libopus -b:a 24k -application voip x.webm
   ffmpeg -i n.wav -c:a libopus -b:a 24k -f caf x.caf
   ffmpeg -i n.wav -c:a libmp3lame -b:a 32k x.mp3
   ```
7. Run QA:
   - automatic ASR back-transcription (Whisper) to flag cases where the WER is above 0 for words or above 15% for sentences;
   - EBU R128 check with `ffmpeg -af ebur128`;
   - a human spot-check of 5% of clips plus 100% of medical clips.
8. Write `audio_manifest.json` with id, file, duration, LUFS, source, licence, attribution and checksum. Pack per level.

---

## 5. Open questions and risks

- **Lineage of thorsten-high and kerstin.** They were fine-tuned from lessac and hifi_tts bases whose licences are debated (rhasspy discussion #271). `thorsten-medium` uses a CC0 base and is the safest choice.
- **NC clips.** Does the app's business model count as "non-commercial"? This decides whether the 11,262 Tatoeba CC BY-NC German clips can be used. Get legal advice.
- **Azure and other commercial terms.** Azure's ar-EG output rights, and the ElevenLabs, Google and Polly terms, were not verified against primary terms this run.
- **Egyptian Chatterbox fine-tunes.** The training data of the MIT models is undisclosed, so there is copyright and consent risk. Their dialect quality is unmeasured.
- **Licences not yet confirmed from primary sources.** The MASC licence (CC BY vs CC BY-NC) and the M-AILABS licence text are unresolved. The Lingua Libre default licence and the German MLS hours were not confirmed.
- **Safari codec behaviour.** It changes between releases, so it must be tested on devices.
- **Effect sizes.** The effect sizes for the HVPT meta-analyses and for Liakin et al. (2017) were not retrieved. No study on synthetic voices for German L2 or for Arabic-L1 learners was found.
- **Container network.** The HF Xet CDN (`us.aws.cdn.hf.co`) must be allowlisted if models are to be fetched from HF directly.

---

## 6. References

Scholarly (Tier 1)
- [ALFETYANI2023] Al-Fetyani, M., Al-Barham, M., Abandah, G., et al. (2023). MASC: Massive Arabic Speech Corpus. *IEEE SLT 2023*. https://doi.org/10.1109/SLT54892.2023.10022652 [VERIFIED]
- [ALI2017] Ali, A., Vogel, S., & Renals, S. (2017). Speech recognition challenge in the wild: Arabic MGB-3. *IEEE ASRU 2017*. https://doi.org/10.1109/ASRU.2017.8268952 [VERIFIED]
- [AMRATE2024] Amrate, M., & Tsai, P.-H. (2024). Computer-assisted pronunciation training: A systematic review. *ReCALL*. https://doi.org/10.1017/S0958344024000181 [VERIFIED]
- [ARDILA2020] Ardila, R., Branson, M., Davis, K., et al. (2020). Common Voice: A massively-multilingual speech corpus. *LREC 2020*; arXiv:1912.06670. https://doi.org/10.48550/arXiv.1912.06670 [VERIFIED]
- [BIONE2020] Bione, T., & Cardoso, W. (2020). Synthetic voices in the foreign language context. *Language Learning & Technology*, 24(1). https://doi.org/10.64152/10125/44715 [VERIFIED]
- [CARDOSO2015] Cardoso, W., Smith, G., & Garcia Fuentes, C. (2015). Evaluating text-to-speech synthesizers. *Critical CALL – EUROCALL 2015*, Research-publishing.net. https://doi.org/10.14705/rpnet.2015.000318 [VERIFIED]
- [CASANOVA2024] Casanova, E., Davis, K., Gölge, E., Göknar, G., et al. (2024). XTTS: A massively multilingual zero-shot text-to-speech model. *Interspeech 2024*. https://doi.org/10.21437/Interspeech.2024-2016 [VERIFIED]
- [CHEN2025] Chen, Y., Niu, Z., Ma, Z., et al. (2025). F5-TTS: A fairytaler that fakes fluent and faithful speech with flow matching. *ACL 2025*. https://doi.org/10.18653/v1/2025.acl-long.313 [VERIFIED]
- [GRIMSHAW2018] Grimshaw, J., Bione, T., & Cardoso, W. (2018). Who's got talent? Comparing TTS systems for comprehensibility, naturalness, and intelligibility. *Future-proof CALL – EUROCALL 2018*. https://doi.org/10.14705/rpnet.2018.26.817 [VERIFIED]
- [HAMED2022] Hamed, I., Habash, N., Abdennadher, S., & Vu, N. T. (2022). ArzEn-ST: A three-way speech translation corpus for code-switched Egyptian Arabic–English. *WANLP 2022*. https://doi.org/10.18653/v1/2022.wanlp-1.12 [VERIFIED]
- [KHAMIS2026] Khamis, A. K., & Ali, H. (2026). LLM-to-Speech: A synthetic data pipeline for training dialectal text-to-speech models (NileTTS). *AbjadNLP 2026 / EACL 2026*; arXiv:2602.15675. https://aclanthology.org/2026.abjadnlp-1.6 [VERIFIED]
- [KIM2021] Kim, J., Kong, J., & Son, J. (2021). Conditional variational autoencoder with adversarial learning for end-to-end text-to-speech (VITS; Piper's architecture). *ICML 2021*. https://doi.org/10.48550/arXiv.2106.06103 [VERIFIED]
- [LIAKIN2017] Liakin, D., Cardoso, W., & Liakina, N. (2017). The pedagogical use of mobile speech synthesis (TTS): Focus on French liaison. *Computer Assisted Language Learning*, 30(3–4). https://doi.org/10.1080/09588221.2017.1312463 [VERIFIED]
- [NGO2023] Ngo, T.-N., Chen, H.-J., & Lai, K.-W. (2023). The effectiveness of automatic speech recognition in ESL/EFL pronunciation: A meta-analysis. *ReCALL*. https://doi.org/10.1017/S0958344023000113 [VERIFIED]
- [PRATAP2020] Pratap, V., Xu, Q., Sriram, A., Synnaeve, G., & Collobert, R. (2020). MLS: A large-scale multilingual dataset for speech research. *Interspeech 2020*. https://doi.org/10.21437/Interspeech.2020-2826 [VERIFIED]
- [PRATAP2023] Pratap, V., Tjandra, A., Shi, B., et al. (2023). Scaling speech technology to 1,000+ languages (MMS). arXiv:2305.13516. https://doi.org/10.48550/arXiv.2305.13516 [VERIFIED]
- [PUCHTLER2021] Puchtler, P., Wirth, J., & Peinl, R. (2021). HUI-Audio-Corpus-German: A high quality TTS dataset. *KI 2021*, LNCS 12873, Springer. https://doi.org/10.1007/978-3-030-87626-5_15 [VERIFIED]
- [THOMSON2018] Thomson, R. I. (2018). High variability [pronunciation] training (HVPT). *Journal of Second Language Pronunciation*, 4(2). https://doi.org/10.1075/jslp.17038.tho [VERIFIED]
- [UCHIHARA2024] Uchihara, T., Karas, M., & Thomson, R. I. (2024). Does perceptual high variability phonetic training improve L2 speech production? A meta-analysis. *Applied Psycholinguistics*. https://doi.org/10.1017/S0142716424000195 [VERIFIED]
- [UCHIHARA2025] Uchihara, T., Karas, M., & Thomson, R. I. (2025). High variability phonetic training (HVPT): A meta-analysis of L2 perceptual training studies. *Studies in Second Language Acquisition*. https://doi.org/10.1017/S0272263125100879 [VERIFIED]

Primary documentation, data and licence files (Tier 2)
- [PIPER-PYPI] piper-tts 1.8.0 package metadata (License GPL-3.0-or-later). https://pypi.org/project/piper-tts/ [VERIFIED, installed]
- [PIPER-GPL] OHF-Voice/piper1-gpl repository. https://github.com/OHF-Voice/piper1-gpl [VERIFIED via package metadata and search]
- [PIPER-CARDS] rhasspy/piper-voices `voices.json` and per-voice `MODEL_CARD` files. https://huggingface.co/rhasspy/piper-voices [VERIFIED, fetched]
- [CV-MDC] Mozilla Data Collective, Common Voice Scripted Speech 25.0 – German. https://datacollective.mozillafoundation.org/datasets/cmn4rsdh6009unz07jdn2ol9p [VERIFIED via search]
- [CV-HF-NOTICE] mozilla-foundation/common_voice_17_0 README (move to the MDC, October 2025). https://huggingface.co/datasets/mozilla-foundation/common_voice_17_0 [VERIFIED, fetched]
- [THORSTEN-ZENODO] Müller, T., & Kreutz, D. (2022). Thorsten-Voice dataset 2022.10. Zenodo. https://doi.org/10.5281/zenodo.7265581 [VERIFIED via search]
- [TATOEBA-DL] Tatoeba downloads page and `sentences_with_audio.csv` export (2026-11-29). https://tatoeba.org/en/downloads [VERIFIED, fetched and computed]
- [LL-COMMONS] Wikimedia Commons API, category counts for Lingua Libre pronunciation-deu, -arz and -ara. https://commons.wikimedia.org/w/api.php [VERIFIED, fetched]
- [LL-META] Lingua Libre project page. https://meta.wikimedia.org/wiki/Lingua_Libre [VERIFIED via search]
- XTTS-v2 LICENSE.txt (Coqui Public Model License 1.0.0). https://huggingface.co/coqui/XTTS-v2 [VERIFIED, fetched]
- Chatterbox model card (MIT, Perth watermark, Multilingual V3). https://huggingface.co/ResembleAI/chatterbox [VERIFIED, fetched]
- Kokoro-82M VOICES.md. https://huggingface.co/hexgrad/Kokoro-82M [VERIFIED, fetched]
- Thorsten-Voice/Kokoro, NAMAA-Space/NAMAA-Egyptian-TTS, oddadmix/chatterbox-egyptian-v0, OmarSamir/EGTTS-V0.1, KickItLikeShika/NileTTS-XTTS and KickItLikeShika/NileTTS-dataset, SWivid/F5-TTS, aihpi/F5-TTS-German, facebook/mms-tts-deu and -ara (licence fields via the HF API). https://huggingface.co [VERIFIED, fetched]
- LDC catalogue: LDC97S45, LDC2019S04, LDC2025S09. https://catalog.ldc.upenn.edu/ [VERIFIED via search]
- k2-fsa sherpa-onnx TTS model releases. https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models [VERIFIED, downloaded]
- EBU R128 (loudness normalisation). https://tech.ebu.ch/publications/r128 [UNVERIFIED-MEMORY]
- AES TD1004 (streaming loudness recommendation). [UNVERIFIED-MEMORY]

Non-scholarly leads (Tier 3)
- [AZURE-QA] Microsoft Q&A threads on redistributing Azure TTS output. https://learn.microsoft.com/answers/a/12933078 [VERIFIED as existing; not a primary terms document]
- [CANIUSE-OPUS] caniuse "Opus"; WebKit bugs 238546 and 245428; frequal.com "OggOpusStillNotWorkingInSafari18_4". https://caniuse.com/opus [VERIFIED as existing]
- rhasspy/piper discussion #271 on voice licensing. https://github.com/rhasspy/piper/discussions/271 [VERIFIED as existing]
- voxkitchen docs on the Thorsten 2022.10 licence tag. https://voxkitchen.readthedocs.io/en/latest/datasets/thorsten_voice/ [VERIFIED as existing]

---

## Verification log (independent checker, 2026-11-29)

Method: direct re-fetch of Hugging Face model cards and API metadata, PyPI metadata, the Tatoeba downloads page, plus Crossref for every Crossref DOI. arXiv, Zenodo and Mendeley DOIs are DataCite-registered and the DataCite API was blocked; Wikimedia Commons rate-limited the checker. WebSearch was unavailable.

- **Re-confirmed [VERIFIED by checker]:**
  - Piper voice datasets: thorsten (high), thorsten_emotional and kerstin are CC0; pavoque is CC BY-NC-SA 4.0; ar_JO-kareem is "See URL".
  - piper-tts 1.8.0 is GPL-3.0-or-later (OHF-Voice/piper1-gpl).
  - mms-tts-deu and mms-tts-ara are CC-BY-NC-4.0, and mms-tts-arz does not exist.
  - F5-TTS is CC-BY-NC-4.0.
  - The XTTS-v2 licence is non-commercial, outputs included.
  - Kokoro-82M is Apache-2.0, and its VOICES.md has no German voice.
  - Thorsten-Voice/Kokoro is Apache-2.0 (created 2026-07-25).
  - Chatterbox is MIT.
  - MLS is CC BY 4.0 on Hugging Face.
  - On Tatoeba, an empty audio licence means no reuse outside Tatoeba.
- **Confirmed by Crossref:** HUI-Audio-Corpus (LNCS, pp. 204–216), MASC, MGB-3, Amrate & Tsai (ReCALL 37(1), 22–42), Bione & Cardoso (LLT 24(1), 169–186), Cardoso et al. 2015, XTTS (Interspeech 2024, pp. 4978–4982), F5-TTS (ACL 2025, pp. 6255–6271), Grimshaw et al. 2018, ArzEn-ST, Liakin et al. 2017, Ngo et al., MLS, Thomson 2018, Uchihara 2024/2025.
- **COULD-NOT-VERIFY:**
  - arXiv DOIs (Common Voice, VITS, MMS) and the Thorsten Zenodo DOI: not resolvable through DataCite here.
  - The Common Voice 25.0 figures, the Lingua Libre file count and its default licence.
  - The German MLS hours and the M-AILABS licence.
- No errors were found in this file's bibliographic details.

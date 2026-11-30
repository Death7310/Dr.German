# 06 Egyptian Arabic as the support language: orthography, references, datasets, MT reliability, lay medical vocabulary

Status: research report, run date 2026-11-29. Status tags:
- [VERIFIED]: the work was seen in a search result, the Crossref API, or a downloaded file or API in this run.
- [UNVERIFIED-MEMORY]: recalled from training and not confirmed in this run.

Network: aclanthology.org and arxiv.org were blocked for direct fetch. The following were reachable and used directly: downloads.tatoeba.org, kaikki.org, huggingface.co, api.crossref.org and registry.npmjs.org.

## Executive summary

- **Writing standard.** Egyptian Arabic (EA) has no official orthography. The usable scholarly standard is CODA [Habash2012], generalised as CODA* for 28 city dialects [Habash2018]. The app should write glosses in CODA-conformant Arabic script, with partial vowel marks only where the reading is ambiguous. It should offer an optional learner romanisation. Franco/Arabizi should not be the primary script.
- **Data you can actually ship is small:**
  - Tatoeba has 1,603 arz sentences, with 101 arz–deu and 1,409 arz–eng link rows, licensed CC BY 2.0 FR. These counts come from the export downloaded in this run.
  - English Wiktionary has 1,287 EA headwords (kaikki.org), licensed CC BY-SA.
  - ArzEn-MultiGenre has 25,557 EA–English segment pairs (CC BY 4.0 per its card). But it includes song lyrics, novels and subtitles, which carry third-party copyright risk.
  - Most of the larger resources are research-only or non-commercial: MADAR, NLLB weights (CC BY-NC 4.0), AraDiCE (CC BY-NC-SA 4.0) and LDC CALLHOME (fee and licence).
- **MT and LLM reliability for EA is better than it was, but the main failure mode is drift.** LLMs understand EA better than they generate it, and they are "reluctant" to produce dialect, drifting into MSA [Robinson2025, AL-QASIDA]. Dialect machine translation (MT) remains "challenging" across shared tasks [AbdulMageed2024 NADI; Mousi2025 AraDiCE]. LLMs beat commercial MT on dialects into English, but trail Google on MSA [Kadaoui2023]. No peer-reviewed German→Egyptian Arabic benchmark was found. Every machine-drafted gloss therefore needs native Egyptian review.
- **Medical register.** Egyptian medical education is English-medium. Ain Shams students and staff largely rejected full Arabisation [Sabbour2010], and a 2026 multiregional study found attitudes "conditional" [Darwish2026]. Egyptian physicians therefore know medical terms in English, not MSA. Lay symptom vocabulary is colloquial. The gloss policy should be: German term → English term → colloquial EA lay word, with MSA only as a secondary reference.

## (a) Sociolinguistic status

- **Diglossia.** Ferguson's classic paper uses Arabic, specifically Egypt, as a prime example of a H/L split [Ferguson1959]. Badawi (1973) replaced the binary with five levels in Egypt:
  1. fuṣḥā al-turāth (heritage Classical)
  2. fuṣḥā al-ʿaṣr (contemporary MSA)
  3. ʿāmmiyyat al-muthaqqafīn (educated colloquial)
  4. ʿāmmiyyat al-mutanawwirīn (enlightened, or semi-literate, colloquial)
  5. ʿāmmiyyat al-ummiyyīn (illiterate colloquial)

  An AUC Press volume revisits these levels in newspapers and social media [Badawi1973; Revisiting2020]. "Educated Spoken Arabic" mixes levels 2 and 3 and is the natural register of Egyptian physicians [Mitchell1986]. Bassiouney gives the modern sociolinguistic overview [Bassiouney2009/2020].
- **The app's target register** is Badawi level 3: educated Cairene colloquial with MSA and English technical insertions.
- **How Egyptians write EA.**
  - In Arabic script, with variable spellings. CODA was motivated precisely by the lack of dialect academies and of an edited standard [Habash2012].
  - In Arabizi ("Franco"), which is sound-to-letter, uses English-based rules and digits for pharyngeals (3 = ع, 7 = ح, 2 = ء). Large Egyptian SMS and chat corpora document it [Bies2014].
  - Social-media EA is common, but much of it is unedited.

## (b) Orthography standard for the app

CODA [Habash2012] and CODA* [Habash2018] aim at consistency and readability. They do this by using MSA-cognate spelling for root consonants, writing clitics in fixed ways, and listing exceptions. The specific rules below are summarised from memory of CODA's Egyptian guidelines [UNVERIFIED-MEMORY at rule level]. The CODA* guideline document should be checked before the style guide is frozen.

### One-page house style guide: Egyptian Arabic in Dr.German

1. **Script.** Use Arabic script for all glosses and explanations. Use Latin script only for German and English items.
2. **Root consonants follow etymology:**
   - ق stays ق even when pronounced [ʔ]: قلب (ʔalb "heart"), not ألب.
   - ج stays ج (pronounced [g]).
   - ث/ذ/ظ stay where CODA keeps them; otherwise follow the CODA exception lists.
3. **Verbal prefixes are attached:**
   - progressive or habitual ب: بيكتب
   - future ح: حيكتب. Use ح, not هـ, as the house choice. CODA allows variants; pick one and lint for it.
4. **Negation:**
   - verbal: ما attached + ش attached: ماكتبش, ماعندوش
   - non-verbal: مش as a separate word: مش عيان
5. **Common words, fixed list:**
   - ده / دي / دول (this, this f., these)
   - إيه (what), فين (where), إزاي (how), ليه (why), إمتى (when)
   - كده, عشان
   - Write عايز/عايزة (not عاوز) as the house variant.
6. **Final forms:** keep ة (مستشفى, عيادة, حرارة). Write ى/ي according to the CODA lists.
7. **Hamza:** write initial hamza on alif where MSA does (إيه, أنا). No hamza is needed on long vowels inside words.
8. **Vowel marks (tashkīl):** none by default. Add them only:
   - to disambiguate minimal pairs (عَيَّان vs عِيَان)
   - on the gemination shadda in teaching items
   - on new vocabulary in A1 cards
9. **Romanisation (optional, toggle):** a simplified scholarly transliteration (ē, ō, ā, ḥ, ʕ, ʔ) consistent with Hinds and Badawi. An Arabizi view is offered only as an input method for search.
10. **Mixed German or English inside Arabic text:** isolate Latin runs with Unicode bidi isolation (U+2068/U+2069, or HTML `<bdi>`), so that "der Magen" renders correctly in right-to-left paragraphs.
11. **Digits:** use Western digits (0–9) in all German content and in dates and times. Eastern Arabic digits (٠–٩) are an optional display preference only. Both systems are in concurrent use in Egypt [non-scholarly lead: Wikipedia "Eastern Arabic numerals"; no scholarly usage survey found].
12. **Register:** educated Cairene, Badawi level 3. Avoid MSA-only function words (ليس, سوف, الذي), which signal drift. Use illi (اللي), miš (مش) and ḥa (ح).
13. **Address forms:** address the learner as إنت/إنتي with gender-aware strings. Use حضرتك in role-play explanations of formal Sie.
14. **Medical terms:** German term, then the English term in Latin script, then the EA lay word. For example:
    - Bluthochdruck / Hypertonie — hypertension — الضغط العالي
    - Magen — stomach — المعدة
    - Schwindel — vertigo/dizziness — دوخة
    - Übelkeit — nausea — غمم / قرف (lay term; reviewer to confirm)
    - Durchfall — diarrhoea — إسهال
    - Fieber — fever — سخونية
    - Kopfschmerzen — headache — صداع
    - Husten — cough — كحة

## (c) Reference grammars and dictionaries (copyright)

| Work | Use | Copyright status |
|---|---|---|
| Hinds & Badawi 1986, A Dictionary of Egyptian Arabic (Librairie du Liban) [HindsBadawi1986] | Gold-standard lexicography; reviewer reference | In copyright. Consult only; do not copy entries. |
| Woidich 2006, Das Kairenisch-Arabische (Harrassowitz), corpus of more than 12,000 attestations [Woidich2006] | Grammar reference for reviewers | In copyright |
| Abdel-Massih, Abdel-Malek & Badawi 1978–79, A Comprehensive Study of Egyptian Arabic, 4 vols incl. lexicon (Michigan) [AbdelMassih1978] | Grammar and lexicon | Copyright held by the University of Michigan CNENAS. Check HathiTrust access rights before any reuse. |
| Spiro, An Arabic-English Vocabulary of the Colloquial Arabic of Egypt (1895) [Spiro1895] | Historical lexicon | Public domain by age. Usable, but the language is archaic. |
| LDC Egyptian Colloquial Arabic Lexicon LDC99L22: 51,202 entries derived from CALLHOME plus Badawi & Hinds [LDC99L22] | Pronunciations | LDC licence (commercial and non-commercial variants) |

## (d) Open and reusable datasets, ranked by usefulness for the app

| Rank | Resource | Size (as checked) | Licence | Usefulness |
|---|---|---|---|---|
| 1 | Tatoeba arz [Tatoeba2026] | 1,603 sentences; 101 arz–deu and 1,409 arz–eng link rows (export downloaded 2026-11-29) | CC BY 2.0 FR (per-sentence attribution); audio licences vary | Direct German–EA pairs. Small and quality-variable, so review each one. |
| 2 | English Wiktionary EA via kaikki.org [Kaikki2026] | 1,287 distinct words (1,030 noun senses) | CC BY-SA 4.0 / GFDL (Wiktionary) [UNVERIFIED-MEMORY for version] | Glosses and inflections. ShareAlike applies to the derived dataset. |
| 3 | ArzEn-MultiGenre [AlSabbagh2023] | 25,557 EA–English segment pairs | CC BY 4.0 (card) | Human-translated. Source texts (lyrics, novels, subtitles) carry third-party rights, so use for evaluation only, not shipping. |
| 4 | FLORES+ / FLORES-200 arz_Arab [NLLB2022] | about 2,000 sentences (dev plus devtest) | CC BY-SA 4.0 [UNVERIFIED-MEMORY; the HF card is gated] | MT evaluation set only. Sentences are translated from English Wikipedia-style text. |
| 5 | ArzEn / ArzEn-ST [Hamed2020; Hamed2022] | about 12 h of speech, 38 speakers; ArzEn-ST adds translations | Research licence; check the distribution terms | Code-switching patterns of educated Egyptians |
| 6 | MADAR [Bouamor2018] | CORPUS-25: 2,000 BTEC sentences × 25 cities; 10,000 more for 5 cities | Internal research and evaluation only (CMU/NYUAD) | Reviewer reference and evaluation; not shippable |
| 7 | AraDiCE [Mousi2025] | EGY and LEV versions of 7 benchmarks; Culture subset of 180 items | CC BY-NC-SA 4.0 | Choosing an LLM for drafting; not shippable commercially |
| 8 | DART [Alsarsour2018] | dialectal tweets (size not confirmed) | Twitter terms apply | Not useful for glosses |
| 9 | Common Voice Arabic [Ardila2020] | dialect tags are sparse | CC0 | Possible audio, but EA dialect labels are unreliable [UNVERIFIED-MEMORY] |
| 10 | LDC CALLHOME Egyptian (LDC97S45 speech, LDC97T19 transcripts of 120 conversations) [LDC97S45] | | LDC fee licence | Research only |
| Avoid | Egyptian Arabic Wikipedia (arz) | over 1M articles | CC BY-SA | Over 1M articles were shallowly template- or machine-translated from English, mostly by one user. Models trained on it underperform [Alshahrani2022; Alshahrani2023; Alshahrani2024]. |

NLLB-200 model weights are CC BY-NC 4.0 (Hugging Face model card checked). They cannot be used to generate glosses in a commercial product unless the product is non-commercial [NLLB-card].

## (e) MT and LLM quality for Egyptian Arabic

- **TARJAMAT** [Kadaoui2023]. Covered ChatGPT, GPT-4 and Bard on 10 Arabic varieties into English, using a new unseen test set. LLMs beat commercial systems on dialects on average, but struggled where public data was minimal and trailed Google Translate on Classical Arabic and MSA. Bard showed weak instruction-following.
- **AraDiCE** [Mousi2025]. Benchmarks were built by MT plus human post-editing into Egyptian and Levantine. Arabic-centric models (Jais, AceGPT) beat multilingual models on dialect tasks, but dialect identification, generation and translation remain hard.
- **AL-QASIDA** [Robinson2025]. Tested 9 LLMs on 8 dialect varieties. LLMs comprehend dialect better than they generate it, because they are reluctant to output dialect. Post-training on MSA-heavy data contributes to this, and few-shot examples help. At that time the authors recommended GPT-4o for cross-lingual Egyptian requests. Model rankings in 2025 are already outdated for 2026 models, so re-benchmark.
- **NADI 2024 Subtask 3** [AbdulMageed2024]. Dialect→MSA MT for Egyptian, Emirati, Jordanian and Palestinian, open track. The overview concludes that dialect MT remains challenging. Per-dialect Egyptian BLEU scores were not captured in this run.
- **No German↔EA benchmark was found.** English-pivoted results are the only evidence. For German→EA, assume quality is lower than EN→EA.
- **Failure modes to test for** (from the papers above, plus plausible additions):
  - drift into MSA (سوف, ليس, الذي, nunation)
  - Levantine contamination (هيك, شو, رح, لسا used Levantine-style)
  - Gulf forms (وايد)
  - register errors: overly vulgar or overly formal words
  - gender agreement errors with the learner
  - literal calques of German idioms
  - medical mistranslation: lay vs technical confusion, wrong organ
  - hallucinated "colloquial" words
  - English insertions where Egyptians would not use them, and the reverse
- **Recommended workflow.** The literature supports MT plus human post-editing as the way to produce dialect data. AraDiCE and MADAR were both built by translation with native review.

### Realistic quality-assurance plan

1. **Drafting.**
   - The LLM gets a fixed system prompt containing the house style above, plus about 20 vetted few-shot EA examples (a mitigation supported by [Robinson2025]).
   - Draft from German plus the English meaning, not from German alone.
   - Store the model and version for each item.
2. **Automatic linting before review:**
   - Flag MSA or Levantine marker words from a blocklist.
   - Run a dialect-ID check. CAMeL Tools (MIT, v1.6.0 on PyPI) provides dialect identification and morphology; it should flag non-EGY output.
   - Run CODA spelling normalisation checks (ح vs هـ, separate vs attached ش).
   - Check length and diacritics.
3. **Two-reviewer native check.** Reviewer A is an Egyptian (Cairene-educated) linguist or teacher. Reviewer B is an Egyptian physician for medical items. Each item gets a rating on a 3-point scale for meaning, dialect authenticity and register. Disagreements go to adjudication.
4. **Sampling.** A1–A2 core items and all medical items get 100% review. Higher-level example sentences get 100% review in their first release. For later releases, use stratified 20% re-audits and track the error rate per model version. If the error rate goes above 5%, the batch reverts to full review.
5. **Gold set.** Keep about 300 human-written German–EA pairs, never used in prompts, to benchmark each new LLM release before switching models. Report the drift rate (% of outputs with MSA markers) and adequacy.
6. **In-app feedback.** A "report gloss" button, stored offline and synced when online, feeds a review queue.
7. **Attribution ledger.** Record a per-item source and licence field (Tatoeba ID and author, Wiktionary revision, LLM draft plus reviewer) for CC BY and CC BY-SA compliance. Keep ShareAlike-derived items in a separate data file with its own licence.

## (f) Lay medical vocabulary and the Egyptian medical-language situation

- **Medium of instruction.** Egyptian medical faculties teach in English. At Ain Shams, students and staff largely rejected Arabisation, though some saw a role for Arabic in certain specialties [Sabbour2010]. A 2026 multiregional study (including Mansoura authors) found conditional support, higher for patient-facing subjects [Darwish2026].
- **Code-switching in clinics.** Doctor–patient code-switching into English for technical terms is documented in Jordanian GP consultations [Alkhlaifat2020] and in a Saudi hospital (Southampton PhD thesis, non-peer-reviewed). No Egypt-specific clinical code-switching study was found.
- **Lay symptom vocabulary.** No open, licensed Egyptian lay-symptom lexicon was found. Note especially:
  - lay terms differ from MSA (سخونية vs حمى; مغص; حموضة; دوخة; نهجان)
  - body-part words are polysemous (بطن/كرش, ضهر, ركبة)
  - culturally specific complaints exist, such as "برد" for many conditions
  These must come from native physician reviewers plus Hinds & Badawi for verification.
- **WHO Unified Medical Dictionary (UMD), EMRO.** The 5th edition has more than 200,000 English–Arabic entries, many also in French, German and Spanish. It was started in the 1960s by the Arab Medical Union and maintained by WHO EMRO since 1973 [UMD-about]. It is MSA terminology, not lay EA. **No reuse licence was found.** Treat it as consult-only (WHO material is usually © WHO; ask EMRO for permission). Arabic MeSH (EMRO) is similar. The German column in the UMD makes it a useful reviewer cross-check.

## (g) Recommended gloss policy

| Content type | Primary gloss | Add | Avoid |
|---|---|---|---|
| General vocabulary A1–B1 | Colloquial EA (CODA) | romanisation toggle | MSA |
| Grammar explanations | Educated EA (Badawi level 3) with fixed German or linguistic terms (Akkusativ, Nebensatz) in Latin script | short MSA term in parentheses only when Egyptian school grammar uses it (مفعول به) | full MSA prose |
| Medical technical term | English term (what the physician knows) + EA lay word | MSA/UMD term as secondary "fuṣḥā" chip | EA-only for technical terms |
| Patient-facing phrases (role-plays) | EA lay word to explain meaning; the German Laienbegriff is the learning target | — | technical German in patient speech |
| Culture and pragmatics notes | Educated EA | — | — |

## (h) Arabic typography for learners

- **Fonts.** Bundle Noto Naskh Arabic (body text, clearer diacritics) and Noto Sans Arabic or Cairo (UI). All are SIL OFL 1.1 (npm @fontsource packages v5.3.0 checked). Use at least 18 px for Arabic body text; Naskh needs larger line-height (about 1.8).
- **Bidi and input:**
  - right-to-left layout for EA panes; isolate embedded German
  - never mirror German example sentences
  - test with mixed punctuation; Tatoeba even has a "final punctuation on the wrong side" issue
- **Diacritics.** Render with mark-positioning-capable fonts. Normalise to Unicode NFC. Strip tatweel and invisible marks (U+200F etc.) from imported data. The Tatoeba arz export contains such marks, e.g. trailing U+200F.
- **Digits.** Default to Western digits, with an Eastern-digit toggle for Arabic-only UI text. Never use Eastern digits inside German strings.

## Implications for the app design

- Ship a machine-readable style file (blocklists, CODA mappings, preferred variants) used both by the LLM prompt and by the linter.
- Seed vocabulary from Tatoeba and Wiktionary only after review. Expect to write most EA glosses fresh. The open data covers far less than the 5,000+ lemma target.
- Keep a licence field and a ShareAlike partition in the content database.
- Run the gold-set benchmark before any model switch. Never ship unreviewed medical glosses.
- Budget for native reviewers. At about 1 to 2 minutes per item, 10,000 items is about 170 to 330 reviewer-hours for a single pass, more with physician review.

## Open questions and risks

- The CODA rule details were not re-read in this run, because the PDFs were blocked. Verify them against the CODA* guidelines.
- The FLORES+ licence was not confirmed (gated card). The ArzEn-MultiGenre redistribution status depends on the original Mendeley terms and the underlying copyrights.
- No German↔EA MT evidence was found. LLM quality claims may not transfer.
- No scholarly survey of Eastern vs Western digit use in Egypt was found.
- No Egyptian clinical code-switching study or lay-symptom lexicon was found. The medical glosses depend on reviewer expertise.
- Commercial-use status of the app determines whether CC BY-NC resources (NLLB weights, AraDiCE) can be used even in tooling.

## References

- [AbdelMassih1978] Abdel-Massih, E. T., Abdel-Malek, Z. N., Badawi, E. M. (1978–79). A Comprehensive Study of Egyptian Arabic. Univ. of Michigan CNENAS. https://catalog.hathitrust.org/Record/000140646 [VERIFIED]
- [AbdulMageed2024] Abdul-Mageed, M., Keleg, A., Elmadany, A., et al. (2024). NADI 2024: The Fifth Nuanced Arabic Dialect Identification Shared Task. Proc. ArabicNLP 2024. https://doi.org/10.18653/v1/2024.arabicnlp-1.79 [VERIFIED]
- [Alkhlaifat2020] Alkhlaifat, Yang, Moustakim (2020). Code-switching between Arabic and English during Jordanian GP consultations. Crossroads. https://doaj.org/article/a33ff73cf91b43e8864b18cfdc30350a [VERIFIED as search result]
- [AlSabbagh2023] Al-Sabbagh, R. (2023). ArzEn-MultiGenre: An aligned parallel dataset of Egyptian Arabic song lyrics, novels, and subtitles, with English translations. Mendeley Data V3. https://doi.org/10.17632/6k97jty9xg.3 [VERIFIED via HF card]
- [Alsarsour2018] Alsarsour, I., Mohamed, E., Suwaileh, R., Elsayed, T. (2018). DART: A Large Dataset of Dialectal Arabic Tweets. LREC 2018. https://aclanthology.org/L18-1579/ [VERIFIED]
- [Alshahrani2022] Alshahrani, S., Wali, E., Matthews, J. (2022). Learning From Arabic Corpora But Not Always From Arabic Speakers: A Case Study of the Arabic Wikipedia Editions. WANLP. https://doi.org/10.18653/v1/2022.wanlp-1.34 [VERIFIED]
- [Alshahrani2023] Alshahrani, S., et al. (2023). ArabicNLP 2023 paper on the downstream effects of bot-generated Egyptian Wikipedia. https://aclanthology.org/2023.arabicnlp-1.19 [VERIFIED as search result; exact title not captured]
- [Alshahrani2024] Alshahrani, S., et al. (2024). Leveraging Corpus Metadata to Detect Template-based Translation: An Exploratory Case Study of the Egyptian Arabic Wikipedia Edition. OSACT 2024. https://aclanthology.org/2024.osact-1.4/ [VERIFIED]
- [Ardila2020] Ardila, R., et al. (2020). Common Voice: A Massively-Multilingual Speech Corpus. LREC 2020. [UNVERIFIED-MEMORY]
- [Badawi1973] Badawi, E. M. (1973). Mustawayāt al-ʿarabiyya al-muʿāṣira fī Miṣr. Cairo: Dār al-Maʿārif. [VERIFIED via search]
- [Bassiouney2009/2020] Bassiouney, R. (2009; 2nd ed. 2020). Arabic Sociolinguistics. Edinburgh University Press. https://doi.org/10.3366/edinburgh/9780748623730.001.0001 ; https://doi.org/10.1515/9781474457361 [VERIFIED]
- [Bies2014] Bies, A., Song, Z., Maamouri, M., et al. (2014). Transliteration of Arabizi into Arabic Orthography: Developing a Parallel Annotated Arabizi-Arabic Script SMS/Chat Corpus. EMNLP 2014 Workshop on Arabic NLP, pp. 93–103. https://aclanthology.org/W14-3612/ [VERIFIED]
- [Bouamor2018] Bouamor, H., Habash, N., Salameh, M., et al. (2018). The MADAR Arabic Dialect Corpus and Lexicon. LREC 2018. https://aclanthology.org/L18-1535/ ; licence: https://camel.abudhabi.nyu.edu/madar-parallel-corpus [VERIFIED]
- [Darwish2026] Darwish, et al. (2026). Arab Medical Students' Attitudes Toward the Arabization of Medical Education: A Multiregional Cross-Sectional Study. Advances in Medical Education and Practice. https://doi.org/10.2147/amep.s618544 [VERIFIED]
- [Ferguson1959] Ferguson, C. A. (1959). Diglossia. WORD 15(2): 325–340. https://doi.org/10.1080/00437956.1959.11659702 [VERIFIED]
- [Habash2012] Habash, N., Diab, M., Rambow, O. (2012). Conventional Orthography for Dialectal Arabic. LREC 2012, pp. 711–718. https://aclanthology.org/L12-1328/ [VERIFIED]
- [Habash2018] Habash, N., et al. (2018). Unified Guidelines and Resources for Arabic Dialect Orthography. LREC 2018, pp. 3628–3637. https://aclanthology.org/L18-1574/ [VERIFIED]
- [Hamed2020] Hamed, I., Vu, N. T., Abdennadher, S. (2020). ArzEn: A Speech Corpus for Code-switched Egyptian Arabic-English. LREC 2020, pp. 4237–4246. https://aclanthology.org/2020.lrec-1.523 [VERIFIED]
- [Hamed2022] Hamed, I., Habash, N., Abdennadher, S., Vu, N. T. (2022). ArzEn-ST: A Three-way Speech Translation Corpus for Code-Switched Egyptian Arabic-English. WANLP. https://doi.org/10.18653/v1/2022.wanlp-1.12 [VERIFIED]
- [HindsBadawi1986] Hinds, M., Badawi, E. (1986). A Dictionary of Egyptian Arabic. Librairie du Liban. Review: https://doi.org/10.1163/157006489x00127 [VERIFIED]
- [Kadaoui2023] Kadaoui, K., Magdy, S., Waheed, A., et al. (2023). TARJAMAT: Evaluation of Bard and ChatGPT on Machine Translation of Ten Arabic Varieties. ArabicNLP 2023, pp. 52–75. https://doi.org/10.18653/v1/2023.arabicnlp-1.6 [VERIFIED]
- [Kaikki2026] Ylonen, T. Wiktextract / kaikki.org, Egyptian Arabic. https://kaikki.org/dictionary/Egyptian%20Arabic/ (1,287 words, accessed 2026-11-29) [VERIFIED; Tier 2 data documentation]
- [LDC97S45] Canavan, A., Zipperlen, G., Graff, D. (1997). CALLHOME Egyptian Arabic Speech. LDC97S45; transcripts LDC97T19; lexicon LDC99L22. https://catalog.ldc.upenn.edu/LDC97S45 [VERIFIED]
- [LDC99L22] LDC (1997/1998). Egyptian Colloquial Arabic Lexicon. https://catalog.ldc.upenn.edu/LDC99L22 [VERIFIED]
- [Mitchell1986] Mitchell, T. F. (1986). What is educated spoken Arabic? International Journal of the Sociology of Language 61. https://doi.org/10.1515/ijsl.1986.61.7 [VERIFIED]
- [Mousi2025] Mousi, B., et al. (2025). AraDiCE: Benchmarks for Dialectal and Cultural Capabilities in LLMs. COLING 2025. https://aclanthology.org/2025.coling-main.283 ; data licence CC BY-NC-SA 4.0 at https://huggingface.co/datasets/QCRI/AraDiCE [VERIFIED]
- [NLLB2022] NLLB Team, Costa-jussà, M. R., et al. (2022). No Language Left Behind: Scaling Human-Centered Machine Translation (arXiv 2207.04672). [UNVERIFIED-MEMORY]
- [NLLB-card] Meta AI. facebook/nllb-200-distilled-600M model card, licence cc-by-nc-4.0. https://huggingface.co/facebook/nllb-200-distilled-600M [VERIFIED]
- [Revisiting2020] Bassiouney, R., Walters, K. (eds.) (2020). Revisiting Levels of Contemporary Arabic in Egypt: Essays on Arabic Varieties in Memory of El-Said Badawi. AUC Press. ISBN 9789774169663 [VERIFIED for title, publisher and ISBN; editors UNVERIFIED-MEMORY]
- [Robinson2025] Robinson, N. R., Abdelmoneim, S., Marchisio, K., Ruder, S. (2025). AL-QASIDA: Analyzing LLM Quality and Accuracy Systematically in Dialectal Arabic. Findings of ACL 2025, pp. 22048–22065. https://doi.org/10.18653/v1/2025.findings-acl.1137 [VERIFIED]
- [Sabbour2010] Sabbour, S. M., Dewedar, S. A., Kandil, S. K. (2010). Language barriers in medical education and attitudes towards Arabization of medicine. EMHJ 16(12): 1263–1271. https://doi.org/10.26719/2010.16.12.1263 [VERIFIED]
- [Spiro1895] Spiro, S. (1895). An Arabic-English Vocabulary of the Colloquial Arabic of Egypt. Cairo/London. [UNVERIFIED-MEMORY]
- [Tatoeba2026] Tatoeba Project. Per-language exports arz_sentences, arz-deu_links, arz-eng_links. https://downloads.tatoeba.org/exports/per_language/arz/ (downloaded 2026-11-29); licence CC BY 2.0 FR shown on sentence pages, e.g. https://tatoeba.org/en/sentences/show/7351218 [VERIFIED]
- [UMD-about] WHO EMRO. Unified Medical Dictionary, About Us. https://umd.emro.who.int/WHODictionary/Home/AboutUs [VERIFIED; no licence terms found]
- CAMeL Tools v1.6.0, MIT licence. https://pypi.org/project/camel-tools/ [VERIFIED]
- Noto Naskh Arabic, Noto Sans Arabic, Cairo fonts: SIL OFL 1.1 (@fontsource v5.3.0, npm). [VERIFIED]

---

## Verification log (independent checker, 2026-11-29)

Method: Crossref REST API for every Crossref DOI and a bibliographic query for CODA. DataCite (Mendeley), ACL Anthology and Hugging Face gated cards were not reachable or not readable. WebSearch was unavailable.

- **Confirmed by Crossref:**
  - Abdul-Mageed et al. 2024 (NADI, pp. 709–728)
  - Alshahrani et al. 2022 (pp. 361–371)
  - Bassiouney 2009 and 2020 editions
  - Darwish et al. 2026
  - Ferguson 1959 (WORD 15(2), 325–340)
  - Hamed et al. 2022 (pp. 119–130)
  - Kadaoui et al. 2023 (pp. 52–75)
  - Mitchell 1986 (IJSL 61, 7–32)
  - Robinson et al. 2025 (pp. 22048–22065)
  - Sabbour et al. 2010
  - Habash, Diab & Rambow 2012 (LREC, pp. 711–718)
  - The Hinds & Badawi dictionary (via the Cachia 1989 review).
- **COULD-NOT-VERIFY:** the Al-Sabbagh 2023 Mendeley DOI (DataCite blocked), Habash et al. 2018 (CODA*), the FLORES+ licence, the Common Voice Arabic dialect-label claim, NLLB 2022 and Spiro 1895.
- No bibliographic errors were found. The CODA rule-level summaries are still unverified, as the report already states.

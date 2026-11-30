# 02 — German curriculum resources (books, word lists, open content) and what may legally be reused

Research date: 2026-11-29. Companion to `01-cefr-framework-and-german-exams.md`.

**Method and verification caveat.** Direct page fetching was blocked by the proxy (403 for api.crossref.org, www.goethe.de, rm.coe.int, huggingface.co). raw.githubusercontent.com was reachable. Verification relied on WebSearch result pages. **[VERIFIED]** means the exact resource, page or licence statement appeared in a search result in this run. **[UNVERIFIED-MEMORY]** means recalled from training. **This is not legal advice.** The licensing conclusions are a conservative engineering reading, and before release they should be reviewed by a German/EU IP lawyer.

---

## Executive summary

- **No official German word list is openly licensed.** The Goethe-Institut A1, A2 and B1 *Wortlisten* carry "© Goethe-Institut" and "Das Werk und seine Teile sind urheberrechtlich geschützt" [GZ-B1-WL; GZ-A1-WL]. The Goethe Vocabulary Trainer terms forbid copying or distributing the vocabulary "or any substantial part of it" [GI-DVT-NUT]. Profile deutsch is a commercial Klett product [PROFILE-KLETT]. Treat all of these as **reference-only**: do not bundle them, and do not derive per-word level tags from them.
- **Cleanly reusable building blocks exist, but most are share-alike.** These are Wiktionary/kaikki (CC BY-SA), Tatoeba sentences (CC BY 2.0 FR, some CC0), wordfreq data (CC BY-SA 4.0), Leipzig corpora downloads (CC BY), Lingua Libre/Commons audio (mostly CC BY-SA 4.0, checked per file), OpenThesaurus (LGPL or CC BY-SA 4.0) and Deutsch im Blick (CC BY 4.0) [TATOEBA-WIKI; WORDFREQ; LCC-USAGE; LINGUALIBRE; OT-README; DIB-OTL].
- **Non-commercial or no-derivatives traps:** SUBTLEX-DE is CC BY-NC-ND 3.0 [SUBTLEX-OSF]. The CEFRLex family (FLELex, NT2Lex; DAFlex probably the same) is CC BY-NC-SA 4.0 [CEFRLEX-FLE; CEFRLEX-NT2]. The Leipzig *applications/other data* are CC BY-NC [LCC-USAGE]. DW Learn German (Nicos Weg) and vhs-Lernportal are free to use but **not openly licensed** [DW-LEGAL; VHS-HB].
- **Legal frame.** Individual words and their CEFR labels are not protectable. A *selection or arrangement* can be a Datenbankwerk (§4(2) UrhG) if it is creative. A list in which there was substantial investment in obtaining, verifying or presenting the contents carries the sui generis database right (Directive 96/9/EC Art. 7; §§87a–87e UrhG; 15-year term, renewed by substantial changes). Extracting a "substantial part" infringes. The BGH held that 10% of the volume was *not* quantitatively substantial, but qualitative substantiality is assessed separately [BGH-ZAHNARZT via UNI-BREMEN/PLUTTE; BHB-CJEU; UNI-BREMEN].
- **Recommended strategy.** Build our own level-graded lexicon from open frequency data (wordfreq + Leipzig CC BY corpora) and open CEFR-graded *text* evidence (Deutsch im Blick CC BY, our own graded texts). Add our own pedagogical judgment and use Wiktionary/kaikki for lemma, gender, plural, IPA and examples. Use Goethe lists, Profile deutsch and DAFlex only as **non-distributed audit references**, and never copy their entries or tags wholesale. Ship the share-alike-derived dictionary layer as a separately licensed CC BY-SA data pack, so that app code and original lesson content stay proprietary or under our chosen licence.

---

## Findings by sub-question

### 1. Major coursebook series and syllabus structure

Series level coverage is drawn from publisher catalogues as remembered [UNVERIFIED-MEMORY unless marked]. All are commercial, all rights reserved, and reference-only for us.

| Publisher | Series | Levels | Structure notes |
|---|---|---|---|
| Hueber | **Schritte plus Neu** | A1.1–B1.2 (6 vols, + Schritte plus Neu 7/8 for B1+/B2 job-oriented) | Integration-course aligned to Rahmencurriculum; each Lektion = Foto-Hörgeschichte + steps A–E; DTZ/Goethe prep. Arabic glossaries exist (Schritte plus 1+2 [VERIFIED]; Schritte plus Neu 3+4, transl. M. Sheneshen 2017 [VERIFIED resale listing]) [HUEBER-SPN] |
| Hueber | **Menschen** | A1.1–B1.2 | 24 Lektionen/level, "Lernziele" per lesson; **Glossar Deutsch-Arabisch A1** (ISBN 978-3-19-791901-0, 2016) [VERIFIED HUEBER-MENSCHEN-AR] |
| Hueber | **Momente** | A1–B1 (successor to Menschen, 2021+) | Modular, digital-first |
| Hueber | **Sicher! / Sicher aktuell** | B1+–C1 | Goethe/telc B2–C1 task types |
| Klett | **Netzwerk neu** | A1–B1 | 12 Kapitel/level, Goethe exam pages; Arabic glossaries exist for some Klett titles (e.g. *Das neue Deutschmobil 1 Glossar Deutsch-Arabisch*) [VERIFIED KLETT-DM-AR] |
| Klett | **DaF kompakt neu** | A1–B1 (fast-track, for university learners) | Compressed: 3 vols ≈ A1–B1 in ~ 400–600 UE |
| Klett | **Aspekte neu** | B1+–C1 | Goethe B2/C1, TestDaF tasks |
| Klett | **Kontext** | B1+–C1 | 2021+, successor-style to Aspekte |
| Klett | **Mittelpunkt neu** | B2–C1 | Academic/professional |
| Cornelsen | **Das Leben** | A1–B1 | Integration-course oriented |
| Cornelsen | **Studio [21] / Studio d** | A1–B1 (Studio d also B2, C1) | |
| Cornelsen | **Weitblick** | B1+–C1 | |
| Schubert | **Begegnungen** | A1+–B1+ | Known for fast pace, popular in Egypt/Middle East |
| Schubert | **Erkundungen** | B2–C2 | One of few series reaching C2 |
| Exam prep | Hueber *Mit Erfolg zu…*, Klett *Fit fürs Goethe-Zertifikat*, telc Übungstests, Goethe Modellsätze (free PDFs, © Goethe) | A1–C2 | Goethe Modellsätze are free to download but not licensed for redistribution [GZ-C1-MS, report 01] |
| Medical | Klett *Deutsch für Ärztinnen und Ärzte*; telc *Deutsch B1·B2 Pflege* training units; Hueber *Menschen im Beruf – Medizin* | B1–C1 | telc publishes FSP-medicine and nursing training material [VERIFIED TELC-MED-MAT] |

**Scholarly evaluations.** The evidence is **thin**. A University of Augsburg analysis (JALM volume, 2022) compared dialogues in Menschen and Netzwerk A1–A2 (169 Netzwerk dialogues), and found mostly two-party dialogic conversations [AUGSBURG-DIALOG, VERIFIED; peer-review status unconfirmed]. Other analyses found were student theses, for example on verb inflection in Menschen A1 against acquisition sequences, and on culture and gender in Menschen and Schritte [non-peer-reviewed]. Criteria grids for textbook analysis exist (Hoffmann, TU Dortmund; Dube and Wilbuer, vocational DaF/DaZ) [HOFFMANN-KRIT; DUBE-WILBUER]. **No study was found that compares learning outcomes across these series.** Choose a series' scope-and-sequence as a convention, not because there is evidence that it is superior.

### 2. Materials for Arabic speakers and Egypt

- Arabic glossaries exist for Hueber (Schritte plus, Schritte plus Neu, Menschen, Themen aktuell) and for some Klett titles. They are in **MSA script and wording**, not Egyptian Arabic [VERIFIED listings above].
- The Goethe-Institut Egypt (Cairo: Dokki, Downtown; Alexandria; Hurghada) offers A1–C2 standard and intensive courses. **Alexandria** offers a *Deutsch für Medizin* course at B2 for learners with B1 (2 h live online + 2 h self-study per week) [GI-ALX-MED]. Goethe's Up4Jobs programme in Cairo/Alexandria **excludes medicine and pharmacy graduates** [GI-UP4JOBS].
- DAAD Cairo offerings were **not found** in this run.
- **Egyptian-dialect-medium German courses**: no scholarly or official source was found. Such courses appear to exist only as private institutes and YouTube channels (non-scholarly leads, not researched). This gap is a plausible product differentiator, but there is no evidence base for it.

### 3. Official reference lists and graded or frequency resources

- **Goethe Wortlisten**: A1 (Start Deutsch 1) has ~650 entries, organised as thematic word groups plus an alphabetical list; about 50% are expected active [GZ-A1-PT; GZ-A1-WL]. The A2 list is an extract from the *Prüfungsziele/Testbeschreibung* (Hueber); its size was not verified. B1 has ~2,400 lexical units, alphabetical with example sentences [GZ-B1-WL]. The DTZ word list is separate [DTZ-WL]. All are © Goethe-Institut.
- **Profile deutsch** (Klett 2013, CD-ROM database) contains Kann-Beschreibungen, lexis and grammar by level. Commercial [PROFILE-KLETT].
- **BAMF Rahmencurriculum** (Goethe-Institut for BMI, 2016/2017) contains Handlungsfelder and Kann-Beschreibungen A1–B1. It is a free PDF, but no open licence statement was found, so it is reference-only [RC-2017].
- **DWDS**: the search did **not** confirm a DWDS word list tagged by Goethe level. I recall DWDS showing "Goethe-Zertifikat" level labels on some entries [UNVERIFIED-MEMORY]. Even if that is true, those tags are derived from Goethe's lists and are not openly licensed.
- **DAFlex** (CENTAL, UCLouvain; François, Kerres, De Meyere, Suñer Muñoz) gives lemma frequency distributions across A1–C2 in graded textbooks and readers. It is receptive in orientation, and its reference article was listed as forthcoming [DAFLEX]. Its licence was **not verified**. Sister resources FLELex and NT2Lex are **CC BY-NC-SA 4.0** [CEFRLEX-FLE; CEFRLEX-NT2]. Assume DAFlex is NC until confirmed. It also derives from commercial textbooks.
- **GerVLPro** (Michael, Hülsing, Horbach, LREC 2026) is a productive CEFR-graded German list built from CEFR-annotated learner corpora (e.g. MERLIN, which I recall is CC BY-SA 4.0 [UNVERIFIED-MEMORY]). Its licence was not verified. It is a **high-priority check**, because it may be the only openly available CEFR-graded German list not derived from proprietary textbooks [GERVLPRO].
- **Leipzig Corpora Collection / Wortschatz**: per the terms of usage, data and applications are free for private and scientific use under **CC BY-NC**, but the **text corpora offered for download are CC BY**. Cite Goldhahn, Eckart and Quasthoff (LREC 2012). Large volumes are available on request [LCC-USAGE; LCC-DOWNLOAD].
- **SUBTLEX-DE** (Brysbaert, Buchmeier, Conrad, Jacobs, Bölte and Böhl 2011, *Experimental Psychology* 58:412–424) is based on 25.4 M words from subtitles of 4,610 films/series. It predicts lexical-decision latencies better than CELEX and dlexDB. Licence: **CC BY-NC-ND 3.0**, "free for educational purposes" [SUBTLEX-DE; SUBTLEX-OSF].
- **wordfreq** (R. Speer): code Apache-2.0, **data CC BY-SA 4.0**. The German data blends sources including SUBTLEX-DE and OpenSubtitles 2018 (attribution required), Wikipedia and others. Its data is a snapshot up to 2021 and will not be updated (SUNSET.md, note dated September 2024) because generative-AI text polluted web sources [WORDFREQ; WORDFREQ-SUNSET]. *Risk:* wordfreq's data includes SUBTLEX-DE, which is NC-ND. wordfreq states that SUBTLEX terms are "similar to CC BY-SA" and requires credit to the SUBTLEX authors. The wordfreq README states that Robyn Speer obtained e-mail permission from Marc Brysbaert to distribute the SUBTLEX lists in wordfreq "for any purpose, not just for academic use", on condition that SUBTLEX authors are credited [VERIFIED by checker, PyPI README]. That permission is reported second-hand, not as a licence from all rights holders, so the conservative rule stands: use wordfreq only as an internal ranking signal and do not redistribute its tables.
- **Jones and Tschirner (2006) / Tschirner and Möhring (2019)** frequency dictionaries (Routledge): © publisher, reference-only [TM2019].

### 4. Free and open content: exact terms

- **Deutsche Welle Learn German** (Nicos Weg A1–B1, Deutsch Interaktiv, Radio D, Top-Thema, Langsam gesprochene Nachrichten): free of charge. Promoting German is part of DW's statutory mandate, and teacher materials are at dw.com/lehrer [EPALE-DW]. Content is protected under German copyright and no Creative Commons licence was found [DW-LEGAL]. **Reference/deep-link only**: link out when online, do not bundle.
- **Goethe-Institut online offers** (Deutsch für dich, Mein Weg nach Deutschland, Vokabeltrainer, Modellsätze): the terms of use restrict copying to personal use [GI-DVT-NUT; GI-NUT]. Reference-only.
- **vhs-Lernportal** (DVV; A1–B1, Alpha, Beruf): "Die Nutzung … ist kostenlos" [VHS-HB]. No content licence was found, so treat it as all rights reserved. Users can be recommended to it.
- **Deutsch im Blick** (COERLL, UT Austin; Zsuzsanna Abrams; 2nd ed. 2017): first-year university German (≈A1–A2) with videos of native speakers. **CC BY 4.0** per the PDF and the Open Textbook Library [DIB-PDF; DIB-OTL]. *Check video licensing separately.* Bundleable with attribution, and the best open source of authentic A1–A2 audio-visual material.
- **Grenzenlos Deutsch**: a free online A1–A2 course for university learners. Licence **not verified** in this run; I recall CC BY-NC-SA [UNVERIFIED-MEMORY]. Do not bundle until confirmed.
- **Wikibooks** (e.g. "German" textbook): CC BY-SA 4.0 (Wikimedia default) [UNVERIFIED-MEMORY].
- **Wiktionary** (en/de): text under CC BY-SA 4.0 (Wikimedia switched from 3.0 to 4.0 in 2023) plus GFDL legacy [UNVERIFIED-MEMORY]. **kaikki.org** provides wiktextract JSONL extracts of all Wiktionary editions; derived data inherits the Wiktionary licence [KAIKKI; WIKTEXTRACT-LREC2022]. The wiktextract code licence is "other" (check its LICENSE file) [WIKTEXTRACT-GH]. Good for lemma, POS, gender, plural, genitive, IPA, inflection tables, glosses and example sentences. English and German glosses only, with no Egyptian Arabic.
- **Tatoeba**: sentences are **CC BY 2.0 FR** by default, and some contributors choose **CC0**. **Audio licences vary per contributor.** The downloads page states that if the licence field is empty the audio may not be reused outside Tatoeba [VERIFIED by checker]. Report 09's count of the export found, for German, only 5,334 CC BY 4.0, 11,262 CC BY-NC 4.0 and 16,344 unlicensed recordings (no CC BY-SA). The per-audio licence is listed in the "Sentences with audio" export. Downloads are updated weekly. Individual audio is fetched at `audio.tatoeba.org/sentences/{lang}/{id}.mp3`, with no bulk audio zip. Tatoeba asks reusers to credit each audio contributor's username and licence [TATOEBA-WIKI; TATOEBA-DL]. Quality is uneven, and German–Arabic pairs are sparse and in MSA.
- **OpenThesaurus**: LGPL, or by choice CC BY-SA 4.0, per the LibreOffice/OpenOffice package README [OT-README; OT-DEBIAN].
- **FreeDict**: most dictionaries are GPL (e.g. eng-ara GPL-2+, deu-eng GPL-3+). deu-ara was not confirmed [FREEDICT-DOC; FREEDICT-DEBIAN]. Including GPL *data* in an app raises copyleft questions, so ship it as a separate downloadable data pack if used at all.
- **Wikimedia Commons / Lingua Libre audio**: Lingua Libre recordings are CC BY-SA 4.0 and uploaded to Commons. Many German pronunciation files (e.g. *De-Molekül.ogg*) are CC BY-SA 4.0, but some are CC BY 2.0 FR or CC BY-SA 3.0. **Check each file's licence template** [LINGUALIBRE; COMMONS-FILE].

### 5. Legal position on reusing word lists

1. **Facts are free.** A word, its gender, its plural, and the fact that it is "an A1 word" are not works. Copyright protects expression, selection and arrangement, not information [UNI-BREMEN; PLUTTE].
2. **Datenbankwerk (§4(2) UrhG; Directive 96/9/EC Art. 3).** A collection is protected as a work if the *selection or arrangement* is the author's own intellectual creation. A pedagogically curated ~650-item exam list arguably meets that standard. The BGH *Gedichttitelliste* line of cases dealt with a selected list of poem titles as a Datenbankwerk [BGH-GEDICHT; UNI-BREMEN]. *Plausible, not established* for the Goethe lists specifically.
3. **Sui generis right (Directive 96/9/EC Art. 7; §§87a–87e UrhG).** This protects a maker who made a *substantial investment in obtaining, verifying or presenting* the contents. Investment in *creating* the data does not count (CJEU C-203/02 *BHB v William Hill*, 9 Nov 2004) [BHB-CJEU]. Extraction or re-utilisation of a *quantitatively or qualitatively substantial part* is reserved to the maker (§87b). Repeated systematic extraction of insubstantial parts can also infringe [UNVERIFIED-MEMORY on §87b(1) S.2]. BGH *Zweite Zahnarztmeinung II* (I ZR 196/08, 2010): 10% of the data volume was not quantitatively substantial, but qualitative substantiality is assessed by the investment embodied in the part taken [UNI-BREMEN/PLUTTE summary]. BGH *HIT BILANZ* (I ZR 290/02, 2005): re-arranging the extracted data does not avoid infringement [HAUFE-HITBILANZ]. Term: 15 years, renewed by substantial changes [UNVERIFIED-MEMORY].
4. **Contract and terms of use.** The Goethe app terms explicitly prohibit copying the vocabulary "or a substantial part" [GI-DVT-NUT]. A contractual claim can arise even where IP is weak.
5. **Text-and-data-mining exception.** §44b UrhG (implementing DSM Directive 2019/790 Art. 4) may permit *internal* computational analysis of lawfully accessible works, unless a machine-readable opt-out is present. The copies must be deleted once no longer needed, and **it does not permit distributing the results as a substitute list** [UNVERIFIED-MEMORY; needs counsel].

**Conservative recommendation.** (a) Never bundle, reproduce or re-key the Goethe/ÖSD/telc lists, Profile deutsch or textbook glossaries. (b) Never assign our A1/A2/B1 tags by lookup against those lists. (c) It is acceptable to *measure* overlap internally as a quality check (e.g. "our A1 set covers 85% of the reference list"), and to make the general factual statement that our curriculum "targets the Goethe-Zertifikat B1". Keep that analysis internal and non-distributed. (d) Document provenance for every lexical item.

### 6. Resource table

| Resource | Levels | Type | Licence | Bundle derived data? | Attribution |
|---|---|---|---|---|---|
| Goethe Wortlisten A1/A2/B1, DTZ list | A1–B1 | Exam word lists | © Goethe-Institut, all rights reserved | **No** (reference/audit only) | n/a |
| Goethe Modellsätze, Vokabeltrainer | A1–C2 | Exam samples, app | © Goethe; ToU restricts copying | **No** | n/a |
| Profile deutsch | A1–C2 | Specification DB | © Klett | **No** | n/a |
| BAMF Rahmencurriculum | A1–B1 | Curriculum | © BMI/Goethe, free PDF, no open licence | **No** (structure as idea only) | Cite as source of inspiration |
| Coursebooks (Hueber, Klett, Cornelsen, Schubert) | A1–C2 | Textbooks, glossaries | © publishers | **No** | n/a |
| DAFlex | A1–C2 | CEFR-graded lexicon | Unverified; sister resources CC BY-NC-SA 4.0 | **No** (unless licence permits; NC blocks if monetised) | Yes |
| GerVLPro | A1–C2 | Productive CEFR list | Unverified | Pending check | Yes |
| Tschirner & Möhring / Jones & Tschirner | — | Frequency dictionary | © Routledge | **No** | n/a |
| SUBTLEX-DE | — | Frequency list | CC BY-NC-ND 3.0 | **No** (internal research only) | Yes |
| wordfreq data | — | Frequency | CC BY-SA 4.0 (+ upstream terms) | Internal ranking yes; redistribute tables only under BY-SA and after upstream check | Yes (wordfreq, SUBTLEX authors, OpenSubtitles) |
| Leipzig corpora downloads | — | Sentences/corpora | CC BY (corpora); CC BY-NC (other data/apps) | **Yes**, derived counts and sentences from CC BY corpora | Yes (Goldhahn et al. 2012) |
| Wiktionary / kaikki.org | all | Dictionary data | CC BY-SA 4.0 (+GFDL) | **Yes**, as BY-SA data pack | Yes, plus share-alike |
| Tatoeba sentences | all | Parallel sentences | CC BY 2.0 FR / CC0 | **Yes** | Yes (sentence IDs/authors) |
| Tatoeba audio | all | Audio | Per contributor (German: CC BY 4.0, CC BY-NC 4.0 or none; see report 09) | **Only** CC BY files (about 5,300 German recordings) | Per-contributor username + licence |
| Lingua Libre / Commons audio | all | Word audio | Mostly CC BY-SA 4.0; per-file | **Yes**, per-file filtered | Per-file author + licence |
| OpenThesaurus | B1+ | Synonyms | LGPL or CC BY-SA 4.0 | **Yes** (choose CC BY-SA) | Yes |
| FreeDict | all | Bilingual dicts | Mostly GPL | Separate optional pack only | Yes |
| Deutsch im Blick | A1–A2 | OER textbook + video | CC BY 4.0 (check video) | **Yes** | Yes |
| Grenzenlos Deutsch | A1–A2 | OER course | Unverified (possibly BY-NC-SA) | Not until verified | — |
| Wikibooks German | A1–B1 | OER text | CC BY-SA 4.0 (memory) | Yes (BY-SA) | Yes |
| DW Learn German / Nicos Weg | A1–B1 | Course, video | © DW, no open licence | **No**; deep-link only | n/a |
| vhs-Lernportal | A1–B1 | Course | Free use, no licence | **No**; recommend only | n/a |

---

## Recommended legally clean data strategy for vocabulary selection and grading

1. **Candidate pool.** Lemmatise German Wiktionary (kaikki.org JSONL) to get ~100k lemmas with POS, gender, plural and IPA. Licence CC BY-SA 4.0.
2. **Frequency ranking.** Compute our own lemma frequencies from Leipzig CC BY corpora (news + web + Wikipedia, 1–10 M sentences each) and from OpenSubtitles-derived counts if their terms allow. Use wordfreq Zipf values as a cross-check only. Split compounds before counting coverage.
3. **Initial level assignment (our own work).** Map frequency bands to levels using report 01's cumulative targets: A1 ≈ top 650 by a *spoken/everyday-weighted* rank, A2 ≈ 1,300, B1 ≈ 2,400, B2 ≈ 4,000, C1 ≈ 7,000. Then adjust by hand for (a) thematic necessity in the Rahmencurriculum Handlungsfelder, as ideas and not copied lists (e.g. *Krankenkasse*, *Termin*, *Rezept* are A1/A2 despite their frequency), (b) learnability for Egyptian Arabic speakers (cognates and loanwords such as *Doktor*, *Telefon*, *Computer*, *Tomate*), and (c) grammar-function words. Record the rationale per item. This expert curation is our own Datenbankwerk.
4. **Medical layer.** Build it from open sources: Wiktionary medical categories, Wikipedia (de) medical article vocabulary (CC BY-SA), our own authored dialogues, and Latin–German doublets such as *Hypertonie*/*Bluthochdruck*. Reference-only checks against FSP preparation books are allowed. Do not copy them.
5. **Audit, internal only.** Under counsel-confirmed §44b TDM conditions, or by manual expert spot-check, compare our A1–B1 sets against the Goethe lists and DAFlex/GerVLPro distributions. Report aggregate overlap. Do not import missing words automatically: an editor decides each addition on frequency or thematic grounds and records that decision.
6. **Examples and audio.** Prefer original sentences written by our team and recorded by our own speakers, which gives full rights and consistent quality for offline audio. Supplement with Tatoeba CC BY/CC0 sentences and Lingua Libre CC BY-SA word audio. Filter audio by licence before bundling.
7. **Egyptian Arabic glosses.** No open German–Egyptian Arabic dictionary was found. Glosses must be authored in-house and reviewed by native Egyptian speakers. This is the core proprietary asset.
8. **Packaging.** Ship two artefacts. (a) The app plus original content under our licence. (b) A `data/open/` pack containing Wiktionary-derived, OpenThesaurus and Lingua Libre material under CC BY-SA 4.0, with a machine-readable `ATTRIBUTION.json` (source, author, licence, URL, modification note) and an in-app "Credits & Licences" screen. Keep CC BY items (Tatoeba, Leipzig, Deutsch im Blick) attributed in the same manifest.
9. **Provenance field on every record:** `source_id`, `licence`, `retrieved_at`, `transform`. Let CI fail the build if a record carries NC, ND, "all rights reserved" or unknown.

## Implications for the app design

- Add a licence gate in the data pipeline: whitelist {CC0, CC BY, CC BY-SA, LGPL-for-data-pack}, and block {NC, ND, unknown, ©}.
- Display "Aligned to CEFR and Goethe-Zertifikat level targets". Do not state "official Goethe word list", and do not use Goethe/telc logos (trademark).
- Budget for original audio recording in Egyptian Arabic plus Standard German. Open audio covers single words better than sentences.
- Link out to DW Nicos Weg, vhs-Lernportal and Goethe Modellsätze as "free external practice" when online. These are good complements for listening, and linking costs nothing legally.
- Re-verify DAFlex, GerVLPro and Grenzenlos Deutsch licences before relying on them. If GerVLPro is CC BY(-SA), it becomes the best open CEFR-grading signal.

## Open questions and risks

- The DAFlex, GerVLPro, Grenzenlos Deutsch, DW and Leipzig per-corpus licences need direct confirmation, since fetching was blocked.
- The SUBTLEX-in-wordfreq licence interplay is unresolved.
- It is not settled whether the Goethe lists qualify as a Datenbankwerk and/or a §87a database. A §44b TDM audit needs counsel sign-off.
- The Deutsch im Blick videos may carry different terms from the CC BY text.
- No peer-reviewed comparison of coursebook effectiveness exists.
- There are no open Egyptian Arabic lexical resources for German, so authoring cost is high.

## Reference list

- [GZ-A1-WL] Goethe-Institut. *Start Deutsch 1 Wortliste.* https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf [VERIFIED]
- [GZ-A1-PT] Goethe-Institut (2024). *Start Deutsch 1 – Prüfungsziele, Testbeschreibung.* https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf [VERIFIED]
- [GZ-B1-WL] Goethe-Institut. *Goethe-Zertifikat B1 Wortliste.* https://www.goethe.de/pro/relaunch/prf/da/Goethe-Zertifikat_B1_Wortliste.pdf [VERIFIED]
- [DTZ-WL] Goethe-Institut. *DTZ Wortliste.* https://www.goethe.de/resources/files/pdf209/dtz_wortliste.pdf [VERIFIED]
- [GI-DVT-NUT] Goethe-Institut. *Vokabeltrainer – Nutzungsbedingungen.* https://www.goethe.de/prj/dvt/de/nut.html [VERIFIED]
- [GI-NUT] Goethe-Institut. *Terms of use.* https://www.goethe.de/ins/de/en/nut.html [VERIFIED]
- [PROFILE-KLETT] Glaboniat, M., Müller, M., Rusch, P., Schmitz, H., Wertenschlag, L. (2013). *Profile deutsch.* Klett. https://www.klett-sprachen.de/profile-deutsch/t-396/9783126065184 [VERIFIED]
- [RC-2017] Goethe-Institut / BAMF (2017). *Rahmencurriculum für Integrationskurse.* https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf [VERIFIED]
- [HUEBER-SPN] Hueber. *Schritte plus Neu 1+2 Glossar* (shop page). https://shop.hueber.de/en/schritte-plus-neu-1-2-gloss-dt-engl-978-3-19-171081-1.html [VERIFIED]
- [HUEBER-MENSCHEN-AR] Hueber (2016). *Menschen A1 Glossar Deutsch-Arabisch*, ISBN 978-3-19-791901-0 (sample). https://shop-hu.hueber.de/media/hueber_dateien/Internet_Muster/Red1/9783197919010_Muster_1.pdf [VERIFIED]
- [KLETT-DM-AR] Klett. *Das neue Deutschmobil 1 – Glossar Deutsch-Arabisch.* https://www.klett-sprachen.de/downloads/9621/das-neue-deutschmobil-1-glossar-deutsch-arabisch/pdf [VERIFIED]
- [TELC-MED-MAT] telc. *German for Medicine and Nursing – teaching materials.* https://telc.net/en/teaching-materials/teaching-materials-for-business-and-vocational-german/german-for-medicine-and-nursing [VERIFIED]
- [AUGSBURG-DIALOG] (Author not captured) (2022). Analysis of dialogues in *Menschen* and *Netzwerk* A1–A2. University of Augsburg OPUS. https://opus.bibliothek.uni-augsburg.de/opus4/files/113552/113552.pdf [VERIFIED (document); authors/venue incomplete]
- [HOFFMANN-KRIT] Hoffmann, L. *Lehrmittelkriterien DaF/DaZ.* TU Dortmund. https://home.edo.tu-dortmund.de/~hoffmann/ABC/Lehrmittelkriterien.pdf [VERIFIED; non-peer-reviewed]
- [DUBE-WILBUER] Dube, J., & Wilbuer, M. *Sprachsensibilität in DaF/DaZ-Lehrwerken der beruflichen Bildung.* Univ. Duisburg-Essen. https://uni-due.de/imperia/md/content/prodaz/dube_wilbuer_sprachsensibilitaet_daf_daz_lehrwerken_berufliche_bildung.pdf [VERIFIED]
- [GI-ALX-MED] Goethe-Institut Alexandria. *Deutsch für Medizin.* https://www.goethe.de/ins/eg/de/sta/alx/kur/fsm.html [VERIFIED]
- [GI-UP4JOBS] Goethe-Institut Ägypten. *Up4Jobs Programm.* https://www.goethe.de/ins/eg/de/m/spr/eng/upj.html [VERIFIED]
- [DAFLEX] François, T., Kerres, P., De Meyere, D., & Suñer Muñoz, F. *DAFlex.* CENTAL, UCLouvain. https://cental.uclouvain.be/cefrlex/daflex/ [VERIFIED]
- [CEFRLEX-FLE] CENTAL. *Download FLELex* (CC BY-NC-SA 4.0). https://cental.uclouvain.be/cefrlex/flelex/download/ [VERIFIED]
- [CEFRLEX-NT2] CENTAL. *Download NT2Lex* (CC BY-NC-SA 4.0). https://cental.uclouvain.be/cefrlex/nt2lex/download [VERIFIED]
- [GERVLPRO] Michael, N.-M., Hülsing, A., & Horbach, A. (2026). GerVLPro: A CEFR-graded vocabulary list of L2 learners' productive vocabulary in German. *LREC 2026.* https://aclanthology.org/2026.lrec-1.935/ [VERIFIED]
- [LCC-USAGE] Leipzig Wortschatz. *Terms of Usage.* https://wortschatz.uni-leipzig.de/en/usage [VERIFIED]
- [LCC-DOWNLOAD] Leipzig Wortschatz. *Download.* https://wortschatz.uni-leipzig.de/en/download [VERIFIED]
- [GOLDHAHN2012] Goldhahn, D., Eckart, T., & Quasthoff, U. (2012). Building large monolingual dictionaries at the Leipzig Corpora Collection: From 100 to 200 languages. *Proceedings of LREC 2012*, 759–765. [COULD-NOT-VERIFY title/pages; citation requirement VERIFIED via LCC publications page by original author]
- [SUBTLEX-DE] Brysbaert, M., Buchmeier, M., Conrad, M., Jacobs, A. M., Bölte, J., & Böhl, A. (2011). The word frequency effect: A review of recent developments and implications for the choice of frequency estimates in German. *Experimental Psychology*, 58(5), 412–424. https://doi.org/10.1027/1618-3169/a000123 [VERIFIED by checker: Crossref]
- [SUBTLEX-OSF] SUBTLEX-DE distribution wiki (CC BY-NC-ND 3.0). https://osf.io/479um/wiki [VERIFIED]
- [WORDFREQ] Speer, R. *wordfreq* 3.1.1 (PyPI; README licence section). https://pypi.org/project/wordfreq [VERIFIED by checker: code Apache, data CC BY-SA 4.0]
- [WORDFREQ-SUNSET] Speer, R. *SUNSET.md.* https://github.com/rspeer/wordfreq/blob/master/SUNSET.md [VERIFIED by checker: data is a snapshot up to 2021; note dated Sept 2024]
- [TM2019] Tschirner, E., & Möhring, J. (2019). *A Frequency Dictionary of German* (2nd ed.). Routledge. https://www.routledge.com/A-Frequency-Dictionary-of-German-Core-Vocabulary-for-Learners/Tschirner-Mohring/p/book/9781138659780 [VERIFIED]
- [EPALE-DW] EPALE (European Commission). *Kostenlos Deutsch lernen: das Angebot der Deutschen Welle.* https://epale.ec.europa.eu/de/resource-centre/content/kostenlos-deutsch-lernen-das-angebot-der-deutschen-welle-fuer-deutschlerner [VERIFIED]
- [DW-LEGAL] MTR Legal. *Legal lexicon: Deutsche Welle* (copyright status). https://www.mtrlegal.com/en/wiki/deutsche-welle [VERIFIED; non-scholarly lead, needs DW imprint confirmation]
- [VHS-HB] DVV. *vhs-Lernportal Bedienungsanleitung Deutsch.* https://www.vhs-lernportal.de/wws/bin/4007242-4008514-4-dvv_bedanl_deutsch_web.pdf [VERIFIED]
- [DIB-PDF] Abrams, Z. (2017). *Deutsch im Blick* (2nd ed.). COERLL, University of Texas at Austin. CC BY 4.0. https://coerll.utexas.edu/dib/pdfs/intro.pdf [VERIFIED]
- [DIB-OTL] Open Textbook Library. *Deutsch im Blick.* https://open.umn.edu/opentextbooks/textbooks/249 [VERIFIED]
- [KAIKKI] Ylonen, T. kaikki.org dictionary extracts. https://kaikki.org/dictionary/ [VERIFIED (via wiktextract page)]
- [WIKTEXTRACT-LREC2022] Ylonen, T. (2022). Wiktextract: Wiktionary as machine-readable structured data. *Proceedings of LREC 2022*, 1317–1325. https://aclanthology.org/2022.lrec-1.140/ [VERIFIED (title/venue); pages UNVERIFIED-MEMORY]
- [WIKTEXTRACT-GH] tatuylonen/wiktextract. https://www.github.com/tatuylonen/wiktextract [VERIFIED]
- [TATOEBA-WIKI] Tatoeba wiki: *Using the Tatoeba corpus / licences.* https://en.wiki.tatoeba.org/history/show-version/3365 [VERIFIED]
- [TATOEBA-DL] Tatoeba. *Downloads.* https://tatoeba.org/en/downloads [VERIFIED by checker: sentences CC BY 2.0 FR, part CC0 1.0; audio licence chosen per contributor; empty field = no reuse outside Tatoeba]
- [OT-README] OpenThesaurus – README (LibreOffice/OpenOffice package; LGPL or CC BY-SA 4.0). https://git.stg.centos.org/source-git/mythes-de/raw/c8/f/README.txt [VERIFIED]
- [OT-DEBIAN] Debian. *openthesaurus copyright.* https://metadata-backend.ftp-master.debian.org/changelogs/main/o/openthesaurus/stable_copyright [VERIFIED]
- [FREEDICT-DOC] FreeDict documentation. https://freedict.org/documentation/ [VERIFIED]
- [FREEDICT-DEBIAN] Debian sources: freedict copyright. https://sources.debian.org/copyright/license/freedict/2022.04.21-1 [VERIFIED]
- [LINGUALIBRE] Wikipedia. *Lingua Libre* (licence CC BY-SA 4.0). https://en.wikipedia.org/wiki/Lingua_Libre [VERIFIED; tertiary, confirm at lingualibre.org]
- [COMMONS-FILE] Wikimedia Commons. *File:De-Molekül.ogg.* https://commons.wikimedia.org/wiki/File:De-Molek%C3%BCl.ogg [VERIFIED]
- [EU-DBD] Directive 96/9/EC of the European Parliament and of the Council of 11 March 1996 on the legal protection of databases. OJ L 77, 27.3.1996, 20–28. https://eur-lex.europa.eu/eli/dir/1996/9/oj [UNVERIFIED-MEMORY]
- [URHG-87B] Urheberrechtsgesetz §87b. https://www.gesetze-im-internet.de/urhg/__87b.html [VERIFIED]
- [BHB-CJEU] CJEU (Grand Chamber), C-203/02, *The British Horseracing Board Ltd v William Hill Organization Ltd*, 9 Nov 2004, press release. https://curia.europa.eu/en/actu/communiques/cp04/aff/cp040089en.pdf [VERIFIED]
- [UNI-BREMEN] Universität Bremen, Wissensplattform Urheberrecht. *9. Schutz von Datenbanken.* https://www.uni-bremen.de/urheberrecht/wissensplattform/9-schutz-von-datenbanken [VERIFIED]
- [PLUTTE] Plutte, N. *Rechtlicher Schutz von Datenbanken.* https://www.ra-plutte.de/rechtlicher-schutz-von-datenbanken-alles-wichtige-im-ueberblick [VERIFIED; practitioner commentary, non-scholarly lead]
- [BGH-ZAHNARZT] BGH, Urteil v. 01.12.2010 – I ZR 196/08 (*Zweite Zahnarztmeinung II*). [VERIFIED via secondary summaries]
- [HAUFE-HITBILANZ] BGH, Urteil v. 21.07.2005 – I ZR 290/02 (*HIT BILANZ*). https://www.haufe.de/id/entscheidung/bgh-urteil-vom-21072005-i-zr-29002-HI1406401.html [VERIFIED]
- [BGH-GEDICHT] BGH, Teilurteil v. 24.05.2007 – I ZR 130/04 (*Gedichttitelliste I*). https://www.haufe.de/id/entscheidungen/bgh-teilurteil-vom-24052007-i-zr-13004-HI1768155.html [VERIFIED]
- [DSM-44B] §44b UrhG (Text und Data Mining), implementing Directive (EU) 2019/790 Art. 4. https://www.gesetze-im-internet.de/urhg/__44b.html [UNVERIFIED-MEMORY]

---

## Verification log (independent checker, 2026-11-29)

Method: direct fetch of the Tatoeba downloads page and the wordfreq PyPI metadata and SUNSET.md (all reachable), Crossref for SUBTLEX-DE. Leipzig, CENTAL (DAFlex/FLELex), OSF (SUBTLEX licence), ACL Anthology (GerVLPro), Open Textbook Library and goethe.de returned 403 to the checker; WebSearch was unavailable. Those licence claims keep the original author's tags and remain open.

- **Corrected:** Tatoeba audio licences. No CC BY-SA was observed for German; empty-licence recordings may not be reused outside Tatoeba, so only about 5,300 German recordings (CC BY) are bundleable.
- **Clarified:** wordfreq/SUBTLEX: wordfreq reports a permission from Brysbaert for any-purpose use with credit; the conservative recommendation is unchanged.
- **Confirmed:** Tatoeba sentences CC BY 2.0 FR with some CC0; wordfreq code Apache and data CC BY-SA 4.0; wordfreq frozen at 2021 data; SUBTLEX-DE citation.
- **Still unverified (high priority before any import):** DAFlex and GerVLPro licences, Leipzig per-corpus CC BY, SUBTLEX-DE CC BY-NC-ND 3.0, Deutsch im Blick CC BY 4.0, Goethe terms of use.

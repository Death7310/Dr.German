# 01 — The CEFR framework and the German certification ecosystem

Research date: 2026-11-29. Scope: specification basis for the Dr.German A1–C2 curriculum and the medical module.

**Method and verification caveat.** Direct fetching was blocked in this run: api.crossref.org, www.goethe.de, rm.coe.int and huggingface.co all returned proxy 403. Verification used WebSearch only. A reference is tagged **[VERIFIED]** when its exact title, URL or document appeared in a search result during this run, and the stated fact came from the result snippet. It is tagged **[UNVERIFIED-MEMORY]** when it is recalled from training. Exam timings come from Goethe-Institut PDFs and pages as excerpted in search results. Check them against the current *Durchführungsbestimmungen* before you ship exam simulators.

---

## Executive summary

- The CEFR has six levels, A1 < A2 < B1 < B2 < C1 < C2. The 2020 Companion Volume (CV) adds a **Pre-A1** band, keeps the "plus" levels (A2+, B1+, B2+), and adds new descriptor scales for **mediation**, **online interaction** and **plurilingual/pluricultural competence** [COE-CV2020; COE-CV-PAGE]. Model curriculum outcomes on the CV's four modes (reception, production, interaction, mediation), not only on the four skills. Mediation is central for the physician persona: explaining findings to patients and summarising a case for a colleague are mediation tasks.
- For German, the operational specification is **Profile deutsch** (Glaboniat, Müller, Rusch, Schmitz, Wertenschlag; Langenscheidt 2005, Klett edition 2013) [PROFILE-DDB; PROFILE-KLETT]. The specification also draws on the Goethe exam handbooks and word lists and on the **BAMF Rahmencurriculum für Integrationskurse** (Goethe-Institut for the BMI, 2006; revised 2016/2017) [RC-2017].
- Goethe exams use a 60% pass mark per module from B1 up. B1 (a joint exam with ÖSD), B2, C1 and C2 are **modular**: each module can be taken and certified on its own [GZ-B1-INFO; GZ-B2-INFO; GZ-C1-W24; GZ-C2-DFB]. The **modular C1 in its new format has been in force worldwide since 1 Jan 2024**. It has Lesen 65 min, Hören about 40 min, Schreiben 75 min and Sprechen about 20 min (paired), with 20 min preparation [GZ-C1-W24; GZ-C1-MS]. A1 (Start Deutsch 1) and A2 are still **non-modular**, with a written part and an oral part. The A2 rules dated 1 Sept 2025 do not show a modular redesign [GZ-A2-DFB].
- Hours: the Goethe-Institut gives cumulative indicative totals of about 150/300/450/600/750/900 teaching units (UE, 45 min) for A1–C2 [GI-NIVEAU]. The German integration course has 600 UE of language plus 100 UE of orientation for a target of B1 (IntV §10). Literacy courses have 900 UE of language, and up to 300 UE can be repeated [INTV-10; VERW-IK]. FSI places German in Category II, at about 36 weeks or 900 class hours for English L1 speakers [FSI]. **No robust published figure exists for time-to-level for Arabic-L1 or Egyptian learners.** BAMF statistics show that a large minority of integration-course takers do not reach B1 within the standard allocation [BT-DTZ; BAMF-IKS-2023].
- Vocabulary: the Goethe A1 list has about 650 entries, of which about half are expected to be active [GZ-A1-PT]. The B1 list has about 2,400 lexical units [GZ-B1-WL]. The A2 total (about 1,300 is often quoted) **could not be verified**. For reading, Nation (2006) estimates 8,000–9,000 word families for 98% coverage of written text and 6,000–7,000 for spoken text [NATION2006]. Schmitt, Jiang and Grabe (2011; 661 participants) found a relatively linear relation between coverage and comprehension, with no threshold, and concluded that 98% is the more reasonable target for academic texts [SJG2011, VERIFIED by checker]. The point values (about 60% comprehension at 95% coverage, about 70% at 98%) are COULD-NOT-VERIFY.
- Legal levels: **A1** for spousal reunification (§30 AufenthG) [BT-WD3; BVERWG-10C12]. **B1** for naturalisation (§10 StAG) [STAG]. **B2 general plus C1 Fachsprache** for physicians, under the GMK Eckpunkte of 26/27 June 2014 [AEB-FSP; NI-FSP; BW-FSP]. **B2 (sometimes B1)** for nursing recognition, depending on the Land, increasingly via a *Fachsprachenprüfung Pflege B2* [HB-PFLEGE; BE-PFLEGE]. Universities require **DSH-2 / TestDaF TDN 4×4 / C1** [TESTDAF-GI].

---

## Findings by sub-question

### 1. The CEFR itself

**Levels and structure.** The 2001 CEFR defines three bands (A Basic User, B Independent User, C Proficient User), each split into two levels [COE-2001]. The 2020 CV (a) updates the 2001 descriptors, with most change at A1 and the C levels, (b) adds Pre-A1, (c) adds scales for mediation, online interaction, and plurilingual/pluricultural competence, and (d) makes the scales modality-inclusive, covering sign languages too [COE-CV2020; COE-CV-PAGE]. Plus levels (A2+, B1+, B2+) mark performance that is strong within a level but does not yet meet the next one [COE-CV2020].

**Activity model.** The CV organises descriptive scales into four modes of communication: **reception** (listening, reading, audio-visual), **production** (spoken, written), **interaction** (spoken, written, online) and **mediation** (mediating a text, mediating concepts, mediating communication, plus mediation strategies) [COE-CV2020; CAMB-MED]. A Cambridge paper summarising the CV describes "mediating a text" as taking a text the user has heard or read and reformulating it for someone else [CAMB-MED]. This maps directly onto doctor–patient explanation and *Arztbrief* writing.

**Global scale (abbreviated paraphrase of CEFR Table 1)** [COE-2001] [UNVERIFIED-MEMORY wording]:
- **A1**: understands and uses familiar everyday expressions; introduces self; asks and answers simple personal questions; interacts if the partner talks slowly.
- **A2**: understands frequent expressions on immediate relevance (family, shopping, work); handles simple routine exchanges; describes background and immediate needs.
- **B1**: understands main points of clear standard input on familiar matters; deals with most travel situations; produces simple connected text; describes experiences, hopes, reasons.
- **B2**: understands main ideas of complex texts, including technical discussion in own field; interacts with fluency and spontaneity; produces clear detailed text and argues a viewpoint.
- **C1**: understands demanding, longer texts and implicit meaning; expresses self fluently without much obvious searching; uses language flexibly for social, academic and professional purposes; produces well-structured detailed text on complex subjects.
- **C2**: understands virtually everything; summarises and reconstructs arguments from different sources; expresses self spontaneously and precisely, differentiating finer shades of meaning.

**Self-assessment grid.** CEFR Table 2 is the self-assessment grid. It crosses the six levels with Understanding (Listening, Reading), Speaking (Spoken Interaction, Spoken Production) and Writing [COE-2001]. It is also the basis of the European Language Portfolio. *Design use:* this is the obvious source for onboarding self-placement, but self-assessment should be checked with a short adaptive placement test.

### 2. German-specific operationalisation

**Profile deutsch.** Profile deutsch was a trinational project of Austria, Germany and Switzerland, started on the initiative of the Council of Europe. It specifies the CEFR levels for German with concrete *Kann-Beschreibungen*, speech acts (*Sprachhandlungen*), notions, themes, text types, strategies and grammar, by level. It shipped as a book plus a searchable CD-ROM (v2.0, Langenscheidt 2005; Klett 2013, ISBN 978-3-12-606518-4; authors Glaboniat, Müller, Rusch, Schmitz, Wertenschlag) [PROFILE-DDB; PROFILE-KLETT; OSD-PROFILE]. It covers A1–C2. The C levels were added after the original A1–B2 release [UNVERIFIED-MEMORY].

**Goethe-Institut exam suite (current formats as surfaced in this run).**

| Exam | Structure | Timing | Scoring / pass |
|---|---|---|---|
| **Goethe-Zertifikat A1: Start Deutsch 1** (adults) | Written single exam: Hören, Lesen, Schreiben; oral **group** exam | Hören ~20, Lesen 25, Schreiben 20, Sprechen ~15 min; total ~80 min | Max 100 points (75 written + 25 oral) [GZ-A1-PT, 2024 ed.]. Pass threshold 60 [UNVERIFIED-MEMORY]. |
| **Fit in Deutsch 1** (youth, 10–16) | Same four parts | ~75 min | Max 60; weighted scoring [FIT1-PT] |
| **Goethe-Zertifikat A2** (adult and Fit 2 share a format) | Two mandatory parts: written and oral; not modular | Lesen ~30, Hören ~30, Schreiben ~30, Sprechen ~15 min [UNVERIFIED-MEMORY] | 60% pass [UNVERIFIED-MEMORY]; rules dated 1 Sept 2025 [GZ-A2-DFB] |
| **Goethe-Zertifikat B1** (Goethe and ÖSD joint) | Modular: Lesen, Hören, Schreiben, Sprechen | Lesen 65, Hören ~40, Schreiben 60 (written ~165 min); Sprechen ~15 (pair) / ~10 (single) | 100 points per module, **pass 60 per module** [GZ-B1-INFO; GZ-B1-DFB] |
| **Goethe-Zertifikat B2** (modular, new format) | Lesen, Hören, Schreiben, Sprechen (pair) | Lesen 65, Hören ~40, Schreiben 75, Sprechen ~15 min | Modules separately certifiable; results in 1–2 weeks [GZ-B2-INFO]. 60% per module [UNVERIFIED-MEMORY, consistent with B1/C1] |
| **Goethe-Zertifikat C1** (modular, worldwide since 1 Jan 2024) | Three written group modules + oral pair module | Lesen 65, Hören ~40, Schreiben 75 (≈180 min written); Sprechen ~20 min + 20 min preparation; Teil 1 talk (choice of 2 topics), Teil 2 discussion/debate | Standard-setting confirmed a **60% pass mark** for Lesen/Hören [GZ-C1-W24; GZ-C1-MS; GZ-C1-HB; GZ-C1-SS] |
| **Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom** | 4 modules, separately or together; module certificates together equal the full certificate | Schreiben 80 min; Hören ~?; Sprechen ~15 min (one source says ~35); recommended age 18+ | 60% [UNVERIFIED-MEMORY]; regs Sept 2025 [GZ-C2-INFO; GZ-C2-DFB] |

*Known gaps:* the A2 per-part timings and the C2 Lesen/Hören timings were inconsistent or missing in the search snippets. Fetch the PDFs (goethe.de/pro/relaunch/prf/...) when the host is reachable.

**Other exam providers.**
- **telc Deutsch** (telc gGmbH): general exams A1–C2. **telc Deutsch B1·B2 Pflege** has been offered since 2013 and tests all four skills, with a three-part oral exam. **telc Deutsch B2·C1 Medizin** and **telc Deutsch B2·C1 Medizin Fachsprachprüfung** for physicians report B2 or C1 separately for writing and speaking [TELC-PFLEGE; TELC-MED; TELC-MED-FSP]. Several Länder accept telc Medizin results only for some purposes. The authoritative FSP is the chamber's or authority's own exam (see §7).
- **ÖSD** (Österreichisches Sprachdiplom): A1–C2. It is joint owner of the Goethe/ÖSD B1, and the Profile deutsch partner for Austria [OSD-PROFILE].
- **TestDaF**: results are TDN 3, 4 or 5 per skill, corresponding to B2–C1. TDN 3 and the lower half of TDN 4 are about B2; the upper half of TDN 4 and TDN 5 are about C1. Reading and listening are scored objectively; writing and speaking are rated against criteria. Paper and digital formats exist [TESTDAF-GI]. The usual admission requirement is TDN 4 in all four parts [UNVERIFIED-MEMORY].
- **DSH** (Deutsche Sprachprüfung für den Hochschulzugang): run by individual universities. Results are DSH-1, DSH-2 and DSH-3; DSH-2 is the standard admission level, roughly C1 [UNVERIFIED-MEMORY; the DSH framework regulation by HRK/KMK was not verified in this run].
- **Deutsch-Test für Zuwanderer (DTZ)**: a scaled A2–B1 test that ends the integration course. It has a 100-min written exam (Hören, Lesen, Schreiben) and a ~15-min paired oral exam, and yields an overall A2 or B1 [INTTESTV-3; BAMF-ABSCHLUSS]. g.a.s.t. has administered it since January 2023 [GAST-DTZ].
- **Deutsches Sprachdiplom der KMK (DSD I / DSD II)**: a school exam at A2/B1 (DSD I) and B2/C1 (DSD II), offered at schools abroad [UNVERIFIED-MEMORY]. It is relevant only to Egyptian secondary pupils at DSD schools.

### 3. Hours of instruction and time-to-level

- **Goethe-Institut** indicative cumulative teaching units (45 min): A1 ~150, A2 ~300, B1 ~450, B2 ~600, C1 ~750, C2 ~900 [GI-NIVEAU]. Other Goethe pages give course-format figures, such as standard courses of 75 UE (A1–B1) and 85 UE (B2–C2) per sub-level; this shows the figures are local and indicative [GI-NIVEAU].
- **Integration course (statutory)**: 700 hours in total, of which 600 UE are language and 100 UE are orientation, with a target of B1 [INTV-10; VERW-IK]. Special courses, including literacy courses, have 900 UE of language plus 100 UE of orientation, and up to 300 UE can be repeated once [VERW-IK]. So the German state budgets **600 UE (~450 clock hours) from zero to B1 for literate adults in intensive classroom instruction**.
- **FSI**: German is in Category II, at about 36 weeks or 900 class hours to professional working proficiency for English L1 speakers [FSI]. This is not transferable to Arabic L1 speakers. FSI does not publish non-English baselines.
- **ALTE/Cambridge guided learning hours**: approximately A2 180–200, B1 350–400, B2 500–600, C1 700–800, C2 1,000–1,200 for English [UNVERIFIED-MEMORY]. These hours are guided only and exclude self-study.
- **Arabic L1 evidence**: BAMF evaluates DTZ outcomes **per person** (highest level reached) since 2018, because per-attempt rates understated success [BT-DTZ]. A BAMF statement reports >90% of general-course participants reaching A2 *or* B1 [BAMF-IKS-2023 via Bundestag print]. A B1-only rate split by nationality (Syria, Egypt) was **not retrievable** in this run. The 2023 report has a DTZ table by result for 2012–2023 [BAMF-IKS-2023]. The BAMF evaluation of integration courses (EvIk, Forschungsbericht 33, Tissot et al. 2019) found that refugees who attended courses rated their German higher [BAMF-FB33]. BAMF Working Paper 72 found no difference in gains between refugees and other migrants [BAMF-WP72]. *Evidence status:* there is no peer-reviewed estimate of hours-to-B1 for Arabic-L1 adults. Treat the Goethe/IntV figures as planning priors and log real time-to-level in the app (offline, opt-in) to calibrate them.

### 4. Vocabulary size per level

- **Official lists**: Goethe A1 (Start Deutsch 1) has about 650 entries, with about half expected active; it is split into thematic word groups plus an alphabetical list [GZ-A1-PT; GZ-A1-WL]. The Goethe B1 list has about 2,400 lexical units, alphabetical with example sentences [GZ-B1-WL]. The Goethe A2 list is an extract from the exam specification published with Hueber; its total was **not verified** (the common figure of ~1,300 is [UNVERIFIED-MEMORY]). A separate **DTZ Wortliste** exists [DTZ-WL].
- **Size–level mapping**: Milton and Alexiou (2009) tabulated vocabulary size by CEFR level for English (XLex, max 5,000) and French (e.g. A1 French ≈1,160). The German figures are not directly covered [MILTON-ALEXIOU-2009; MILTON-ALEXIOU-GALA]. Their Greek study suggests that inflection-rich languages need more lemmas for the same coverage [MILTON-ALEXIOU-GALA]. This is plausibly true of German too, but it has not been tested for German. Rough English mapping: A1 <1,500; A2 1,500–2,500; B1 2,750–3,250; B2 3,250–3,750; C1 3,750–4,500; C2 4,500–5,000 XLex [UNVERIFIED-MEMORY].
- **Coverage thresholds**: Nation (2006) gives 8,000–9,000 families (written) and 6,000–7,000 (spoken) at 98% coverage [NATION2006]. van Zeeland and Schmitt (2013) found that 95% may suffice for listening, reachable with 2,000–3,000 families [VZS2013; SCHMITT2017-REPL]. Schmitt, Jiang and Grabe (2011, *MLJ* 95(1):26–43) found a relatively linear relation and no threshold, recommending 98% for academic reading [SJG2011, VERIFIED by checker]; the point values 90%→~50%, 95%→~60%, 98%→~70% are COULD-NOT-VERIFY. German word families are less straightforward because of compounding: a 98% coverage target in tokens needs compound decomposition before it can be counted.
- **German frequency dictionaries**: Jones and Tschirner (2006, Routledge; 4.2 M-token corpus). Tschirner and Möhring (2nd ed., 2019/2020, Routledge), with the 5,000 most frequent lemmas from a 20 M-token corpus, an extended Herder/BYU corpus [TM2019].
- **CEFR-graded German lexicon**: DAFlex (François, Kerres, De Meyere, Suñer Muñoz; CENTAL, UCLouvain) gives lemma frequency distributions across A1–C2 in graded textbooks and readers. It is receptive in orientation [DAFLEX]. GerVLPro (Michael, Hülsing and Horbach, LREC 2026) is a productive CEFR-graded German list built from learner corpora [GERVLPRO]. Licences are covered in report 02.

### 5. Grammar progression (consensus synthesis)

Sources: Profile deutsch grammar inventory, Goethe *Prüfungsziele/Testbeschreibung* handbooks, the Rahmencurriculum, and textbook scope-and-sequence (Schritte plus neu, Menschen, Netzwerk neu). The allocation below is the **textbook consensus** [UNVERIFIED-MEMORY overall; PROFILE-KLETT and RC-2017 verified as existing]. Treat it as "established practice", not as an empirically validated developmental order. The one partly validated order is the processability/ZISA sequence for word order: SVO → adverb fronting → verb separation → inversion → verb-final in subordinate clauses (Clahsen, Meisel and Pienemann 1983) [UNVERIFIED-MEMORY]. It supports teaching V2/separable verbs early and verb-final clauses at A2.

- **A1**: present tense (regular, *sein/haben*, common irregulars), V2 statements, W-questions, yes/no inversion, imperative (Sie/du), separable verbs, modal verbs (*können, müssen, möchten, wollen*), nominative/accusative, definite/indefinite/negative articles, *nicht/kein*, possessives, personal pronouns (nom./acc.), Perfekt of frequent verbs (late A1), prepositions of time/place (*in, an, um, am*), numbers, clock time, *es gibt*.
- **A2**: Perfekt (full) plus Präteritum of *sein/haben/modals*, dative (articles, pronouns, verbs with dative), two-way prepositions (*Wechselpräpositionen*), adjective declension (introduced), comparative/superlative, subordinate clauses with *weil, dass, wenn, ob*, *deshalb/trotzdem*, reflexive verbs, *werden* (becoming), genitive *-s* names, *würde/hätte* for politeness.
- **B1**: Präteritum (narrative), Plusquamperfekt, Konjunktiv II (present and past for wishes/advice), passive (present, Präteritum, with modals), relative clauses (nom./acc./dat.), infinitive with *zu*, *um…zu/damit*, *obwohl, während, bevor, nachdem, seit*, two-part connectors (*entweder…oder, nicht nur…sondern auch, sowohl…als auch*), Futur I, genitive prepositions (*wegen, trotz*), n-declension.
- **B2**: passive variants (Zustandspassiv, *sich lassen*, *-bar*), Partizip I/II as attributes, nominalisation (intro), Konjunktiv I (indirect speech, reading), modal particles, verbs/adjectives/nouns with fixed prepositions plus *da(r)-/wo(r)-* compounds, subjective modal verbs (intro), complex connectors (*je…desto, falls, indem, sodass*).
- **C1**: extended attributive participles, nominal vs verbal style transformations, Konjunktiv I production, subjective modality (*soll/will/dürfte*), *Funktionsverbgefüge* (*zur Verfügung stellen, in Frage kommen*), complex sentence architecture, text cohesion, register shifts. **Medical Fachsprache is mostly C1-type nominal style**, for example *Die Aufnahme erfolgte bei Verdacht auf…*.
- **C2**: stylistic variation, idiomaticity, rare morphology, rhetorical structures, implicit meaning, regional/national variants (A/CH).

### 6. Themes, speech acts, text types per level (Profile deutsch / Rahmencurriculum)

The 2017 Rahmencurriculum organises the integration course around **Handlungsfelder** such as Ämter und Behörden, Arbeit, Arbeitssuche, Aus- und Weiterbildung, Betreuung und Ausbildung der Kinder, Einkaufen, Gesundheit, Medien und Mediennutzung, Mobilität, Wohnen and Umgang mit Konflikten. Each has Kann-Beschreibungen at A1, A2 and B1 [RC-2017; GI-IK-SYSTEM]. The 2016 revision strengthened work-related content [GI-IK-SYSTEM]. *Gesundheit* is a field from A1, which offers a natural bridge to the medical module. Profile deutsch adds speech-act inventories: greeting, requesting, apologising and asking for repetition (A1); agreeing/disagreeing and giving reasons (A2–B1); arguing, hedging and concession (B2+) [PROFILE-KLETT].

### 7. Legal and practical level requirements

| Purpose | Level | Legal basis / authority |
|---|---|---|
| Spouse visa (third-country spouse) | **A1** ("einfache Deutschkenntnisse") before entry; hardship exceptions; for spouses of Germans only applies analogously | §30(1) Nr. 2 AufenthG; §28(1) S.5; BVerwG 10 C 12.12 (4 Sept 2012) [BT-WD3; BVERWG-10C12] |
| Naturalisation | **B1** oral and written | §10(1) Nr. 6, §10(4) StAG; waivers §10(6); VGH München 5 ZB 23.2060 (2026): certificate is indicator, authority may verify; StAG as amended 22 Dec 2025 [STAG; VGH-2026] |
| Settlement permit (Niederlassungserlaubnis) | B1 ("ausreichende Deutschkenntnisse") | §9(2) Nr. 7 AufenthG [UNVERIFIED-MEMORY] |
| Integration course goal | B1 (DTZ) | IntV §3, §17 [INTV-10; INTTESTV-3] |
| University admission | DSH-2 / TestDaF TDN 4 ×4 / Goethe C1 / telc C1 Hochschule | University rules; RO-DT (HRK/KMK) [TESTDAF-GI; others UNVERIFIED-MEMORY] |
| Nursing (Pflegefachfrau/-mann) recognition | **B2** normally (some Länder B1); increasingly *Fachsprachenprüfung Pflege B2* (Bremen since 2023, Berlin from June 2024); telc B1·B2 Pflege, Goethe-Test PRO Pflege accepted in Hessen | PflBG §2 Nr. 4 + Land rules [HB-PFLEGE; BE-PFLEGE; HE-PFLEGE] |
| **Physician (Approbation / Berufserlaubnis)** | **B2 general German** certificate submitted with the application, plus a **Fachsprachprüfung at C1** (medical communicative competence) | GMK Eckpunkte, 87th GMK, 26/27 June 2014; §3(1) Nr. 5 BÄO; FSP run by Landesärztekammer or authority [AEB-FSP; NI-FSP; BW-FSP; BB-FSP; BY-FSP] |

**Fachsprachprüfung format (typical; varies by Land)**: an individual exam of about 60 min with at least two examiners, at least one of them a physician. It has three parts of about 20 min each: (1) a simulated doctor–patient conversation (Anamnese), (2) documentation, i.e. writing an *Arztbrief*/report, and (3) a doctor–doctor conversation presenting the case. Retakes are unlimited in Niedersachsen [NI-FSP]. The Lower Saxony fee of €490 is COULD-NOT-VERIFY: report 07 could not find a Niedersachsen fee in the same leaflet. A 2019 (92nd GMK) revision of the Eckpunkte is asserted only by a search summary and is COULD-NOT-VERIFY. B2 + C1 remains the baseline (see report 07, including the reform in force since 1 Nov 2026); check with the Land authority.

---

## Level-by-level syllabus specification (drives the app curriculum)

Vocabulary figures are **cumulative lemma targets for receptive knowledge**. A1/B1 are anchored to Goethe lists; others are interpolated from Milton-style ranges and frequency bands. Hours are **guided-equivalent hours** (Goethe UE ×0.75 → clock hours), not app minutes.

| Level | Can-do goals (CV-aligned) | Themes (Handlungsfelder) | Grammar (core) | Cum. vocab (receptive / active) | Text types | Matching exams | Est. study hours (cumulative, clock) |
|---|---|---|---|---|---|---|---|
| **Pre-A1** | Greet, give name/origin, numbers, spell name, understand very simple instructions | Self, numbers, alphabet | Fixed chunks, *ich bin / ich heiße* | ~150 / 100 | Signs, forms, labels | — | ~20–30 |
| **A1** | Introduce self; ask/answer about person, time, prices; fill forms; short notes; understand slow clear speech | Person, family, home, food, shopping, time, city, **body & doctor visit (basic)** | Present, V2, W-/yes-no Qs, modals, separable verbs, nom./acc., *nicht/kein*, imperative, Perfekt (frequent) | ~650 (Goethe) / ~300–350 | Forms, SMS, short emails, ads, timetables, announcements | Goethe A1 Start Deutsch 1, telc A1, ÖSD A1 (**spouse visa**) | ~110 (150 UE) |
| **A2** | Routine exchanges; describe past events, background, needs; simple messages; understand main points of short clear audio | Work, school, travel, health insurance, appointments, housing, media, Behörden | Perfekt/Präteritum (sein/haben/modals), dative, Wechselpräp., adj. declension intro, comparison, *weil/dass/wenn/ob*, reflexive | ~1,300 (unverified) / ~650 | Letters, notices, menus, short articles, phone messages | Goethe A2, telc A2, DTZ (A2 outcome) | ~225 (300 UE) |
| **B1** | Main points on familiar matters; handle most everyday and work situations; connected text; give opinions and reasons; **summarise a short text (mediation)** | Work & job search, education, health system, environment, culture, rights & duties | Präteritum, Plusquamperfekt, Konj. II, passive, relative clauses, *zu*-infinitive, *obwohl/nachdem/während*, two-part connectors, Futur | ~2,400 (Goethe) / ~1,200 | Formal/informal letters, forum posts, reports, instructions, radio | Goethe/ÖSD B1, telc B1, DTZ B1 (**naturalisation, settlement**) | ~340 (450 UE); IntV: 600 UE |
| **B2** | Complex texts incl. technical in own field; fluent spontaneous interaction; argue a viewpoint with pros/cons; mediate between speakers | Society, science, work life, health policy, media literacy | Passive variants, participial attributes, nominalisation intro, Konj. I (receptive), modal particles, prepositional objects, complex connectors | ~4,000 / ~2,000 | Newspaper articles, essays, formal complaints, lectures, discussions | Goethe B2 (modular), telc B2, ÖSD B2, TestDaF TDN 3 (**physician general-language prerequisite; nursing**) | ~450 (600 UE) |
| **C1** | Demanding long texts, implicit meaning; flexible professional/academic use; well-structured complex text; **case presentation, Arztbrief, patient explanation (medical mediation)** | Academic & professional discourse; medicine (module) | Extended participial attributes, nominal style, Konj. I production, subjective modals, Funktionsverbgefüge, cohesion | ~7,000 / ~3,500 (+ ~2,000–3,000 medical terms incl. Latin/Greek-German doublets) | Academic texts, reports, lectures, statements, documentation | Goethe C1 (modular, 2024), telc C1 (Hochschule), TestDaF TDN 4–5, DSH-2; **FSP (C1 medical)**, telc B2·C1 Medizin | ~560 (750 UE); general C1 + medical module |
| **C2** | Understand virtually everything; summarise and reconstruct arguments from multiple sources; precise nuance | Any, incl. literature, rhetoric | Stylistics, idiom, rare structures, national variants | ~10,000+ / ~5,000 | Literary, specialised, rhetorical texts | Goethe C2 GDS, telc C2, ÖSD C2, DSH-3 | ~675+ (900 UE) |

---

## Implications for the app design

1. **Curriculum data model.** Tag every item (lexeme, grammar point, dialogue, task) with `cefr_level` (including `preA1`, `A2+`, `B1+`, `B2+`), `cv_mode` (reception/production/interaction/mediation), `skill`, `handlungsfeld`, and `exam_task_ref` (e.g. `goethe_B1_lesen_t3`).
2. **Two tracks, one spine.** The general track is A1→B2, ending in a Goethe/telc B2 simulator. The medical track is unlocked at B1+ and builds to C1 FSP. Its three FSP parts (Anamnese 20′, Dokumentation/Arztbrief 20′, Arzt-Arzt-Gespräch 20′) are first-class lesson templates.
3. **Mediation via Egyptian Arabic.** The CV mediation scales justify tasks that move between dialect and German, for example "explain this German lab result to an Egyptian relative" and "render the patient's Arabic complaint as a German Anamnese note". This is pedagogically grounded rather than a crutch.
4. **Exam simulators per module.** B1–C2 are modular with 60% per module, so the app should report readiness per module and support offline timed mocks: C1 Lesen 65′, Hören ~40′, Schreiben 75′, Sprechen 20′+20′ prep. A1/A2 mocks are whole-exam.
5. **Vocabulary pacing.** A daily new-item budget follows from targets: B1 (~2,400) in ~6 months is about 13 new lemmas/day plus reviews. Count coverage in tokens after compound splitting. Do not promise "98% coverage" for comprehension. Following SJG2011, report expected comprehension as a continuous function.
6. **Time-to-level honesty.** Show estimated hours as ranges anchored to the Goethe UE and IntV 600 UE figures. State that no Arabic-L1-specific evidence exists, and calibrate from opt-in, on-device analytics.
7. **Legal-goal onboarding.** Let users choose a goal (spouse visa A1, B1 naturalisation, B2 + FSP Approbation, nursing B2). The plan is then set from §7, with a disclaimer that Land rules differ and a field "check with your Approbationsbehörde".
8. **Grammar order.** Follow textbook consensus but enforce the ZISA word-order sequence: V2 and *Satzklammer* at A1, verb-final subordinate clauses at A2. Arabic L1 learners need explicit work on cases and gender because Arabic has 2 genders without articles of this kind. Arabic VSO/SVO flexibility also interferes with V2.

## Open questions and risks

- The A2 word-list size and the per-part A2 and C2 timings are unverified; the Goethe PDFs need fetching.
- Did the 2019 GMK Eckpunkte or 2025/2026 legislative changes alter the physician language requirements? Some Länder discuss replacing the B2 certificate with the FSP alone. This must be re-checked before release.
- There are no BAMF B1 pass rates by nationality (Egypt/Syria) and no peer-reviewed time-to-level data for Arabic L1.
- The grammar allocation is consensus rather than empirical, apart from word order.
- telc and ÖSD current formats were not verified in detail.
- The digital TestDaF format and the status of the paper-based TestDaF were not verified at testdaf.de.

## Reference list

- [COE-2001] Council of Europe (2001). *Common European Framework of Reference for Languages: Learning, teaching, assessment.* Cambridge University Press. https://rm.coe.int/1680459f97 [COULD-NOT-VERIFY: host returned 403 to checker]
- [COE-CV2020] Council of Europe (2020). *CEFR – Companion volume.* Strasbourg: Council of Europe Publishing. https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4 [VERIFIED: rm.coe.int/16809ea0d4 in results]
- [COE-CV-PAGE] Council of Europe, publication page for the CEFR Companion volume (lists Pre-A1, mediation, online interaction). https://www.coe.int/en/web/education/-/common-european-framework-of-reference-for-languages-learning-teaching-assessment-14 [VERIFIED]
- [CAMB-MED] Cambridge University Press (2022). *Cambridge Papers in ELT: Mediation.* https://www.cambridge.org/gb/files/6116/7648/0472/CambridgePapersInELT_Mediation_2022_ONLINE.pdf [VERIFIED; non-peer-reviewed publisher paper]
- [PROFILE-DDB] Glaboniat, M., Müller, M., Rusch, P., Schmitz, H., Wertenschlag, L. (2005). *Profile deutsch* (Buch + CD-ROM v2.0). Langenscheidt. Deutsche Digitale Bibliothek record. https://www.deutsche-digitale-bibliothek.de/item/72G4YZBZ6M6HOWSSYQ4VL25J3CDSSTZR [VERIFIED (record shows Glaboniat, 2005); co-authors verified for 2013 ed.]
- [PROFILE-KLETT] Glaboniat, M., Müller, M., Rusch, P., Schmitz, H., Wertenschlag, L. (2013). *Profile deutsch.* Klett. ISBN 978-3-12-606518-4. https://www.klett-sprachen.de/profile-deutsch/t-396/9783126065184 [VERIFIED]
- [OSD-PROFILE] ÖSD. Overview / objectives of Profile deutsch. https://osd.at/en/overview-profile-deutsch/ [VERIFIED]
- [GZ-A1-PT] Goethe-Institut (2024). *Start Deutsch 1 – Prüfungsziele, Testbeschreibung.* https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf [VERIFIED]
- [GZ-A1-WL] Goethe-Institut. *Start Deutsch 1 Wortliste.* https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf [VERIFIED]
- [FIT1-PT] Goethe-Institut (2013). *Fit in Deutsch 1 – Prüfungsziele, Testbeschreibung.* https://www.goethe.de/pro/relaunch/prf/el/Pruefungsziele_Testbeschreibung_A1_Fit1.pdf [VERIFIED]
- [GZ-A2-DFB] Goethe-Institut (2025). *Durchführungsbestimmungen Goethe-Zertifikat A2* (Stand 1.9.2025). https://www.goethe.de/pro/relaunch/prf/ar/Durchfuehrungsbestimmungen_A2.pdf [VERIFIED]
- [GZ-B1-INFO] Goethe-Institut. *Goethe-Zertifikat B1 – Weitere Informationen.* https://www.goethe.de/ins/eg/de/sta/kai/prf/gzb1/inf.html [VERIFIED]
- [GZ-B1-DFB] Goethe-Institut. *Durchführungsbestimmungen Goethe-Zertifikat B1 (Erwachsene und Jugendliche) v2.* https://www.goethe.de/resources/files/pdf315/durchfuehrungsbestimmungen-goethe-zertifikat-b1-erwachsene-und-jugendliche-v2.pdf [VERIFIED]
- [GZ-B1-WL] Goethe-Institut. *Goethe-Zertifikat B1 Wortliste.* https://www.goethe.de/pro/relaunch/prf/da/Goethe-Zertifikat_B1_Wortliste.pdf [VERIFIED]
- [GZ-B2-INFO] Goethe-Institut. *Goethe-Zertifikat B2 – Weitere Informationen.* https://www.goethe.de/ins/eg/de/sta/kai/prf/gzb2/wi9.html [VERIFIED]
- [GZ-C1-W24] Goethe-Institut. *Goethe-Zertifikat C1 – Weitere Informationen (neues Format ab 2024).* https://www.goethe.de/ins/gh/de/spr/prf/gzc1/w24.html [VERIFIED]
- [GZ-C1-MS] Goethe-Institut (2024). *C1 modular Modellsatz.* https://www.goethe.de/pro/relaunch/prf/materialien/C1_modular/c1-modular_modellsatz.pdf [VERIFIED]
- [GZ-C1-HB] Goethe-Institut (2024). *Handbuch Prüfungsziele Testbeschreibung C1.* https://goethe.de/pro/relaunch/prf/bg/Handbuch_Pruefungsziele_Testbeschreibung_C1.pdf [VERIFIED]
- [GZ-C1-SS] Goethe-Institut. *Bericht Standard-Setting / Benchmarking Goethe-Zertifikat C1.* https://www.goethe.de/resources/files/pdf316/bericht_standard-setting__benchmarking_goethe-zertifikat_c1.pdf [VERIFIED]
- [GZ-C2-INFO] Goethe-Institut. *Goethe-Zertifikat C2 – Weitere Informationen.* https://www.goethe.de/ins/eg/de/sta/kai/prf/gzc2/inf.html [VERIFIED]
- [GZ-C2-DFB] Goethe-Institut (2025). *Durchführungsbestimmungen C2 neu.* https://www.goethe.de/pro/relaunch/prf/fr/Durchfuehrungsbestimmungen_C2_neu.pdf [VERIFIED]
- [GI-NIVEAU] Goethe-Institut Brasilien. *Niveaustufen A1–C2.* https://www.goethe.de/ins/br/de/spr/kon/stu.html [VERIFIED]
- [DTZ-WL] Goethe-Institut. *DTZ Wortliste.* https://www.goethe.de/resources/files/pdf209/dtz_wortliste.pdf [VERIFIED]
- [TESTDAF-GI] Goethe-Institut. *TestDaF – Further information.* https://www.goethe.de/ins/et/en/spr/prf/testdaf/inf.html [VERIFIED]
- [TELC-PFLEGE] telc gGmbH. *telc Deutsch B1·B2 Pflege.* https://telc.net/en/language-examinations/certificate-exams/german/telc-german-b1-b2-nursing [VERIFIED]
- [TELC-MED] telc gGmbH. *telc Deutsch B2·C1 Medizin.* https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-b2-c1-medical/ [VERIFIED]
- [TELC-MED-FSP] telc gGmbH. *telc Deutsch B2·C1 Medizin Fachsprachprüfung.* https://telc.net/en/language-examinations/certificate-exams/german/telc-german-b2c1-specialized-language-examination [VERIFIED]
- [INTV-10] Integrationskursverordnung §10. https://www.gesetze-im-internet.de/intv/__10.html [VERIFIED]
- [INTTESTV-3] Integrationskurstestverordnung §3. https://www.gesetze-im-internet.de/inttestv/__3.html [VERIFIED]
- [VERW-IK] Bundesportal Verwaltungsleistungen: Integrationskurs. https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99011002007000 [VERIFIED]
- [BAMF-ABSCHLUSS] BAMF. *The final examination and the certificate.* https://www.bamf.de/EN/Themen/Integration/ZugewanderteTeilnehmende/Integrationskurse/Abschlusspruefung/abschlusspruefung-node.html [VERIFIED]
- [GAST-DTZ] g.a.s.t. *DTZ Übungssatz 1.* https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/gast_DTZ_UEbungssatz_1.pdf [VERIFIED]
- [BAMF-IKS-2023] BAMF (2024). *Bericht zur Integrationskursgeschäftsstatistik für das Jahr 2023* (Abfragestand 1.4.2024). https://kvhs.salzlandkreis.de/fileadmin/user_upload/BAMF_Integrationskursstatistik_fuer_das_Jahr_2023.pdf [VERIFIED (mirror)]
- [BT-DTZ] Deutscher Bundestag, Drucksache 20/10783 (answer on DTZ statistics methodology). https://dserver.bundestag.de/btd/20/107/2010783.pdf [VERIFIED]
- [BAMF-FB33] Tissot, A. et al. (2019). *Zwischenbericht I zum Forschungsprojekt „Evaluation der Integrationskurse (EvIk)"*. BAMF Forschungsbericht 33. https://www.bamf.de/SharedDocs/Anlagen/DE/Forschung/Forschungsberichte/fb33-zwischenbericht-evik-I.pdf [VERIFIED]
- [BAMF-WP72] BAMF Working Paper 72. *Erfolgreich Deutsch lernen – wie…* https://BAMF.de/SharedDocs/Anlagen/DE/Forschung/WorkingPapers/wp72-erfolgreich-deutsch-lernen-wie.pdf [VERIFIED (title truncated in result)]
- [RC-2017] Goethe-Institut im Auftrag des BMI/BAMF (2016/2017). *Rahmencurriculum für Integrationskurse Deutsch als Zweitsprache.* https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf [VERIFIED]
- [GI-IK-SYSTEM] Goethe-Institut. *Integration course system.* https://goethe.de/en/spr/mig/ers.html [VERIFIED]
- [FSI] U.S. Department of State, Foreign Service Institute. *Foreign Language Training* (archived 2021). https://webarchive.library.unt.edu/web/20210105072258/https://www.state.gov/foreign-language-training [VERIFIED]
- [NATION2006] Nation, I. S. P. (2006). How large a vocabulary is needed for reading and listening? *Canadian Modern Language Review*, 63(1), 59–82. https://doi.org/10.3138/cmlr.63.1.59 [VERIFIED by checker: Crossref]
- [SJG2011] Schmitt, N., Jiang, X., & Grabe, W. (2011). The percentage of words known in a text and reading comprehension. *Modern Language Journal*, 95(1), 26–43. https://doi.org/10.1111/j.1540-4781.2011.01146.x [VERIFIED by checker: Crossref and abstract]
- [VZS2013] van Zeeland, H., & Schmitt, N. (2013). Lexical coverage in L1 and L2 listening comprehension: The same or different from reading comprehension? *Applied Linguistics*, 34(4), 457–479 (online 2012). https://doi.org/10.1093/applin/ams074 [VERIFIED by checker: Crossref metadata; findings COULD-NOT-VERIFY]
- [SCHMITT2017-REPL] Schmitt, N., Cobb, T., Horst, M., & Schmitt, D. (2017). How much vocabulary is needed to use English? Replication of van Zeeland & Schmitt (2012), Nation (2006) and Cobb (2007). *Language Teaching*, 50(2), 212–226 (online 2015). https://doi.org/10.1017/S0261444815000075 [VERIFIED by checker: Crossref]
- [MILTON-ALEXIOU-2009] Milton, J., & Alexiou, T. (2009). Vocabulary size and the Common European Framework of Reference for Languages. In B. Richards et al. (Eds.), *Vocabulary Studies in First and Second Language Acquisition* (pp. 194–211). Palgrave Macmillan. https://doi.org/10.1057/9780230242258_12 [VERIFIED by checker: Crossref]
- [MILTON-ALEXIOU-GALA] Milton, J., & Alexiou, T. (c. 2010). Vocabulary size in Greek as a foreign language and the CEFR. GALA 14th conference paper. https://www.enl.auth.gr/gala/14th/Papers/English%20papers/Milton&Alexiou.pdf [VERIFIED]
- [TM2019] Tschirner, E., & Möhring, J. (2019). *A Frequency Dictionary of German: Core Vocabulary for Learners* (2nd ed.). Routledge. ISBN 978-1-138-65978-0. https://www.routledge.com/A-Frequency-Dictionary-of-German-Core-Vocabulary-for-Learners/Tschirner-Mohring/p/book/9781138659780 [VERIFIED]
- [JT2006] Jones, R. L., & Tschirner, E. (2006). *A Frequency Dictionary of German.* Routledge. [VERIFIED (glottolog record)]
- [DAFLEX] François, T., Kerres, P., De Meyere, D., Suñer Muñoz, F. *DAFlex.* CENTAL, UCLouvain. https://cental.uclouvain.be/cefrlex/daflex/ [VERIFIED]
- [GERVLPRO] Michael, N.-M., Hülsing, A., & Horbach, A. (2026). GerVLPro: A CEFR-graded vocabulary list of L2 learners' productive vocabulary in German. *Proceedings of LREC 2026.* https://aclanthology.org/2026.lrec-1.935/ [VERIFIED]
- [CMP1983] Clahsen, H., Meisel, J. M., & Pienemann, M. (1983). *Deutsch als Zweitsprache: Der Spracherwerb ausländischer Arbeiter.* Narr. [COULD-NOT-VERIFY]
- [STAG] Staatsangehörigkeitsgesetz. https://www.gesetze-im-internet.de/stag/StAG.pdf [VERIFIED]
- [VGH-2026] VGH München, Beschluss v. 20.03.2026 – 5 ZB 23.2060. https://www.gesetze-bayern.de/Content/Document/Y-300-Z-BECKRS-B-2026-N-5110 [VERIFIED]
- [BT-WD3] Wissenschaftliche Dienste des Bundestages, WD 3 – 180/21 (Sprachnachweis Ehegattennachzug). https://www.bundestag.de/resource/blob/870394/41c54a3bc58e24eb54705db8a7f631b3/WD-3-180-21-pdf-data.pdf [VERIFIED]
- [BVERWG-10C12] BVerwG, Urteil v. 04.09.2012 – 10 C 12.12. https://www.bverwg.de/de/040912U10C12.12.0 [VERIFIED]
- [AEB-FSP] Deutsches Ärzteblatt / aerztestellen. *Die Fachsprachprüfung für ausländische Ärztinnen und Ärzte.* https://aerztestellen.aerzteblatt.de/de/redaktion/deutschland-arbeiten-die-fachsprachpruefung-fuer-auslaendische-aerztinnen-und-aerzte [VERIFIED; trade press]
- [NI-FSP] Niedersächsischer Zweckverband zur Approbationserteilung (NiZzA). *Informationsblatt Fachsprachprüfung Ärztin/Arzt.* https://www.nizza.niedersachsen.de/download/221522/Aerztin_Arzt_Informationsblatt_Fachsprachpruefung.pdf [VERIFIED]
- [BW-FSP] Regierungspräsidium Stuttgart. *Fachsprachenprüfung Arzt.* https://rp.baden-wuerttemberg.de/themen/bildung/ausbildung/seiten/fachsprachenpruefung-arzt/ [VERIFIED]
- [BB-FSP] LAVG Brandenburg. *Hinweise Fachsprachtest Ärzte (G1-A-10a).* https://LAVG.Brandenburg.de/sixcms/media.php/9/G1-A-10a_%C3%84rzte_Hinweise_Fachsprachtest.pdf [VERIFIED]
- [BY-FSP] Landesamt für Pflege Bayern. *Verfahrensordnung FSP.* https://www.lfp.bayern.de/anerkennungsverfahren/Verfahrensordnung_FSP.pdf [VERIFIED]
- [HB-PFLEGE] Bremen. *Anerkennung als Pflegefachfrau/-mann (Drittstaaten).* https://www.service.bremen.de/dienstleistungen/anerkennung-als-pflegefachfrau-oder-pflegefachmann-mit-berufsqualifikation-aus-drittstaaten-beantragen-197554 [VERIFIED]
- [BE-PFLEGE] Senatsverwaltung Berlin (2024). *Berlin führt Fachsprachenprüfung Pflege B2 ein.* https://www.berlin.de/sen/wgp/presse/2024/pressemitteilung.1458029.php [VERIFIED]
- [HE-PFLEGE] HLfGP Hessen (2024). *Merkblatt Deutschkenntnisse Pflegefachberuf.* https://hlfgp.hessen.de/sites/hlfgp.hessen.de/files/2024-11/pflegefachberuf_merkblatt_deutschkenntnisse_202407.pdf [VERIFIED]

---

## Verification log (independent checker, 2026-11-29)

Method: Crossref REST API for every DOI and for bibliographic queries. goethe.de, rm.coe.int, gesetze-im-internet.de and telc.net returned 403 to the checker and WebSearch was unavailable, so exam timings, pass marks and legal provisions were **not** independently re-verified; their existing tags stand, and they must be checked against current Goethe Durchführungsbestimmungen before simulators ship.

- **Confirmed:** Nation 2006, Schmitt/Jiang/Grabe 2011 (linear, no threshold, 98% recommended), van Zeeland & Schmitt 2013, Schmitt et al. 2017 (DOI added), Milton & Alexiou 2009 (DOI added).
- **Downgraded:** the SJG2011 point values (60%/70% comprehension); the €490 Niedersachsen FSP fee (inconsistent with report 07); the claimed 2019 GMK Eckpunkte revision.
- **Cross-report note:** the physician-pathway row should be read together with report 07, which records the reform in force since 1 Nov 2026 (Kenntnisprüfung as default route).

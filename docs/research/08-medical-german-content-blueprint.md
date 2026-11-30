# 08 - Content blueprint for the medical-German module

Research date: 2026-11-29. Target user: Egyptian-trained physician (English-medium training; knows Latin/Greek/English terminology; lacks German lay terms and German clinical phraseology). Goal: function on a German ward and pass the Fachsprachpruefung (FSP, C1). Companion report: 07-medical-pathway-approbation-and-fsp.md (exam format, Laender differences).

Method note: WebSearch and partial Crossref were available; Kammer, publisher and licence pages could not be fetched directly (allowlist), so licence wording below comes from search excerpts of the named pages and must be re-checked before any data import. Tags: [VERIFIED] = seen in this run; [UNVERIFIED-MEMORY] = recalled, not confirmed.

---

## Executive summary

1. The FSP is fundamentally a register-transfer exam: elicit history in Patientensprache (APG), write it in Fachsprache (SD), present it to a colleague in clinical jargon and explain terms back in lay German (AAG) [AEKB-Aufgabe; AEB-Stellen]. The module must therefore be organised around three registers and the transfer between them, not around anatomy chapters alone.
2. For this persona the bottleneck is not Latin terminology (already known through English) but (a) German lay vocabulary and idioms (Blinddarm, Zucker, Wasser in den Beinen), (b) German nominal style and conventions of the Arztbrief, (c) conversation routines and politeness formulas. Klingler and Marckmann's interviewees name exactly "colloquial terms for medical issues", "medical jargon and nomenclature", written expression/grammar and dialects [KM2016].
3. Recommended scope: 26 units, about 2,000 glossary entries (range 1,500-2,500), each with 8 fields including an Egyptian-Arabic lay term and an Arabic technical term (WHO Unified Medical Dictionary has >200,000 English-Arabic entries but no reuse licence was found) [WHO-UMD].
4. Openly licensed term sources are limited. German MeSH (ZB MED) is CC BY 4.0 and the best seed [ZBMED-MeSH]. ICD-10-GM is free under a BfArM download contract (read it before bundling) [BfArM-ICD]. DocCheck Flexikon text is labelled CC BY-SA 4.0 on one page but CC BY-NC-SA and "no commercial use without permission" elsewhere: treat as not reusable [DocCheck-Copyright; DocCheck-ToU]. UMLS requires a licence and notification before distributing applications; SNOMED CT carries extra terms [UMLS-Lic]. No reuse licence was found for "Was hab ich?"/Befunddolmetscher or gesundheitsinformation.de: link, do not copy.
5. Evidence on training: communication skills are teachable, experiential methods beat instruction, but skills decay without practice (Aspegren BEME Guide 2, based on 31 RCTs, 38 open and 14 descriptive studies) [Aspegren1999]. There is no controlled study of a self-study app for IMG medical German. An app can reproduce vocabulary, listening, scripted role-play and documentation drills; it cannot replace live simulated-patient feedback.

---

## Findings by sub-question

### (a) Register model

- Fachsprachen linguistics distinguishes horizontal (subject) and vertical (abstraction/communication-partner) layers; medicine spans scientific terminology, clinical Jargon among colleagues and lay communication [Roelcke-review; Kraft-Roelcke2019]. Medical-terminology textbooks for German students (Karenberg et al., Fachsprache Medizin im Schnellkurs, Thieme; Lippert-Burmester, Medizinische Fachsprache - leicht gemacht, Thieme 2024) teach Latin/Greek morphology and German equivalents [Karenberg2026; Lippert2024]; Caspar's Medizinische Terminologie is the classic Lehr- und Arbeitsbuch [Caspar-UNVERIFIED].
- Three working registers for the app:
  1. Fachsprache: Latin/Greek and Germanised terms (Appendizitis, Ikterus, Diabetes mellitus, arterielle Hypertonie, Apoplex/Insult).
  2. Klinikjargon: abbreviations and shorthand (V.a., Z.n., DD, o.B., AZ/EZ, RR, HF, Pat., "der Galle-Patient auf Zimmer 3").
  3. Patientensprache: German lay terms (Blinddarmentzuendung, Gelbsucht, Zuckerkrankheit, Bluthochdruck, Schlaganfall), plus regional and vague descriptions ("es zieht", "mir ist schummrig").
- Doctor-patient discourse research (Handbuch Sprache in der Medizin, de Gruyter 2015; Spranz-Fogasy and Becker on complaint exploration and diagnosis delivery; Koerfer and Albus on dialogic decision-making; Menz; Lalouschek and Menz on outpatient talk) shows that patients present complaints narratively, that doctors' early closed questions truncate them, and that understanding checks matter [Handbuch2015; SpranzFogasy2015; KoerferAlbus2015; Menz2011; LalouschekMenz1990]. Michalski et al. add that IMGs are often unfamiliar with shared decision-making [Michalski2017].
- Transfer competence (lay -> technical in SD; technical -> lay in AAG and Aufklaerung) is what the FSP scoring rewards (comprehensibility, explaining procedure) [AEKB-BB].

### (b) Anamnese schema (as taught in German textbooks and FSP leaflets)
Order commonly used: Personalien -> aktuelle Beschwerden (Lokalisation, Qualitaet/Charakter, Ausstrahlung, Intensitaet (NRS 0-10), Beginn/Dauer, Verlauf/Haeufigkeit, ausloesende/verstaerkende und lindernde Faktoren, Begleitsymptome) -> vegetative Anamnese (Fieber, Nachtschweiss, Gewichtsverlust, Appetit, Durst, Schlaf, Miktion, Stuhlgang) -> Vorerkrankungen -> Voroperationen/Krankenhausaufenthalte -> Medikamentenanamnese (Name, Dosis, Schema) -> Allergien/Unvertraeglichkeiten -> Noxen (Nikotin in pack years, Alkohol, Drogen) -> gynaekologische Anamnese (Menarche, letzte Regel, Schwangerschaften, Verhuetung) -> Familienanamnese -> Sozialanamnese (Beruf, Familienstand, Wohnsituation, Pflegegrad) -> Impfstatus -> Reiseanamnese. Coverage of this schema is the backbone of Rogoveanu's and Schrimpf/Bahnemann's chapters and of Kammer Anamnesebogen templates [Rogoveanu2025; SchrimpfBahnemann2015; AEKNo-2017]. The specific ordering is a teaching convention, not a regulated standard.

### (c) Koerperliche Untersuchung
Two language layers: imperatives/polite requests to the patient ("Machen Sie bitte den Oberkoerper frei", "Tief einatmen, Luft anhalten", "Sagen Sie, wenn es wehtut") and findings in nominal style ("Abdomen weich, kein Druckschmerz, keine Abwehrspannung, Darmgeraeusche regelrecht"; "Pupillen isokor, prompt lichtreagibel"; "Herztoene rein, rhythmisch, keine Geraeusche"). Covered in Menschen im Beruf - Medizin and Deutsch im Krankenhaus Neu [Hueber-MiB; Klett-DiK].

### (d) Aufklaerungsgespraech
BGB section 630e: the treating party must inform about all circumstances essential to consent, especially type, extent, conduct, expected consequences and risks, necessity, urgency, suitability and prospects of success, and alternatives where several equally indicated methods differ substantially in burden, risk or chance of success; information must be oral (written material may supplement only), timely so the patient can decide without pressure, and comprehensible; signed documents must be copied to the patient; exceptions in emergencies [BGB630e]. Standard teaching structure: introduction and purpose -> diagnosis/indication -> procedure step by step -> common and serious risks -> alternatives (incl. no treatment) -> preparation and aftercare (nuechtern, Medikamente pausieren, e.g. Gerinnungshemmer) -> check understanding and questions -> consent and signature. Common procedures for drills: Koloskopie/Gastroskopie, Herzkatheter, CT mit Kontrastmittel, Lumbalpunktion, Bluttransfusion, Appendektomie/Cholezystektomie, Narkose.

### (e) Arztbrief
Typical sections: Anrede/Betreff (Patient, Geburtsdatum, Aufenthalt), Diagnosen (Haupt- and Nebendiagnosen), Anamnese, Aufnahmebefund (koerperliche Untersuchung), Labor, apparative Diagnostik, Therapie und Verlauf (Epikrise), Procedere/Empfehlungen, Medikation bei Entlassung, Gruss. Language conventions: nominal style and passive ("Es erfolgte eine laparoskopische Cholezystektomie"), Perfekt/Praeteritum for course, Praesens for findings, Konjunktiv I for reported patient statements ("Der Patient gibt an, seit drei Tagen Schmerzen zu haben / er habe ..."), "Z.n.", "V.a.", "bei" constructions. Sample letters appear in Menschen im Beruf - Medizin appendix and the FSP books [Hueber-MiB; Rogoveanu2025]. No scholarly corpus study of Arztbrief grammar was verified in this run: gap. Patient-letter research (Was hab ich?; RCT with more than 1,300 participants at Herzzentrum Dresden, 2019-2020, Innovationsfonds) supports teaching lay re-explanation of letters [WasHabIch-Study] (snippet; primary paper not located).

### (f) Fallvorstellung and handover
FSP AAG = structured oral presentation: patient identity, Leitsymptom, Anamnese summary, relevant findings, Verdachtsdiagnose, DD, geplante Diagnostik, Therapie. SBAR (Situation, Background, Assessment, Recommendation) is recommended by the DGAI (first 2016, updated 2022) and summarised by Fliegenschmidt et al. [Fliegenschmidt2023]; a systematic review found evidence of better information transfer but unclear effect on patient outcomes [Mueller2018]. Teach SBAR as a phone/handover template ("Ich rufe an wegen ...; Hintergrund: ...; Meine Einschaetzung: ...; Ich empfehle / bitte um ..."), not as a safety-proven intervention.

### (g) Term taxonomy -> see the term-count plan below.

### (h) Frequent FSP cases
No Kammer publishes an official case list (gap). Preparation books and Kammer sample materials converge on common internal-medicine and surgical presentations. From the sources seen (Rogoveanu chapters; Koch's case-based exercises; Berlin task statement), and recognised exam-preparation practice [non-scholarly lead], the high-frequency set is: Cholezystitis/Cholezystolithiasis, Appendizitis, akutes Koronarsyndrom/Myokardinfarkt, Lungenembolie, tiefe Beinvenenthrombose, Pneumonie, COPD-Exazerbation, Asthma, Herzinsuffizienz, Vorhofflimmern, hypertensive Krise, Apoplex/TIA, Migraene, Pankreatitis, Ulcus/GI-Blutung, Nephrolithiasis, Pyelonephritis/Harnwegsinfekt, Diabetes-Entgleisung, Hypo-/Hyperthyreose, Anaemie, Divertikulitis, Ileus, Hernie, Radiusfraktur/Schenkelhalsfraktur, Bandscheibenvorfall/Lumbago, Gastroenteritis. Treat this list as a calibration aid; its frequency ranking is not evidenced.

### (i) Textbooks (coverage only)
| Title | Publisher, level | Coverage |
|---|---|---|
| Schrimpf, Bahnemann: Deutsch fuer Aerztinnen und Aerzte (4th ed. 2015, later eds) | Springer | Anamnese, Untersuchung, Aufklaerung, Arztbrief, ward communication, intercultural communication chapter [SchrimpfBahnemann2015] |
| Farhan, Wirsching: Kommunikation fuer auslaendische Aerzte (2nd ed. 2020) | Elsevier | Communication-skills orientation, PKT background (Freiburg) [FarhanWirsching2020] |
| Rogoveanu: Fachsprachpruefung erfolgreich bestehen! (2nd ed. 2025) | Elsevier | Kommunikation in der FSP; Anamnese (APG); Arztbrief (Dokumentation); Fallvorstellung (AAG) [Rogoveanu2025] |
| Koch: Uebungen fuer die Fachsprachpruefung Medizin | Elsevier | Case-based exercises, audio, role-play cards [Koch-Uebungen] |
| Thommes, Schmidt: Menschen im Beruf - Medizin B2/C1 (2016; 2024 ed.) | Hueber | Diagnosis talks, patient reports, emergencies, transcultural paediatrics; appendix: sample Arztbrief, abbreviations, lab abbreviations, anatomy [Hueber-MiB] |
| Firnhaber-Sensen, Rodi: Deutsch im Krankenhaus Neu A2-B2 (+ Intensivtrainer) | Klett | Doctors and nurses; admission interview to documentation, ward round, OR preparation [Klett-DiK] |
| telc Rahmencurriculum Deutsch B2-C1 Medizin; telc training | telc | Anamnese, case presentation, breaking bad news, Arztbrief [telc-RC] |
| Karenberg et al.: Fachsprache Medizin im Schnellkurs | Thieme | Terminology morphology [Karenberg2026] |
| BAEK: Aerztliche Taetigkeit in Deutschland, Orientierungshilfe mit Fachglossar (DE/AR) | BAEK | German-Arabic glossary of system terms (non-binding) [BAEK-Orient] |

### (j) Licences of terminological resources
| Resource | Licence found | Use in app |
|---|---|---|
| German MeSH (ZB MED) | CC BY 4.0 + Nutzungsbedingungen; English base under NLM terms [ZBMED-MeSH] | Seed Fachbegriff list; attribute |
| ICD-10-GM (BfArM) | Free; download creates a usage contract; BfArM calls it public domain on one page; conflicting third-party note [BfArM-ICD] | Read contract PDF; likely usable for disease names with attribution |
| UMLS (NLM) | Licence required; restriction categories 0-4 and SNOMED appendix; licensee must inform NLM before distributing an application [UMLS-Lic] | Avoid bundling; use only for internal mapping |
| DocCheck Flexikon | Text contributions CC BY-SA 4.0 per Copyright page, but CC BY-NC-SA cited and ToU forbid commercial use without permission; images excluded [DocCheck-Copyright; DocCheck-ToU] | Do not import |
| German Wikipedia / Wiktionary | CC BY-SA 4.0 (text) [UNVERIFIED-MEMORY] | Possible for lay synonyms with share-alike: keep in a separate, SA-licensed data file |
| WHO EMRO Unified Medical Dictionary | Free access; app free; no reuse licence found [WHO-UMD] | Look-up reference for writers; request permission before copying |
| Was hab ich? / Befunddolmetscher | Non-profit; 7,000-10,644 term explanations; no licence found [WasHabIch] | Link only |
| gesundheitsinformation.de (IQWiG) | No licence found [IQWiG] | Link only; ask IQWiG |

### (k) Evidence on L2 medical communication training
- Communication skills can be taught; experiential (role-play, simulated patient, feedback) beats didactic; decay without practice; long-term follow-up scarce [Aspegren1999].
- Basel consensus (Kiessling et al. 2010) sets learning objectives for communication in German-speaking curricula [Kiessling2010].
- A German hospital training with external observation found no significant improvement in interaction quality [Casar-Diss] (dissertation, low weight).
- PKT pilot: OSCE-style communication testing with actor patients is feasible (639 candidates, 72.14 % first-pass) [PKT2015]. SAM pilot showed objective structured language testing at C1 is feasible [PaikRoche2019].
- No study found of a self-study app for IMG medical German. Plausible app contributions: vocabulary retention (spaced repetition), listening to lay speech, scripted dialogue rehearsal, timed writing with model answers, pronunciation drills. Not reproducible: real-time, adaptive simulated-patient interaction and expert rubric feedback (partial substitute: LLM role-play, which is unvalidated and must be labelled as such).

---

## Implications for the app design

### Unit-by-unit syllabus (26 units)
Prerequisite: B1+ general German (A2 learners can start units 1-3 terminology only).

| # | Unit | Learning objectives (can-do) |
|---|---|---|
| 1 | Registers and word formation | Map Latin/Greek/English -> German Fachbegriff -> lay term; recognise -itis/-ektomie/-skopie and German compounds (Entzuendung, Entfernung, Spiegelung) |
| 2 | Body and anatomy in lay German | Name 150 body parts in both registers; understand patients' pointing language ("hier unten rechts") |
| 3 | Symptoms and complaints | Understand and elicit 120 lay symptom expressions incl. vague/regional ones |
| 4 | Opening the consultation | Greet, introduce, establish role, open question, active listening, summarise |
| 5 | Pain characterisation | Ask all 8 pain dimensions; use NRS; paraphrase pain qualities (stechend, brennend, dumpf, ziehend, kolikartig) |
| 6 | Vegetative and systemic history | Elicit B-symptoms, bowel/bladder, sleep, appetite in polite lay language |
| 7 | Past history, operations, medication, allergies | Elicit drug names, doses, schedules; distinguish Allergie vs Unvertraeglichkeit |
| 8 | Noxen, family, social, travel, vaccination, gynaecological history | Ask sensitive questions tactfully; pack years; Pflegegrad |
| 9 | Closing and next steps | Explain planned diagnostics to a patient; check understanding (teach-back) |
| 10 | Physical examination | Give 60 polite instructions; report 80 findings in nominal style |
| 11 | Documentation I: Anamnese write-up | Convert a lay interview into a 20-minute Fachsprache report (FSP part 2) |
| 12 | Documentation II: Arztbrief | Write Diagnosen, Epikrise, Procedere; Konjunktiv I, passive, nominal style; abbreviations |
| 13 | Fallvorstellung | Present a case in 5 minutes with Verdachtsdiagnose and DD; answer examiner questions (FSP part 3) |
| 14 | Explaining terms to lay people | Re-express 200 technical terms in plain German |
| 15 | Cardiology | ACS, heart failure, AF, hypertension: interview, terms, explanation |
| 16 | Pulmonology | Pneumonia, COPD, asthma, PE |
| 17 | Gastroenterology and abdominal surgery | Cholecystitis, appendicitis, pancreatitis, GI bleeding, ileus, hernia |
| 18 | Nephrology/urology and endocrinology | Stones, UTI, renal failure; diabetes, thyroid |
| 19 | Neurology and psychiatry | Stroke/TIA, headache, epilepsy; depression, suicidality screening, delirium |
| 20 | Orthopaedics/trauma and emergency medicine | Fractures, back pain; ABCDE, triage, Notaufnahme talk |
| 21 | Gynaecology/obstetrics and paediatrics | History with parents; pregnancy questions; transcultural sensitivity |
| 22 | Haematology/oncology, infectious disease, derm, ENT, ophthalmology | Core cases and terms; breaking bad news (SPIKES-style) |
| 23 | Labs, diagnostics, procedures | Read lab values aloud and explain; Roentgen, Sono, CT, MRT, Endoskopie |
| 24 | Aufklaerungsgespraech (BGB s.630e) | Run a full consent talk for 6 procedures; risks, alternatives, preparation |
| 25 | Hospital communication | Visite, phone with Oberarzt, SBAR handover, nursing interface, roles (Assistenzarzt, Oberarzt, Chefarzt, Pflege, PJler) |
| 26 | FSP mock exams | 3 x 20-minute timed simulations, Land variants (Hessen terminology test) |

### Term-count plan (target about 2,000 entries)
| Domain | Entries | Priority |
|---|---|---|
| Anatomy (Latin vs German everyday) | 220 | P1 |
| Symptoms and complaint expressions (incl. regional/idiomatic) | 260 | P1 |
| Diseases by system (16 systems x about 30) | 480 | P1 for top 150, P2 rest |
| Diagnostics and procedures | 180 | P1 |
| Drug classes with lay names and common German brand-neutral names | 120 | P1 |
| Laboratory values and units | 80 | P2 |
| Examination instructions and findings phrases | 140 | P1 |
| Instruments and equipment | 80 | P3 |
| Hospital organisation, roles, documents, insurance | 90 | P2 |
| Abbreviations (Z.n., V.a., DD, o.B., AZ, EZ, RR, HF, AF, SpO2, Hb, i.v., p.o., s.c., b.B., Tbl., KHK, pAVK, TVT, LE, HWI) | 150 | P1 |
| Consent and risk vocabulary | 60 | P1 |
| Arztbrief formulae and connectors | 100 | P1 |
| Total | 1,960 | |

### Entry template
`Fachbegriff | German lay term | article + plural | English | Egyptian Arabic lay term | Arabic technical term | example (patient register) | example (colleague register)`
Example: `Cholezystitis | Gallenblasenentzuendung | die, -en (Cholezystitiden) | cholecystitis | التهاب المرارة (iltihab el-marara) | التهاب المرارة | "Ihre Gallenblase ist entzuendet." | "V.a. akute Cholezystitis bei Cholezystolithiasis."`
Add metadata: CEFR band, domain, frequency rank, audio file ID, source/licence, reviewer (physician + Egyptian-Arabic native).

### 40 calibration pairs (Fachbegriff -> lay German)
1 Appendizitis -> Blinddarmentzuendung; 2 Ikterus -> Gelbsucht; 3 Diabetes mellitus -> Zuckerkrankheit/Zucker; 4 arterielle Hypertonie -> Bluthochdruck; 5 Apoplex/Insult -> Schlaganfall; 6 Myokardinfarkt -> Herzinfarkt; 7 Angina pectoris -> Brustenge; 8 Dyspnoe -> Atemnot/Luftnot; 9 Tachykardie -> Herzrasen; 10 Palpitationen -> Herzstolpern; 11 Synkope -> Ohnmacht; 12 Vertigo -> Schwindel; 13 Zephalgie -> Kopfschmerzen; 14 Nausea/Emesis -> Uebelkeit/Erbrechen; 15 Diarrhoe -> Durchfall; 16 Obstipation -> Verstopfung; 17 Haematemesis -> Bluterbrechen; 18 Melaena -> Teerstuhl/schwarzer Stuhl; 19 Dysurie -> Brennen beim Wasserlassen; 20 Pollakisurie -> haeufiges Wasserlassen; 21 Nykturie -> naechtliches Wasserlassen; 22 Oedeme -> Wassereinlagerungen/"Wasser in den Beinen"; 23 Pruritus -> Juckreiz; 24 Exanthem -> Hautausschlag; 25 Pyrexie/Fieber -> Fieber; 26 Cholelithiasis -> Gallensteine; 27 Nephrolithiasis -> Nierensteine; 28 Pneumonie -> Lungenentzuendung; 29 Thrombose -> Blutgerinnsel; 30 Lungenembolie -> Lungenembolie ("Blutgerinnsel in der Lunge"); 31 Struma -> Kropf; 32 Hernie -> Bruch (Leistenbruch); 33 Fraktur -> Knochenbruch; 34 Kontusion -> Prellung; 35 Distorsion -> Verstauchung; 36 Lumbago -> Hexenschuss; 37 Varizen -> Krampfadern; 38 Haemorrhoiden -> Haemorrhoiden ("Knoten am After"); 39 Anaemie -> Blutarmut; 40 Antikoagulation -> Blutverduennung ("Blutverduenner").
These lay equivalents are standard German usage [UNVERIFIED-MEMORY as a set; individual entries to be checked against Duden/Wiktionary and reviewed by a German physician].

### Further design rules
- Every unit ends with a register-transfer drill (lay -> Fach, Fach -> lay) and a timed production task.
- Audio: record lay-register dialogues with varied speakers and some regional accents; Fachsprache pronunciation drills with stress marking (Appendizitis, Cholezystektomie).
- Arabic support: Egyptian-Arabic lay term for comprehension and mnemonics; avoid using Arabic in production tasks after unit 4.
- Data licensing: keep CC BY-SA sources in a separate dataset; do not ingest DocCheck, UMLS, IQWiG, Was hab ich? content.
- Label any AI role-play feedback as practice, not assessment.

## Open questions and risks
- Kammer-specific tasks (Hessen terminology test, informed-consent tasks) need per-Land confirmation.
- No primary source ranks FSP case frequency; maintain the case list as editable data.
- Licence texts (ICD-10-GM contract PDF, ZB MED Nutzungsbedingungen, WHO UMD terms) were not read in full.
- Arabic technical terms vary between Egypt (often English used) and pan-Arab standard; reviewers must decide whether to list English as the real Egyptian clinical term.
- Medical-content liability: all entries need physician review.

## References
- [AEB-Stellen] Deutsches Aerzteblatt aerztestellen (2022). Die Fachsprachpruefung fuer auslaendische Aerztinnen und Aerzte. https://aerztestellen.aerzteblatt.de/de/redaktion/deutschland-arbeiten-die-fachsprachpruefung-fuer-auslaendische-aerztinnen-und-aerzte [VERIFIED]
- [AEKB-Aufgabe] Aerztekammer Berlin. FSP Aufgabenstellung. https://www.aerztekammer-berlin.de/fileadmin/migration/pdf/FSP_Aufgabenstellung.pdf [VERIFIED]
- [AEKB-BB] Aerztekammer Berlin. Bewertungsbogen APG/SD/AAG. https://www.aerztekammer-berlin.de/fileadmin/migration/pdf/Bewertungsbogen-APG.pdf [VERIFIED]
- [AEKNo-2017] Rheinisches Aerzteblatt 12/2017, p. 23 (FSP, Anamnesebogen). https://www.aekno.de/fileadmin/user_upload/RheinischesAerzteblatt/Ausgaben/2017/2017.12.023.pdf [VERIFIED]
- [Aspegren1999] Aspegren, K. (1999). BEME Guide No. 2: Teaching and learning communication skills in medicine - a review with quality grading of articles. Medical Teacher 21(6): 563-570. https://doi.org/10.1080/01421599978979 [VERIFIED by checker: Crossref; the 31 RCT / 38 / 14 study counts COULD-NOT-VERIFY, no abstract]
- [BAEK-Orient] Bundesaerztekammer. Orientierungshilfe mit Fachglossar (DE/AR). https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Internationales/Orientierungshilfe_mit_Fachglossar_DE_220302.pdf [VERIFIED]
- [BfArM-ICD] BfArM. ICD-10-GM and Downloads (download conditions). https://www.bfarm.de/EN/Code-systems/Classifications/ICD/ICD-10-GM/_node.html ; https://bfarm.de/EN/Code-systems/Services/Downloads/_node.html [VERIFIED]
- [BGB630e] Buergerliches Gesetzbuch section 630e Aufklaerungspflichten. https://www.gesetze-im-internet.de/bgb/__630e.html [VERIFIED]
- [Caspar-UNVERIFIED] Caspar, W. Medizinische Terminologie: Lehr- und Arbeitsbuch. Thieme. [UNVERIFIED-MEMORY]
- [Casar-Diss] Casar, D. Evaluation eines Arzt-Patient-Interaktions-Trainings im Krankenhaus. Dissertation LMU Muenchen. https://edoc.ub.uni-muenchen.de/10857/1/Casar_Daniela.pdf [VERIFIED]
- [DocCheck-Copyright] DocCheck Flexikon: Copyright. https://flexikon.doccheck.com/de/Flexikon:Copyright [VERIFIED]
- [DocCheck-ToU] DocCheck Flexikon: Nutzungsbedingungen. https://flexikon.doccheck.com/de/Flexikon:Nutzungsbedingungen [VERIFIED]
- [FarhanWirsching2020] Farhan, N.; Wirsching, M. (eds.) (2020). Kommunikation fuer auslaendische Aerzte, 2nd ed. Elsevier. https://doi.org/10.1016/c2018-0-04267-x [VERIFIED, Crossref]
- [Fliegenschmidt2023] Fliegenschmidt, J., Merkel, M., von Dossow, V., Zwißler, B., et al. (2023). Strukturierte Patientenübergabe in Hochrisikobereichen. Die Anaesthesiologie. https://doi.org/10.1007/s00101-022-01249-x [VERIFIED by checker: Crossref title and first four authors; initials not checked]
- [Handbuch2015] Busch, A.; Spranz-Fogasy, T. (eds.) (2015). Handbuch Sprache in der Medizin. De Gruyter. https://doi.org/10.1515/9783110296174 [VERIFIED, Crossref]
- [Hueber-MiB] Thommes, D.; Schmidt, A. Menschen im Beruf - Medizin B2/C1. Hueber (2016; 2024 ed.). Contents PDF: https://edit.hueber.de/media/36/978-3-19-701190-5_Inhalt.pdf [VERIFIED]
- [IQWiG] IQWiG. Health information (gesundheitsinformation.de). https://iqwig.de/en/about-us/methods/results/health-information [VERIFIED; no licence found]
- [Karenberg2026] Karenberg, A.; Seidler; Starke. Fachsprache Medizin im Schnellkurs. Thieme (ed. 2026). https://doi.org/10.1055/b000001159 [VERIFIED, Crossref]
- [Kiessling2010] Kiessling, C., Dieterich, A., Fabry, G., Hölzer, H., Langewitz, W., et al. (2010). Communication and social competencies in medical education in German-speaking countries: The Basel consensus statement. Patient Education and Counseling 81(2): 259-266. https://doi.org/10.1016/j.pec.2010.01.017 [VERIFIED by checker: Crossref; title CORRECTED]
- [KM2016] Klingler, C.; Marckmann, G. (2016). Difficulties experienced by migrant physicians working in German hospitals. Human Resources for Health 14:57. https://doi.org/10.1186/s12960-016-0153-4 [VERIFIED, Crossref]
- [Klett-DiK] Firnhaber-Sensen, U.; Rodi, M. Deutsch im Krankenhaus Neu (A2-B2). Klett. https://www.klett-sprachen.de/deutsch-im-krankenhaus-neu/t-1/9783126061797 [VERIFIED]
- [Koch-Uebungen] Koch, H. Uebungen fuer die Fachsprachpruefung Medizin. Elsevier. https://shop.elsevier.com/books/ubungen-fur-die-fachsprachprufung-medizin-mit-audios-und-rollenspielkarten/koch/978-3-437-21314-4 [VERIFIED]
- [KoerferAlbus2015] Koerfer, A.; Albus, C. (2015). Dialogische Entscheidungsfindung zwischen Arzt und Patient. In Handbuch Sprache in der Medizin. https://doi.org/10.1515/9783110296174-007 [VERIFIED, Crossref]
- [Kraft-Roelcke2019] Kraft, A.; Roelcke, T. (2019). Fachsprachliche Grundlagen: Gliederung von Fachsprachen. DhoCH3 Studienmodule DaF, DAAD. https://doi.org/10.31816/dhoch3.2019.52 [VERIFIED, Crossref]
- [LalouschekMenz1990] Lalouschek, J.; Menz, F. (1990). Ambulanzgespraeche. In Medizinische und therapeutische Kommunikation. VS Verlag. https://doi.org/10.1007/978-3-663-14675-9_1 [VERIFIED, Crossref]
- [Lippert2024] Lippert-Burmester, W. (2024). Medizinische Fachsprache - leicht gemacht. Thieme. https://doi.org/10.1055/b000001478 [VERIFIED, Crossref]
- [Menz2011] Menz, F. (2011). Doctor-Patient Communication. In The SAGE Handbook of Sociolinguistics. https://doi.org/10.4135/9781446200957.n24 [VERIFIED, Crossref]
- [Michalski2017] Michalski, K. et al. (2017). Dealing with foreign cultural paradigms. PLoS ONE 12(7): e0181330. https://doi.org/10.1371/journal.pone.0181330 [VERIFIED]
- [Mueller2018] Müller, M., Jürgens, J., Redaèlli, M., Klingberg, K., Hautz, W. E., et al. (2018). Impact of the communication and patient hand-off tool SBAR on patient safety: a systematic review. BMJ Open 8(8): e022202. https://doi.org/10.1136/bmjopen-2018-022202 [VERIFIED by checker: Crossref]
- [PaikRoche2019] Paik, Roche (2019). Language Matters: objective structured language test for foreign physicians. GMS J Med Educ 36(1). https://doi.org/10.3205/zma001210 [COULD-NOT-VERIFY by checker: DOI not in Crossref, egms.de and DataCite blocked]
- [PKT2015] Farhan, N., Leonhart, R., Puffe, M., Boeker, M., & Wirsching, M. (2016; online 2015). Kommunikationspruefung auslaendischer Aerzte in Deutschland: Patientenkommunikationstest. Das Gesundheitswesen 78(4): 215-220. https://doi.org/10.1055/s-0035-1564181 [VERIFIED by checker: Crossref; 639 candidates / 72.14% COULD-NOT-VERIFY, no abstract]
- [Roelcke-review] Busch-Lauer, I. (2022). Review of Thorsten Roelcke: Fachsprachen. Deutsch als Fremdsprache. https://doi.org/10.37307/j.2198-2430.2022.04.09 [VERIFIED, Crossref]; Roelcke, T. Fachsprachen (Erich Schmidt, 4th ed. 2020) [UNVERIFIED-MEMORY for edition]
- [Rogoveanu2025] Rogoveanu, S.-C. Fachsprachpruefung erfolgreich bestehen! 2nd ed., Elsevier 2025. https://shop.elsevier.com/books/fachsprachprufung-erfolgreich-bestehen/rogoveanu/978-3-437-21349-6 [VERIFIED]
- [SchrimpfBahnemann2015] Schrimpf, U.; Bahnemann, M. (2015). Deutsch fuer Aerztinnen und Aerzte. Springer. https://doi.org/10.1007/978-3-662-44101-5 [VERIFIED, Crossref]
- [SpranzFogasy2015] Spranz-Fogasy, T.; Becker, M. (2015). Beschwerdenexploration und Diagnosemitteilung im aerztlichen Erstgespraech. In Handbuch Sprache in der Medizin. https://doi.org/10.1515/9783110296174-006 [VERIFIED, Crossref]
- [telc-RC] telc. Rahmencurriculum telc Deutsch B2-C1 Medizin. https://shop.telc.net/en_US/rahmencurriculum-telc-deutsch-b2-c1-medizin.html [VERIFIED]
- [UMLS-Lic] NLM. UMLS Metathesaurus License Agreement; License Category Help. https://www.nlm.nih.gov/research/umls/knowledge_sources/metathesaurus/release/license_agreement.html [VERIFIED]
- [WasHabIch] Was hab ich? gGmbH. Methodenpapier; Bertelsmann Stiftung Befunddolmetscher. https://WasHabIch.de/res/pdf/gpgi-methodenpapier.pdf [VERIFIED]
- [WasHabIch-Study] TU Dresden news (2022). Patientenbrief evaluation (more than 1,300 participants). https://tu-dresden.de/med/mf/die-fakultaet/newsuebersicht/damit-mediziner-und-patienten-die-gleiche-sprache-sprechen [VERIFIED; non-peer-reviewed summary]
- [WHO-UMD] WHO EMRO. Unified Medical Dictionary, About. https://umd.emro.who.int/WHODictionary/Home/AboutUs [VERIFIED]
- [ZBMED-MeSH] ZB MED. Deutscher MeSH (CC BY 4.0). https://zbmed.de/en/open-science/terminologies/german-mesh [VERIFIED]

---

## Verification log (independent checker, 2026-11-29)

Method: Crossref REST API for every DOI and for bibliographic queries. WebSearch was unavailable to the checker; licence pages (ZB MED MeSH, BfArM, DocCheck, UMLS) and BGB §630e could not be fetched (403), so those claims keep the original author's tags.

- **Corrected:** Kiessling et al. 2010 title, volume, pages and DOI; Fliegenschmidt et al. 2023 real title and authors; Müller et al. 2018 authors and DOI; PKT authors (Farhan et al.) and volume, with print year 2016.
- **Downgraded:** Paik & Roche 2019 (DOI not resolvable by checker); Aspegren study counts; PKT 639 candidates / 72.14% (no abstract).
- **Confirmed by Crossref:** Aspegren 1999, Farhan & Wirsching 2020, Handbuch Sprache in der Medizin 2015 and chapters (Spranz-Fogasy & Becker pp. 93–115; Koerfer & Albus pp. 116–134), Karenberg et al. 2026, Lippert-Burmester 2024, Klingler & Marckmann 2016, Kraft & Roelcke 2019, Lalouschek & Menz 1990, Menz 2011, Michalski et al. 2017, Schrimpf & Bahnemann 2015, Busch-Lauer 2022.

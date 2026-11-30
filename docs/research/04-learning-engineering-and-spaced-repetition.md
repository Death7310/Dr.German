# 04 — Learning engineering: memory scheduling, retrieval practice and app pedagogy

Project: Dr.German (offline-first German for Egyptian Arabic speakers; physician persona preparing for B2 and the medical Fachsprachpruefung).
Date of research run: 2026-11-29.

Method note. Crossref and OpenAlex were blocked (HTTP 403) during this run. References were verified by WebSearch against PubMed, publisher pages and repositories. Software facts come from primary sources fetched in this run: the npm registry (ts-fsrs), PyPI (fsrs) and the srs-benchmark README on raw.githubusercontent.com. [VERIFIED] means the exact work was seen in a search result or fetched document during this run. [UNVERIFIED-MEMORY] means recalled and not confirmed.

---

## Executive summary

1. **Spacing and retrieval practice are the two best-established learning techniques**, rated "high utility" by Dunlosky et al. (2013). Testing beats restudy (Rowland 2014: about 0.50; Adesope et al. 2017: 272 effect sizes, N = 15,472). Spacing effects in L2 learning are medium-to-large, and longer spacing wins on delayed tests (Kim and Webb 2022: 48 experiments, N = 3,411). [DUN2013][ROW2014][ADE2017][KW2022]
2. **The optimal gap scales with the retention interval**: about 20–40% of a 1-week horizon, falling to about 5–10% of a 1-year horizon (Cepeda et al. 2008, N > 1,350). For a physician targeting an exam 6–18 months away, review intervals must stretch to weeks and months. [CEP2006][CEP2008]
3. **Use FSRS (ts-fsrs 6.0.1, MIT) as the scheduler.** On the open benchmark (~10k Anki users, ~727M reviews) FSRS-6 had log-loss 0.346 vs 0.469 for Duolingo's HLR. The benchmark is maintained by the FSRS developers, so it is not independent. No peer-reviewed RCT shows that FSRS improves learning outcomes over SM-2; the evidence covers prediction accuracy and review efficiency. [SRSB][TSFSRS][YSC2022][SU2023]
4. **Expanding vs equal spacing matters less than spacing per se**: Nakata 2015 found a limited expanding advantage, and the Kim and Webb (2022) meta-analysis found equal and expanding spacing statistically equivalent [VERIFIED by checker from abstract]. Adaptive schedulers sidestep this question. [NAK2015s]
5. **Recall > recognition; productive retrieval for productive goals; continue retrieving after the first success.** Karpicke and Roediger (2008) showed that repeated retrieval, not repeated study, drives retention. Successive relearning (Rawson and Dunlosky) means one correct recall in each of several spaced sessions; it outperforms massed criterion learning (the often-quoted 68% vs 26% figure rests only on a non-scholarly summary and is COULD-NOT-VERIFY). [KR2008][RD-SR]
6. **Interleaving grammar helps over multiple sessions**, not within a single session (Pan et al. 2019; Nakata and Suzuki 2019). [PAN2019][NS2019]
7. **MALL meta-analyses show moderate effects** (Sung et al. 2015: d = 0.55, 44 studies, N = 9,154). Study quality is poor: Burston (2015) found only 19 of 291 studies interpretable. Peer-reviewed app studies (Duolingo, Babbel) lack control groups and often involve company authors. [SCY2015][BUR2015][LOE2019][LIS2020][JIA2021]
8. **Gamification evidence is mostly descriptive and design-focused** (Shortt et al. 2021: 35 Duolingo studies; Dehghanzadeh et al. 2021: 22 studies). Streaks and leaderboards have no demonstrated learning benefit and carry motivational risks. [SHO2021][DEH2021]
9. **ASR-based pronunciation feedback has a medium effect in ESL/EFL** (Ngo, Chen and Lai 2024: g = 0.69, 15 studies). Effects are larger with explicit feedback, for segmentals and with medium-to-long use; the effect is small when learners practise alone, the normal app situation [VERIFIED by checker from abstract]. No validated offline German ASR exists for Arabic-accented speech, so treat scores as hints, not grades. [NCL2024]

---

## Findings by sub-question

### (a) Spacing and testing effects
- Cepeda, Pashler, Vul, Wixted and Rohrer (2006) reviewed 839 assessments from 317 experiments in 184 articles. The optimal inter-study interval (ISI) grows with the retention interval (RI). [CEP2006]
- Cepeda, Vul, Rohrer, Wixted and Pashler (2008) tested more than 1,350 participants with ISIs up to 3.5 months and RIs up to 1 year. The optimal ISI was about 20–40% of a 1-week RI and about 5–10% of a 1-year RI; too-short gaps were costly. [CEP2008]
- Karpicke and Roediger (2008, Science): 40 undergraduates learned 40 Swahili–English pairs. Once an item had been recalled, further study added nothing measurable, while further testing produced large gains. The restudy weakness may partly be a design artefact (Söderström, Kerr and Bjork). [KR2008]
- Dunlosky et al. (2013) rated ten techniques. Practice testing and distributed practice are high utility. Keyword mnemonic, rereading, highlighting and summarisation are low utility. [DUN2013]
- Rowland (2014) meta-analysed testing vs restudy: overall about 0.50 (reported as g in the original, as far as recalled; COULD-NOT-VERIFY), with larger effects for recall than recognition tests. The evidence supports effortful retrieval accounts. [ROW2014]
- Adesope, Trevisan and Sundararajan (2017): 118 articles, 272 effect sizes, N = 15,472. Practice tests beat restudy and all other comparison conditions. The overall g of about 0.51 is widely cited but was not seen in this run. Effects were moderated by test format and feedback. [ADE2017]
- Kim and Webb (2022, Language Learning 72(1), 269–319): 98 effect sizes from 48 experiments, N = 3,411. Medium-to-large spacing effect. Short spacing equalled long spacing on immediate tests but lost on delayed tests. [KW2022]
- Nakata (2015, SSLA 37(4)): 128 Japanese learners studying 20 word pairs showed a limited, significant advantage for expanding spacing. Kim and Webb (2022) found equal and expanding spacing statistically equivalent across L2 studies [KW2022, VERIFIED by checker]; the 'later critical review by Nakata' is COULD-NOT-VERIFY (no citation given). [NAK2015s]
- Kang (2016) summarises the policy implications: spacing improves memory, problem solving and transfer, at low cost. [KANG2016]
- **Status: established.** The direction is robust; exact optimal gaps depend on material and learner.

### (b) Scheduling algorithms
| Algorithm | Source | Model | Evidence | Licence / availability |
|---|---|---|---|---|
| Leitner boxes | Leitner (1972) [UNVERIFIED-MEMORY] | Fixed box intervals | Duolingo reports HLR nearly halved Leitner's prediction error [HLR] | Concept, no licence |
| SM-2 | Wozniak (1990) [UNVERIFIED-MEMORY] | Ease factor × interval | Baseline in many apps; not in the current srs-benchmark tables | Algorithm description public |
| HLR | Settles and Meeder (2016, ACL), Duolingo | Regression on half-life, p = 2^(−Δ/h) | 45%+ error reduction over baselines; +12% daily engagement in an operational test; 13M traces released | Code and data on GitHub, MIT [HLR] |
| MEMORIZE | Tabibian et al. (2019, PNAS 116(10), 3988–3993) | Point-process optimal control; review intensity ∝ forgetting probability | Natural experiment on Duolingo data | Research code |
| SSP-MMC | Ye, Su and Cao (2022, KDD, pp. 4381–4390) | Markov memory model + stochastic shortest path | 12.6% improvement over state of the art (cost) | MaiMemo SSP-MMC repo |
| DHP/SSP (journal) | Su, Ye, Nie, Cao and Chen (2023, IEEE TKDE 35(10), 10085–10097) | Alternating memory prediction + schedule optimisation | 64% lower prediction error, 17% lower cost vs baselines | — |
| FSRS-6 | open-spaced-repetition (Ye et al.) | Difficulty–Stability–Retrievability (DSR) model, 21 parameters, trainable forgetting-curve decay | srs-benchmark: log-loss 0.3460, RMSE(bins) 0.0653, AUC 0.7034 | ts-fsrs 6.0.1 MIT; py-fsrs (PyPI "fsrs") 6.3.4 MIT |

- **srs-benchmark (fetched 2026-11-29).** Dataset: anki-revlogs-10k, about 10,000 users and about 727M reviews, evaluated with time-series splits. Results without same-day reviews (log-loss / RMSE(bins) / AUC):
  - FSRS-7 0.3401 / 0.0634 / 0.7167
  - FSRS-6 0.3460 / 0.0653 / 0.7034
  - FSRS-5 0.3561
  - FSRS-4.5 0.3625
  - FSRS-7 with default parameters (not personalised) 0.3620 / 0.0910
  - HLR 0.4694 / 0.1275 / 0.6369
  - Ebisu v2 0.4989
  - Neural models (GRU 0.3328, LSTM 0.3332, RWKV variants down to 0.2773) outperform FSRS but need far more parameters.

  **Caveats:** the benchmark is run by the FSRS project itself (not independent, not peer-reviewed). It measures recall *prediction* on Anki data, not learning outcomes. The Anki population differs from beginner app users. [SRSB]
- **ts-fsrs 6.0.1 defaults** (extracted from the npm tarball in this run):
  - `request_retention = 0.9`
  - `maximum_interval = 36500` days
  - `enable_fuzz = false`
  - `enable_short_term = true`
  - FSRS-6 default weights: [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542 (decay)]

  The npm metadata was last modified on 2026-11-22. [TSFSRS] py-fsrs is the latest Python package, version 6.3.4 under the MIT licence. [PYFSRS]
- **Desired retention.** 0.90 is the default. Higher targets (0.95+) sharply increase review load, and the benchmark notes that very short intervals appear at 97–99% targets. Choose 0.85–0.90 for general vocabulary and 0.90–0.93 for exam-critical medical chunks. **Status: plausible.** This is engineering judgement; no outcome trial exists.

### (c) Retrieval formats
- Recall beats recognition as a learning event and as a test (Rowland 2014). Recognition items such as multiple choice still give a benefit and are cheaper for beginners (Adesope et al. 2017 report MC formats as effective). [ROW2014][ADE2017]
- Direction: receptive (L2→L1) practice builds receptive knowledge, and productive (L1→L2) practice builds productive knowledge (Webb et al. 2020 analysed meaning-recall and form-recall separately). [WYU2020]
- Typing vs choosing: typing forces form recall, including spelling, umlauts and gender. Use typing once an item has passed recognition.
- Feedback timing: immediate correct-answer feedback after an error is the safe default for an app, since delayed-feedback benefits come mainly from lab paradigms (UNVERIFIED-MEMORY). Always show the correct answer after an error; retrieval without feedback risks entrenching errors.
- Pretesting and errorful learning: unsuccessful retrieval attempts enhance later learning when the answer follows (Kornell, Hays and Bjork 2009; Richland, Kornell and Kao 2009). A 2023 Educational Psychology Review article and a 2023 Psychonomic Bulletin & Review meta-analysis (St. Hilaire, Chan and Ahn) support prequestion effects, with the benefit varying by procedure. [KHB2009][PREQ2023]
- Successive relearning: reported figures of 68% vs 26% one-week retention and 77% at three weeks come from a non-scholarly summary and are [COULD-NOT-VERIFY]; the direction (spaced relearning beats massed criterion learning) is supported by Rawson, Dunlosky and Sciartelli (2013). [RD-SR]

### (d) Interleaving and variability
- Pan, Tajran, Lovelett, Osuna and Rickard (2019) ran four experiments on Spanish preterite/imperfect. There was no advantage in single sessions; interleaving helped when practice spanned multiple sessions. Later replications are mixed. [PAN2019]
- Nakata and Suzuki (2019, MLJ 103(3), 629–647): mixing grammar exercises facilitated long-term retention compared with blocking. [NS2019]
- Suzuki and DeKeyser (2017): massed practice matched distributed practice for morphology accuracy. Grammar spacing is less robust than vocabulary spacing (see report 03). [SD2017]
- Variability: HVPT (multi-talker) evidence supports perceptual variability (report 03). [THO2018]

### (e) MALL meta-analyses and app studies
- Sung, Chang and Yang (2015): 44 studies, 1993–2013, N = 9,154, d = 0.55 [COULD-NOT-VERIFY: no abstract in Crossref; citation confirmed]. [SCY2015]
- Burston (2015): of 291 studies, 35 met minimal duration and sample criteria, and 19 were interpretable. 15 of these were positive; 4 vocabulary studies showed no difference. Burston and Giannakou (2022) reanalysed a larger database and found discrepancies. [BUR2015]
- Lin and Lin (2019, CALL 32(8), 878–919): mobile vocabulary learning, large effect (g of about 1.0, truncated in source). Critics note small samples and short durations. [LL2019]
- Chen, Chen, Jia and An (2020): cited in later literature, but the paper itself could not be verified in this run. [UNVERIFIED]
- Yu and Trainin (2022, ReCALL): technology-assisted vocabulary learning, d = 0.64 across 34 studies (N = 2,511). [YT2022]
- Duolingo: Loewen et al. (2019, ReCALL 31(3), 293–311) followed 9 learners of Turkish for one semester (about 34 hours of study); gains varied widely. Jiang, Rollinson, Plonsky, Gustafson and Pajak (2021, FLA 54(4), 974–1002): 225 learners who completed beginning-level Spanish or French reached Intermediate Low reading and Novice High listening, comparable to university students at the end of semester four [VERIFIED by checker from abstract]. Authors are Duolingo-affiliated, the design is cross-sectional with no control group, and the company white paper reports differing levels. [LOE2019][JIA2021]
- Babbel: Loewen, Isbell and Sporn (2020, FLA 53(2), 209–233): 12 weeks at about 10 minutes per day; 54 participants are reported in the abstract (the 36% attrition figure is COULD-NOT-VERIFY). 59% gained at least one ACTFL sublevel in oral proficiency, and study time was the strongest predictor. There was no control group, and one co-author was Babbel-affiliated. [LIS2020]
- **Status:** apps produce gains roughly proportional to time on task. There is no evidence that commercial apps alone reach B2/C1.

### (f) Gamification
- Shortt et al. (2021/2023, CALL 36(3), 517–554): 35 Duolingo studies, 2012–2020. Most were design-focused, quantitative and based on convenience samples, and they rarely examined learning processes or outcomes. [SHO2021]
- Dehghanzadeh et al. (2021, CALL 34(7), 934–957): 22 studies, 2008–2019, on ESL. Mostly positive engagement reports, but the field is young and heterogeneous. [DEH2021]
- Streaks: no peer-reviewed evidence was found linking streak mechanics to learning gains. The theoretical risk under self-determination theory is that controlling extrinsic rewards undermine intrinsic motivation, which Deci, Koestner and Ryan's 1999 meta-analysis reported for tangible, expected rewards [citation VERIFIED by checker; finding COULD-NOT-VERIFY]. Streaks also reward "minimum viable sessions" over learning. **Status:** the risk is plausible; the benefit is unproven.

### (g) Multimedia and cognitive load
- Mayer's multimedia principles (coherence, signalling, redundancy, modality) come from Mayer's *Multimedia Learning*, 3rd ed. (2020, Cambridge) [UNVERIFIED-MEMORY]. Their evidence base is mainly STEM explanations. For L2 learning, the redundancy principle is reversed: L2 audio with L2 text (captions) helps (Montero Perez et al. 2013: 15 listening and 10 vocabulary studies). [MP2013]
- Pictures in glosses: no advantage of pictorial over textual glosses (Yanagisawa et al. 2020). Images are optional, not essential, which saves licensing and storage. [YWU2020]
- Audio with every item is cheap offline. Bundle compressed Opus/AAC audio at about 24–32 kbps for speech.

### (h) ASR for pronunciation feedback
- Ngo, Chen and Lai (2024, ReCALL 36(1), 4–21): 15 studies, 38 effect sizes, 2008–2021. Overall g = 0.69. A secondary source reports g = 0.86 for explicit-feedback systems [COULD-NOT-VERIFY]. Effects are larger for segmentals than suprasegmentals, and small when learners practise alone rather than with peers [VERIFIED by checker from abstract]. All studies are on English. [NCL2024]
- Self-recording and model comparison: a low-cost, offline technique. No meta-analysis was found in this run. **Status: plausible.**
- Offline German ASR models such as Whisper variants and Vosk models exist (licences to be checked in the tech report). Accuracy on Arabic-accented German, and the validity of the scores, are unknown. Do not gate progress on ASR scores.

### (i) Placement, mastery and adaptive sequencing
- Placement: use a short adaptive vocabulary-size and grammar test mapped to CEFR descriptors (Council of Europe CEFR Companion Volume 2020 [UNVERIFIED-MEMORY]). The literature on item-response-theory (IRT) adaptive testing is mature, but no L2-app-specific validation was found.
- Mastery criteria: successive relearning provides the best-supported rule, three spaced correct recalls [RD-SR]. In FSRS terms, an item counts as "mastered" when stability exceeds the time to the exam, or at least 21–30 days.
- Adaptive sequencing: knowledge-tracing models (BKT/DKT) are established in intelligent tutoring, but there was no L2-specific outcome evidence in this run. Keep sequencing curriculum-driven (CEFR order) and adapt only the pace and the selection of review items.

### (j) Session design and desirable difficulties
- Desirable difficulties: spacing, interleaving, testing and variation slow acquisition but improve retention (Bjork and Bjork 2011 [UNVERIFIED-MEMORY]). Learners misjudge this; Karpicke and Roediger's students did not predict the testing benefit. [KR2008] The app must explain why its sessions feel hard.
- New items per day: no study sets an optimum. Under FSRS at 0.9 retention, each new card generates roughly 5–10 reviews in its first month (engineering estimate). With 15 new items a day this reaches about 100–150 reviews a day at steady state, which takes 10–15 minutes. Tie the new-item quota to the time budget, not a fixed number.
- Session length: the Babbel study used about 10 minutes a day [LIS2020]. Spacing research favours more frequent short sessions over long massed ones [CEP2008].

---

## Implications for the app design: engineering specification

### Scheduler
- **Library:** ts-fsrs 6.0.1 (MIT), pinned exactly. Mirror it with py-fsrs 6.3.4 (MIT) for offline content-pipeline simulation. Store the licence files in the repository.
- **Parameters:** start with the FSRS-6 default weights. Run a local optimizer per user after 1,000 or more reviews; ts-fsrs and the fsrs-rs or fsrs-browser optimizers can run on the device. Benchmark data shows personalised parameters beat defaults (FSRS-7 0.3401 vs 0.3620 log-loss). [SRSB]
- **Desired retention:**
  - 0.88: general A1–B1 vocabulary
  - 0.90: grammar and pattern cards
  - 0.92: FSP-critical medical chunks within 90 days of the exam date
- **Other settings:** `maximum_interval` capped at about 365 days during exam preparation; `enable_fuzz = true`, to avoid review clumping; short-term learning steps on.
- **Exam-date mode:** cap intervals so that each card gets at least one review in the 2–4 weeks before the exam (Cepeda ridgeline logic). [CEP2008]
- **Separate cards per direction** (receptive and productive) and per skill (listen-recognise, read-recall, type-produce, say-produce), linked as siblings with "bury siblings" behaviour.

### Item types (difficulty ladder)
1. Listen + see + L1 gloss (exposure; not scheduled).
2. Recognition: audio → choose the meaning (four options, distractors from the same semantic field).
3. Meaning recall: German → Egyptian Arabic (self-graded or typed).
4. Form recall: Egyptian Arabic → German, typed, with umlaut keyboard helpers and article required for nouns.
5. Sentence-level cloze with a grammatical target (case, V2, verb-final).
6. Spoken production: say it, record it, compare with the model (optional ASR hint).
7. Task items, for the medical module: a branching interview turn, or an Arztbrief sentence completion.

Items move up the ladder after successful retrieval and drop one level after two lapses.

### Session template for a busy physician (15–30 min)
| Block | 15-min day | 30-min day | Notes |
|---|---|---|---|
| Warm-up pretest (2–3 prequestions on today's new grammar point) | 1 min | 1 min | Errorful learning [KHB2009] |
| Due reviews (FSRS queue, interleaved across decks) | 7 min | 12 min | Reviews always come before new items |
| New items (vocab and chunks) | 3 min (about 8 items) | 6 min (about 15 items) | Quota auto-reduced if the review backlog exceeds 1 day |
| Explicit grammar micro-lesson + processing-instruction practice | 2 min | 4 min | Egyptian Arabic explanation |
| Listening / pronunciation (HVPT set or graded audio with captions) | 2 min | 4 min | Fade captions |
| Speaking (4/3/2 or role-play turn, recorded) | — | 3 min | Medical module from B1 |

A commute mode (audio-only reviews and listening) is offered when the learner has no hands free.

### Mastery thresholds
- **Item mastered:** FSRS stability of at least 30 days and at least 3 successful spaced recalls on separate days [RD-SR].
- **Unit complete:** at least 85% of the unit's items have stability of at least 7 days, and the unit checkpoint (mixed, delayed, including timed production) is at least 80%.
- **CEFR level gate:** a checkpoint test mapped to CEFR can-do descriptors. Use only internal claims; the app never claims official certification.

### Metrics to log locally (on device, no telemetry by default)
- Per review: item ID, card type, timestamp, rating, response latency, typed answer, error class, FSRS state (D, S, R) before and after.
- Per session: planned vs actual duration, abandonment point, new vs review counts.
- Derived: true retention vs target, review backlog, forgetting-curve calibration (RMSE(bins)), time-to-mastery by item type, dropout-risk flag (3 or more missed planned days).
- Export: anonymised research export only with explicit opt-in.

### Popular app features the evidence does NOT support
- Streaks that reset to zero, leaderboards and gem economies as primary motivators (no learning evidence; risk of gaming and anxiety). [SHO2021][DEH2021]
- Recognition-only (multiple choice, tap-the-tiles) practice as the main mode; recall is superior. [ROW2014]
- Massed "lesson replays" to earn points; spacing beats massing. [CEP2006][KW2022]
- Learning-style matching (visual/auditory learners); no supporting evidence (Pashler et al. 2008 [PASHLER-MEM]).
- Mandatory pictures for every word; no advantage over text glosses. [YWU2020]
- Claims of "fluency in X weeks" or of reaching CEFR levels from app use alone; unsupported by app studies. [LIS2020][JIA2021]
- ASR "accent scores" as pass/fail gates; validity not established for German or Arabic-L1 speakers. [NCL2024]
- Keyword mnemonics as the default vocabulary method (low utility for durable learning). [DUN2013]

---

## Open questions and risks

- FSRS superiority is shown in prediction benchmarks run by its own developers. There is no peer-reviewed outcome RCT against SM-2 or fixed schedules. The app should run local A/B tests (opt-in) if a research partner is available.
- The benchmark population (Anki users, mostly self-made decks) differs from guided beginner learners. Default parameters may misfit A1 learners; monitor calibration on device.
- ts-fsrs ships frequently (metadata modified 2026-11-22). Pin the version and test that scheduling state migrates between versions.
- Optimal new-item quotas and session lengths are engineering estimates, not findings.
- The evidence for interleaving grammar is limited to a few studies. Spacing effects for grammar morphology are mixed.
- Most of the MALL evidence comes from low-quality designs, English as the target language and short durations.
- Some numbers here come from secondary sources (Adesope g, Rowland d, Lin and Lin g, the Ngo 0.86 subgroup). Re-check them in the full texts before citing externally.

---

## Reference list

- [CEP2006] Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354–380. https://doi.org/10.1037/0033-2909.132.3.354 [VERIFIED]
- [CEP2008] Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. *Psychological Science*, 19(11), 1095–1102. https://doi.org/10.1111/j.1467-9280.2008.02209.x [VERIFIED]
- [KR2008] Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval for learning. *Science*, 319(5865), 966–968. https://doi.org/10.1126/science.1152408 [VERIFIED by checker: Crossref]
- [DUN2013] Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest*, 14(1), 4–58. https://doi.org/10.1177/1529100612453266 [VERIFIED]
- [ROW2014] Rowland, C. A. (2014). The effect of testing versus restudy on retention: A meta-analytic review of the testing effect. *Psychological Bulletin*, 140(6), 1432–1463. https://doi.org/10.1037/a0037559 [VERIFIED; effect size from secondary source]
- [ADE2017] Adesope, O. O., Trevisan, D. A., & Sundararajan, N. (2017). Rethinking the use of tests: A meta-analysis of practice testing. *Review of Educational Research*, 87(3), 659–701. https://doi.org/10.3102/0034654316689306 [VERIFIED by checker: Crossref; g = 0.51 COULD-NOT-VERIFY]
- [KW2022] Kim, S. K., & Webb, S. (2022). The effects of spaced practice on second language learning: A meta-analysis. *Language Learning*, 72(1), 269–319. https://doi.org/10.1111/lang.12479 [VERIFIED]
- [NAK2015s] Nakata, T. (2015). Effects of expanding and equal spacing on second language vocabulary learning: Does gradually increasing spacing increase vocabulary learning? *Studies in Second Language Acquisition*, 37(4), 677–711. https://doi.org/10.1017/S0272263114000825 [VERIFIED by checker: Crossref and abstract]
- [KANG2016] Kang, S. H. K. (2016). Spaced repetition promotes efficient and effective learning: Policy implications for instruction. *Policy Insights from the Behavioral and Brain Sciences*, 3(1), 12–19. https://doi.org/10.1177/2372732215624708 [VERIFIED]
- [HLR] Settles, B., & Meeder, B. (2016). A trainable spaced repetition model for language learning. *Proceedings of ACL 2016*, 1848–1858. https://doi.org/10.18653/v1/P16-1174 ; code and data https://github.com/duolingo/halflife-regression (MIT) [VERIFIED]
- [TAB2019] Tabibian, B., Upadhyay, U., De, A., Zarezade, A., Schölkopf, B., & Gomez-Rodriguez, M. (2019). Enhancing human learning via spaced repetition optimization. *PNAS*, 116(10), 3988–3993. https://doi.org/10.1073/pnas.1815156116 [VERIFIED]
- [YSC2022] Ye, J., Su, J., & Cao, Y. (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *Proceedings of KDD '22*, 4381–4390. https://doi.org/10.1145/3534678.3539081 [VERIFIED]
- [SU2023] Su, J., Ye, J., Nie, L., Cao, Y., & Chen, Y. (2023). Optimizing spaced repetition schedule by capturing the dynamics of memory. *IEEE Transactions on Knowledge and Data Engineering*, 35(10), 10085–10097. https://doi.org/10.1109/TKDE.2023.3251721 [VERIFIED]
- [SRSB] Open Spaced Repetition. (2026). *srs-benchmark* README (results tables, dataset anki-revlogs-10k). https://github.com/open-spaced-repetition/srs-benchmark (fetched via raw.githubusercontent.com, 2026-11-29) [VERIFIED; Tier 2 primary technical documentation; not peer-reviewed]
- [TSFSRS] open-spaced-repetition. *ts-fsrs* v6.0.1, MIT licence. https://www.npmjs.com/package/ts-fsrs ; https://github.com/open-spaced-repetition/ts-fsrs (npm registry and tarball inspected 2026-11-29) [VERIFIED]
- [PYFSRS] open-spaced-repetition. *fsrs* (py-fsrs) v6.3.4, MIT licence. https://pypi.org/project/fsrs/ ; https://github.com/open-spaced-repetition/py-fsrs [VERIFIED]
- [RD-SR] Rawson, K. A., Dunlosky, J., & Sciartelli, S. M. (2013). The power of successive relearning: Improving performance on course exams and long-term retention. *Educational Psychology Review*, 25(4), 523–548. https://doi.org/10.1007/s10648-013-9240-4 [VERIFIED by checker: Crossref]. Rawson & Dunlosky (2013). Relearning attenuates the benefits and costs of spacing. *Journal of Experimental Psychology: General*, 142(4), 1113–1129. https://doi.org/10.1037/a0030498 [VERIFIED by checker: Crossref]. The 68% vs 26% result is from a 2018 Rawson et al. study, reported in https://www.retrievalpractice.org/archive/2018/successive-relearning [non-scholarly lead for that number; primary study not verified]
- [KHB2009] Kornell, N., Hays, M. J., & Bjork, R. A. (2009). Unsuccessful retrieval attempts enhance subsequent learning. *Journal of Experimental Psychology: Learning, Memory, and Cognition*, 35(4), 989–998. https://doi.org/10.1037/a0015729 [VERIFIED by checker: Crossref]; Richland, L. E., Kornell, N., & Kao, L. S. (2009). The pretesting effect: Do unsuccessful retrieval attempts enhance learning? *Journal of Experimental Psychology: Applied*, 15(3), 243–257. https://doi.org/10.1037/a0016496 [VERIFIED by checker: Crossref]
- [PREQ2023] Pan, S. C., & Carpenter, S. K. (2023). Prequestioning and pretesting effects: A review of empirical research, theoretical perspectives, and implications for educational practice. *Educational Psychology Review*, 35(4). https://doi.org/10.1007/s10648-023-09814-5 [VERIFIED by checker: Crossref]; St. Hilaire, K. J., Chan, J. C. K., & Ahn, D. (2024; online 2023). Guessing as a learning intervention: A meta-analytic review of the prequestion effect. *Psychonomic Bulletin & Review*, 31(2), 411–441. https://doi.org/10.3758/s13423-023-02353-8 [VERIFIED by checker: title CORRECTED]
- [PAN2019] Pan, S. C., Tajran, J., Lovelett, J., Osuna, J., & Rickard, T. C. (2019). Does interleaved practice enhance foreign language learning? The effects of training schedule on Spanish verb conjugation skills. *Journal of Educational Psychology*, 111(7), 1172–1188. https://doi.org/10.1037/edu0000336 [VERIFIED by checker: Crossref 111(7), 1172–1188]
- [NS2019] Nakata, T., & Suzuki, Y. (2019). Mixing grammar exercises facilitates long-term retention. *The Modern Language Journal*, 103(3), 629–647. https://doi.org/10.1111/modl.12581 [VERIFIED citation]
- [SD2017] Suzuki, Y., & DeKeyser, R. (2017). Effects of distributed practice on the proceduralization of morphology. *Language Teaching Research*, 21(2), 166–188. https://doi.org/10.1177/1362168815617334 [VERIFIED]
- [THO2018] Thomson, R. I. (2018). High variability [pronunciation] training (HVPT). *Journal of Second Language Pronunciation*, 4(2), 208–231. https://doi.org/10.1075/jslp.17038.tho [VERIFIED]
- [SCY2015] Sung, Y.-T., Chang, K.-E., & Yang, J.-M. (2015). How effective are mobile devices for language learning? A meta-analysis. *Educational Research Review*, 16, 68–84. https://doi.org/10.1016/j.edurev.2015.09.001 [VERIFIED by checker: Crossref]
- [BUR2015] Burston, J. (2015). Twenty years of MALL project implementation: A meta-analysis of learning outcomes. *ReCALL*, 27(1), 4–20. https://doi.org/10.1017/S0958344014000159 [VERIFIED]
- [LL2019] Lin, J.-J., & Lin, H. (2019). Mobile-assisted ESL/EFL vocabulary learning: A systematic review and meta-analysis. *Computer Assisted Language Learning*, 32(8), 878–919. https://doi.org/10.1080/09588221.2018.1541359 [VERIFIED by checker: Crossref]
- [YT2022] Yu, A., & Trainin, G. (2022). A meta-analysis examining technology-assisted L2 vocabulary learning. *ReCALL*, 34(2), 235–252. https://doi.org/10.1017/S0958344021000239 [VERIFIED]
- [LOE2019] Loewen, S., Crowther, D., Isbell, D. R., Kim, K. M., Maloney, J., Miller, Z. F., & Rawal, H. (2019). Mobile-assisted language learning: A Duolingo case study. *ReCALL*, 31(3), 293–311. https://doi.org/10.1017/S0958344019000065 [VERIFIED]
- [LIS2020] Loewen, S., Isbell, D. R., & Sporn, Z. (2020). The effectiveness of app-based language instruction for developing receptive linguistic knowledge and oral communicative ability. *Foreign Language Annals*, 53(2), 209–233. https://doi.org/10.1111/flan.12454 [VERIFIED]
- [JIA2021] Jiang, X., Rollinson, J., Plonsky, L., Gustafson, E., & Pajak, B. (2021). Evaluating the reading and listening outcomes of beginning-level Duolingo courses. *Foreign Language Annals*, 54(4), 974–1002. https://doi.org/10.1111/flan.12600 [VERIFIED by checker: Crossref and abstract]
- [SHO2021] Shortt, M., Tilak, S., Kuznetcova, I., Martens, B., & Akinkuolie, B. (2023; online 2021). Gamification in mobile-assisted language learning: A systematic review of Duolingo literature from public release of 2012 to early 2020. *Computer Assisted Language Learning*, 36(3), 517–554. https://doi.org/10.1080/09588221.2021.1933540 [VERIFIED]
- [DEH2021] Dehghanzadeh, H., Fardanesh, H., Hatami, J., Talaee, E., & Noroozi, O. (2021). Using gamification to support learning English as a second language: A systematic review. *Computer Assisted Language Learning*, 34(7), 934–957. https://doi.org/10.1080/09588221.2019.1648298 [VERIFIED by checker: Crossref; online 2019]
- [MP2013] Montero Perez, M., Van Den Noortgate, W., & Desmet, P. (2013). Captioned video for L2 listening and vocabulary learning: A meta-analysis. *System*, 41(3), 720–739. https://doi.org/10.1016/j.system.2013.07.013 [VERIFIED]
- [YWU2020] Yanagisawa, A., Webb, S., & Uchihara, T. (2020). How do different forms of glossing contribute to L2 vocabulary learning from reading? *Studies in Second Language Acquisition*, 42(2), 411–438. https://www.cambridge.org/core/product/38124150D59DF3039EE1FF5AE88FE922 [VERIFIED]
- [WYU2020] Webb, S., Yanagisawa, A., & Uchihara, T. (2020). How effective are intentional vocabulary-learning activities? A meta-analysis. *The Modern Language Journal*, 104(4). https://doi.org/10.1111/modl.12671 [VERIFIED]
- [NCL2024] Ngo, T. T.-N., Chen, H. H.-J., & Lai, K. K.-W. (2024). The effectiveness of automatic speech recognition in ESL/EFL pronunciation: A meta-analysis. *ReCALL*, 36(1), 4–21. https://doi.org/10.1017/S0958344023000113 [VERIFIED]
- [MAYER-MEM] Mayer, R. E. (2020). *Multimedia Learning* (3rd ed.). Cambridge University Press. [COULD-NOT-VERIFY]
- [BJORK-MEM] Bjork, E. L., & Bjork, R. A. (2011). Making things hard on yourself, but in a good way: Creating desirable difficulties to enhance learning. In M. A. Gernsbacher et al. (Eds.), *Psychology and the Real World* (pp. 56–64). Worth. [COULD-NOT-VERIFY]
- [PASHLER-MEM] Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R. (2008). Learning styles: Concepts and evidence. *Psychological Science in the Public Interest*, 9(3), 105–119. https://doi.org/10.1111/j.1539-6053.2009.01038.x [VERIFIED by checker: Crossref]
- [DECI-MEM] Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. *Psychological Bulletin*, 125(6), 627–668. https://doi.org/10.1037/0033-2909.125.6.627 [VERIFIED by checker: Crossref]

---

## Verification log (independent checker, 2026-11-29)

Method: Crossref REST API for all DOIs and bibliographic queries, Crossref abstracts for effect sizes, and direct fetches of the npm registry (ts-fsrs 6.0.1, MIT) and PyPI (fsrs 6.3.4, MIT), both confirmed. WebSearch was unavailable to the checker.

- **Corrected:** St. Hilaire et al. title ("Guessing as a learning intervention…"), year/volume 2024, 31(2); PREQ2023 authors (Pan & Carpenter). Pan et al. 2019 journal details and DOI confirmed.
- **Corrected claim:** the "Nakata later review found no consistent expanding advantage" had no citation; replaced with Kim & Webb (2022) abstract, which reports equal and expanding spacing as statistically equivalent.
- **Confirmed from abstracts:** Cepeda 2008 (>1,350 participants, 20–40% / 5–10% ridgeline); Kim & Webb 2022 (98 ES, 48 experiments, N = 3,411); Yu & Trainin d = 0.64 (34 studies, N = 2,511); Burston 291/35/19/15; Ngo et al. g = 0.69 (added: small effect when practising alone); Jiang et al. n = 225; Nakata 2015; Nakata & Suzuki 2019; Suzuki & DeKeyser 2017.
- **Downgraded:** successive-relearning 68%/26%/77% figures (non-scholarly source only); Babbel 36% attrition; Sung d = 0.55, Rowland ≈ 0.50, Adesope g = 0.51, Ngo 0.86 subgroup (not in abstracts).
- DOIs added for Karpicke & Roediger, Kornell et al., Richland et al., Rawson et al., Pashler et al., Deci et al.

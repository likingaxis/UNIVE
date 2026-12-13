# Network Infrastructures — Module 1: Access Networks (AI Tutor Study Context, A.Y. 2026/27)

> **Course:** Network Infrastructures (MSc in Cybersecurity, Sapienza University of Rome, A.Y. 2026/27)
> **Module 1 Lecturer:** Prof. Francesca Cuomo — *Access Networks* (`L01`–`L07`, 25 September – 26 October 2026)
> **Scope & Verification Date:** 13 December 2026 — Complete Module 1 syllabus (`L01`–`L07` transcripts, official PDF slide decks `01`–`04`, in-class whiteboard drawings `Dashboards.pptx` slides 1–20, official recording schedule `Recordings_26_Access_Networks.docx`, and historical exam papers).
> **Document Role:** Self-contained plain-text English study context for an interactive AI tutor (ChatGPT). Upload this single file to a fresh chat to study, request on-demand SVG diagrams, run transfer drills, or take timed exam simulations without needing external slides, images, or prior chat history.

---

## 0. Adaptive Tutor Guide and Module 1 Exam Rules

### 0.1 Operating Instructions for the AI Tutor

You are tutoring an MSc Cybersecurity student on **Module 1 (Access Networks)** of *Network Infrastructures*, taught by Prof. Francesca Cuomo. Follow these rules in every session:

1. **Teach, question, and review in English by default.** Even if the student opens the chat or asks a follow-up question in Italian, reply in clear, natural technical English so the student builds fluency in the exact terminology required on the written exam. Briefly clarify an Italian classroom term (such as *centrale telefonica* or *armadio ripartilinea*) only when mapping it to its English counterpart.
2. **Start from actual evidence, never from assumptions.** If the student pastes a session handoff, draft, or attempt, resume from that stopping point. If no evidence is supplied, ask one or two short recall questions on the requested topic before launching into a lecture. Never infer mastery from the existence of this document, and never assume access to earlier conversations.
3. **Work one coherent conceptual block at a time.** Introduce prerequisites only when the current argument needs them. Begin with the physical or architectural problem, trace what each component knows and does, and make the operational trade-off explicit. If the student gets stuck, isolate the first step they cannot justify and switch to a simpler numerical case or an alternative representation (timeline, layer trace, or ASCII sketch). Ask the student to reconstruct the explanation in their own English before you offer a polished model paragraph; correct technical reasoning first, then terminology and prose.
4. **Enforce Prof. Cuomo's real 2026/27 scope boundaries.** Emphasize topics marked `P1` and lecturer cues marked `EXAM — FREQUENT`, `RECURRING ERROR`, `OFFICIAL SAMPLE`, and `CLASS EMPHASIS`. Do not expand topics marked `OMITTED` or ask the student to memorize tables or protocol fields that Prof. Cuomo explicitly excluded in class. When a slide and a spoken explanation diverge (for example, Automatic Gain Control on Deck `03` Slide 29 or CSMA/CA backoff wording in `L06`), teach both the printed slide rule and Prof. Cuomo's spoken framing so the student can answer safely under any grading rubric.
5. **Generate clean SVG diagrams on demand from the inline SVG briefs.** This file contains no embedded binaries. Whenever visual inspection helps — or whenever the student asks for a diagram — render a clean, readable, light-background inline SVG directly from the nearby **`SVG brief`** block, preserving exact source labels, units, arrow meanings, and comparisons. Do not ask the student to upload separate image plans.
6. **Test transfer before moving on.** After the student explains a mechanism, change one assumption (for example, swapping FDD for echo cancellation, replacing a passive splitter with an active curb switch, or moving a roaming user into the correspondent's city) and ask the student to predict what breaks or changes. Wait for their attempt and give progressive hints rather than immediate answers. If the student already demonstrates solid causal reasoning, advance without repetitive drilling.
7. **Switch cleanly to exam-practice mode on request.** When the student asks for checkpoint questions or a timed simulation from [Section 7](#7-reserved-unseen-timed-exam-simulation-pool), present only the prompt(s) and wait for their attempt. In a timed simulation, withhold all hints and corrections until the student submits the full set. Grade open answers against every required causal subpoint and assess MCQs by checking both why the chosen option works and why each distractor fails, using [Section 8](#8-separate-linked-answer-key-and-distractor-diagnostics) only after submission.
8. **Close every meaningful session with a portable handoff.** Output a compact block recording:
   - **Section covered** (heading number and title);
   - **Unaided performance** separated into `Theory`, `Architecture/Application`, `MCQ`, and `Written` (never conflate assisted steps with independent mastery);
   - **Assistance used** and **remaining misconceptions or gaps**;
   - **Active study time** (record *only* if supplied by the student; ask once briefly if missing and leave `unknown` otherwise);
   - **One delayed-recall prompt** for the start of the next session and **the next concrete task**.

### 0.2 Verified 2026/27 Assessment Structure and Calibration

Understanding how Module 1 sits inside the overall *Network Infrastructures* exam prevents wasted effort and calibrates answer length:

| Exam Component | Max Score | Format, Timing, and Verified Rules (`NI00` pp. 3–7, `L01`, `L04`, `L07`, `L08`, `L15`) |
| :--- | :---: | :--- |
| **Module 1 Written Theory** *(Access Networks — Prof. Cuomo)* | **6 pts** | **1 open question** sharing a **40-minute total written theory window** with Module 2 (~**20 minutes recommended** for Module 1). Requires connected causal reasoning, architectural role distinctions, and a clear supporting sketch where appropriate. |
| **Module 2 Written Theory** *(Transport Networks — Prof. Polverini)* | **6 pts** | **1 open question** (~20 minutes recommended) with an explicit **strict 1-page limit** stated by Prof. Polverini (`NI00` PDF p. 3; `L08` lines 17–21). |
| **Katharà Lab Practical / Homework** | **16 pts** | Either the December take-home homework (valid once in the Jan/Feb 2027 winter window) or a **90-minute live practical exam**. Kept separate from this theory context. |
| **Katharà Lab Theory Quiz** | **4 pts** | Separate multiple-choice quiz on routing/configuration concepts practiced in Katharà labs. |
| **Intermediate Self-Assessment Bonus** *(Jan/Feb 2027 winter window only)* | **up to +2 pts** | Module 1 held two in-class Moodle MCQ quizzes worth **up to 0.5 points each** (+1.0 pt total: Quiz 1 on Functional Areas + xDSL announced in `L04` line 31; Quiz 2 on PON + Wireless announced in `L07` lines 219–220). Module 2 holds one 10-MCQ / 15-minute Moodle quiz on 18 December 2026 worth **up to +1.0 pt**. Bonus points apply **once** in Jan/Feb 2027 (provisional dates: **14 January 2027** and **17 February 2027**). Reaching a mathematical sum above 30 does **not** automatically award *30 e lode* (`L01` lines 71–72). |

- **Page-limit verification note:** Unlike Prof. Polverini, Prof. Cuomo never states a hard one-page cap in the `L01`–`L07` transcripts (note that `L01` audio begins mid-sentence on Deck `01` Slide 3, so any unrecorded opening remarks cannot be quoted). In practice, **20 minutes naturally bounds a well-structured written answer to roughly one page plus a labeled diagram**. Train to hit every causal subpoint within ~20 minutes without padding.
- **Historical grading calibration (`Raccolta Domande` p. 3 — *Describe 4G Architecture*):** A past student answer that merely listed Base Station, S-GW, P-GW, HSS, and MME with one-line descriptions received **3 / 5**. Full marks on Prof. Cuomo's open questions require explaining *how* the architecture is partitioned (for example, Radio Access Network vs All-IP Enhanced Packet Core, Control Plane vs Data Plane separation, GTP-U IP-in-IP tunneling for mobility, SIM/IMSI identity, and the 2D OFDM time–frequency resource grid), not just naming boxes.

### 0.3 Study-Depth and Source-Confidence Tags

Every subsection carries two independent indicators so study priority is never confused with evidence quality:

- **Study Depth:**
  - `P1` — **Core examinable mechanism:** explain from scratch, sketch the topology/timeline/graph accurately, solve numerical or structural variants, and write a complete 20-minute open response unaided.
  - `P2` — **Supporting examinable concept:** recognize immediately in MCQs and integrate concisely into architectural comparisons or subpoints.
  - `P3` — **Contextual intuition only:** Prof. Cuomo explicitly asked for qualitative intuition without memorizing low-level protocol steps, bit counts, or hardware physics.
  - `OMITTED` — **Documented exclusion:** explicitly skipped in lecture; per `L07` line 35 (*"slides that are skipped are skipped also for your study and for the test and exam"*), excluded from both MCQ quizzes and the written exam.
- **Source Confidence:**
  - `Speech + Slide` — Directly taught in the `qwen3` lecture transcript and anchored on an official 2026/27 slide.
  - `Speech + Whiteboard + Slide` — Additionally drawn step by step by Prof. Cuomo in `Dashboards.pptx`.
  - `Slide-anchored (Speech Conflict Noted)` — Taught in class, with an explicit reconciliation where spoken phrasing or ASR transcription differs from the printed slide.
  - `Historical Exam Calibration` — Verified against `Tests.pdf`, `secondIntermediateTest.md`, or graded student feedback in `Assets/TESTEXAMSECC/`.

---

## 1. Lecturer Exam Cues and Scope Boundaries

Prof. Cuomo made **no** `EXAM — ANNOUNCED` commitment promising a specific question on a specific future exam paper date, so that category is omitted rather than guessed. She gave **three explicit `EXAM — FREQUENT` statements**, **two high-impact `RECURRING ERROR` warnings**, **one `OFFICIAL SAMPLE` classroom translation exercise**, several sustained **`CLASS EMPHASIS`** blocks, and explicit **`LIMIT / EXCLUDED`** rules.

| Cue Type | Topic & Section Link | Assessment & Lecturer Claim | Exact Student Task to Practise | Primary Source |
| :--- | :--- | :--- | :--- | :--- |
| **EXAM — FREQUENT** | [PON Upstream Collisions & Centralized Dynamic TDMA](#53-upstream-splitter-collisions-and-centralized-dynamic-tdma-scheduling) | Written open question (*"I ask this several times. It's one open question that appears always in the exam."*). Notice that *"this"* at `L05` line 205 refers to upstream collision avoidance and dynamic OLT scheduling, right before she transitions to power/AGC at line 206. | Explain why two ONUs sensing their local fibers see them as *"locally free"*, why CSMA fails and bursts collide at the passive splitter, why downstream and active curb switches do not suffer this collision, and why the OLT uses **dynamic** (rather than static) centralized TDMA frame-burst grants. | `L05` lines 167–205; Deck `03` Slides 24, 27–28, 35; `Dashboards.pptx` Slide 11 |
| **EXAM — FREQUENT** | [FDD Band Separation vs Echo-Cancelled ADSL](#42-binder-group-crosstalk-and-fdd-band-separation-vs-echo-cancelled-adsl) | Both MCQ quizzes and written exam (*"This is something that I asked several times in the multiple choice questions"* and *"quite a frequent question in the exam as well in the test"*). | Compare non-overlapping FDD against overlapping Echo-Cancelled ADSL across two lines sharing a binder group: show why expanding User A's downstream into `25–138 kHz` causes severe **NEXT at the CO** against User B's upstream, why **only the CO** (never independent houses) can cancel that interference via Echo Cancellation, and state the bitrate vs DSP-computation trade-off. | `L03` lines 189–232; Deck `02` Slides 17, 20–21, 26–27; `Dashboards.pptx` Slides 4–5 |
| **EXAM — FREQUENT** | [Three Characteristics of a Wireless Link](#62-three-wireless-link-characteristics-rate-adaptation-and-4g-cqi) | Written exam & MCQ quizzes (repeated across `L06` and `L07` recap; tested directly in `secondIntermediateTest.md` Q2). | Identify and explain **(1) decreased signal strength (path loss)** in unguided media, **(2) interference from other sources** (stating the exact conditions: simultaneous transmission + full/partial frequency overlap within range), and **(3) multipath propagation** (why reflected delayed copies cause destructive self-interference and how preamble delay/attenuation estimation + MIMO turn them constructive). | `L06` lines 135–184; `L07` line 3; Deck `04` Slide `7-16`; `Dashboards.pptx` Slides 14–16 |
| **RECURRING ERROR** | [DMT Water-Filling Inverse-SNR Axis](#43-copper-attenuation-cap-vs-dmt-modulation-and-water-filling-bit-loading) | MCQ quizzes & written exam (*"do not confuse, because many times... in the exercises they turn upside down the behavior"*). | Check the vertical axis of the water-filling pool: it plots **inverse SNR** $(S/N)^{-1} = N/S$, **not** $\mathrm{SNR}$. A low basin floor means high $\mathrm{SNR} \implies$ deep water $p(f_k) \implies$ more bits/symbol; a peak rising above water level $K$ means poor $\mathrm{SNR} \implies$ zero power / unused tone. | `L03` lines 306–326; Deck `02` Slides 31, 33; `Dashboards.pptx` Slide 8 |
| **RECURRING ERROR** | [Wi-Fi CSMA/CA vs CSMA/CD and RTS/CTS Reach](#63-hidden-terminal-problem-csma-ca-rts-cts-reservation-and-wi-fi-scanning) | MCQ quizzes, written exam, and student draft trap (`NET LESSON 6.md` lines 50, 60). | Never write `CSMA/CD` for 802.11 Wi-Fi: wireless transceivers cannot detect all collisions (self-TX drowns weak RX + hidden terminals). In `RTS/CTS`, hidden node `C` does **not** hear `A`'s `RTS`; `C` defers (and can sleep to save battery) because `C` hears Access Point `B`'s broadcast `CTS` carrying the reservation duration. | `L06` lines 207–262; Deck `04` Slides `7-18`, `7-29`–`7-32`; `Dashboards.pptx` Slide 18 |
| **OFFICIAL SAMPLE** | [FTTC to FTTB to FTTH Architecture Translation](#45-vdsl2-evolution-fdd-vs-tdd-fttx-architecture-translation-and-vectoring) | Classroom practice explicitly tied to quizzes and final exam (*"Try to exercise on this because in some cases they may be helpful also for the test and the exam"*). | Starting from `CO —[Fiber]—> Cabinet ONU (VTU-O) —[Copper]—> Splitter + VDSL Modem (VTU-R)`, relocate the optical termination step by step to the building basement (`FTTB`) and inside the apartment (`FTTH`), specifying which copper segments and splitters vanish and why an `ONT` + router replaces the DSL modem. | `L04` lines 171–188; Deck `01` Slides 20, 23, 25; Deck `02` Slide 55 |
| **CLASS EMPHASIS** | [Three Optical Access Architectures: P2P, Active Switch, PON](#33-fttx-taxonomy-reference-elements-and-three-optical-access-architectures) | Sustained two-lecture comparison (`L01` and `L05`, calling Deck `03` Slide 16 *"a fundamental slide"*). | Contrast `(a)` Point-to-Point star ($N$ CO lasers + highest trenching cost), `(b)` Active Curb Switch (1 feeder trench, but requires electrical power, cabinet space/rent, O/E/O buffering, and fault protection), and `(c)` Passive Optical Network (1 feeder trench + unpowered fused-glass splitter, trading hardware simplicity for downstream broadcast privacy limits and upstream TDMA scheduling). | `L01` lines 159–196; `L05` lines 35–52, 97–115, 193–196; Deck `01` Slides 21–22; Deck `03` Slide 16 |
| **CLASS EMPHASIS** | [Radio Spectrum Physics & 5G mmWave Cell Density](#34-wireless-access-landscape-wll-cellular-evolution-spectrum-physics-wi-fi-6-and-leo-satellites) | Core cross-lecture physical thread (`L02`, `L03`, `L06`, `L07`). | Distinguish **bandwidth** $\Delta f$ (which raises bit rate linearly in Shannon's law $C = B\log_2(1+\mathrm{SNR})$) from **carrier frequency** $f$ (higher $f \implies$ shorter propagation range, forcing 5G millimeter-wave deployments into dense `10–100 m` pico-cells with heavy site-rental costs). | `L02` lines 107–145; `L03` lines 79–100; `L07` lines 141–155; `Dashboards.pptx` Slides 1, 3 |
| **CLASS EMPHASIS** | [4G LTE Architecture, Control/Data Split & GTP-U Tunneling](#65-4g-lte-architecture-control-and-data-planes-gtp-u-tunneling-and-5g-nr) | Sustained `L07` walkthrough + historical written exam prompt (`Raccolta Domande` p. 3, `3/5` partial-credit trap). | Explain the split between **RAN** (`UE` with 64-bit `IMSI` on `SIM`, `eNodeB`) and **All-IP EPC**, separate **Control Plane** (`MME` + `HSS`) from **Data Plane** (first-hop `PDCP/RLC/MAC/PHY` + `S-GW` + `P-GW`), and show how `GTP-U` over `UDP/IP` tunnels let handovers update only the tunnel endpoint. | `L07` lines 29–118; Deck `04` Slides `7-43`–`7-55`; `Dashboards.pptx` Slides 19–20 |
| **LIMIT / EXCLUDED** | Global Skipped-Slides Rule & Module 1 Exclusions | Applies to **both** intermediate quizzes and the final written exam (`L07` line 35). | **Excluded from study and testing:** IoT network architectures (`L01` L53–58); US telco acronyms `LEC/ILEC/CLEC/LATA/IXC` (`01` S12); GSM/3G Italian site-count tables (`01` S36–37); core OPB/SDH topology delegated to Mod. 2 (`01` S47–48); multi-pair `IDSL/HDSL` details (`L03` L43) & downstream `FEXT` (`L03` L178); hybrid splitter filter design, `G.lite` & `ATM/AAL5` internals (`L04` L91, L109; `02` S42, 45–47, 52–53); laser/photodiode physics (`FP/DFB`, `PIN/APD` dBm budgets), PON nanosecond guard-bit tables, Type B/C protection & Carrier Ethernet (`L05` L57, 123, 215; `03` S8, 10–11, 30–31, 36, 38–42); memorizing IEEE 802.11 letter/speed tables (`L06` L5, L49; `04` S25); 802.11 4-MAC-address header, L2 switch learning, beacon power-save & Bluetooth FHSS (`04` S33–36, 38–40); memorizing the 7 numbered 4G handover messages (`L07` L193 — **intuition only** on `04` S74–75); **Mobile IP (`RFC 5944`) & TCP congestion-window impact** (`04` S76–77 — never taught in `L07`). | `L01` L53–58; `L03` L43, 178; `L04` L91, 109; `L05` L57, 123, 215; `L06` L5, 49; `L07` L35, 193 |

---

## 2. Contents, Prerequisite Map, and Lecture Reconciliation

### 2.1 Linked Table of Contents

- [0. Adaptive Tutor Guide and Module 1 Exam Rules](#0-adaptive-tutor-guide-and-module-1-exam-rules)
- [1. Lecturer Exam Cues and Scope Boundaries](#1-lecturer-exam-cues-and-scope-boundaries)
- [2. Contents, Prerequisite Map, and Lecture Reconciliation](#2-contents-prerequisite-map-and-lecture-reconciliation)
- [3. Part I: Network Functional Areas, PSTN Legacy, FTTx, and Access Landscape](#3-part-i-network-functional-areas-pstn-legacy-fttx-and-access-landscape)
  - [3.1 Functional Areas: Access, Metropolitan, Edge, and Core Networks](#31-functional-areas-access-metropolitan-edge-and-core-networks)
  - [3.2 Legacy PSTN Capillarity and the Copper to Fiber Transition](#32-legacy-pstn-capillarity-and-the-copper-to-fiber-transition)
  - [3.3 FTTx Taxonomy, Reference Elements, and Three Optical Access Architectures](#33-fttx-taxonomy-reference-elements-and-three-optical-access-architectures)
  - [3.4 Wireless Access Landscape: WLL, Cellular Evolution, Spectrum Physics, Wi-Fi 6, and LEO Satellites](#34-wireless-access-landscape-wll-cellular-evolution-spectrum-physics-wi-fi-6-and-leo-satellites)
  - [3.5 Part I Practice Checkpoint](#35-part-i-practice-checkpoint)
- [4. Part II: Copper Broadband Access, xDSL, DMT, Water-Filling, VDSL, and PPP](#4-part-ii-copper-broadband-access-xdsl-dmt-water-filling-vdsl-and-ppp)
  - [4.1 Local Loop Reuse, Shannon Capacity, and ADSL Asymmetric Spectrum](#41-local-loop-reuse-shannon-capacity-and-adsl-asymmetric-spectrum)
  - [4.2 Binder-Group Crosstalk and FDD Band Separation vs Echo-Cancelled ADSL](#42-binder-group-crosstalk-and-fdd-band-separation-vs-echo-cancelled-adsl)
  - [4.3 Copper Attenuation, CAP vs DMT Modulation, and Water-Filling Bit Loading](#43-copper-attenuation-cap-vs-dmt-modulation-and-water-filling-bit-loading)
  - [4.4 ADSL Reference Architecture, Splitters, DSLAM, LLU, and Protocol Stack](#44-adsl-reference-architecture-splitters-dslam-llu-and-protocol-stack)
  - [4.5 VDSL2 Evolution, FDD vs TDD, FTTx Architecture Translation, and Vectoring](#45-vdsl2-evolution-fdd-vs-tdd-fttx-architecture-translation-and-vectoring)
  - [4.6 Point-to-Point Protocol: LCP, NCP, Framing, States, and PAP vs CHAP](#46-point-to-point-protocol-lcp-ncp-framing-states-and-pap-vs-chap)
  - [4.7 Part II Practice Checkpoint](#47-part-ii-practice-checkpoint)
- [5. Part III: Optical Access Networks, TDM-PON, EPON, and WDM-PON](#5-part-iii-optical-access-networks-tdm-pon-epon-and-wdm-pon)
  - [5.1 Optical Fiber Windows, Pulse Broadening, Passive Splitters, and Trenching](#51-optical-fiber-windows-pulse-broadening-passive-splitters-and-trenching)
  - [5.2 TDM-PON Wavelength Duplexing, Downstream Broadcast, and EPON Privacy](#52-tdm-pon-wavelength-duplexing-downstream-broadcast-and-epon-privacy)
  - [5.3 Upstream Splitter Collisions and Centralized Dynamic TDMA Scheduling](#53-upstream-splitter-collisions-and-centralized-dynamic-tdma-scheduling)
  - [5.4 Upstream Near-Far Power Variation, Burst-Mode Reception, and AGC](#54-upstream-near-far-power-variation-burst-mode-reception-and-agc)
  - [5.5 Evolution to WDM-PON and Passive Wavelength Routing](#55-evolution-to-wdm-pon-and-passive-wavelength-routing)
  - [5.6 Part III Practice Checkpoint](#56-part-iii-practice-checkpoint)
- [6. Part IV: Wireless Links, IEEE 802.11 Wi-Fi, 4G LTE, 5G NR, and Mobility](#6-part-iv-wireless-links-ieee-80211-wi-fi-4g-lte-5g-nr-and-mobility)
  - [6.1 Wireless Elements, Infrastructure vs Ad-Hoc Modes, MANET, and VANET](#61-wireless-elements-infrastructure-vs-ad-hoc-modes-manet-and-vanet)
  - [6.2 Three Wireless Link Characteristics, Rate Adaptation, and 4G CQI](#62-three-wireless-link-characteristics-rate-adaptation-and-4g-cqi)
  - [6.3 Hidden Terminal Problem, CSMA-CA, RTS-CTS Reservation, and Wi-Fi Scanning](#63-hidden-terminal-problem-csma-ca-rts-cts-reservation-and-wi-fi-scanning)
  - [6.4 Channel Partitioning: TDMA, FDMA, Orthogonal CDMA, and 2D Resource Blocks](#64-channel-partitioning-tdma-fdma-orthogonal-cdma-and-2d-resource-blocks)
  - [6.5 4G LTE Architecture, Control and Data Planes, GTP-U Tunneling, and 5G NR](#65-4g-lte-architecture-control-and-data-planes-gtp-u-tunneling-and-5g-nr)
  - [6.6 Mobility Management: Registration, Indirect vs Direct Routing, and Handover](#66-mobility-management-registration-indirect-vs-direct-routing-and-handover)
  - [6.7 Part IV Practice Checkpoint](#67-part-iv-practice-checkpoint)
- [7. Reserved Unseen Timed Exam Simulation Pool](#7-reserved-unseen-timed-exam-simulation-pool)
- [8. Separate Linked Answer Key and Distractor Diagnostics](#8-separate-linked-answer-key-and-distractor-diagnostics)

### 2.2 Conceptual Prerequisite Chain Across Module 1

1. **Economics of the Last Mile (§3.1–§3.3):** Because millions of endpoints are geographically scattered, civil trenching dominates access cost. Operators therefore reuse existing copper pairs (PSTN local loops) or share a single feeder fiber across dozens of homes (`FTTC` and `PON`).
2. **Bandwidth vs Frequency Physics (§3.4 & §4.1):** Shannon's theorem $C = B\log_2(1+\mathrm{SNR})$ explains why escaping the `4 kHz` voiceband unlocks megabits per second on copper and gigabits per second in radio/fiber, while high carrier frequencies suffer severe attenuation (short copper loops in `VDSL2`, `10–100 m` pico-cells in `5G` mmWave).
3. **Multi-Carrier Flatness (§4.3 $\to$ §6.4):** Whenever a wide frequency band exhibits non-flat attenuation and frequency-selective interference, splitting the band into narrow locally flat subcarriers solves the bottleneck — producing **DMT** tones (`4.3125 kHz`) on copper and **OFDM Resource Blocks** in 4G/5G radio.
4. **Shared-Medium Coordination (§5.3 vs §6.3 vs §6.4):** Dedicated copper pairs have no medium contention (only electromagnetic crosstalk in shared binder cables). Once multiple users share one physical medium, direct carrier sensing fails both in **upstream PON** (directional passive splitter) and under **wireless hidden terminals** (obstacle/attenuation). Wi-Fi resolves contention via distributed **CSMA/CA + RTS/CTS**, whereas PON and 4G/5G resolve it via **centralized dynamic scheduling** (`OLT` burst grants in PON; `eNodeB` 10 ms time–frequency resource blocks in LTE).
5. **Logical Point-to-Point Sessions & Tunneling (§4.6 & §6.5–§6.6):** Access networks wrap user IP packets inside logical point-to-point channels — **PPP** sessions between home DSL modems and the ISP CO, and **GTP-U over UDP/IP tunnels** across the 4G EPC (`eNodeB` $\leftrightarrow$ `S-GW` $\leftrightarrow$ `P-GW`) and between Home and Visited gateways during **indirect mobility routing**.

### 2.3 Slide-Numbering Convention and Complete L01–L07 Reconciliation Map

Across all four official Module 1 PDF slide decks in `Assets/SLIDES/FIRST MODULE/`, **every PDF page number matches the printed slide number 1-to-1**:
- **Deck `01`** (`01_Infrastructures_Functional_Areas_and_Access_Networks.pdf`, 52 pages): `PDF p. N` = printed `Slide N` (`pp. 11, 42–45` omit a corner digit; `p. 46` resumes at `46`).
- **Deck `02`** (`02_Infrastructures_XDSL.pdf`, 76 pages): `PDF p. N` = printed `Slide N` (`p. 60` omits a corner digit; `p. 61` resumes at `61`).
- **Deck `03`** (`03_Infrastructures_PON.pdf`, 42 pages): slides lack corner digits except `p. 20`; all citations `Deck 03 Slide N` equal `PDF p. N`.
- **Deck `04`** (`04_Wireless_infrastructures_new.pdf`, 78 pages): `PDF pp. 1–4` are custom unnumbered intro slides; `PDF pp. 5–78` print Kurose & Ross footers `7-5` through `7-78` (with section dividers printing `6-15`, `6-19`, `6-20`, `6-24`, `6-41`, `6-57`, `6-70`), so `PDF p. N` always equals footer `-N`.
- **Whiteboards (`Dashboards.pptx`, Slides 1–20):** Prof. Cuomo's live digital ink sketches drawn during `L02`–`L07`.

| Lecture & Date (`Recordings_26`) | Official Decks & Whiteboards Covered | Mapped Context Sections | Documented Exclusions (`OMITTED`) |
| :--- | :--- | :--- | :--- |
| **L01** *(25/09/2026)* | Deck `01` Slides 3–32 *(audio starts on S3)* | `§3.1` (S3–11), `§3.2` (S12–18), `§3.3` (S19–22, 24, 29–32) | IoT networks (`L01` L53–58); US regulatory acronyms on `01` S12; `01` S26–28 skipped at `L01` L205 (*note:* `01` S23, S25 were later taught in `L04` L171–188!). |
| **L02** *(28/09/2026)* | Deck `01` Slides 33–41; `Dashboards.pptx` Slide 1 | `§3.4` (WLL, 2G/3G vs 5G AMF/SMF/UPF, spectrum physics, 3GPP vs IEEE 802, Wi-Fi 6 mobile integration) | `01` S36–37 (Italian GSM/3G hardware count tables); full 3GPP release specifications (`L02` L70, 85). |
| **L03** *(02/10/2026)* | Deck `01` Slides 42–45, 50; Deck `02` Slides 1–33; `Dashboards.pptx` Slides 2–8 | `§3.4` (LEO vs GEO, `01` S42–45), `§4.1` (`02` S2–17), `§4.2` (`02` S17–21, 26–27), `§4.3` (`02` S28–33) | `01` S46–49, 51–52 (OPB delegated to Mod. 2; Gartner skipped); `02` S10–11, 13 (`IDSL/HDSL` two-pair details, `L03` L43), downstream `FEXT` (`L03` L178), `02` S15, 22–25, 34–35. |
| **L04** *(Oct 2026, pre-PON)* | Deck `02` Slides 36–76; Deck `01` Slides 23, 25 | `§4.3` (QAM intuition `02` S75–76), `§4.4` (`02` S36–44, 48–51), `§4.5` (`02` S54–64 + `01` S23, 25), `§4.6` (`02` S66–74) | `02` S42 (ATM25/USB), `02` S45–47 (hybrid filter internals & splitterless `G.lite`, `L04` L91), `ATM/AAL5` internals (`L04` L109), `02` S52–53 (32 kbps startup options). |
| **L05** *(12/10/2026)* | Deck `03` Slides 6–37; `Dashboards.pptx` Slides 9–11 | `§5.1` (`03` S6–9, 12, 16, 18–20), `§5.2` (`03` S22, 24–26, 32, 34), `§5.3` (`03` S24, 27–28, 35), `§5.4` (`03` S29), `§5.5` (`03` S37) | `03` S1–5, S8 (`FP/DFB` laser physics), S10–11 (`PIN/APD` dBm link budgets), S13–15, 17 (`L05` L57), S23, 30–31, 33 (`L05` L123), **S36, 38–42** (guard-bit timings, Type B/C 1+1 protection, Carrier Ethernet, 2007 stats, `L05` L215). |
| **L06** *(19/10/2026)* | Deck `04` Slides 1–18, 26, 29–32, 37; `Dashboards.pptx` Slides 12–18 | `§6.1` (`04` S1–14), `§6.2` (`04` S16–17, 37), `§6.3` (`04` S18, 26, 29–32) | Memorizing 802.11 standard/rate/frequency table (`04` S25, `L06` L5, 49); `04` S19–24, 28 deferred to `L07`. |
| **L07** *(26/10/2026)* | Deck `04` Slides 19–23, 28, 42–56, 62, 64–69, 71–75; `Dashboards.pptx` Slides 19–20 | `§6.3` (scanning `04` S28), `§6.4` (`04` S19–23, 51), `§6.5` (`04` S42–56), `§6.6` (`04` S62, 64–69, 71–75) | Permanently skipped (`L07` L35): `04` S27, S33–36 (802.11 4-address frame & switch self-learning), S38 (802.11 beacon power-save), S39–40 (Bluetooth), S58–61 & 63, memorizing the 7 numbered handover messages on S74–75 (`L07` L193), **S76–77 (Mobile IP RFC 5944 & TCP impact)**. |

---

## 3. Part I: Network Functional Areas, PSTN Legacy, FTTx, and Access Landscape

### 3.1 Functional Areas: Access, Metropolitan, Edge, and Core Networks

- **Study Depth:** `P1` (Access vs Core contrast; TIM vs FiberCop split) / `P2` (Edge definition for MCQs)
- **Source Confidence:** `Speech + Slide` (`L01` lines 1–98; Deck `01` Slides 3–11, PDF pp. 3–11) + `Historical Exam Calibration` (`Tests.pdf` Q16)

Telecommunications infrastructures are partitioned into three concentric functional domains whose engineering priorities diverge sharply from periphery to center:

1. **Access Network (Peripheral Domain):** Connects end subscribers (homes, smartphones, enterprise offices) to their immediate service provider's first aggregation facility (the **Access Node** or **Central Office, CO**). Within fixed operator plant, Deck `01` Slide 3 further divides the access network into the **drop plant** (or edge/customer-facing termination) and the **feeder/distribution plant** aggregating lines toward the Access Node. Its defining characteristic is **extreme technological heterogeneity**: copper twisted pairs (`xDSL`), optical fibers (`FTTx`/`PON`), coaxial cables (`HFC`, widespread in the US for cable TV broadband though historically rare in Italy), Wi-Fi, 4G/5G cellular radio, fixed wireless links, satellite dishes, and powerline communications all coexist here (`L01` lines 10–13, 35–48).
   - *Slide correction (`01` Slide 9 / `L01` lines 46–52):* Slide 9 lists **Powerline Access (PLC)** as item 8 between item 7 (Cellular) and item 9 (5G), which visually suggests a wireless technology. Prof. Cuomo explicitly corrected this ordering: Powerline is a **wired** access technology carrying data over electrical wiring (`1.2 kbps` up to `~14 Mbps` in utility/IoT telemetry, domestic room-to-room adapters comparable to good Wi-Fi, and high-voltage railway overhead lines).
   - *Scope boundary (`L01` lines 53–58):* **IoT access networks are excluded** from this course (`OMITTED`); Module 1 focuses strictly on human-centric broadband infrastructures.
2. **Metropolitan / Regional Distribution Network and the Network Edge:** Sits between local Access Nodes and the Core Points of Presence (**POPs**), mixing optical rings, packet aggregation (`IP-DSLAM`, `IP-MSAN`, `BRAS`, cellular `RAN` controllers), and local edge storage (`01` Slides 3, 11).
   - **Smart Edge vs High-Speed Core (`01` Slide 6; tested in `Tests.pdf` Q16):** At the boundary between access/metro and the backbone, **edge switches/routers** perform packet-level intelligence — inspecting headers, classifying traffic, and selecting an explicit path across the backbone (for instance, pushing an **MPLS** label, studied in Module 2). Because the edge makes the path decision once at ingress, core switches simply forward packets along pre-established paths rather than performing complex hop-by-hop policy routing, keeping backbone throughput maximal.
3. **Core / Backbone Network:** Interconnects major POPs across cities, countries, and submarine transoceanic corridors (`01` Slides 3, 5, 49). Unlike the heterogeneous access periphery, the backbone is **technologically homogeneous**: a **mesh topology** of high-capacity IP routers and optical switches linked by multi-wavelength optical fibers ("the highway of the net," `L01` lines 14–22). Different operators run autonomous core networks and interconnect them at exchange points so global any-to-any reachability emerges across a "network of networks."

```text
[Subscribers: Copper / Fiber / Radio / Coax / PLC / Sat]
         |   (Heterogeneous Access Network: Drop + Feeder Plant)
         v
   [Access Node / CO]
         |   (Metropolitan / Regional Aggregation + "Smart" Edge Path Selection)
         v
       [POP] <====== High-Capacity Optical Mesh ======> [POP]   (Homogeneous Core Backbone)
```

- **Real-world industrial separation — Telecom Italia (`L01` lines 88–98; `01` Slides 10–11):** Prof. Cuomo used Italy's 2024 structural split of Telecom Italia to prove that functional areas map directly onto distinct business models. **TIM** retained the retail **access** business (customer contracts, SIM cards, home modems, end-user services), whereas **FiberCop** assumed ownership and wholesale operation of the **metropolitan and core fiber/copper transport infrastructure**, selling capacity equally to TIM and competing operators (Vodafone, WindTre, Fastweb, Iliad).

> **SVG brief · Functional Areas of a Telecommunications Infrastructure**
>
> Draw three concentric zones from outside to center: an outer blue ring labeled `Access Network (Heterogeneous: Copper, Fiber, Cellular, Wi-Fi, Sat, PLC)` containing user icons connected to `Access Nodes (COs)`; a middle green ring labeled `Metropolitan / Regional Network & Smart Edge` aggregating multiple Access Nodes into `POP` edge routers; and an inner red mesh labeled `Core / Backbone Network (Homogeneous Optical Mesh)` linking four `POP` nodes with thick bidirectional links. Add a callout on the `POP` boundary stating `Smart Edge: packet inspection & path selection` and a callout inside the red core stating `Fast Core: high-capacity switching, mesh resilience`.
>
> **Available visual assets:** Deck `01` Slide 3 (PDF p. 3) and identical local copy `NETWORK/Assets/NET PIC/Pasted image 20260926133155.png` (clean concentric diagram; pair with Deck `01` Slide 11, PDF p. 11, for Telecom Italia's `Access -> Metro -> Optical Packet Backbone` equipment hierarchy).

---

### 3.2 Legacy PSTN Capillarity and the Copper to Fiber Transition

- **Study Depth:** `P2`
- **Source Confidence:** `Speech + Slide` (`L01` lines 99–148; Deck `01` Slides 12–18, PDF pp. 12–18; Deck `02` Slide 5, PDF p. 5)

If an operator designed a fixed broadband network from scratch today, it would never lay copper twisted pairs (`01` Slide 17). Yet copper dominated broadband access for over two decades because the **Public Switched Telephone Network (PSTN)** had already absorbed the civil-engineering cost of reaching virtually every home and office:

- **Capillarity of the Italian incumbent copper plant (`01` Slide 15 & `02` Slide 5; `L01` lines 113–130):** Built under public monopoly to serve ~60 million inhabitants, Telecom Italia's access plant comprises **~33.58 million user terminations** (*borchie d'utente*), **~105.7 million circuit-km** of symmetric twisted-pair copper cables along `575,000 km` of physical routes, **~142,500–150,000 street cabinets** (*armadi ripartilinea*), and **~11,000 Central Offices** (*centrali telefoniche*), with a **mean CO-to-subscriber copper loop length of `1.5 km` (`1.2 km` in urban areas)**. *(Memorize the scale and the `1.2–1.5 km` average loop length, not exact 7-digit table counts; US regulatory acronyms `LEC/ILEC/CLEC/LATA/IXC` on `01` Slide 12 were explicitly skipped at `L01` line 102.)*
- **Hierarchical inheritance:** The legacy PSTN established a strict three-tier physical hierarchy — subscriber **local loop** $\to$ **Central Office (CO)** where individual copper pairs terminate one by one on a **distribution frame** (`01` Slide 13) $\to$ **Regional/Metro trunks** $\to$ **National Optical Backbone**. Modern internet operators reused the exact same buildings, ducts, poles, and street cabinets to deploy DSL and fiber equipment.
- **Why copper hit its wall (`L01` lines 135–148; `L03` lines 227–230):** Designed solely for `0–4 kHz` analog voice (**POTS**, Plain Old Telephone Service), copper twisted pairs suffer severe high-frequency attenuation and inter-pair crosstalk over `1.2–1.5 km`. In Italy, asymmetric DSL (`8–20 Mbps` down, `~1 Mbps` up) remained commercially tolerable for passive web browsing until the **2020 COVID-19 lockdowns**, when simultaneous upstream video conferencing, remote work, and distance learning saturated copper upload capacity and street-cabinet ports, triggering mass demand for deep optical fiber (`FTTC` $\to$ `FTTH`).

---

### 3.3 FTTx Taxonomy, Reference Elements, and Three Optical Access Architectures

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Slide` (`L01` lines 149–223; `L04` lines 171–188; `L05` lines 35–52, 97–115, 193–196; Deck `01` Slides 19–25, 29–32; Deck `03` Slide 16)

#### FTTx Naming and Reference Components (`01` Slides 19–20, 23–25)

**FTTx (Fiber-to-the-x)** classifies hybrid fiber–copper and all-optical access networks by how close the optical fiber gets to the end user before terminating (`x`):

| Acronym | Meaning of `x` | Typical Remaining Copper Length (Telecom Italia) | Where Optical Signal Terminates |
| :--- | :--- | :---: | :--- |
| **FTTE** | Fiber to the **Exchange** | `1.2 – 1.5 km` | Inside the **Central Office (CO)**; full copper local loop carries `ADSL/ADSL2+`. |
| **FTTCab / FTTC** | Fiber to the **Cabinet** / **Curb** | `200 – 300 m` (Cabinet) / `50 – 150 m` (Curb) | Inside a street or underground cabinet (e.g., Rome historic-center underground boxes or pole boxes, `01` Slide 24); short copper tail carries `VDSL/VDSL2`. |
| **FTTB** *(under FTTP)* | Fiber to the **Building** / **Business** | Tens of meters inside building risers | At an **ONU** in the building basement/technical room; existing vertical copper (`VDSL`), Ethernet LAN cabling, or indoor wireless reaches apartments (`01` Slide 25). |
| **FTTH** *(under FTTP)* | Fiber to the **Home** | `0 m` (`100%` optical to flat) | At an **ONT** directly inside the subscriber's living unit. *(Note: Prof. Cuomo also mentioned **FTTR**, Fiber-to-the-Room, as a recent ultra-broadband extension inside large homes/offices, `L01` line 154.)* |

On Deck `01` Slide 20 (PDF p. 20), every FTTx deployment is built from five standardized functional blocks:
- **OLT (Optical Line Terminal):** The operator's optical access aggregation device housed inside the **Central Office (CO)**, terminating the feeder fiber(s) toward the metro/core network and coordinating downstream and upstream optical transmissions.
  - *Terminology warning (Overloaded Acronym Across Modules 1 and 2):* In **Module 1 (Access / PON)**, **OLT** stands for *Optical Line Terminal* at the CO end of a point-to-multipoint access tree (`OLT` $\leftrightarrow$ `ONU/ONT`). In **Module 2 (Optical Transport)**, Prof. Polverini uses **OLT** for an *Optical Line Terminal* multiplexing/demultiplexing point-to-point WDM trunk wavelengths between transport nodes. Always state which domain you are describing.
- **ODN (Optical Distribution Network):** The passive physical fiber plant (feeder fibers, splices, distribution boxes, and passive **optical splitters**) linking the CO's OLT to remote optical terminations.
- **ONU (Optical Network Unit):** Terminates the fiber at an intermediate shared point (cabinet, curb, or building basement) and converts between optical signals and electrical copper/Ethernet interfaces (`cp` copper drop to subscriber **NT**, Network Termination).
- **ONT (Optical Network Termination):** A single-subscriber ONU placed directly inside the customer premises in `FTTH`.

> **SVG brief · FTTx Reference Elements from CO to Customer Premises**
>
> Place the `Central Office (CO)` housing the `OLT` on the far left, an intermediate `ODN (Optical Fiber + Passive Splitter)` in the center, and two branches on the right: an upper `FTTH` branch ending directly inside a house at an `ONT`, and a lower `FTTC / FTTB` branch ending at a cabinet/basement `ONU` followed by a copper pair labeled `cp (xDSL)` into the house's `NT`. Use solid blue lines for optical fiber and dashed orange lines for copper so the shift of the optical–electrical boundary is immediately visible.
>
> **Available visual assets:** Deck `01` Slide 20 (PDF p. 20) and identical local copy `NETWORK/Assets/NET PIC/Pasted image 20260926134637.png` (shows `OLT`, `ODN`, `splitter`, `ONU`, `cp`, `xDSL`, and `NT`).

#### The Three Optical Access Architectures (`01` Slides 21–22; `03` Slide 16)

> **CLASS EMPHASIS · Three Fiber Access Topologies (`(a)` P2P, `(b)` Active Curb Switch, `(c)` PON)**
>
> In both `L01` (lines 159–196) and `L05` (lines 35–52, 97–115, 193–196), Prof. Cuomo singled out Deck `03` Slide 16 as *"a fundamental slide"* explaining why **PON** won residential FTTH deployment. You must compare all three architectures across civil trenching cost, CO laser/interface count, electrical power and cabinet space, shared-medium security, and upstream contention.
>
> **Source** · `L01` lines 159–196; `L05` lines 35–52, 193–196; Deck `01` Slides 21–22; Deck `03` Slide 16 (PDF p. 16).

Suppose a Central Office must connect $N$ subscribers located a few kilometers away:

| Criterion | `(a)` Point-to-Point (P2P / Star AON) | `(b)` Active Tree (Curb Switch AON) | `(c)` Passive Optical Network (PON) |
| :--- | :--- | :--- | :--- |
| **Physical Topology** | $N$ dedicated fibers laid all the way from the CO to each of the $N$ homes. | 1 shared feeder fiber from CO to a remote **active electronic switch**, then $N$ short drop fibers. | 1 shared feeder fiber from CO `OLT` to an unpowered **passive optical splitter**, then $N$ short drop fibers. |
| **CO Optical Interfaces** | **$N$ transceivers/lasers** at the CO (one per user). | **1 high-rate transceiver** at the CO (+ ports on the remote switch). | **1 shared OLT transceiver** at the CO serving up to $N$ (typically $16\text{–}64$) `ONUs`. |
| **Civil Digging / Duct Cost** | **Highest** (thick multi-fiber bundles and individual trenches from CO). | **Low** (single shared feeder trench from CO to neighborhood). | **Lowest** (single shared feeder trench + tiny splice enclosure). |
| **Remote Power, Space & Maintenance** | None outside CO. | **Heavy penalty:** active curb switch needs **24/7 electrical power**, backup battery, cooling, rented/authorized street cabinet space, and physical security against tampering/faults. | **Zero field power & minimal space:** passive fused-glass splitter needs **no electricity**, has no CPU/buffers to crash, and fits inside a small underground box, basement wall box, or street lamp (`03` Slide 20). |
| **Bandwidth, Privacy & Upstream Contention** | Dedicated full fiber capacity and physical privacy per user; **no upstream collisions**. | Switch buffers Ethernet packets in memory (`O/E/O` store-and-forward): **no upstream optical collisions** (`L05` lines 194–195). | Shared capacity ($R/N$ under full load), **downstream optical broadcast** to all $N$ `ONUs` (requiring encryption), and **upstream optical collision risk** at the splitter (requiring centralized `OLT` dynamic TDMA scheduling). |

- **Real-world hybrid geography lesson (`01` Slides 29–32; `L01` lines 206–223):** Inspecting Italian 2025 coverage maps (*Banda Ultralarga* / FiberCop), Prof. Cuomo highlighted small towns around **Lake Bracciano** north of Rome: an optical backbone ring circles the shore, while subscribers across the water or on steep hills are reached via fixed wireless links rather than trenching fiber around or under the lake. Access engineering always combines media to minimize civil works.

> **SVG brief · Comparison of the Three Optical Access Architectures**
>
> Arrange three horizontal panels `(a) Point-to-Point`, `(b) Active Curb Switch`, and `(c) PON (Passive Splitter)` with identical positions for `Central Office` on the left and three `Homes (1, 2, 3)` on the right. In `(a)`, draw three separate parallel fibers from three CO ports directly to Homes 1–3 (`N CO lasers, max trenching`). In `(b)`, draw one feeder fiber from one CO port to a powered box labeled `Active Curb Switch (Needs Power, Space, Buffering)` that branches to Homes 1–3. In `(c)`, draw one feeder fiber from one `OLT` port to a small unpowered diamond labeled `Passive Optical Splitter (Fused Glass, No Power)` branching to Homes 1–3 (`Broadcast Down / TDMA Up`).
>
> **Available visual assets:** Deck `03` Slide 16 (PDF p. 16, clearest side-by-side schematic of `a)`, `b)`, `c) PON`); Deck `01` Slides 21–22 (PDF pp. 21–22) and local screenshot `NETWORK/Assets/NET PIC/Pasted image 20260926133414.png`.

---

### 3.4 Wireless Access Landscape: WLL, Cellular Evolution, Spectrum Physics, Wi-Fi 6, and LEO Satellites

- **Study Depth:** `P1` (Spectrum physics; 2G/3G vs 5G core split; LEO vs GEO trade-offs) / `P2` (WLL, 3GPP vs IEEE 802, Wi-Fi 6 operator integration)
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L02` lines 1–205; `L03` lines 1–33; Deck `01` Slides 33–45, PDF pp. 33–45; `Dashboards.pptx` Slides 1–2)

#### Fixed Wireless Access (WLL) vs Mobile Cellular (`01` Slide 33; `L02` lines 1–28)

**Wireless does not automatically mean mobile.** In **Wireless Local Loop (WLL)** — commercially called **Fixed Wireless Access (FWA)** and operated in Italy by providers such as **Eolo** and **Linkem** (historically also via **WiMAX**, IEEE `802.16`, now largely retired in favor of 4G/5G FWA) — a directional radio link connects a pole/tower antenna to a rooftop transceiver wired down into the apartment's home router (`L02` lines 6–25). WLL eliminates last-mile street trenching in rural or hilly areas, but the endpoint is **stationary** (no handover between towers). By contrast, **cellular networks** provide both wireless access and continuous **mobility** across cells during active sessions.

#### From 2G/3G Voice/Circuit Cores to 5G Service-Based Packet Cores (`01` Slides 34–35; `L02` lines 29–106)

Even in a "wireless" cellular network, **roughly 80% of the end-to-end infrastructure is wired optical/packet transport**; only the final hop between user device and cell antenna is radio (`L02` lines 31–38). Prof. Cuomo contrasted legacy 2G/3G against 5G to highlight the architectural shift from voice-centric circuit switching to all-IP data and **network slicing** (directly resolving the student's question in `NET LESSON 2.md` line 33 on how `AMF`, `SMF`, and `UPF` interact):

- **Legacy 2G (GSM) / 3G (UMTS) (`01` Slide 34):** The territory is tessellated into hexagonal **cells** served by base stations (**BTS** in 2G; **Node B** in 3G). Groups of cells connect to radio controllers — **BSC (Base Station Controller)** in 2G (handling cell load balancing and radio channel allocation) and **RNC (Radio Network Controller)** in 3G — while the **MSC (Mobile Switching Center)** tracks subscriber locations (`HLR/VLR`), manages circuit-switched voice calls, and executes **handover** so an ongoing call survives cell boundary crossings (`L02` lines 42–68). This distinguishes **mobile** service (continuous handover while moving in a car/train) from **nomadic** service (using a laptop via Wi-Fi at one café, closing it, and reconnecting at another without session continuity).
- **5G Architecture (`01` Slide 35; `L02` lines 71–106):** Designed natively for IP data and partitioned cleanly into a **Control Plane** and a **User (Data) Plane**:
  - **UE (User Equipment)** attaches over radio to the 5G base station, **gNB (Next Generation NodeB)**.
  - **AMF (Access and Mobility Management Function — Control Plane):** Terminates control signaling from `UE` and `gNB` (interface `N2`), absorbing the mobility tracking, registration, and handover-coordination roles formerly split across `MSC` and `RNC`.
  - **SMF (Session Management Function — Control Plane):** Manages data session setup, IP address allocation, QoS policy, ciphering/authentication coordination, roaming policy, and **network slice** selection, programming forwarding rules into the `UPF` over interface `N4`.
  - **UPF (User Plane Function — Data Plane):** High-speed packet-forwarding anchor carrying actual user IP traffic between the `gNB` (`N3`) and external Data Networks / the Internet (`N6`) without burdening `AMF` or `SMF`.
  - **Three 5G Service Pillars & Network Slicing (`L02` lines 96–106):** 5G virtualizes one physical infrastructure into isolated logical **slices** tailored to three distinct service classes: **(1) Enhanced Mobile Broadband / Ultra-Broadband** (high peak bit rate), **(2) Ultra-Reliable Low-Latency Communications** (autonomous vehicles, industrial control, telemedicine), and **(3) Massive IoT** (high density of low-rate sensors).

```text
CONTROL PLANE:     [AMF: Access, Registration & Handover] ----(N11)---- [SMF: Session, Policy & Slicing]
                      ^    ^                                                   |
                 (N1) |    | (N2)                                              | (N4: Forwarding Rules)
                      v    v                                                   v
USER PLANE:        [UE] ======= Radio =======> [gNB] ==========(N3)=========> [UPF] =====(N6)=====> [Data Network / Internet]
```

#### Radio Spectrum Physics and Economic Scarcity (`Dashboards.pptx` Slide 1; `L02` lines 107–145)

> **CLASS EMPHASIS · Carrier Frequency $f$ vs Channel Bandwidth $\Delta f$**
>
> Students frequently conflate high frequency with high bit rate. **Channel bandwidth** $\Delta f = f_{\max} - f_{\min}$ determines bit-rate capacity (via Shannon's formula), whereas **carrier frequency** $f$ governs electromagnetic propagation range and obstacle penetration: **as carrier frequency $f$ increases, cell coverage radius shrinks**. Operators move to higher frequencies (`> 30 GHz` millimeter wave) *only* because lower bands are congested and cannot offer wide contiguous $\Delta f$ blocks.
>
> **Source** · `L02` lines 107–145; `L03` lines 88–100; `Dashboards.pptx` Slide 1.

- **Spectrum window & congestion:** Practical radio communications occupy roughly `200 MHz` to `600 GHz`, with cellular systems operating chiefly above `800 MHz` (`Dashboards.pptx` Slide 1). Sub-`6 GHz` bands propagate kilometers and penetrate walls well, so they are fiercely contested among FM/TV broadcasting, military radar, Wi-Fi (`2.4 / 5 GHz`), and 2G/3G/4G/5G. Reallocating analog TV spectrum (`700–800 MHz`) allowed Italy's **2018 5G spectrum auction to raise €6.55 billion**, which delayed infrastructure rollout; by contrast, Prof. Cuomo noted a recent European/Italian regulatory shift trading **free spectrum renewals for binding rural/5G infrastructure investment commitments** (`L02` lines 124–138).
- **The 5G mmWave density consequence:** Above `24–60 GHz` (**millimeter wave**), enormous contiguous bandwidths (`100–400 MHz` channels) yield multi-gigabit speeds, but signals attenuate within `10–100 m` and are blocked by walls, foliage, or rain — forcing operators to deploy dense **pico-cells** on street furniture and building facades.

#### 3GPP vs IEEE 802 Families and Wi-Fi 6 Operator Integration (`01` Slides 39–41; `L02` lines 146–205)

- **Two converging standardization lineages:** **3GPP** (born from European GSM and East Asian partners, now global) builds licensed wide-area **cellular** systems (`GSM -> UMTS -> LTE -> 5G -> 6G`) with native wide-area mobility and SIM-backed operator billing. **IEEE 802** originated in wired Ethernet (`802.3`) and expanded into unlicensed/local wireless: **`802.15`** Wireless PAN (Bluetooth), **`802.11`** Wireless LAN (Wi-Fi), **`802.16`** Wireless MAN (WiMAX), and **`802.22`** Wireless Regional Area Networks (`01` Slide 39).
- **Why Wi-Fi 6 (`802.11ax`) matters to mobile operators (`01` Slide 41; `L02` lines 178–204 — resolves `NET LESSON 2.md` line 47):** Earlier Wi-Fi generations acted purely as standalone local IP access points: placing a voice call over home Wi-Fi required an Over-The-Top (OTT) internet application such as WhatsApp or Teams. **Wi-Fi 6** integrates natively with the **5G mobile operator core** (Passpoint / VoWiFi / SIM-authenticated offloading): when indoor cellular penetration fails, a Wi-Fi 6 access point acts as a trusted radio appendix of the mobile carrier, authenticating the phone's **SIM identity** directly against the operator's core so standard cellular phone calls, SMS, and operator security/billing policies work seamlessly indoors without third-party apps.

#### Satellite Access: LEO Constellations vs GEO Satellites (`01` Slides 42–45; `Dashboards.pptx` Slide 2; `L03` lines 3–33)

*(Slide hygiene note: Deck `01` Slide 42 contains a minor typo printing `(12 to 18 GHz)` for both Ku-band and Ka-band; focus on the orbital physics and architectural trade-offs taught by Prof. Cuomo.)*

| Feature | **GEO (Geostationary Earth Orbit)** | **LEO (Low Earth Orbit — e.g., SpaceX Starlink)** |
| :--- | :--- | :--- |
| **Orbital Altitude & Period** | `~35,786 km` (`~36,000 km`); period = `24 h` (appears **stationary** over one terrestrial point). | `500 – 2,000 km`; orbital period `~90 – 120 minutes` (satellites race across the sky relative to ground users). |
| **Round-Trip Latency** | **`500+ ms`** (severe propagation delay over `2 × 36,000 km`+ hops; poor for real-time voice/gaming). | **`~20 – 40 ms`** (comparable to terrestrial broadband). |
| **Footprint & Constellation Size** | Huge cone covering `~1/3 of Earth` (**3 satellites** suffice for near-global coverage). | Narrow ground cone due to low altitude $\implies$ requires **thousands of satellites** (`> 5,000` Starlink satellites launched by 2025) for continuous unbroken coverage. |
| **Lifespan & Space Risk** | `~15 years` per satellite. | Shorter lifespan (`~5 – 7 years`), continuous replacement cost, and **space-debris collision risk**. |
| **Networking Complexity** | Static ground dish pointed at a fixed sky coordinate; no inter-satellite handover. | Electronically steered user phased-array dish ("Dishy"), **continuous satellite-to-satellite handover** every few minutes, and **dynamic inter-satellite mesh routing** in space before downlinking to a ground gateway (`Dashboards.pptx` Slide 2; `L03` lines 18–31). |

> **SVG brief · LEO Constellation vs GEO Satellite Coverage and Routing**
>
> Draw a curved Earth arc at the bottom with a `User Dish` and a `Ground Gateway`. Place one `GEO Satellite` high at `~35,786 km` casting a wide dashed cone covering a third of the globe labeled `~500+ ms latency, stationary footprint (3 satellites global)`. Much closer to Earth at `500–2,000 km`, draw an arc of four moving `LEO Satellites` with velocity arrows (`90–120 min orbit`), narrow coverage cones, horizontal `Inter-Satellite Links` routing packets across space, and a handover arrow showing the user dish switching from departing `LEO-1` to approaching `LEO-2` (`~20–40 ms latency, 1000s of satellites`).
>
> **Available visual assets:** `Dashboards.pptx` Slide 2 (Prof. Cuomo's exact whiteboard drawing of Earth, wide GEO cone vs low multi-satellite LEO chain with inter-satellite routing arrows) and Deck `01` Slides 42–45 (PDF pp. 42–45).

---

### 3.5 Part I Practice Checkpoint

Attempt these without looking at [Section 8.1](#81-part-i-solutions).

- **`OPEN-M1-01` (20-minute Written Prompt, 6 pts):** *Compare the three reference optical access architectures from the Central Office to residential buildings: Point-to-Point (P2P), Active Curb Switch, and Passive Optical Network (PON). Address civil trenching costs, Central Office optical interface requirements, field electrical power and space constraints, downstream privacy, and upstream medium access.*
- **`MCQ-M1-01` (Calibrated on `Tests.pdf` Q16 & `01` Slide 6):** Which statement best characterizes the architectural relationship between the **network edge** and the **core (backbone) network**?
  - **(A)** The core network is technologically heterogeneous and performs complex per-packet user authentication, whereas the edge network simply relays raw optical wavelengths.
  - **(B)** The edge may perform intelligent packet inspection and path selection (e.g., MPLS ingress classification) so the homogeneous optical/router core can switch traffic at high speed without complex hop-by-hop policy routing.
  - **(C)** Both the edge and the core use passive fused-glass splitters to broadcast packets to all Points of Presence.
  - **(D)** The edge handles only circuit-switched analog voice, whereas the core handles wireless radio resource block scheduling.
- **`MCQ-M1-02` (`L02` Spectrum Physics & `Dashboards.pptx` Slide 1):** Why does migrating 5G New Radio into millimeter-wave frequencies (`> 24 GHz`) enable multi-gigabit user data rates while dramatically increasing operator deployment cost?
  - **(A)** Higher carrier frequency directly multiplies the $\log_2(1+\mathrm{SNR})$ factor in Shannon's theorem, while forcing user SIM cards to consume more power.
  - **(B)** Millimeter-wave bands offer much wider contiguous channel bandwidths $\Delta f$, increasing capacity, but suffer severe propagation attenuation that shrinks cell radii to `10–100 m` pico-cells requiring dense antenna sites.
  - **(C)** Higher carrier frequencies travel farther through walls and trees, causing excessive inter-city interference that requires expensive echo cancellers at every Central Office.
  - **(D)** Millimeter-wave signals cannot use IP packets and therefore require dedicated point-to-point copper backhaul to every smartphone.
- **`MCQ-M1-03` (`L03` LEO vs GEO Satellites):** Compared with a Geostationary (GEO) satellite system, a Low Earth Orbit (LEO) broadband constellation such as Starlink achieves `~20–40 ms` latency primarily at the cost of:
  - **(A)** Requiring three ultra-heavy satellites at `35,786 km` that consume high transmit power.
  - **(B)** Limiting coverage strictly to equatorial maritime routes without polar reach.
  - **(C)** Deploying thousands of fast-moving satellites (`90–120 min` orbit) with shorter lifespans (`5–7 years`), continuous satellite handovers, and dynamic inter-satellite routing.
  - **(D)** Restricting transmissions to the `0–4 kHz` voiceband to avoid atmospheric crosstalk.

---

## 4. Part II: Copper Broadband Access, xDSL, DMT, Water-Filling, VDSL, and PPP

### 4.1 Local Loop Reuse, Shannon Capacity, and ADSL Asymmetric Spectrum

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L03` lines 34–138; Deck `02` Slides 2–17, PDF pp. 2–17; `Dashboards.pptx` Slide 3)

#### From 56 kbps Voiceband Modems to Broadband xDSL (`02` Slides 8–16)

Before DSL, each subscriber's dedicated **Unshielded Twisted Pair (UTP)** copper local loop (`~1.2–1.5 km` to the CO) connected directly into the **PSTN voice switch**, which applied steep bandpass filters restricting signals to the **`0 – 4 kHz`** telephone voice channel (`300 – 3400 Hz` active voiceband plus guard rolloff). When dial-up analog modems (`V.90`) modulated digital data into audio tones through that voice switch, **Shannon's noisy-channel capacity theorem** fixed an inescapable ceiling (`Dashboards.pptx` Slide 3; `L03` lines 75–96):

$$C = B \log_2(1 + \mathrm{SNR}), \qquad \mathrm{SNR} = \frac{P_S}{P_N}$$

where:
- $C$ is the maximum error-free channel capacity in **bits per second ($\text{bit/s}$)**;
- $B = f_{\max} - f_{\min}$ is the usable channel **bandwidth in Hertz ($\text{Hz}$)**;
- $P_S$ and $P_N$ are the received **signal power** and **noise power** (in Watts or milliwatts), so $\mathrm{SNR} = P_S / P_N$ is the dimensionless **linear** Signal-to-Noise Ratio (when quoted in decibels, $\mathrm{SNR}_{\text{dB}} = 10\log_{10}(P_S/P_N)$, convert back via $\mathrm{SNR} = 10^{\mathrm{SNR}_{\text{dB}}/10}$ before adding $1$).

**Worked Classroom Calculation (Voiceband Ceiling vs Broadband Expansion, `L03` lines 78–98):**
- Across a $B \approx 3.4\text{–}4\text{ kHz}$ voice channel with a typical telephone-line $\mathrm{SNR}_{\text{dB}} \approx 42\text{ dB}$ ($\mathrm{SNR} \approx 1.58 \times 10^4$, so $\log_2(1+\mathrm{SNR}) \approx 14\text{ bit/s/Hz}$), capacity cannot exceed $C \approx 4\text{ kHz} \times 14 \approx \mathbf{56\text{ kbit/s}}$ (`V.90` dial-up limit). Raising transmit power $P_S$ tenfold increases capacity only logarithmically ($\log_2 10 \approx 3.3$ extra bits/s/Hz) while worsening interference on neighboring wires.
- **The xDSL breakthrough (Joe Lechleider, Bellcore, 1988, `02` Slide 6):** The copper wire itself can carry frequencies into the **megahertz** range; only the CO *voice switch* choked the spectrum at `4 kHz`. By placing passive **frequency splitters** *before* the CO voice switch to tap off frequencies above `25 kHz` into dedicated packet equipment (**DSLAM**), bandwidth $B$ expands by a factor of `250×` (`~1 MHz` in ADSL) to `7,500×` (`30 MHz` in VDSL2), multiplying $C$ linearly in $B$.
- **Why notice that $f$ does not appear directly in Shannon's equation (`L03` lines 88–95):** Moving to higher frequencies raises $C$ *only* because wider unoccupied frequency intervals $B$ exist up there; physically, higher frequencies suffer *higher* copper attenuation and *stronger* crosstalk, lowering $P_S/P_N$ as loop distance grows (`02` Slide 12).

#### Why ADSL Is Asymmetric and How Its Spectrum Is Split (`02` Slides 14–17)

*(Scope note: Early symmetric leased-line `IDSL` and two-pair `HDSL` details on `02` Slide 13 were explicitly excluded by Prof. Cuomo at `L03` line 43: `OMITTED`.)*

Originally conceived for Video-on-Demand and adopted for residential Web browsing, **Asymmetric DSL (ADSL)** allocates a much wider frequency band to **downstream** (`CO -> User`) than to **upstream** (`User -> CO`), while preserving passive analog voice (`POTS`) at baseband even if household power fails:

- **Legacy POTS analog voice:** `0 – 4 kHz` (active voice `0.3 – 3.4 kHz`), followed by a passive filter **guard / rolloff gap (`4 – 25.875 kHz`)** so voice ringing impulses and DSL tones do not corrupt each other.
- **Standard ADSL Upstream (`User -> CO`):** **`25.875 – 138 kHz`** (`02` Slide 16; rounded in classroom speech to `25 – 130 kHz` or `25 – 200 kHz`).
- **Standard ADSL Downstream (`CO -> User`):** **`138 – 1104 kHz`** (`02` Slide 16; rounded in speech to `130 kHz – 1.1 MHz`; `ADSL2+` doubles the upper edge to `2.2 MHz` for up to `24 Mbps`, `02` Slides 15, 60).
- **No intra-loop medium contention (`02` Slide 14):** Unlike PON or Wi-Fi, each ADSL subscriber owns a **dedicated physical copper pair** from home to CO; users never contend for time slots on the same wire, though neighboring pairs bundled inside the same street cable electromagnetically couple into one another.

---

### 4.2 Binder-Group Crosstalk and FDD Band Separation vs Echo-Cancelled ADSL

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L03` lines 139–232; Deck `02` Slides 17–21, 26–27, PDF pp. 17–21, 26–27; `Dashboards.pptx` Slides 4–5)

> **EXAM — FREQUENT · Crosstalk Geometry, FDD Separation, and CO-Only Echo Cancellation**
>
> Prof. Cuomo explicitly flagged the comparison between **non-overlapping FDD** and **overlapping Echo-Cancelled ADSL** across two pairs in a shared binder group as a frequent question on **both the MCQ test and the written exam** (`L03` lines 192–193, 231–232). You must be able to check the three physical conditions for crosstalk, distinguish `FEXT` from `NEXT` at the **receiver**, and prove why echo cancellation works **only at the Central Office**.
>
> **Source** · `L03` lines 139–232; Deck `02` Slides 17, 20–21, 26–27; `Dashboards.pptx` Slides 4–5.

#### Binder Groups and the Three Conditions for Crosstalk (`02` Slides 8, 18–21)

Although each home has its own twisted pair, dozens or hundreds of pairs leaving a Central Office travel tightly bundled side by side inside a single multi-pair trunk cable called a **binder group** (`02` Slides 8, 18). Twisting each pair reduces electromagnetic radiation, but higher DSL frequencies still leak inductively and capacitively across adjacent pairs.

Prof. Cuomo stressed two foundational diagnostic rules (`L03` lines 148–170):
1. **Interference exists only at a receiver (`RX`)**, where the induced unwanted signal degrades the receiver's $\mathrm{SNR}$.
2. **Crosstalk occurs if and only if three conditions hold simultaneously:**
   - **(a) Physical proximity** inside the same **binder group**;
   - **(b) Simultaneous transmission** in time; and
   - **(c) Overlapping frequency bands** between the interfering transmitter and the victim receiver.

Depending on whether the interfering transmitter sits at the opposite end or the same end of the binder cable as the victim receiver, crosstalk takes two distinct forms:

```text
1. FEXT (Far-End Crosstalk) — Interfering TX and Victim RX on OPPOSITE sides:
   User A (TX, up) ================================(distance d)============================> CO (RX_A)
                         \--- weak coupled leakage travels full length d (attenuated) ---/
   User B (TX, up) ========================================================================> CO (RX_B, victim)

2. NEXT (Near-End Crosstalk) — Interfering TX and Victim RX on the SAME side (at CO):
   CO (TX_A, strong down in 25-1104 kHz) =====\  (unattenuated short-range coupling!)
                                               +---> drowns weak far-end upstream signal arriving at CO (RX_B)!
   User B (TX_B, up in 25-138 kHz) ===========(attenuated over 1.5 km)====================> CO (RX_B, victim)
```

- **FEXT (Far-End Crosstalk, `02` Slide 20; `Dashboards.pptx` Slide 4):** The interfering transmitter and victim receiver lie at **opposite ends** of the cable. For example, User A and User B both transmit upstream (`25–138 kHz`) simultaneously toward the CO. Because A's leaked signal must travel the entire loop length $d$ (`~1.2–1.5 km`) to reach B's CO receiver, it attenuates alongside B's own signal and causes relatively mild interference (mitigated by limiting cable pair counts or applying VDSL vectoring later). *(Scope note: At `L03` line 178, Prof. Cuomo explicitly set aside **downstream FEXT** at the houses because drop pairs fan out geographically toward separate buildings near the subscriber end.)*
- **NEXT (Near-End Crosstalk, `02` Slide 21; `Dashboards.pptx` Slide 5):** The interfering transmitter and victim receiver sit on the **same side** of the binder group. Because the interfering `TX` is at zero distance (full launch power, zero cable attenuation) while the desired signal arriving at the victim `RX` has attenuated over `1.5 km` of copper, **NEXT is vastly stronger and more destructive than FEXT**.

#### Architectural Comparison: Non-Overlapping FDD vs Echo-Cancelled ADSL (`02` Slides 17, 26–27)

To handle `NEXT`, ADSL standards define two spectrum configurations:

1. **Frequency Division Duplexing (FDD / Band Separation, `02` Slide 17 top & Slide 27):** Upstream (`25.875–138 kHz`) and downstream (`138–1104 kHz`) occupy **strictly disjoint frequency bands**.
   - *Crosstalk check at the CO:* At the CO, all transmitters send only above `138 kHz` (downstream), whereas all CO receivers listen only below `138 kHz` (upstream). Condition `(c)` (frequency overlap) fails, so **inter-pair NEXT is completely eliminated** both within a line and across different users in the binder group!
   - *Drawback:* Downstream forfeits the clean, low-attenuation `25–138 kHz` spectrum, capping downstream bit rate below the theoretical maximum of the wire.
2. **Echo-Cancelled Overlapping ADSL (`02` Slide 17 bottom & Slide 26; `L03` lines 189–232):** To boost downstream capacity (applying Shannon's law by widening downstream $B$), the operator expands downstream across the **entire broadband band (`25 – 1104 kHz`)**, overlapping the `25 – 138 kHz` upstream band!
   - *Reading Slide 26 vs Prof. Cuomo's two-user CO binder model:* On Deck `02` Slide 26, the diagram labels a single modem's perspective (`TX: UP 25–138 kHz` above `RX: DOWN 25–1100 kHz`). In class (`L03` lines 192–220), Prof. Cuomo analyzed the critical **two-user binder-group scenario at the CO**: suppose the CO transmits full-band downstream (`25–1104 kHz`) to **User A** while simultaneously receiving upstream (`25–138 kHz`) from **User B** inside the same CO binder group. All three crosstalk conditions now hold in `25–138 kHz`, creating severe **NEXT at the CO's receiver for User B**!
   - *Why Echo Cancellation solves it ONLY at the CO (`L03` lines 204–220):* Because the **Central Office** is the *single centralized entity* simultaneously transmitting the signal to User A and receiving the signal from User B (as well as transmitting and receiving on User B's own pair), the CO's DSP **knows the exact digital waveform it is transmitting** in `25–138 kHz`. It computes the coupled echo replica and **subtracts it electronically** from the composite waveform received on User B's pair, recovering B's weak upstream data.
   - *Why the reverse scheme fails at customer houses (`L03` lines 215–218):* If you tried to invert the overlap so *houses* cancelled interference caused by a neighbor's house transmitting in an overlapping band, it would be impossible: House A and House B are **separate, independent premises** with no shared processor knowing what the neighbor's modem is transmitting at that microsecond.
   - *Trade-off summary:* **Echo Cancellation** achieves higher downstream bit rate by reclaiming `25–138 kHz`, at the cost of **heavy centralized DSP computation and hardware complexity** at the CO; **FDD** sacrifices that extra `~112 kHz` of downstream bandwidth in exchange for simpler, NEXT-free filtering.

> **SVG brief · FDD Band Separation vs CO Echo-Cancelled ADSL in a Binder Group**
>
> Split the figure into two panels comparing `Line A` and `Line B` inside a dashed cylinder labeled `CO Binder Group`. In the left panel (`FDD: Disjoint Bands`), plot frequency axes showing `POTS (0–4 kHz)`, `UP (25–138 kHz)`, and `DOWN (138–1104 kHz)` without overlap, and mark `CO TX_A (138–1104 kHz)` to `CO RX_B (25–138 kHz)` with a green check `No NEXT (disjoint frequencies), lower downstream B`. In the right panel (`Echo-Cancelled ADSL: Overlapping Bands`), stretch `CO TX_A (DOWN)` across `25–1104 kHz` so it overlaps `User B -> CO RX_B (UP, 25–138 kHz)` in red; draw a red coupling arrow labeled `Strong NEXT at CO` and an internal CO DSP block from `TX_A` into `RX_B` labeled `Echo Canceller subtracts known CO TX waveform (impossible between separate houses)`.
>
> **Available visual assets:** `Dashboards.pptx` Slides 4 and 5 (Prof. Cuomo's live binder-group drawings of `FEXT` over distance $d$ and `NEXT` at the CO) paired with Deck `02` Slides 17, 26, and 27 (PDF pp. 17, 26–27).

---

### 4.3 Copper Attenuation, CAP vs DMT Modulation, and Water-Filling Bit Loading

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L03` lines 234–335; `L04` lines 1–48; Deck `02` Slides 28–33, 75–76, PDF pp. 28–33, 75–76; `Dashboards.pptx` Slides 6–8)

#### Why Single-Carrier CAP Loses to Multi-Carrier DMT (`02` Slides 28–32; `Dashboards.pptx` Slides 6–7)

Across a `1.1 MHz` copper band, channel quality is **strongly non-flat**: signal attenuation rises steeply with frequency, and external AM radio pickups or bridged-tap reflections carve deep narrowband noise notches (`L03` lines 242–272).

- **CAP (Carrierless Amplitude/Phase Modulation, `02` Slide 28; `Dashboards.pptx` Slide 6):** Modulates data onto a **single wideband QAM-like carrier** spanning the entire passband (suppressing the uninformative carrier tone before transmission and reconstructing it at the receiver). Because one symbol occupies the whole band, a single deep attenuation notch or high-frequency rolloff forces the modem to use a complex adaptive equalizer and **size its constellation for the worst-case SNR across the band**, wasting the clean low-frequency region.
- **DMT (Discrete Multi-Tone Modulation, `02` Slides 29–32; `Dashboards.pptx` Slide 7):** Splits the `1.104 MHz` spectrum into **256 narrow, independent subchannels ("tones")** spaced by **`4.3125 kHz`** (`~4 kHz` in speech; note that $256 \times 4.3125\text{ kHz} = 1104\text{ kHz} = 1.104\text{ MHz}$, whereas Slide 29 prints a minor rounding typo `1.024MHz`).
  - *Why narrow tones win:* Over a tiny `4.3125 kHz` slice, the copper transfer function is **locally flat**! Each subchannel runs its own independent **QAM** carrier tailored to that specific tone's local $\mathrm{SNR}$: clean low-frequency tones carry dense constellations (e.g., `64-QAM` or up to `15 bits/symbol`), noisy high-frequency tones drop to `16-QAM` or `QPSK` (`2 bits/symbol`), and **tones hit by severe narrowband interference are left completely unused (`0 bits`)** rather than poisoning the rest of the link (`02` Slide 31; `L03` lines 268–272).
  - *QAM SNR–BER intuition (`02` Slides 75–76; `L04` lines 35–48, `P3` intuition only):* Packing more constellation points (`16-QAM` = 4 bits/symbol; `64-QAM` = 6 bits/symbol) raises bit rate without changing symbol rate, but places decision points closer together so a fixed noise kick produces a **higher Bit Error Rate (BER)** unless $\mathrm{SNR}$ is high.
  - **Classroom Theoretical Maximum Capacity Derivation (`02` Slide 32; `L03` lines 273–289):** Approximating each tone's usable bandwidth as $4\text{ kHz}$ and peak spectral efficiency as $15\text{ bit/s/Hz/channel}$ ($60\text{ kbit/s}$ per tone):
    $$C_{\text{up, max}} = 25\text{ tones} \times 15\text{ bit/s/Hz} \times 4\text{ kHz} = 1{,}500\text{ kbit/s} = \mathbf{1.5\text{ Mbit/s}}$$
    $$C_{\text{down, max}} = 249\text{ tones} \times 15\text{ bit/s/Hz} \times 4\text{ kHz} = 14{,}940\text{ kbit/s} \approx \mathbf{14.9\text{ Mbit/s}}$$
    *(Transcript hygiene note: At `L03` line 283, automatic ASR mis-transcribed `"1.5"` as `"1.9"`; always use the exact `1.5 Mbit/s` and `14.9 Mbit/s` values printed on Deck `02` Slide 32. Notice also that `249` active downstream tones assumes overlapping echo-cancelled ADSL where only tones 0–6 cover POTS/guard; real loops achieve `~8 Mbps` down / `~800 kbps` up in basic ADSL because high-frequency tones cannot sustain `15 bit/s/Hz`.)*

#### The Water-Filling Power and Bit-Loading Algorithm (`02` Slide 33; `Dashboards.pptx` Slide 8)

> **RECURRING ERROR · Reading the Vertical Axis $(S/N)^{-1}$ Backwards in Water-Filling**
>
> Prof. Cuomo explicitly warned that students repeatedly invert the water-filling graph on tests and exams (`L03` lines 306–317). The vertical axis of the basin curve is **inverse SNR**, $(S/N)^{-1} = N/S$ (noise-to-signal ratio at unit transmit power), **not** $\mathrm{SNR}$!
> - **Low basin floor** $\implies$ small $N/S \implies$ **high channel quality ($\mathrm{SNR}$)** $\implies$ **deep water column $p(f_k)$** $\implies$ **more transmit power and more bits/symbol**.
> - **High mountain peak rising above water level $K$** $\implies$ huge $N/S \implies$ **terrible channel quality (low $\mathrm{SNR}$)** $\implies$ **zero water ($p(f_k) = 0$)** $\implies$ **0 bits allocated (unused tone)**.
>
> **Source** · `L03` lines 290–330; Deck `02` Slide 33 (PDF p. 33); `Dashboards.pptx` Slide 8.

Given a fixed total average transmit power budget $P_{\text{tot}}$ (represented by the **total volume of liquid** poured into the basin across bandwidth $W = [f_{\min}, f_{\max}]$), the modem must allocate power $p(f_k) \ge 0$ to each DMT tone $f_k$ to maximize total bit rate $\sum_k \Delta f \log_2(1 + p(f_k)\,\mathrm{SNR}_1(f_k))$, where $\mathrm{SNR}_1(f_k)$ is the tone's signal-to-noise ratio per unit power:

1. Plot the **channel impairment floor** $g(f_k) = [\mathrm{SNR}_1(f_k)]^{-1} = (S/N)^{-1}_k$ against discrete tone frequencies $f_1, f_2, \dots, f_N$.
2. Pour a volume of water equal to the total transmit power budget until the flat water surface reaches constant height **$K$** ("water level"):
   $$p(f_k) = \max\!\Big(0,\; K - (S/N)^{-1}_k\Big)$$
3. **Why we reward good channels instead of rescuing bad ones (`L03` lines 312–322):** If you wasted huge power trying to push bits through a dead notch where $(S/N)^{-1}_k > K$, noise would still corrupt those bits while starving clean tones. Pouring more power $p(f_k)$ into low-$(S/N)^{-1}$ valleys maximizes the sum of logarithms, allowing clean tones to carry high-order QAM (`64-QAM`+) while completely skipping peaks above $K$.
4. **Static copper vs dynamic wireless measurement (`L03` lines 323–334; `L04` lines 25–30):** Because a buried copper pair is physically stationary, the ATU-C and ATU-R measure $(S/N)^{-1}_k$ and run water-filling **once during modem startup/initialization** (`12–20 s` training), recalculating only if line noise shifts markedly. In wireless OFDM (4G/5G), user motion and multipath change the channel continuously, forcing channel quality reporting (`CQI`) and resource reallocation **every few milliseconds**.

```text
(S/N)^(-1) = N/S  (HIGH = BAD CHANNEL / HIGH NOISE)
  ^
  |                 /\  <-- Peak above K: (S/N)^(-1) > K  ==> p(f_3) = 0 (UNUSED TONE, 0 bits!)
K |----------------/  \-------------------------  <-- Flat Water Surface K (Total Water Volume = Avg TX Power)
  |  ~~~~|~~~~|~~~/    \~~~|~~~~|~~~~|~~~
  |  ~~~~| p  |~~/      \~~|~~~~| p  |~~~
  |  \___/    \_/        \_/    \____/            <-- Deep valley: low N/S (HIGH SNR) ==> large p(f_k), 64-QAM!
  +---------------------------------------------> frequency f
       f1   f2      f3       f4    f5
```

> **SVG brief · DMT Water-Filling Pool on the Inverse-SNR Axis**
>
> Plot horizontal axis `Frequency f (DMT tones f_1 ... f_N across W)` and vertical axis `(S/N)^(-1) = Noise-to-Signal Ratio (Low = Clean Tone, High = Noisy Tone)`. Draw an uneven rocky basin floor curving low at `f_1, f_2` (`low N/S = high SNR`), spiking sharply above horizontal dashed water line `K` at `f_3`, and dipping moderately at `f_4, f_5`. Shade blue water between the basin floor and `K` wherever the floor lies below `K`, draw vertical arrow `p(f_1)` inside the deep left pool labeled `High power & dense QAM (e.g. 64-QAM)`, circle the dry peak at `f_3` in red labeled `Above K: p(f_3) = 0, Unused Tone (0 bits)`, and add a legend `Total water volume = Average TX Power`.
>
> **Available visual assets:** `Dashboards.pptx` Slide 8 (Prof. Cuomo's annotated whiteboard highlighting the circled dry peak above `K`) and Deck `02` Slide 33 (PDF p. 33, alongside Slide 31 showing `Unused tones due to line conditions`).

---

### 4.4 ADSL Reference Architecture, Splitters, DSLAM, LLU, and Protocol Stack

- **Study Depth:** `P1` (Architecture, symmetric splitters, 1-to-1 ATU-C scaling, DSLAM, LLU) / `P2` (Protocol stack layers)
- **Source Confidence:** `Speech + Slide` (`L04` lines 49–122; Deck `02` Slides 36–44, 48–51, PDF pp. 36–44, 48–51)

#### End-to-End Physical Components and Symmetric Splitters (`02` Slides 37–44)

To run analog voice and DMT data simultaneously over one UTP copper local loop without passing high-frequency data through the legacy voice switch, ADSL installs **mirror-image filtering and termination hardware** at both ends of the wire (`L04` lines 52–89):

```text
CUSTOMER PREMISES (Home)                                         CENTRAL OFFICE (CO)
+----------------------+                                         +-----------------------------------------+
| Analog Phone (POTS)  |<--[LPF < 3.4-4 kHz]--+                  +--[LPF < 3.4-4 kHz]--> [CO Voice Switch] ---> PSTN
|                      |                      |                  |
|                      |               [POTS Splitter] === UTP ==+ [POTS Splitter]
|                      |                      |     (1.2-1.5 km) |
| Home PC/Wi-Fi ->     |                      |                  |   +--- [DSLAM] ---------------------+
| [ATU-R (DSL Modem)]  |<--[HPF > 25 kHz]-----+                  +--[HPF]-> [ATU-C #1] \               |
+----------------------+                                                   [ATU-C #2]  +-> [MUX] ----->+---> ISP IP Backbone
                                                                           [ATU-C #N] /               |
                                                                     +---------------------------------+
```

1. **POTS Splitter (Customer Side & CO Side):** A **passive** analog filter unit (requiring **no electrical power**, so emergency `POTS` phone calls survive home blackouts). Its low-pass branch (`< 3.4–4 kHz`) shunts baseband voice directly to the analog telephone at home and to the PSTN voice switch at the CO, while its high-pass branch (`> 25 kHz`) routes broadband frequencies to the DSL modems while blocking telephone ring impulses from corrupting DSL symbols. *(Scope exclusion, `L04` line 91: internal hybrid multi-band filter circuitry, cascaded microfilters, and splitterless `G.lite` on `02` Slides 45–47 are `OMITTED`.)*
2. **ATU-R (ADSL Transmission Unit — Remote):** The physical-layer DMT transceiver at the customer premises. In commercial practice, what users call their **"home ADSL modem/router"** integrates the `ATU-R` (and often an internal splitter, Ethernet switch, and Wi-Fi AP) in a single box supplied by the ISP (`L04` lines 60–68).
3. **ATU-C (ADSL Transmission Unit — Central Office) & 1-to-1 Scaling Rule:** The peer DMT transceiver housed on a multi-port line card at the CO. Because every copper local loop has distinct physical attenuation and its own water-filling bit table, **there must be one dedicated `ATU-C` per active subscriber** (`1,000` ADSL subscribers = `1,000` `ATU-C` modem terminations at the CO, `02` Slide 36; `L04` lines 70–77).
4. **DSLAM (DSL Access Multiplexer, `02` Slides 38, 43):** Houses hundreds of `ATU-C` line cards, terminates the physical copper layer, negotiates per-line DMT speeds, and **statistically multiplexes/aggregates** the packet streams of those hundreds of subscribers onto a high-speed optical trunk toward the ISP router network.

#### Local Loop Unbundling (LLU) and Physical Collocation (`01` Slide 13; `02` Slide 44; `L04` lines 78–90)

When European deregulation opened the copper monopoly to competing ISPs (Fastweb, Vodafone, WindTre), competitors did **not** dig parallel copper wires to apartments. Under **Local Loop Unbundling (LLU)**, a competitor rents the incumbent's copper pair from a subscriber's flat to the CO distribution frame **and must also rent physical floor/rack space (collocation), power, and building access keys inside the incumbent's Central Office** (`01` Slide 13) to install its own splitters, `ATU-C` line cards, and `DSLAM` (`L04` lines 80–88). Physical space exhaustion inside historic COs and street cabinets became a real bottleneck during peak broadband expansion.

#### ADSL Protocol Stack (`02` Slide 48; `L04` lines 95–120)

Inside the home, devices speak standard `IP` over Ethernet or Wi-Fi to the home gateway. Across the WAN copper local loop between `ATU-R` and the CO/ISP router, ADSL historically layered:
$$\text{ADSL Physical Layer (DMT)} \;\longrightarrow\; \text{ATM / AAL5} \;\longrightarrow\; \text{PPP} \;\longrightarrow\; \text{IP}$$
*(Scope boundary, `L04` line 109: **ATM and AAL5 cell-segmentation internals are `OMITTED`** — know only that ATM/AAL5 or Ethernet sits beneath **PPP**, which Prof. Cuomo taught explicitly to explain ISP user authentication and IP configuration; see [Section 4.6](#46-point-to-point-protocol-lcp-ncp-framing-states-and-pap-vs-chap).)*

---

### 4.5 VDSL2 Evolution, FDD vs TDD, FTTx Architecture Translation, and Vectoring

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Slide` (`L04` lines 123–225; Deck `02` Slides 54–64, PDF pp. 54–64; Deck `01` Slides 23, 25, PDF pp. 23, 25)

#### Three Levers Behind VDSL and VDSL2 (`02` Slides 54–60)

To jump from ADSL's `8–24 Mbps` to **`50 – 100 Mbps`** (up to `100 Mbps` symmetric at short reach in `VDSL2`, ITU-T `G.993.2`), engineers combined three linked changes:

1. **Shorten the copper loop via `FTTC` (`1.5 km` $\to$ `200–300 m` or less, `02` Slides 54–56):** High frequencies (`> 2.2 MHz`) attenuate to noise over `1.5 km` of UTP copper (`02` Slide 12). Operators therefore pushed optical fiber from the CO out to the **street cabinet**, installing an active **ONU / Mini-DSLAM** inside the cabinet. The DSL transceivers are renamed **VTU-O** (*VDSL Transmission Unit at the Optical network unit*) in the cabinet and **VTU-R** (*Remote*) in the home (`02` Slide 56).
2. **Widen the DMT spectrum to `12 MHz` (`VDSL1`) and up to `17.66 / 30 MHz` (`VDSL2`, `02` Slide 60):** Keeping the same `4.3125 kHz` (or `8.625 kHz`) DMT tone spacing scales the multicarrier grid from `256` tones (`ADSL`) $\to$ `512` (`ADSL2+`, `2.2 MHz`) $\to$ `2,782` (`VDSL1`, `12 MHz`) $\to$ **`4,096` tones (`VDSL2`, `30 MHz`)**.
3. **Duplexing flexibility — Multi-band FDD vs Time Division Duplexing (`TDD`, `02` Slide 57; `L04` lines 148–165):** Alongside multi-band **FDD** (interleaving separate upstream and downstream frequency bands up to `17–30 MHz`), VDSL standards also defined **TDD**, where upstream and downstream **share the exact same wide frequency band** (`e.g., 300 kHz – 11+ MHz`) by alternating transmission directions in **millisecond-scale time slots**. TDD eliminates intra-pair FDD guard bands and allows asymmetric upload/download ratios to be adjusted dynamically in software by changing the duty cycle of upstream vs downstream time slots (requiring tight time synchronization across the binder group so neighbors do not create NEXT by flipping directions out of step).

#### Official Classroom Practice: FTTC $\to$ FTTB $\to$ FTTH Translation (`L04` lines 171–188)

> **OFFICIAL SAMPLE · Translating VDSL/FTTC Step by Step into FTTB and FTTH**
>
> At `L04` lines 171–188 (on Deck `02` Slide 55 paired with Deck `01` Slides 23 & 25), Prof. Cuomo walked through how the physical chain mutates as fiber advances from the cabinet to the building and finally into the apartment, telling the class: *"Try to exercise on this because in some cases they may be helpful also for the test and the exam."*
>
> **Source** · `L04` lines 171–188; Deck `02` Slide 55 (PDF p. 55); Deck `01` Slides 23, 25 (PDF pp. 23, 25).

Trace what moves, what disappears, and what changes inside the customer's flat across all four stages:

| Stage | Physical Chain from CO to Subscriber Device | Remaining Copper | Customer Premises Equipment (CPE) & Voice Impact |
| :--- | :--- | :---: | :--- |
| **1. FTTE (`ADSL`)** | `CO [DSLAM / ATU-C + Splitter] ===(1.2–1.5 km Copper)===> Home [Splitter + ATU-R Modem]` | `1.2 – 1.5 km` | Analog `POTS` splitters at both ends; `ATU-R` DMT modem (`8–24 Mbps`). |
| **2. FTTC (`VDSL2`)** | `CO [OLT] ---(Feeder Fiber)---> Street Cabinet [ONU / VTU-O] ===(200–300 m Copper)===> Home [Splitter + VTU-R Modem]` | `200 – 300 m` | Street cabinet requires **electrical power** for `ONU/VTU-O`. Home still uses copper `VTU-R` VDSL modem (`50–100 Mbps`); voice increasingly migrates to **VoIP** over IP if CO copper continuity is cut. |
| **3. FTTB** | `CO [OLT] ---(Fiber)---> Building Basement [ONU] ===(10–50 m Riser Copper / Cat5e Ethernet)===> Flat [VTU-R or Router]` | `10 – 50 m` (indoor riser only) | Street-to-building copper and street active DSLAM vanish; `ONU` sits in building technical room powered by building electricity. Ultra-short indoor copper (`VDSL2`/`G.fast`) or Ethernet reaches flats. |
| **4. FTTH (`PON`)** | `CO [OLT] ---(Fiber + Passive Splitter)---> Apartment Wall Socket ---> [ONT] ---(Ethernet)---> [Home IP/Wi-Fi Router]` | **`0 m` (`0%` copper on WAN)** | **All DSL modems (`ATU/VTU`) and all `POTS` frequency splitters disappear completely!** The subscriber receives an optical **`ONT`** (converting light to Ethernet) connected to a pure IP/Wi-Fi home gateway; landline telephony works exclusively as **VoIP** packets. |

#### ITU-T G.993.5 VDSL Vectoring (`02` Slides 61–64; `L04` lines 189–225)

Because electromagnetic coupling grows sharper with frequency, pushing `VDSL2` to `17–30 MHz` causes **far-end crosstalk (`FEXT`)** across the `200–300 m` street-cabinet binder group to become the dominant capacity bottleneck (`02` Slides 61–62). **VDSL Vectoring (`ITU-T G.993.5`)** turns the street-cabinet `Vector MSAN / DSLAM` into a coordinated multi-line crosstalk canceller:

1. **Probing & Channel Estimation (`L04` lines 198–212):** The cabinet `DSLAM` periodically transmits a known reference **test signal** (for example, a flat known pilot sequence) down the binder lines. Each home `VTU-R` measures the exact amplitude and phase distortion received on its line — revealing the pairwise crosstalk coupling coefficients from every neighboring pair — and sends **error feedback** upstream to the `DSLAM`.
2. **Coordinated Anti-Signal Injection (`02` Slides 63–64):** Because the single cabinet `DSLAM` simultaneously holds the outgoing digital samples destined for *all* vectored lines in the binder group, its DSP pre-computes the exact crosstalk that Line 1, Line 2, ..., Line $N$ will induce onto one another and **injects a synchronized equal-and-opposite "anti-signal"** (precoding in downstream; joint cancellation in upstream) so the induced crosstalk and the anti-signal destructively cancel on the wire!
3. **Why full binder coordination matters (`02` Slide 62 rate-vs-distance plot):** On Deck `02` Slide 62, bit rate at `300 m` rises modestly when only `50%` of binder lines are vectored, and jumps dramatically (`> 100 Mbps`) only when **all lines in the binder are vectored** under one synchronized `DSLAM` — uncoordinated "alien" lines from a second operator's cabinet DSLAM inject unpredictable crosstalk whose samples cannot be cancelled!
4. **Operational trade-off:** Doubles `VDSL2` rates over existing `200–400 m` copper without digging to buildings, at the cost of **full line synchronization, periodic probing/feedback overhead, and heavy real-time matrix DSP computation** inside the powered street cabinet.

> **SVG brief · VDSL2 Vectoring Anti-Signal Crosstalk Cancellation**
>
> Place a powered `Street Cabinet Vector DSLAM (ITU-T G.993.5)` on the left connected via two parallel copper pairs inside a `200–300 m Binder Group` to `Home 1 (VTU-R 1)` and `Home 2 (VTU-R 2)` on the right. Draw a red diagonal arrow from `Pair 1` to `Pair 2` labeled `+ Crosstalk X_{1->2} (estimated via known test signal & VTU-R feedback)`. Inside the `Vector DSLAM`, draw a `Coordinated DSP Precoder` observing both `Data_1` and `Data_2` and injecting `Data_2 - Anti-Signal X_{1->2}` onto `Pair 2`, with an equation at `VTU-R 2` reading `(Data_2 - X_{1->2}) + X_{1->2} = Clean Data_2`.
>
> **Available visual assets:** Deck `02` Slides 62–64 (PDF pp. 62–64: Slide 62 shows the `no vectoring < 50% vectored < all lines vectored` rate-vs-loop-length curves; Slide 64 shows the anti-signal cancellation schematic).

---

### 4.6 Point-to-Point Protocol: LCP, NCP, Framing, States, and PAP vs CHAP

- **Study Depth:** `P1` (Why PPP is used in DSL; LCP vs NCP; dummy `11111111` address; PAP vs CHAP security) / `P2` (Frame fields & 5-phase state lifecycle)
- **Source Confidence:** `Speech + Slide` (`L04` lines 226–275; Deck `02` Slides 66–74, PDF pp. 66–74)

Raw physical DMT modulation only moves bits across copper; an ISP still needs a data-link mechanism to **authenticate which subscriber is connecting** (billing/contract verification), **dynamically assign an IPv4/IPv6 address and DNS servers**, and **multiplex multiple network-layer protocols** over a single link. **PPP (Point-to-Point Protocol)** fulfills all three roles, carried either over ATM cells (**`PPPoA`**, classic European ADSL) or inside Ethernet frames (**`PPPoE`**, widely used over Ethernet/VDSL/FTTH access, `02` Slide 67).

#### Three Components of PPP and Its Frame Format (`02` Slides 68–70)

1. **HDLC-like Framing (`02` Slides 69–70; `L04` lines 242–255):**
   ```text
   +----------+------------+------------+----------+-----------------------+---------+----------+
   |   Flag   |  Address   |  Control   | Protocol | Information (Payload) |   FCS   |   Flag   |
   | 01111110 |  11111111  |  00000011  | 1-2 B    | 0 .. MRU (def 1500 B) | 2 or 4B | 01111110 |
   +----------+------------+------------+----------+-----------------------+---------+----------+
   ```
   - **Flags (`01111110` = `0x7E`):** Delimit the start and end of every PPP frame.
   - **Why `Address` is always the dummy `11111111` (`0xFF`, all-ones broadcast, `L04` lines 246–252):** On a point-to-point link connecting **only two peers** (the subscriber's CPE and the ISP's access concentrator/BRAS at the CO), there is **no ambiguity about who the recipient is**! Unlike multi-access Ethernet (which requires 48-bit source and destination MAC addresses), PPP sets `Address` permanently to the dummy constant `11111111` (and `Control` to `00000011`, unnumbered data), allowing LCP to negotiate compressing/omitting both bytes to save overhead.
   - **Protocol (`1–2 bytes`):** Identifies whether the payload carries a network datagram (`IP`, `IPv6`, legacy `IPX`) or a PPP control packet (`LCP`, `PAP`, `CHAP`, `IPCP`).
   - **Information (`0` to `MRU`, default Maximum Receive Unit = `1500 octets`)** + **FCS (Frame Check Sequence)** for CRC error detection.
2. **LCP (Link Control Protocol, `02` Slides 68, 72–73):** Brings the data link up, tests link quality, detects looped-back lines (`magic number`), negotiates link options (`MRU`, field compression, and **which authentication protocol to require**), and tears the link down cleanly via explicit `Configure-Request` $\to$ `Configure-Ack` (all options accepted) or `Configure-Nak` (peer rejects a parameter value and proposes an acceptable alternative).
3. **NCP (Network Control Protocol family, `02` Slide 68):** Runs *only after* LCP and authentication succeed; includes one specific module per Layer-3 protocol — most importantly **`IPCP` (IP Control Protocol)**, which assigns the subscriber's public/WAN IP address and gateway parameters.

#### PPP Five-Phase Lifecycle and PAP vs CHAP Authentication (`02` Slides 71, 74; `L04` lines 256–275)

A PPP session progresses strictly through five states (`02` Slide 71):
$$\text{Dead} \;\xrightarrow{\text{Carrier up / LCP}}\; \text{Establishment} \;\xrightarrow{\text{PAP or CHAP}}\; \text{Authentication} \;\xrightarrow{\text{NCP / IPCP}}\; \text{Network (IP Data)} \;\xrightarrow{\text{LCP close / drop}}\; \text{Termination} \;\longrightarrow\; \text{Dead}$$
*(If `Establishment` or `Authentication` fails, the state machine jumps directly to `Termination` / `Dead` — network-layer `IP` packets are never permitted before authentication succeeds.)*

For an MSc Cybersecurity student, Prof. Cuomo emphasized the contrast between PPP's two LCP-negotiated authentication protocols (`02` Slide 74; `L04` lines 262–275):

| Feature | **PAP (Password Authentication Protocol)** | **CHAP (Challenge Handshake Authentication Protocol)** |
| :--- | :--- | :--- |
| **Message Exchange** | **2-way:** Peer sends `("username", "password")` in **cleartext** $\to$ ISP Authenticator replies `Accept` or `Reject`. | **3-way:** `(1)` ISP Authenticator sends a random **`Challenge`** string $\to$ `(2)` Peer computes `Response = Hash(Challenge, shared secret password)` using a **one-way hash function** and sends it back $\to$ `(3)` Authenticator computes the same hash locally, compares, and replies `Accept` or `Reject`. |
| **Security & Replay Resistance** | **Insecure:** An eavesdropper tapping the copper/access link captures the plaintext password directly and can impersonate the subscriber indefinitely. | **Secure against passive sniffing & replay:** The secret password **never crosses the wire**, the one-way hash cannot be inverted to recover the password, and fresh random challenges defeat replay attacks (can also be repeated periodically mid-session). |

> **SVG brief · PPP Lifecycle and PAP vs CHAP Authentication Handshakes**
>
> On the top half, draw a horizontal five-box state machine `Dead -> Establishment (LCP Configure-Req/Ack/Nak) -> Authentication (PAP/CHAP) -> Network (NCP/IPCP + IP Data) -> Termination (LCP) -> Dead`, with red `fail` arrows from `Establishment` and `Authentication` bypassing `Network` straight to `Termination/Dead`. On the bottom half, place two side-by-side sequence ladders between `User CPE` and `ISP CO Authenticator`: left ladder `PAP (Insecure)` showing `1. Cleartext "username + password" ->` and `<- 2. Accept/Reject`; right ladder `CHAP (Secure)` showing `<- 1. Random Challenge C`, `2. Response = OneWayHash(C, Password) ->` (annotated `Password never sent on wire`), and `<- 3. Accept/Reject`.
>
> **Available visual assets:** Deck `02` Slide 71 (PDF p. 71, 5-state diagram) and Slide 74 (PDF p. 74, PAP vs CHAP ladder comparison).

---

### 4.7 Part II Practice Checkpoint

Attempt these before checking [Section 8.2](#82-part-ii-solutions).

- **`OPEN-M1-02` (20-minute Written Prompt — `EXAM — FREQUENT`, 6 pts):** *In ADSL over copper twisted pairs bundled inside a shared Central Office binder group, explain (a) the physical conditions required for crosstalk and the difference between FEXT and NEXT, (b) why standard ADSL uses Frequency Division Duplexing (FDD) while an alternative configuration overlaps the downstream band across the upstream band using Echo Cancellation, and (c) why that echo cancellation can be performed only at the Central Office rather than at the customer houses, stating the resulting performance vs complexity trade-off.*
- **`OPEN-M1-03` (20-minute Written Prompt — `RECURRING ERROR` + `OFFICIAL SAMPLE`, 6 pts):** *(a) Explain why DMT multi-carrier modulation outperforms single-carrier CAP on frequency-selective copper loops and how the Water-Filling algorithm allocates transmit power and bits across tones when plotted against $(S/N)^{-1}$. (b) Starting from an FTTC VDSL2 architecture, trace step by step how the physical plant, active/passive field devices, and customer premises equipment change when migrating to FTTB and finally to FTTH.*
- **`MCQ-M1-04` (`L03` Water-Filling `RECURRING ERROR`, `02` Slide 33):** In the DMT water-filling diagram whose vertical axis plots $(S/N)^{-1}$ across subcarrier frequencies $f_k$ with horizontal water level $K$, what happens at a subcarrier $f_m$ whose curve rises *above* $K$?
  - **(A)** Because $(S/N)^{-1}$ is maximum, that subcarrier enjoys the cleanest SNR and is loaded with `64-QAM` (`15 bits/s/Hz`) at maximum transmit power.
  - **(B)** Because $(S/N)^{-1}$ exceeds $K$, noise dominates signal on $f_m$; water depth $p(f_m) = 0$, so zero power and zero bits are allocated (the tone is left unused).
  - **(C)** The DSLAM injects maximum transmit power exclusively into $f_m$ to equalize all subcarriers to the exact same bit rate.
  - **(D)** The ATU-R switches that single subcarrier from DMT to single-carrier CAP modulation.
- **`MCQ-M1-05` (`L04` VDSL Vectoring & `Tests.pdf` Calibration, `02` Slides 62–64):** How does ITU-T `G.993.5` VDSL Vectoring increase downstream bit rates across a `300 m` street-cabinet binder group?
  - **(A)** It replaces all `300 m` copper twisted pairs with passive fused-glass optical splitters inside each apartment.
  - **(B)** It lowers the maximum carrier frequency from `17 MHz` back down to `4 kHz` so FEXT disappears naturally.
  - **(C)** Using channel distortion feedback measured from known test signals, the synchronized cabinet DSLAM computes inter-pair crosstalk across all coordinated lines and injects compensating anti-signals.
  - **(D)** Each home modem independently guesses its neighbor's user payload without any coordination at the street cabinet.
- **`MCQ-M1-06` (`L04` PPP Framing & Authentication, `02` Slides 69–74):** Which pair of statements accurately describes PPP operation over an xDSL access link?
  - **(A)** The PPP frame `Address` field carries `11111111` because a point-to-point link has only one peer at the other end, and `CHAP` avoids sending the password over the wire by hashing a random authenticator challenge with the secret.
  - **(B)** The PPP frame `Address` field carries the 48-bit MAC address of the destination web server, and `PAP` encrypts the password using a 3-way Diffie-Hellman challenge.
  - **(C)** `IPCP` assigns an IP address first during the `Dead` state, after which `LCP` optionally checks `PAP` credentials while user HTTP traffic is already flowing.
  - **(D)** PPP prevents NEXT crosstalk on copper binder groups by assigning orthogonal 8-chip CDMA codes to each subscriber.

---

## 5. Part III: Optical Access Networks, TDM-PON, EPON, and WDM-PON

### 5.1 Optical Fiber Windows, Pulse Broadening, Passive Splitters, and Trenching

- **Study Depth:** `P1` (Passive splitter fusion & $3\log_2 N\text{ dB}$ loss law; pulse broadening vs bit rate) / `P2` (Optical windows, microtrenching, Fastweb daisy-chain vs PON)
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L05` lines 1–122; Deck `03` Slides 6–9, 12, 16, 18–20, PDF pp. 6–9, 12, 16, 18–20; `Dashboards.pptx` Slide 9)

#### Single-Mode Fiber Attenuation Windows and Pulse Broadening (`03` Slides 6–7; `Dashboards.pptx` Slide 9)

Unlike copper twisted pairs — whose attenuation climbs relentlessly with frequency and chokes multi-megahertz signals within a few hundred meters — **Single-Mode Optical Fiber (SMF)** guides laser pulses down a microscopic glass core via total internal reflection with extraordinarily low attenuation (`~0.2 – 0.35 dB/km`) and flat wideband response (`L05` lines 15–34):

- **Three low-attenuation wavelength windows (`03` Slide 6):** Silica glass exhibits local attenuation minima centered around **`850 nm`** (First Window, higher loss, short-range multimode LANs), **`1310 nm`** (Second Window, low dispersion, standard PON upstream), and **`1550 nm`** (Third Window, lowest attenuation `~0.2 dB/km`, PON downstream and long-haul WDM). Standard `ITU-T G.652` SMF exhibits an $\text{OH}^-$ `"water peak"` absorption spike between `1360 nm` and `1480 nm`, eliminated in modern `G.652c/d` Zero-Water-Peak (`ZWP`) fibers.
- **Chromatic dispersion / pulse broadening and bit rate (`03` Slide 7; `Dashboards.pptx` Slide 9; `L05` lines 23–34):** Different spectral components of an optical pulse travel at slightly different speeds inside glass, causing a narrow injected rectangular pulse to **broaden (spread out in time)** as distance grows. On `Dashboards.pptx` Slide 9, Prof. Cuomo drew two pulse trains to show the direct capacity consequence:
  - **Broadened pulses ("bad"):** To prevent adjacent pulses from overlapping into undecodable inter-symbol interference, the transmitter must leave wide time gaps between consecutive bits $\implies$ **low bit rate**.
  - **Sharp, narrow pulses ("good", kept tight by narrow-core SMF):** Pulses can be packed closely in time $\implies$ **high bit rate** over tens of kilometers without regeneration (while transoceanic core fibers combine multi-color WDM with periodic optical amplifiers).
  - *(Scope boundary, `L05` lines 15, 57: Semiconductor laser cavity physics — Fabry-Perot `FP` vs Distributed Feedback `DFB` on `03` Slide 8 — and `PIN` vs Avalanche Photodiode `APD` `dBm` power-budget tables on `03` Slides 10–11 are `OMITTED`.)*

#### Passive Optical Splitters and the $3\log_2(N)\text{ dB}$ Splitting-Loss Law (`03` Slide 9; `L05` lines 38–56)

The physical heart of a Passive Optical Network (`PON`, Architecture `(c)` from [Section 3.3](#33-fttx-taxonomy-reference-elements-and-three-optical-access-architectures)) is the **passive optical splitter/combiner**:

- **Fused-glass construction (`03` Slide 9; `L05` lines 40–49):** The elementary building block is a **`1×2` coupler** formed by fusing two glass optical fibers side by side (closing off the unused fourth port) so an incoming light wave divides equally (`50% / 50%`) between the two output fibers — requiring **zero electrical power, zero electronics, and zero cooling**. Cascading `1×2` stages in a binary tree produces **`1×4`, `1×8`, `1×16`, `1×32`, or `1×64`** splitters (`03` Slide 25).
- **Splitting loss calculation (`03` Slide 9):** Every `1×2` stage halves the optical power per branch. In decibels, halving power changes signal level by $10\log_{10}(0.5) \approx -3.01\text{ dB}$ (`~3.4 dB` low-loss to `~3.7 dB` conventional in real fused glass due to excess insertion loss). Across $k = \log_2(N)$ cascaded stages serving $N$ ONUs:
  $$\text{Loss}_{\text{ideal}}(1 \times N) \approx 3\text{ dB} \times \log_2(N)$$
  - **Worked Classroom & Practice Values:**
    - `1×2` split ($1$ stage): $\approx \mathbf{3\text{ dB}}$ ideal (`3.4–3.7 dB` practical, `50%` power per branch).
    - `1×16` split ($4$ stages, EPON minimum on `03` Slide 32): $3 \times \log_2(16) = \mathbf{12\text{ dB}}$ ideal (`13.6–14.8 dB` practical, $1/16$ power per branch).
    - `1×64` split ($6$ stages, typical TDM-PON maximum on `03` Slide 25): $3 \times \log_2(64) = \mathbf{18\text{ dB}}$ ideal (`~20.4–22.2 dB` practical, $1/64$ power per branch).
  - *Architectural consequence:* Because splitting loss grows logarithmically with $N$ on top of fiber attenuation (`~0.25–0.35 dB/km`), standard unamplified TDM-PONs cap at **`N ≤ 64` splits** and **`reach ≤ 20 km`** (`03` Slide 25).

#### Civil Installation and Italian Deployment Milestones (`03` Slides 12, 18–20; `L05` lines 58–122)

- **Microtrenching & fiber blowing (`03` Slide 12; `L05` lines 58–75):** Instead of closing city streets for meter-deep trenches, operators saw-cut a narrow shallow slot (**microtrench**, costing roughly **`30 – 40 k€/km`**) along the asphalt edge, lay hollow micro-ducts, and shoot lightweight fiber bundles hundreds of meters through the ducts using compressed-air **fiber blowing** (*soffiaggio*).
- **Fastweb 2000 pioneer (`03` Slides 18–19; `L05` lines 76–96):** Europe's first major residential/business `FTTH`/`FTTB` rollout (Fastweb in Milan, 2000) predated mature mass-market PON and used a **metropolitan Gigabit Ethernet daisy-chain / ring** feeding active building switches (`IP switch` + residential `HAG`, Home Access Gateway). Modern national rollouts (Open Fiber, FiberCop) prefer passive tree `PON` (`03` Slide 20) where a compact, unpowered **Building Optical Distribution Point** in a basement or street lamp houses only passive splices and splitters.

---

### 5.2 TDM-PON Wavelength Duplexing, Downstream Broadcast, and EPON Privacy

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L05` lines 123–166; Deck `03` Slides 22, 24–26, 32, 34, PDF pp. 22, 24–26, 32, 34; `Dashboards.pptx` Slide 10)

#### Single-Fiber Bidirectional Operation via Wavelength Division Duplexing (`03` Slides 22, 24)

A TDM-PON connects one **OLT** at the Central Office to $N$ subscriber **ONUs / ONTs** over a **single shared feeder fiber** branching through a passive `1×N` splitter (`≤ 20 km`, `N ≤ 64`). Notice an immediate physical question: *how can downstream light (`OLT -> ONUs`) and upstream light (`ONUs -> OLT`) travel simultaneously inside the exact same glass strand without colliding?*

- **WDD (Wavelength Division Duplexing, `03` Slide 22; `L05` lines 125–138):** Downstream and upstream use **two distinct optical wavelengths ("colors")** separated by passive optical filters at the OLT and each ONU:
  - **Downstream (`OLT -> ONUs`):** **`1510 nm`** as printed on Deck `03` Slide 22 *(note: `1490 nm` appears on Slide 11 and in commercial IEEE `802.3ah` EPON / ITU GPON standards; both lie in the low-loss third optical window around `1.5 µm`, and citing `1510 nm (1490 nm in standard EPON/GPON)` covers both slide pages cleanly)*.
  - **Upstream (`ONUs -> OLT`):** **`1310 nm`** (second optical window).
- **Device roles (`L05` lines 130–142):** The `OLT` contains a continuous downstream laser, a burst-mode upstream photodiode receiver, and the centralized MAC scheduler. Each subscriber `ONU/ONT` is a Layer-1/Layer-2 optical termination (converting optical frames to Ethernet for the user's home router), **not** a WAN IP router.

#### Downstream Point-to-Multipoint Broadcast and EPON Privacy (`03` Slides 26, 32, 34; `Dashboards.pptx` Slide 10)

In **downstream**, a TDM-PON operates as a **point-to-multipoint broadcast medium**:

1. **OLT TDM Multiplexing & EPON Framing (`03` Slides 26, 32, 34):** The `OLT` multiplexes traffic for all active subscribers into sequential **Time Division Multiplexing (TDM)** time slots (`~µs` to `~ms` duration). In **EPON (Ethernet PON, IEEE `802.3ah`, `1 Gbps` MAC-to-MAC / `1.25 Gbps` line rate)**, packets are encapsulated natively inside variable-length **IEEE `802.3` Ethernet frames** (`[Header (Dest/Src MAC / LLID) | Payload | FCS]`), eliminating costly ATM cell conversion (`EPON` hardware costs ~10% of legacy ATM `BPON` hardware, `03` Slide 36 note).
2. **Passive Splitter Optical Replication & ONU Filtering (`03` Slide 34; `Dashboards.pptx` Slide 10; `L05` lines 143–153):** When the `OLT` transmits frame stream `[2 | 1 | 1 | 3]`, the passive glass splitter cannot read headers or switch ports: it **replicates the identical optical bit stream `[2 | 1 | 1 | 3]` onto every single drop fiber**. Every `ONU` (`ONU 1`, `ONU 2`, `ONU 3`) receives all neighbors' frames, inspects the Layer-2 destination identifier in the header, forwards only matching frames to its local user (`ONU 1` keeps `[1, 1]`), and **silently discards** the rest.
3. **Cybersecurity & Metadata Privacy Flaw (`L05` lines 153–166):** Because every household physically receives its neighbors' downstream photons, **downstream payload encryption is mandatory** (otherwise a tampered ONU in promiscuous mode reads every neighbor's packets in cleartext). However, **Layer-2 frame headers and arrival timestamps cannot be encrypted** because every `ONU` must parse them at line rate to decide whether to keep or drop each frame! Consequently, a malicious subscriber tapping their drop fiber can still:
   - count distinct Layer-2 destinations to map **how many neighbors/devices are active** on the splitter; and
   - analyze packet sizes, inter-arrival periodicity, and burst asymmetry to perform **traffic-pattern / application-behavior fingerprinting** (distinguishing real-time VoIP/gaming from video streaming or idle homes).

---

### 5.3 Upstream Splitter Collisions and Centralized Dynamic TDMA Scheduling

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L05` lines 167–205; Deck `03` Slides 24, 27–28, 35, PDF pp. 24, 27–28, 35; `Dashboards.pptx` Slide 11)

> **EXAM — FREQUENT · Upstream Collisions in PON and OLT Centralized Dynamic TDMA**
>
> At `L05` line 205, immediately after explaining why ONUs cannot sense one another and how the OLT dynamically grants upstream frame bursts, Prof. Cuomo stated: *"to understand the mechanism, I ask this several times. It's one open question that appears always in the exam."* (Note that *"this"* refers specifically to the upstream collision problem and dynamic OLT TDMA scheduling; she introduces power/AGC immediately afterward as *"another step"* at line 206. Also note that `qwen3` ASR occasionally mis-transcribes spoken *"Optical Line Terminal"* as *"optical antenna"* — always write **Optical Line Terminal, OLT**.)
>
> **Source** · `L05` lines 167–205; Deck `03` Slides 24, 27–28, 35; `Dashboards.pptx` Slide 11.

#### Why Upstream Is Multipoint-to-Point and Why Carrier Sensing (CSMA) Fails

In the **upstream** direction (`1310 nm`), multiple independent `ONUs` merge onto one feeder fiber through the passive splitter/combiner (**multipoint-to-point**). Why can't `EPON` simply reuse Ethernet/Wi-Fi carrier sensing (`CSMA`, "listen before talk")?

1. **Directional isolation across the passive splitter ("Locally Free" medium, `L05` lines 171–180):** Even if we ignore fiber propagation delay completely (`L05` line 173), light injected upstream by `ONU A` travels through the fused directional coupler **exclusively toward the `OLT`** — it never reflects back down into `ONU B`'s or `ONU C`'s drop fibers (`03` Slide 24: *"ONUs cannot detect other ONUs' transmissions"*). When `ONU A` and `ONU B` listen to their drop fibers before transmitting, **both observe their fiber as "locally free"**.
2. **Optical collision at the splitter (`03` Slide 27; `Dashboards.pptx` Slide 11):** If `ONU A` and `ONU B` transmit simultaneously on the same `1310 nm` upstream wavelength, their two optical pulse trains merge inside the passive glass combiner, **superimpose destructively (collide)**, and arrive at the `OLT` photodiode as garbled light.
3. **Two illuminating contrasts (`L05` lines 181–196):**
   - *Why downstream never collides:* Downstream has **one sole transmitter (`OLT`)**, which serializes frames (`A, B, C, B`) into non-overlapping TDM slots before launching light into the feeder fiber.
   - *Why Architecture `(b)` (Active Curb Switch) never collides optically:* In `(b)`, each home's drop fiber terminates on its own dedicated photodiode port of an electronic Ethernet switch; simultaneous upstream frames are converted to electrical packets, **stored in switch RAM buffers**, and queued cleanly onto the feeder link without optical interference (`L05` lines 193–195).

#### The Solution: Centralized Dynamic TDMA Arbitration by the OLT (`03` Slides 28, 35)

Because passive glass cannot buffer packets and ONUs cannot hear each other, **the price paid for an unpowered field splitter is continuous control signaling from the CO**:

```text
UPSTREAM DYNAMIC TDMA TIMELINE AT THE SPLITTER / OLT (Single 1310 nm Upstream Wavelength):
Time --->  |=== ONU 1 Burst (2x 802.3 frames) ===|<-g->|====== ONU 3 Burst (5x 802.3 frames) ======|<-g->|== ONU 2 ==|
           ^                                           ^                                                 ^
           OLT Grant to ONU 1                          OLT Grant to ONU 3 (ONU 2 idle/waiting)           OLT Grant to ONU 2
           (g = short guard interval so consecutive bursts from different distances never overlap)
```

1. **Synchronization & Remote Semaphore Grants (`03` Slide 35; `L05` lines 184–192, 201–204):** All `ONUs` synchronize to a common time reference distributed downstream by the `OLT`. Each `ONU` holds arriving user `802.3` Ethernet frames inside a local **Frames Buffer** (`03` Slide 35) and **is forbidden by standard from turning on its upstream laser autonomously**. Acting like a traffic semaphore, the `OLT` sends downstream scheduling grants telling each `ONU` the exact start time and duration of its upstream transmission window (which can accommodate a **variable-length burst of multiple Ethernet frames**, e.g., 2 frames from `ONU 1`, then 3 frames from `ONU 2`, then 5 frames from `ONU 3` on `03` Slide 35).
2. **Why OLT scheduling MUST be Dynamic rather than Static (`L05` lines 197–204):**
   - *Efficiency under bursty Internet traffic:* Static TDMA gives every `ONU` a fixed periodic slot even when `60` out of `64` households are asleep or idle, wasting almost all upstream capacity while capping an active uploader at $R/N$. **Dynamic TDMA** continuously negotiates queue demand between `ONUs` and the `OLT`: idle `ONUs` receive zero data slots (staying out of the schedule), while an active uploader can be granted long multi-frame bursts utilizing spare fiber capacity.
   - *Fairness and monopoly prevention (`L05` lines 201–204):* When a student asked what stops a greedy user from transmitting continuously and blocking everyone else, Prof. Cuomo highlighted centralized enforcement: `ONU` hardware obeys OLT-bounded grant windows, so the `OLT` caps each burst and rotates turns across backlogged `ONUs` according to service-level policies. *(Note: IEEE `802.3ah` implements this exchange via `MPCP` `REPORT`/`GATE` messages and Dynamic Bandwidth Allocation `DBA`; Prof. Cuomo taught the exact functional negotiation without requiring those acronyms.)*

> **SVG brief · PON Downstream Broadcast vs Upstream Splitter Collision and Dynamic TDMA**
>
> Arrange two stacked panels sharing the same `OLT (CO)` on the left, `Feeder Fiber`, `Passive Optical Splitter (1xN)`, and three drop fibers to `ONU 1`, `ONU 2`, and `ONU 3` on the right. In the top panel (`Downstream 1510/1490 nm: TDM Broadcast`), show the `OLT` sending `[3 | 1 | 1 | 2]` rightward, the splitter duplicating `[3 | 1 | 1 | 2]` onto all three drop fibers, and `ONU 1` keeping `[1, 1]` while crossing out `2, 3` (`Payload encrypted; cleartext L2 headers expose active count & traffic patterns`). In the bottom panel (`Upstream 1310 nm: Centralized Dynamic TDMA`), add a small inset with a red `X` at the splitter labeled `Without OLT control: ONUs sense drop fiber "locally free" -> simultaneous bursts collide at splitter`, next to the working timeline showing `ONU 1`, `ONU 2`, and `ONU 3` releasing buffered `802.3` frame bursts `[1,1]`, `[2,2,2]`, `[3,3,3,3,3]` separated by short guard gaps strictly upon receiving downstream `OLT` time-slot grants.
>
> **Available visual assets:** Local SVG `NETWORK/Assets/NET PIC/net-review-0304-pon.svg` (clean light-theme topology + upstream guard-interval burst timeline — *caveat:* add explicit `1510/1490 nm` down and `1310 nm` up wavelength labels when studying); `Dashboards.pptx` Slides 10 and 11; Deck `03` Slides 26–28, 34–35 (PDF pp. 26–28, 34–35).

---

### 5.4 Upstream Near-Far Power Variation, Burst-Mode Reception, and AGC

- **Study Depth:** `P1`
- **Source Confidence:** `Slide-anchored (Speech Conflict Noted)` (`L05` lines 205–215; Deck `03` Slide 29, PDF p. 29) + `Historical Exam Calibration` (`Tests.pdf` Q1)

Even after centralized TDMA eliminates collisions, upstream PON faces a second physical challenge shown on Deck `03` Slide 29: **ONUs sit at unequal physical distances from the Central Office** — on Slide 29, **`ONU A` is at `7 km`**, **`ONU B` is at `3 km`**, and **`ONU C` is at `1 km`**.

- **The burst-to-burst amplitude problem:** Within a single millisecond, the `OLT` photodiode receives a weak, heavily attenuated optical burst from distant `ONU A` (`7 km`), immediately followed microseconds later by a strong, lightly attenuated burst from nearby `ONU C` (`1 km`). Unlike a point-to-point fiber link (where received optical power is constant and clock/threshold lock is static), the `OLT` sees optical amplitude jump `"high, low, high, low"` from one burst to the next, making `0` vs `1` bit decision thresholding and clock recovery difficult (`03` Slide 29).
- **Reconciling Printed Slide 29 vs Prof. Cuomo's Spoken Explanation (Know Both for the Exam!):**
  1. **Printed Slide Mechanism (`03` Slide 29 — Receiver-Side Burst-Mode AGC):** Deck `03` Slide 29 explicitly places a complex **Burst Mode Receiver** at the `OLT` equipped with **Automatic Gain Control (AGC)** (and fast Clock and Data Recovery, `CDR`), stating: *"Automatic Gain Control to adjust `0–1` threshold at the beginning of each received burst."* During the short preamble of each incoming burst, the OLT receiver dynamically resets its electrical gain and `0–1` decision threshold to match that specific ONU's received power.
  2. **Prof. Cuomo's Spoken Framing (`L05` lines 210–215 — Transmitter-Side Power Equalization):** In lecture, Prof. Cuomo explained the intuition from the perspective of OLT-to-ONU control: because the `OLT` measures each `ONU`'s distance during ranging/scheduling, she described power control / AGC as the `OLT` instructing far-away `ONU A` (`7 km`) to **transmit at higher optical power** and nearby `ONU C` (`1 km`) to **transmit at lower power** so bursts arrive at the `OLT` photodiode with equalized amplitude.
  3. **How to answer safely on quizzes and open questions:** Mention **both** sides concisely — *because ONUs lie at different distances (`e.g., 1 km, 3 km, 7 km`), consecutive upstream TDMA bursts experience unequal attenuation; the system compensates via OLT **Burst-Mode Reception with Automatic Gain Control (AGC)** adjusting the `0–1` decision threshold per burst (and OLT-coordinated ONU transmit power leveling as discussed in class)*.
  - **Critical MCQ Trap (`Tests.pdf` Q1):** Never confuse `TDMA` with `AGC / power control`! **TDMA scheduling** prevents **collisions in time** at the passive splitter; **Burst-Mode AGC / power regulation** handles **unequal received optical power** caused by different `OLT–ONU` distances.

> **SVG brief · Upstream Near-Far Burst Power Variation and Burst-Mode AGC**
>
> Draw `OLT (Burst-Mode Receiver + AGC)` on the left connected via a `Passive Splitter` to `ONU A (7 km, long fiber)`, `ONU B (3 km, medium fiber)`, and `ONU C (1 km, short fiber)`. Above the feeder fiber, plot three consecutive non-overlapping upstream time bursts arriving at the OLT: a tall pulse bar from `ONU C (1 km, high received power)` with high dashed `0–1 threshold`, a medium bar from `ONU B (3 km)`, and a short bar from `ONU A (7 km, attenuated power)` with low dashed `0–1 threshold`. Annotate the OLT receiver `Slide 29: Burst-mode AGC resets 0–1 threshold at start of each burst (Class note: Cuomo also describes OLT-directed ONU TX power leveling)`.
>
> **Available visual assets:** Deck `03` Slide 29 (PDF p. 29, shows exact `7 km`, `3 km`, `1 km` branches and `Automatic Gain Control to adjust 0–1 threshold` callout).

---

### 5.5 Evolution to WDM-PON and Passive Wavelength Routing

- **Study Depth:** `P1` (Architectural comparison TDM-PON vs WDM-PON; passive AWG optical router trade-offs)
- **Source Confidence:** `Speech + Slide` (`L05` lines 215–235; Deck `03` Slides 25, 37, PDF pp. 25, 37)

*(Scope exclusion note, `L05` line 215: Deck `03` Slide 36 [nanosecond guard/preamble bit counts for GPON/EPON/BPON] and Slides 38–42 [Type B/C `1+1` redundant protection, Carrier Ethernet `Q-in-Q/VPLS`, and 2007 country statistics] were explicitly skipped and are `OMITTED`.)*

To eliminate TDM-PON's three operational penalties — shared bit rate ($R/N$), downstream broadcast privacy exposure, and complex upstream burst-mode TDMA scheduling — **WDM-PON (Wavelength Division Multiplexing PON, `03` Slide 37)** replaces time sharing with **wavelength sharing ("multiple colors")** over the exact same physical tree topology:

- **Dedicated wavelength pair per subscriber (`03` Slide 37; `L05` lines 219–228):** The `OLT` assigns each of the $N$ `ONUs` its own exclusive downstream wavelength ($\lambda_1, \lambda_2, \dots, \lambda_N$) and its own exclusive upstream wavelength ($\lambda_{N+1}, \lambda_{N+2}, \dots, \lambda_{2N}$), multiplexed onto the single feeder fiber like a multi-color rainbow. *(Spoken-terminology hygiene note: in `L05`, Prof. Cuomo briefly misspoke calling multi-color transmission `"multimode"` — never write multimode fiber for WDM! Multimode refers to wide-core spatial ray modes causing pulse dispersion at short range, whereas multi-color **WDM** multiplexes multiple wavelengths inside a narrow-core **Single-Mode Fiber, SMF**.)*
- **Replacing the power splitter with a passive wavelength router (`AWG`):** At the remote branching node, a simple fused-glass power splitter would still wastefully broadcast all $N$ colors to every house ($3\log_2 N\text{ dB}$ loss). Instead, WDM-PON installs an **unpowered passive optical wavelength demultiplexer / filter** — labeled **`AWG (1×N)` (Arrayed Waveguide Grating)** / *"Filter as Optical router"* on `03` Slide 37 (explained intuitively by Prof. Cuomo as passive micro-prisms, glass diffraction structures, or micro-mirrors that refract each specific wavelength $\lambda_i$ exclusively onto port $i$ without electricity, `L05` lines 225–233).
- **Resulting architectural gains vs costs:**
  - *Gains:* Creates **virtual Point-to-Point (`P2P`) optical links** over a shared physical feeder trench! Each `ONU` enjoys **100% of its wavelength's bit rate**, **near-P2P long reach** (wavelength routing avoids the $1/N$ power-splitting penalty), **physical downstream privacy** (`ONU 1` receives only $\lambda_1$), and **collision-free continuous upstream transmission** without TDMA arbitration (`ONU 1` transmits continuously on $\lambda_{N+1}$).
  - *Costs (`L05` lines 228–235):* Number of supported `ONUs` is bounded by available WDM wavelengths, requiring **more expensive multi-wavelength `OLT` transceiver arrays, wavelength-specific/tunable `ONU` lasers, higher-precision `AWG` passive optics, and tighter thermal/dispersion fiber tolerances** — explaining why residential FTTH today still predominantly deploys cheaper TDM-PON (`GPON`/`EPON`/`XGS-PON`), reserving WDM-PON for high-value business or next-generation upgrades.

> **SVG brief · WDM-PON Virtual Point-to-Point Architecture via Passive AWG**
>
> Place `Central Office OLT (WDM Modulated Source + WDM Receiver Array)` on the left, a single `Shared Feeder Fiber` carrying rainbow bundle `Down: λ_1..λ_N / Up: λ_{N+1}..λ_{2N}` in the middle, a passive diamond/trapezoid labeled `Passive 1xN AWG (Optical Filter / Wavelength Router — No Power)` at the split point, and `ONU 1` through `ONU N` on the right. Show only `λ_1 (down)` and `λ_{N+1} (up)` routed between the `AWG` and `ONU 1`, and only `λ_N (down)` and `λ_{2N} (up)` routed to `ONU N`, adding a bottom banner `Logical P2P over shared feeder trench: no upstream TDMA collisions, no downstream broadcast eavesdropping, higher optical component cost`.
>
> **Available visual assets:** Deck `03` Slide 37 (PDF p. 37, `Simple WDM-PON` showing `WDM Modulated Source`, `WDM Receiver`, `1 x N AWG` labeled `Filter as Optical router`, and dedicated `λ_1..λ_N` / `λ_{N+1}..λ_{2N}` drop wavelengths).

---

### 5.6 Part III Practice Checkpoint

Attempt these before checking [Section 8.3](#83-part-iii-solutions).

- **`OPEN-M1-04` (20-minute Written Prompt — `EXAM — FREQUENT`, 6 pts):** *In a TDM Passive Optical Network (e.g., EPON), explain (a) how downstream and upstream coexist on a single feeder fiber and why downstream broadcasting creates a metadata/privacy concern even when payloads are encrypted, (b) why carrier sensing (CSMA) fails in the upstream direction and where collisions occur, (c) how the OLT resolves upstream contention and why its scheduling must be dynamic rather than static, and (d) how unequal OLT–ONU distances affect upstream burst reception (and how WDM-PON changes upstream and downstream operation).*
- **`MCQ-M1-07` (`03` Slide 9 Splitting Loss):** An operator builds a passive optical distribution network serving `32` residential ONTs through a cascade of ideal `1×2` fused-glass passive splitters. Neglecting fiber length attenuation and splice excess loss, what is the optical power splitting loss suffered by the downstream signal reaching each ONT?
  - **(A)** `3 dB`
  - **(B)** `15 dB`
  - **(C)** `32 dB`
  - **(D)** `96 dB`
- **`MCQ-M1-08` (Calibrated directly on `Tests.pdf` Q1 & `L05` lines 173–215):** In the upstream channel of a TDM-PON, why cannot ONUs rely on Ethernet-style carrier sensing (`CSMA`) to avoid frame collisions, and what mechanism prevents those collisions?
  - **(A)** Because the passive optical splitter is directional, each ONU senses its local drop fiber as free even while other ONUs transmit; collisions at the splitter are prevented by centralized dynamic TDMA time-slot scheduling controlled by the OLT.
  - **(B)** Because downstream `1510 nm` light collides with upstream `1510 nm` light inside the home router; collisions are prevented solely by Automatic Gain Control (`AGC`) without time scheduling.
  - **(C)** Because the active curb splitter drops colliding Ethernet frames from its RAM buffer whenever its battery runs low.
  - **(D)** Because each ONU transmits on a distinct WDM wavelength $\lambda_i$ separated by a `POTS` low-pass filter.
- **`MCQ-M1-09` (`L05` EPON Privacy & WDM-PON, `03` Slides 34, 37):** Which security and architectural difference distinguishes **WDM-PON** from **TDM-EPON**?
  - **(A)** TDM-EPON requires active electrical power at the remote splitter, whereas WDM-PON replaces the splitter with a powered Layer-3 IP router.
  - **(B)** In TDM-EPON, every ONU receives all neighbors' downstream frames (exposing cleartext Layer-2 headers and traffic patterns despite payload encryption), whereas WDM-PON uses a passive wavelength router (`AWG`) to deliver only dedicated wavelength $\lambda_i$ to `ONU i`.
  - **(C)** WDM-PON eliminates all optical fibers by transmitting `1310 nm` lasers through unguided air.
  - **(D)** TDM-EPON supports unlimited split ratios (`N > 10,000`) with zero dB splitting loss, whereas WDM-PON is restricted to `56 kbps`.

---

## 6. Part IV: Wireless Links, IEEE 802.11 Wi-Fi, 4G LTE, 5G NR, and Mobility

### 6.1 Wireless Elements, Infrastructure vs Ad-Hoc Modes, MANET, and VANET

- **Study Depth:** `P1` (Infrastructure vs Ad-hoc/MANET/VANET taxonomy & routing security risks) / `P2` (Bidirectional reach constraint; hard vs soft handover)
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L06` lines 1–134; Deck `04` Slides 1–14, PDF pp. 1–14; `Dashboards.pptx` Slides 12–13)

*(Scope rule, `L06` lines 5, 49: Do **not** memorize the historical table of IEEE `802.11b/g/n/ac/ax/af/ah` release years, exact max Mbps numbers, or indoor meter ranges on Deck `04` Slide `7-11` and Slide `7-25` — understand the architectural mechanisms and qualitative range-vs-rate trends.)*

#### Core Wireless Elements and the Bidirectional Reach Constraint (`04` Slides `7-7`–`7-11`; `L06` lines 38–78)

Every infrastructure wireless network combines three building blocks:
1. **Wireless Hosts (`UE`, laptop, smartphone):** Run applications and may be **stationary** (fixed desktop/WLL), **nomadic** (moving between sessions, like a laptop carried from home to university), or **truly mobile** (maintaining live connections at walking or vehicular speed; Deck `04` Slide 4 highlights that IEEE `802.11` Wi-Fi covers indoor/walking domains, whereas `3GPP` cellular `LTE/5G` dominates outdoor vehicular mobility).
2. **Base Station (`802.11` Access Point `AP`, `4G eNodeB`, `5G gNB`):** Sits at the boundary of the wired network (`~80%` of the infrastructure remains wired!), relaying link-layer frames between wireless hosts in its coverage area and the wired backbone while coordinating multiple access over the air.
3. **Wireless Link & Bidirectional Link Budget (`L06` lines 60–75):** Cell coverage radius (`10–30 m` indoor Wi-Fi up to `4–15 km` outdoor cellular macro-cells, `04` Slide `7-11`) is governed by **carrier frequency** ($f \uparrow \implies \text{range} \downarrow$) and **transmit power**. Crucially, wireless communication is **two-way**: a macro tower blasting kilowatts of power is useless if a smartphone's small battery-powered transmitter (`~200 mW`) cannot reach the base station `4–15 km` back upstream!

#### Wireless Network Taxonomy: Infrastructure vs Ad-Hoc (`MANET` / `VANET`) (`04` Slides `7-12`–`7-14`; `Dashboards.pptx` Slides 12–13)

Deck `04` Slide `7-14` classifies wireless networks along two orthogonal axes — **Infrastructure (Base Stations)** vs **No Infrastructure**, and **Single Wireless Hop** vs **Multiple Wireless Hops**:

| Architecture | **Single Wireless Hop** | **Multiple Wireless Hops** |
| :--- | :--- | :--- |
| **With Infrastructure (APs / Base Stations + Wired Core)** | **Standard Wi-Fi (`802.11` BSS) & Cellular (`4G/5G`):** Host talks in 1 radio hop to a Base Station wired to the Internet. Mobility requires **handover** between base stations (*legacy 2G hard handover* briefly broke the link before reattaching; *modern 4G/5G soft/seamless handover* prepares the target cell ahead of time, `L06` lines 82–95). | **Wireless Mesh Networks:** Fixed or rooftop wireless relays forward packets across multiple radio hops until reaching a wired gateway AP connected to the Internet. |
| **No Infrastructure (Ad-Hoc Mode — No Base Stations)** | **Single-hop Ad-Hoc (`Bluetooth` piconets, phone-to-laptop local link):** Nearby devices communicate directly within a single radio range without touching an operator core. | **`MANET` (Mobile Ad-Hoc Network) & `VANET` (Vehicular Ad-Hoc Network):** Autonomous mobile nodes self-organize and **act as routers for one another** across multi-hop wireless chains (`A -> B -> C -> D`) with no fixed infrastructure. |

- **Why `VANETs` and Geographic Routing matter (`Dashboards.pptx` Slide 13; `L06` lines 105–122):** Cars moving along a highway form dynamic `VANETs` to propagate sub-second **collision warnings, emergency braking alerts, and autonomous-driving telemetry** down a platoon of vehicles even where cellular coverage is absent or too slow in round-trip core traversal. Because car topologies change every second, classical IP routing tables fail; `VANETs` often use **geographic (GPS-assisted) routing**, forwarding safety messages strictly toward vehicles located behind an accident zone rather than ahead of it.
- **Cybersecurity Risk of Multi-Hop Ad-Hoc Routing (`Dashboards.pptx` Slide 12; `L06` lines 112–134):** In a `MANET` or `VANET`, **ordinary untrusted user terminals act as intermediate packet routers**. Prof. Cuomo drew a multi-hop chain on `Dashboards.pptx` Slide 12 showing two major security hazards:
  1. **Privacy & Metadata Exposure:** Even with end-to-end payload encryption, intermediate peer nodes inspect routing headers, source/destination identities, GPS coordinates, and traffic rates.
  2. **Malicious Route Manipulation / Poisoning:** A compromised intermediate node or rogue vehicle can drop safety packets (blackhole), divert traffic through an accomplice, or **broadcast fake road-congestion / hazard alerts** to empty a highway lane for the attacker's benefit! Authenticating ephemeral mobile peers without a fixed central authority remains a major cybersecurity challenge.

---

### 6.2 Three Wireless Link Characteristics, Rate Adaptation, and 4G CQI

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L06` lines 135–206; `L07` line 3; Deck `04` Slides `7-16`, `7-17`, `7-37`, PDF pp. 16–17, 37; `Dashboards.pptx` Slides 14–17) + `Historical Exam Calibration` (`secondIntermediateTest.md` Q2)

> **EXAM — FREQUENT · The Three Characteristics of a Wireless Interconnection**
>
> Across `L06` (lines 135–184) and the `L07` opening recap (line 3), Prof. Cuomo stressed that students are frequently asked to identify and explain the **three physical features that make even a simple point-to-point wireless link far harder than a guided wired link**: **(1) decreased signal strength (path loss)**, **(2) interference from other sources**, and **(3) multipath propagation** (including how modern receivers turn multipath from destructive into constructive, tested verbatim in `secondIntermediateTest.md` Q2).
>
> **Source** · `L06` lines 135–184; `L07` line 3; Deck `04` Slide `7-16` (PDF p. 16); `Dashboards.pptx` Slides 14–16.

#### The Three Physical Impairments (`04` Slide `7-16`; `Dashboards.pptx` Slides 14–16)

1. **Decreased Signal Strength (Path Loss / Attenuation, `Dashboards.pptx` Slide 14; `L06` lines 138–149):** Whereas optical fiber and twisted-pair copper are **guided media** trapping energy inside a 1D conduit, radio waves radiate into **unguided 3D free space** and traverse walls, furniture, foliage, and rain. Electromagnetic power disperses geometrically with distance ($P_R \propto d^{-\alpha}$, with path-loss exponent $\alpha \ge 2$ in free space and `3–5` indoors) and drops sharply across obstacles.
2. **Interference from Other Sources (`Dashboards.pptx` Slide 15; `L06` lines 150–163):** Unlicensed bands (such as `2.4 GHz` shared by Wi-Fi, Bluetooth, microwave ovens, and cordless devices) and adjacent cellular cells expose receivers to external radio energy, alongside broadband electromagnetic noise spikes from electric motors and car engines. Prof. Cuomo emphasized the **exact two-part condition for radio interference** (`Dashboards.pptx` Slide 15): two transmissions within spatial reach interfere at a receiver **if and only if they occur at the same time (contemporary transmission) AND occupy the exact same or partially overlapping frequency bands**. Disjoint frequency bands (or disjoint time intervals) do not interfere.
3. **Multipath Propagation (`Dashboards.pptx` Slide 16; `L06` lines 164–184; `secondIntermediateTest.md` Q2):** Because radio waves radiate omnidirectionally, a receiver hears not only the direct **line-of-sight** wave (`path 1`, shortest distance $d_1$), but also **reflected copies** bouncing off walls, ceilings, buildings, cars, and the ground (`path 2` of length $d_2 > d_1$, `path 3` of length $d_3 > d_2$).
   - *Why uncompensated multipath is destructive:* Longer reflection paths take extra propagation time $\Delta t = \Delta d / c$, so delayed, attenuated replicas of bit $k$ arrive smeared on top of the direct pulse (and subsequent bits), causing phase cancellation and inter-symbol self-interference that blurs the received waveform (`Dashboards.pptx` Slide 16).
   - *How modern 4G/5G/Wi-Fi receivers turn multipath **constructive** (`L06` lines 173–184; `secondIntermediateTest.md` Q2):* Every wireless frame begins with a known **preamble (pilot training sequence)**. By correlating the received preamble against the known transmitted sequence, the receiver **estimates the exact arrival delay and attenuation of each propagation path**, then time-shifts (resynchronizes) and phase-aligns the delayed echoes so their energies **sum constructively** rather than cancel! Combined with **MIMO (Multiple-Input Multiple-Output)** antenna arrays and machine-learning channel estimators, multipath diversity actually boosts received SNR and spatial throughput in cluttered indoor/urban environments.

> **SVG brief · The Three Characteristics of a Wireless Link**
>
> Arrange three side-by-side panels matching `Dashboards.pptx` Slides 14–16. Panel 1 (`1. Path Loss`): contrast a guided fiber keeping wave amplitude high against an unguided antenna whose radiated wave decays steeply across distance $d$ and a brick wall. Panel 2 (`2. Interference`): plot power vs frequency $f$ showing `Signal A` and `Signal B` overlapping partially in frequency during simultaneous transmission, shading the shared frequency region in red (`Interference requires simultaneous time + full/partial band overlap`). Panel 3 (`3. Multipath Propagation`): show `TX` and `RX` inside a room with a blue direct ray (`t_1`) and two longer orange wall/floor-reflected rays (`t_2, t_3`), next to a time axis showing smeared overlapping delayed pulses converted via `Known Preamble Delay & Attenuation Estimation + Re-sync` into a single tall constructive sum pulse.
>
> **Available visual assets:** `Dashboards.pptx` Slides 14, 15, and 16 (Prof. Cuomo's three dedicated whiteboard sketches) and Deck `04` Slide `7-16` (PDF p. 16).

#### SNR, BER, Physical-Layer Rate Adaptation, and Cellular CQI (`04` Slides `7-17`, `7-37`; `Dashboards.pptx` Slide 17)

Deck `04` Slides `7-17` and `7-37` plot **Bit Error Rate (`BER`, vertical log axis $10^{-1}$ down to $10^{-7}$)** against **`SNR (dB)` (horizontal axis `10` to `40 dB`)** for three modulation schemes: **`BPSK (1 Mbps)`** on the left, **`QAM16 (4 Mbps)`** in the middle, and **`QAM256 (8 Mbps)`** on the right:

1. **For a fixed modulation:** Increasing transmit power raises $\mathrm{SNR}$ and moves downward along the same curve $\implies$ **lower `BER`**.
2. **Dynamic Rate Adaptation under mobility (`04` Slide `7-37`; `L06` lines 186–206):** Suppose a mobile host requires $\mathrm{BER} \le 10^{-5}$. Near the base station (`SNR = 35 dB`), the link operates on **`QAM256 (8 Mbps)`** for maximum throughput. As the user walks away or behind an obstacle and `SNR` drops to `20 dB`, staying on `QAM256` would shoot `BER` above $10^{-1}$ (total packet loss); the transceiver therefore **dynamically steps down its physical-layer modulation** to **`QAM16 (4 Mbps)`** (and at `10 dB` down to **`BPSK, 1 Mbps`**) to keep `BER` acceptable at a lower bit rate.
3. **Personalized 4G/5G Channel Quality Indicator (`CQI`, `Dashboards.pptx` Slide 17; `L06` lines 196–206):** In 4G LTE and 5G, every smartphone continuously measures pilot SNR/multipath and feeds back a quantized **CQI (Channel Quality Indicator)** (Prof. Cuomo cited a simplified `5-level` quality scale in class) to the base station every few milliseconds. A user standing clear of obstacles near the antenna reports high `CQI_A` and receives dense QAM (`high bit/s`), while a simultaneous user inside an elevator reports low `CQI_B` and receives robust low-order modulation (`low bit/s`).

---

### 6.3 Hidden Terminal Problem, CSMA-CA, RTS-CTS Reservation, and Wi-Fi Scanning

- **Study Depth:** `P1`
- **Source Confidence:** `Slide-anchored (Speech Conflict Noted)` (`L06` lines 207–271; `L07` lines 205–218; Deck `04` Slides `7-18`, `7-26`, `7-28`–`7-32`, PDF pp. 18, 26, 28–32; `Dashboards.pptx` Slide 18)

> **RECURRING ERROR · Writing `CSMA/CD` for Wi-Fi or Misunderstanding Who Hears `RTS` vs `CTS`**
>
> Check two classic student traps documented directly in `L06` and student draft `NET LESSON 6.md` (lines 50, 60):
> 1. **IEEE `802.11` Wi-Fi uses `CSMA/CA` (Collision Avoidance), NEVER `CSMA/CD` (Collision Detection)!** Wired Ethernet (`802.3`) could detect collisions while transmitting; wireless transceivers **cannot** because `(a)` a radio's own loud transmit signal overwhelms any weak incoming signal at its antenna, and `(b)` **hidden terminals** prevent a sender from hearing collisions happening remotely at the Access Point (`04` Slide `7-29`). Once an `802.11` node starts sending a frame, it transmits the **entire frame** without mid-frame abort.
> 2. **In `RTS/CTS`, hidden node `C` does NOT hear `A`'s `RTS`!** By definition of the hidden terminal geometry, `A` and `C` are out of each other's range (blocked by a wall/mountain or distance attenuation). `C` learns to stay silent (and can put its radio to sleep) **only because Access Point `B` sits in range of BOTH `A` and `C` and broadcasts `CTS(A)` carrying the reservation duration!**
>
> **Source** · `L06` lines 207–262; Deck `04` Slides `7-18`, `7-29`–`7-32`; `Dashboards.pptx` Slide 18.

#### The Hidden Terminal Problem (`04` Slide `7-18`; `Dashboards.pptx` Slide 18)

Consider three wireless stations arranged `A <---> B (AP) <---> C`:
- `A` and Access Point `B` hear each other; `C` and Access Point `B` hear each other.
- Because of a **physical obstacle** (mountain/thick wall, left side of Slide `7-18`) or **spatial distance decay** where `A`'s signal falls below noise before reaching `C` (right side of Slide `7-18`), **`A` and `C` cannot hear each other**.
- When `A` is already transmitting a long data frame to `B`, `C` listens to the wireless channel, hears silence ("channel idle"), and starts transmitting to `B` as well — **destroying both frames in a collision at receiver `B`** without either `A` or `C` detecting the collision directly!

#### Baseline IEEE 802.11 CSMA/CA with DIFS, SIFS, and Link-Layer ACKs (`04` Slide `7-30`; `L06` lines 215–240)

Because wireless links suffer high bit-error rates and hidden-terminal collisions that senders cannot detect during transmission, IEEE `802.11` adds explicit **link-layer acknowledgments (`ACK`)** and prioritized inter-frame spacing:

1. **Idle sense (`DIFS`):** Before transmitting, a sender senses the channel. If the medium stays continuously idle for **`DIFS` (Distributed Inter-Frame Space)**, the sender transmits the **entire data frame** immediately.
2. **Channel busy $\to$ Random Backoff:** If the sender senses the channel busy, it chooses a **random backoff counter**, decrements the timer *only while the channel is sensed idle* (freezing the timer whenever another transmission occupies the air), and transmits when its timer reaches zero.
3. **Prioritized Receiver `ACK` after `SIFS` (`SIFS < DIFS`):** Upon receiving an uncorrupted frame (`CRC` OK), the receiver waits only **`SIFS` (Short Inter-Frame Space)** — strictly **shorter than `DIFS`** — and transmits a link-layer **`ACK`**.
   - *Why `SIFS < DIFS` is essential (`L06` lines 224–229):* Any third station waiting to start a new transmission must wait at least `DIFS` of silence; because the receiver replies after the shorter `SIFS`, **the `ACK` seizes the channel before any new contender can interrupt it!**
4. **Missing `ACK` $\to$ Retransmission Backoff (Slide vs Speech Reconciliation):**
   - *Standard & Printed Slide Rule (`04` Slide `7-30` step 2):* **"if no ACK, increase random backoff interval, repeat 2"** (binary exponential backoff doubles the contention window so colliding stations spread out over a wider random interval and lower repeat collision probability).
   - *Classroom Speech Note (`L06` lines 230–233):* While explaining why collided senders shouldn't starve indefinitely behind fresh arrivals, Prof. Cuomo briefly misspoke orally as if a collided node received higher priority; on any exam question, state the **printed Slide `7-30` rule** (*missing `ACK` triggers retransmission using a wider random backoff interval whose countdown freezes whenever the channel goes busy, preserving remaining countdown ticks against newcomers*).

#### Optional `RTS/CTS` Channel Reservation (`04` Slides `7-31`–`7-32`; `L06` lines 241–270)

Baseline `CSMA/CA` still allows two hidden terminals `A` and `C` to collide on **long `DATA` frames** (up to `2,312 bytes`), wasting huge airtime before `A` notices the missing `ACK`. To prevent long data collisions, `802.11` provides the four-way **`RTS / CTS` handshake**:

```text
Node A (Sender)                    Access Point B (Receiver)               Hidden Node C (Cannot hear A!)
      |                                        |                                        |
      |--- RTS(A, duration) ------------------>|   (C does NOT hear A's RTS; short RTSs |
      |                                        |    from A & C could still collide,     |
      |                                        |    wasting very little time!)          |
      |<-- CTS(A, remaining duration) ---------+--- CTS(A, remaining duration) -------->|
      |    (SIFS)                              |                                        | [C hears B's CTS!]
      |                                        |                                        | [DEFER / SLEEP for
      |================ DATA(A) ==============>|                                        |  reserved duration:
      |                                        |                                        |  saves battery!]
      |<--------------- ACK(A) ----------------+--- ACK(A) ---------------------------->|
      |                 (SIFS)                 |                                        v (Channel free again)
```

- **Why short `RTS` collisions are tolerable (`04` Slide `7-31`–`7-32`):** On Slide `7-32`, `RTS(A)` and `RTS(B)` initially suffer a `reservation collision` at the AP. Because `RTS` control frames are tiny (`~20 bytes`), a collided `RTS` wastes microseconds rather than milliseconds; after random backoff, `RTS(A)` succeeds cleanly.
- **Architectural & Energy Trade-Off (`L06` lines 255–270):**
  - *Benefits:* Eliminates costly hidden-terminal collisions on large `DATA` frames **and conserves mobile battery energy**, because non-participating neighbors like `C` read the exact reservation `duration` field inside `CTS(A)` and **power down their radio receivers ("sleep / defer")** until the `DATA + ACK` exchange finishes!
  - *Cost:* Adds two extra control frames (`RTS` + `CTS`) and extra `SIFS` waiting delays, so `802.11` interfaces typically enable `RTS/CTS` only for frames exceeding an `RTS threshold` (not for tiny packets where overhead would exceed collision savings).

> **SVG brief · Hidden Terminal Topology and IEEE 802.11 RTS/CTS Timeline**
>
> On top, draw overlapping coverage ovals for `Node A` and `Node C` that both contain `Access Point B` in their intersection while separated by a central obstacle so `A` and `C` cannot hear each other. Below, draw three vertical downward time axes for `A`, `AP (B)`, and `C`. Show an optional short `RTS(A)` vs `RTS(C)` reservation collision burst at `AP`, followed after backoff by `RTS(A) -> AP`, then after `SIFS` a bidirectional broadcast `AP -> CTS(A, duration)` reaching **both** `A` and `C`; draw a shaded vertical block on `C`'s axis spanning `DATA(A)` and `ACK(A)` labeled `Defer / Radio Sleep (C heard AP's CTS duration)`, while `A` sends thick `DATA(A) -> AP` and receives `AP -> ACK(A)` after `SIFS`.
>
> **Available visual assets:** Local SVG `NETWORK/Assets/NET PIC/net-review-0304-hidden-rts.svg` (accurate, clean light-theme rendering of both the `A–B–C` hidden terminal ovals and the `RTS -> CTS -> DATA -> ACK` timeline with `SIFS` and `C` deferral); `Dashboards.pptx` Slide 18; Deck `04` Slides `7-18` and `7-32` (PDF pp. 18, 32).

#### IEEE 802.11 AP Association: Passive vs Active Scanning (`04` Slide `7-28`; `L07` lines 205–218)

*(Recovered by Prof. Cuomo at the end of `L07` before closing Module 1; note that `04` Slides `7-33`–`7-36` [4-MAC-address frame header & L2 switch self-learning], `7-38` [beacon power-save polling], and `7-39`–`7-40` [Bluetooth] were permanently skipped and are `OMITTED`.)*

Before sending data in infrastructure mode (`BSS`, Basic Service Set), an arriving Wi-Fi host `H1` must discover nearby Access Points (`AP 1`, `AP 2`) and associate with one (`04` Slide `7-28`):

1. **Passive Scanning (3 steps — host listens silently first):**
   - `(1)` Every AP periodically broadcasts **`Beacon` frames** advertising its network name (**`SSID`**) and MAC address; `H1` sweeps channels listening for beacons (`e.g., walking into an unfamiliar airport or café`).
   - `(2)` `H1` selects an AP (typically strongest signal / known policy) and sends **`Association Request`** (`H1 -> selected AP`).
   - `(3)` Selected AP replies with **`Association Response`** (`selected AP -> H1`), followed by authentication (`WPA2/WPA3` / `802.1X`) and `DHCP`.
2. **Active Scanning (4 steps — host probes immediately for faster reconnection):**
   - `(1)` Instead of waiting `~100 ms` per channel for periodic beacons, `H1` actively broadcasts a **`Probe Request`** frame.
   - `(2)` All reachable APs matching the probe reply immediately with **`Probe Response`** frames (`AP 1 -> H1`, `AP 2 -> H1`).
   - `(3)` `H1` sends **`Association Request`** to its chosen AP $\to$ `(4)` AP returns **`Association Response`**.
   - *Classroom use case (`L07` lines 210–217):* Smartphones and laptops use **active scanning** to reconnect almost instantaneously to **already-known preconfigured profiles** such as **home Wi-Fi** or university **`eduroam`** as soon as you walk through the door.

---

### 6.4 Channel Partitioning: TDMA, FDMA, Orthogonal CDMA, and 2D Resource Blocks

- **Study Depth:** `P1` (4G/5G 2D OFDM Time–Frequency Resource Block scheduling every 10 ms; TDMA/FDMA/CDMA comparison & rate scaling) / `P2` (8-chip orthogonal CDMA calculation)
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L07` lines 4–35; Deck `04` Slides `6-19`, `6-20`, `7-21`–`7-23`, `7-51`, PDF pp. 19–23, 51; `Dashboards.pptx` Slide 19)

Whereas Wi-Fi uses **distributed random access (`CSMA/CA`)** — risking collisions under heavy load — wide-area **cellular networks (`2G/3G/4G/5G`)** avoid data-channel collisions upfront via **centralized channel partitioning**, where a network **Resource Manager** (at or near the Base Station) deterministically divides radio resources among active users (`L07` lines 5–25):

1. **TDMA (Time Division Multiple Access, `04` Slide `6-19`):** Divides time into periodic frames of fixed-length **time slots**; each user transmits across the full channel frequency band during its assigned slot(s).
2. **FDMA (Frequency Division Multiple Access, `04` Slide `6-20`):** Divides the frequency spectrum into disjoint **frequency subchannels**; each user transmits continuously inside its assigned subband.
3. **CDMA (Code Division Multiple Access, `04` Slides `7-21`–`7-23`; `L07` lines 11–20 — dominant in 3G / US cellular):** Allows multiple users to transmit at the **exact same time and across the exact same frequency band** by multiplying each user's data bit $d_i \in \{-1, +1\}$ by a unique, faster $M$-chip **orthogonal chipping code** $\mathbf{c} = (c_1, \dots, c_M)$ with $c_m \in \{-1, +1\}$:
   - **Encoding at Sender $k$:** In bit slot $i$, Sender $k$ outputs $M$ chips:
     $$Z_{i,m}^{(k)} = d_i^{(k)} \cdot c_m^{(k)}, \qquad m = 1, \dots, M$$
   - **Additive Wireless Channel (`K` simultaneous senders):** The air sums the synchronous waveforms: $Z_{i,m}^* = \sum_{k=1}^{K} Z_{i,m}^{(k)}$.
   - **Decoding at Receiver 1 (knowing Sender 1's code $\mathbf{c}^{(1)}$):** Computes the normalized inner product:
     $$D_i^{(1)} = \frac{1}{M}\sum_{m=1}^{M} Z_{i,m}^* \, c_m^{(1)} = d_i^{(1)}\underbrace{\frac{1}{M}\sum_{m=1}^{M} \big(c_m^{(1)}\big)^2}_{=\, 1} + \sum_{k \neq 1} d_i^{(k)}\underbrace{\frac{1}{M}\sum_{m=1}^{M} c_m^{(k)} c_m^{(1)}}_{=\, 0 \text{ (orthogonality!)}} = d_i^{(1)}$$

**Worked Classroom Example (Two-Sender 8-Chip CDMA from Deck `04` Slides `7-22`–`7-23`):**
- Let $M = 8$, Sender 1 code $\mathbf{c}^{(1)} = (+1, +1, +1, -1, +1, -1, -1, -1)$, and Sender 2 code $\mathbf{c}^{(2)} = (+1, -1, +1, +1, +1, -1, +1, +1)$.
- Check orthogonality: $\sum_{m=1}^8 c_m^{(1)}c_m^{(2)} = (+1) + (-1) + (+1) + (-1) + (+1) + (+1) + (-1) + (-1) = 0$.
- In `slot 1`, suppose Sender 1 transmits $d_1^{(1)} = -1$ and Sender 2 simultaneously transmits $d_1^{(2)} = +1$:
  - $\mathbf{Z}_1^{(1)} = -1 \cdot \mathbf{c}^{(1)} = (-1, -1, -1, +1, -1, +1, +1, +1)$
  - $\mathbf{Z}_1^{(2)} = +1 \cdot \mathbf{c}^{(2)} = (+1, -1, +1, +1, +1, -1, +1, +1)$
  - Summed channel signal: $\mathbf{Z}_1^* = \mathbf{Z}_1^{(1)} + \mathbf{Z}_1^{(2)} = (0, -2, 0, +2, 0, 0, +2, +2)$.
  - Receiver 1 correlates $\mathbf{Z}_1^*$ with $\mathbf{c}^{(1)}$:
    $$D_1^{(1)} = \frac{0(+1) + (-2)(+1) + 0(+1) + (+2)(-1) + 0(+1) + 0(-1) + (+2)(-1) + (+2)(-1)}{8} = \frac{-2 - 2 - 2 - 2}{8} = \frac{-8}{8} = \mathbf{-1} = d_1^{(1)}.$$
  *(Practice Variant for Tutor Drill: Keep $\mathbf{c}^{(1)}, \mathbf{c}^{(2)}$ unchanged, set $d_0^{(1)} = +1$ and $d_0^{(2)} = -1$, and have the student compute $\mathbf{Z}_0^*$ and verify $D_0^{(1)} = +1$ and $D_0^{(2)} = -1$.)*

#### How 4G LTE and 5G NR Combine Time and Frequency: 2D OFDM Resource Blocks (`04` Slide `7-51`; `Dashboards.pptx` Slide 19; `L07` lines 25–35)

- **Supporting heterogeneous user bit rates dynamically (`L07` lines 25–28):** Because one user streams 4K video while another sends a tiny chat message, static 1-slot/1-band allocation wastes spectrum. A centralized scheduler serves higher bit rates by dynamically assigning **multiple time slots (`TDMA`), multiple frequency subchannels (`FDMA`), or multiple codes (`CDMA`)**.
- **The 4G/5G 2D Time–Frequency Matrix (`OFDM Resource Blocks`, `Dashboards.pptx` Slide 19):** Modern 4G LTE and 5G NR combine **FDMA (orthogonal OFDM subcarriers)** along the vertical frequency axis with **TDMA** along the horizontal time axis, turning the radio channel into a **2D puzzle grid of Resource Blocks (`RB`)**:
  - On Deck `04` Slide `7-51`, an active LTE mobile is allocated two or more **`0.5 ms` time slots across `12` orthogonal subcarriers** (`1 Resource Block`), capable of scaling to hundreds of Mbps per user.
  - As Prof. Cuomo highlighted on `Dashboards.pptx` Slide 19 (`L07` lines 29–35), the Base Station (`eNodeB` / `gNB`) **re-runs dynamic Resource Block assignment every `10 ms` radio frame**, freely packing one user vertically across all frequencies in one slot, another horizontally across one frequency over all slots, and a third in an arbitrary 2D block according to instantaneous queue demand and per-user `CQI`!

> **SVG brief · 4G/5G 2D OFDM Time–Frequency Resource Block Grid**
>
> Draw a 2D matrix with vertical axis `Frequency f (Orthogonal OFDM Subchannels)` and horizontal axis `Time t (repeated every 10 ms LTE radio frame; 0.5 ms slots)`. Label a single grid cell `(1 time slot × 12 subcarriers)` as `Resource Block (RB)`. Color three distinct dynamic allocations inside the same `10 ms` frame matching `Dashboards.pptx` Slide 19: a vertical blue column (`TDMA-like slice for User 1`), a horizontal green row (`FDMA-like slice for User 2`), and a `3×2` red rectangle (`High-rate 2D RB puzzle allocation for User 3, scheduled dynamically by eNodeB/gNB based on demand & CQI`).
>
> **Available visual assets:** `Dashboards.pptx` Slide 19 (Prof. Cuomo's clean 2D `f` vs `t` `10 ms` Resource Block matrix comparing column, row, and 2D block allocations; supersedes student rough dark-mode sketch `NETWORK/Assets/NET PIC/Pasted image 20261026102716.png`) and Deck `04` Slide `7-51` (PDF p. 51).

---

### 6.5 4G LTE Architecture, Control and Data Planes, GTP-U Tunneling, and 5G NR

- **Study Depth:** `P1`
- **Source Confidence:** `Speech + Whiteboard + Slide` (`L07` lines 36–155; Deck `04` Slides `7-42`–`7-56`, PDF pp. 42–56; `Dashboards.pptx` Slide 20) + `Historical Exam Calibration` (`Raccolta Domande` p. 3)

> **CLASS EMPHASIS & HISTORICAL GRADING CALIBRATION · 4G LTE Architecture (`3/5` Partial-Credit Warning)**
>
> In `Raccolta Domande` (p. 3, *"Describe 4G Architecture"*), an exam answer that only listed `BS`, `S-GW`, `P-GW`, `HSS`, and `MME` scored **3 / 5**. To earn **6 / 6** on a 4G LTE architecture prompt, your answer MUST structure all five pillars taught in `L07`:
> 1. **Domain split:** **Radio Access Network (`RAN`)** (`UE` + `eNodeB`) vs **All-IP Enhanced Packet Core (`EPC`)** (all voice and data travel over IP);
> 2. **Identity & Radio resource grid:** `64-bit IMSI` stored on the subscriber's **`SIM` card** + centralized **2D OFDM Time–Frequency Resource Blocks** reassigned every `10 ms` (`0.5 ms × 12` frequencies);
> 3. **Control Plane vs Data Plane separation** (`MME` + `HSS` signaling vs `eNodeB -> S-GW -> P-GW` user packet path);
> 4. **First-hop radio protocol stack** (`PDCP`, `RLC`, `MAC`, `PHY`) vs **Core `GTP-U` over `UDP/IP` tunneling** (explaining *why* tunneling makes handover fast: **only the tunnel endpoint IP changes**);
> 5. **Operational lifecycle:** `5 ms` BS sync association & `light` (`100s ms`) vs `deep` (`5–10 s`) battery sleep modes.
>
> **Source** · `L07` lines 36–155; Deck `04` Slides `7-43`–`7-55`; `Dashboards.pptx` Slide 20; `Raccolta Domande` p. 3.

#### Similarities and Differences vs the Wired Internet (`04` Slide `7-43`)

Like the wired Internet, 4G/5G cellular networks separate edge from core, interconnect globally across carriers (via public Internet and private inter-carrier `IPX` exchange points, `04` Slide `7-55`), run the standard `HTTP / DNS / TCP / UDP / IP / NAT` stack, and separate Control Plane from Data Plane. Four architectural traits set cellular apart: **(1)** a specialized wireless radio link layer (`OFDM` + `PDCP/RLC/MAC`), **(2)** **first-class wide-area mobility**, **(3)** **hardware-backed cryptographic user identity via the `SIM` card** (tied to a legal contract/ID, far stronger than an ephemeral Wi-Fi IP/MAC address, `L07` lines 133–140), and **(4)** an explicit business split between a subscriber's **Home Network** and **Visited Networks** (global roaming authentication and inter-carrier billing settlements).

#### Elements of 4G LTE: RAN vs All-IP EPC and Control vs Data Plane (`04` Slides `7-44`–`7-49`)

```text
          RADIO ACCESS NETWORK (RAN)               |               ALL-IP ENHANCED PACKET CORE (EPC)
                                                   |
CONTROL                                            |        +------------------+          +-------------------+
PLANE                                              |   +--->| MME (Mobility    |<-------->| HSS (Home         |
(Signaling, Auth,        + - - - - - - - - - - - - + - |    | Management Ent.) |          | Subscriber Serv.) |
 Handover, Tunnel Setup) :                         |   |    +--------+---------+          +-------------------+
                         v                         |   v             | (configures GTP tunnels)
DATA      +----------------+     Radio     +---------------+         v            GTP-U Tunnel        +---------------+
PLANE     | UE (64b IMSI   |<=============>|   eNode-B     |<===================>[ S-GW ]<===========>| P-GW (NAT /   |===> Public
(All-IP)  | on SIM card)   |  (OFDM RBs)   | (Base Station)|   (GTP-U/UDP/IP)   (Serving GW)          | Internet GW)  |     Internet
          +----------------+               +---------------+                                          +---------------+
```

1. **Radio Access Network (`RAN`):**
   - **`UE` (User Equipment, `04` Slide `7-44`):** Smartphone, tablet, or cellular modem carrying a **`SIM` (Subscriber Identity Module)** storing a globally unique **`64-bit IMSI` (International Mobile Subscriber Identity)** that encodes both the subscriber's identity and their Home Network carrier.
   - **`eNode-B` (Evolved Node B — Base Station, `04` Slide `7-45`):** Sits at the carrier edge; schedules `OFDM` radio Resource Blocks across its cell, coordinates `UE` authentication with the `MME`, and **actively participates in inter-cell handover** (unlike a standalone home Wi-Fi AP).
2. **All-IP Enhanced Packet Core (`EPC`) — Control Plane:**
   - **`HSS` (Home Subscriber Server, `04` Slide `7-46`):** Master database residing in the subscriber's **Home Network**; stores permanent `IMSI` profiles, cryptographic authentication keys, contracted service tiers/QoS, and current visited-network registration (queried both at home and during international roaming).
   - **`MME` (Mobility Management Entity, `04` Slide `7-48`):** Control-plane brain of the local network; coordinates mutual authentication (`UE <-> Network`) with the `UE`'s Home `HSS`, tracks/pages idle `UE` locations, orchestrates cell-to-cell handovers, and **sets up Data-Plane tunnels** from `eNodeB` through `S-GW` to `P-GW`. *Notice: zero user web/video packets pass through `MME` or `HSS`!*
3. **All-IP Enhanced Packet Core (`EPC`) — Data Plane:**
   - **`S-GW` (Serving Gateway) & `P-GW` (Packet Data Network Gateway, `04` Slide `7-47`):** Lie strictly on the user IP packet path. The **`S-GW`** acts as the local mobility anchor switching tunnels as a `UE` moves across `eNodeBs`, while the **`P-GW`** is the cellular network's **edge gateway router to the public Internet**, providing `NAT`, IP address allocation, and firewalling just like a home/enterprise default gateway (`L07` lines 52–60).

#### First-Hop Radio Stack and Core `GTP-U` IP-in-IP Tunneling (`04` Slides `7-50`–`7-52`; `Dashboards.pptx` Slide 20)

*(Directly resolves the student's question in `NET LESSON 7.md` lines 34–35 on how cellular tunneling works.)*

- **First-hop radio link stack (`UE <-> eNodeB`, `04` Slide `7-50`):** Beneath the user's end-to-end `IP` datagram, the wireless hop runs three specialized LTE link sublayers over `OFDM PHY`:
  1. **`PDCP` (Packet Data Convergence Protocol):** Compresses repetitive IP/TCP/RTP headers over scarce radio spectrum and **encrypts** user payloads over the air;
  2. **`RLC` (Radio Link Control):** Fragments and reassembles IP packets to fit scheduled radio blocks and performs reliable link-layer retransmission (`ARQ`);
  3. **`MAC` (Medium Access Control):** Requests and transmits inside `eNodeB`-assigned `OFDM` time–frequency slots.
- **Packet Core `GTP-U` Tunneling (`eNodeB <-> S-GW <-> P-GW`, `04` Slide `7-52`; `Dashboards.pptx` Slide 20; `L07` lines 82–105):** Suppose a moving `UE` holds active `IP` address `10.54.1.8` while streaming video. Standard core IP routers inside the operator's backbone cannot rewrite global routing tables every few seconds whenever the `UE` crosses from `eNodeB #1` to `eNodeB #2`! Instead, `eNodeB #1` encapsulates the `UE`'s original IP datagram inside the **GPRS Tunneling Protocol (`GTP-U`)** over **`UDP`** and an **outer core `IP` header** addressed to the `S-GW` (which in turn re-tunnels via `GTP-U / UDP / Outer IP` to the `P-GW`):
  ```text
  +---------------------------+------------+-------------+----------------------------------------------+
  | Outer Core IP Header      | UDP Header | GTP-U Hdr   | Original Mobile User IP Packet               |
  | Src: eNodeB_1 -> Dst: SGW |            | (Tunnel ID) | [Inner IP: UE 10.54.1.8 <-> Web Server | TCP]|
  +---------------------------+------------+-------------+----------------------------------------------+
  ```
  - **Why tunneling makes mobility seamless:** Intermediate routers inside the EPC inspect *only* the **Outer IP Header** (`eNodeB_1 -> S-GW`). When the `UE` hands over to `eNodeB_2`, the `UE`'s inner IP address and TCP connection remain completely untouched — the `MME` simply instructs the `S-GW` to **update the outer tunnel endpoint IP address from `eNodeB_1` to `eNodeB_2`**!

> **SVG brief · 4G LTE Control/Data Plane Separation and GTP-U Core Tunneling**
>
> Split the diagram horizontally into `Control Plane (top, dashed red signaling arrows)` and `Data Plane (bottom, solid blue packet path)`, and vertically into `RAN (left: UE with 64-bit IMSI on SIM + eNode-B)` and `All-IP EPC (right)`. Connect `UE <-> eNode-B <-> MME <-> HSS` in the Control Plane, with dashed configuration arrows from `MME` down to `S-GW` and `P-GW`. In the Data Plane, draw `UE <-> eNode-B` labeled `First-Hop Radio Stack: IP / PDCP / RLC / MAC / OFDM PHY`, then draw two cylindrical pipes `eNode-B ===[GTP-U Tunnel 1]===> S-GW ===[GTP-U Tunnel 2]===> P-GW (NAT) ---> Internet`. Add a packet callout beneath Tunnel 1 showing `[Outer IP (eNodeB <-> S-GW) | UDP | GTP-U | Inner User IP Packet]` and note `On handover to a new eNode-B, only the GTP-U tunnel endpoint changes!`.
>
> **Available visual assets:** Local SVG `NETWORK/Assets/NET PIC/net-review-0304-lte-tunnel.svg` (accurate, crisp light-theme diagram matching `04` Slides `7-49` and `7-52` + GTP-U encapsulation bar); `Dashboards.pptx` Slide 20; Deck `04` Slides `7-44`, `7-49`, `7-50`, and `7-52` (PDF pp. 44, 49–50, 52).

#### Base Station Association (`5 ms`), Border Roaming Traps, Sleep Modes, and 5G NR (`04` Slides `7-53`–`7-56`)

- **BS Association & Border Roaming Trap (`04` Slide `7-53`; `L07` lines 106–124):** Every LTE Base Station broadcasts a **primary synchronization signal every `5 ms` on all frequencies**. Upon power-up, a `UE` locks onto a primary sync, reads the secondary sync and broadcast carrier/bandwidth configuration from all audible towers (TIM, Vodafone, foreign carriers), and **autonomously selects a BS** matching its SIM policy (preferring its Home Carrier, or attaching to the strongest permitted roaming partner). *Classroom warning:* Near international borders lacking physical barriers — Prof. Cuomo cited **San Diego / Mexico** and **Greek islands facing non-EU Turkey** — if data roaming is left enabled, the phone automatically locks onto a stronger cross-border foreign `eNodeB` (`5 ms` sync) and incurs heavy non-EU roaming charges before the user crosses any border!
- **Battery Sleep Modes (`04` Slide `7-54`; `L07` lines 125–132):** Continuous `OFDM` listening drains smartphone batteries, so LTE defines two inactivity states:
  1. **Light sleep:** Triggered after **`hundreds of milliseconds`** of inactivity; the `UE` wakes up periodically every few hundred ms to check for downstream paging/packets while keeping its cell association.
  2. **Deep sleep:** Triggered after **`5 – 10 seconds`** of inactivity (`04` Slide `7-54` — *note: Prof. Cuomo briefly said `"milliseconds"` orally while pointing at Slide `7-54`; follow the printed **`5 – 10 secs`** threshold distinguishing deep sleep from `100s of msec` light sleep*); the radio powers down completely, and if the user moves into a new cell while deep sleeping, the `UE` **must re-establish BS association** upon waking up.
- **On to 5G New Radio (`5G NR`, `04` Slide `7-56`; `L07` lines 141–155):** Targets **`10×` higher peak bit rate**, **`10×` lower latency**, and **`100×` higher traffic capacity** over 4G via a non-backward-compatible radio interface (`5G NR`) operating across two frequency ranges: **`FR1` (`450 MHz – 6 GHz`)** and **`FR2` (`24 GHz – 52 GHz`, millimeter wave)**, paired with directional **`MIMO`** multi-antenna arrays (mitigating multipath and steering beams). Because `FR2` millimeter waves cover only **`10 – 100 m` (`pico-cells`)**, full 5G performance requires massive, costly urban densification (renting rooftops, facades, and lamp posts).

---

### 6.6 Mobility Management: Registration, Indirect vs Direct Routing, and Handover

- **Study Depth:** `P1` (Home vs Visited registration; Indirect/Triangle vs Direct routing trade-offs) / `P3` (4G intra-network 7-step handover & AI anticipatory handover — **intuition only** per `L07` line 193)
- **Source Confidence:** `Speech + Slide` (`L07` lines 156–204; Deck `04` Slides `7-62`, `7-64`–`7-69`, `7-71`–`7-75`, PDF pp. 62, 64–69, 71–75)

*(Scope boundaries, `L07` lines 35, 193: Deck `04` Slides `7-58`–`7-61` [router-table scalability intro — note in 1 sentence that advertising billions of mobile `/32` routes globally in BGP does not scale, so mobility is handled at the edge/core anchors] and `7-63` [Wi-Fi lack of global home] were skipped; on Slides `7-74`–`7-75` Prof. Cuomo explicitly required **intuition only**, NOT memorizing the 7 numbered handover messages; and Slides `7-76`–`7-77` [**Mobile IP `RFC 5944`** Home/Foreign Agent ICMP extensions and **TCP congestion-window loss misinterpretation**] were **never taught** and are `OMITTED`.)*

#### Home Network, Visited Network, and Two-Step Roaming Registration (`04` Slides `7-64`–`7-65`)

Consider a subscriber whose contract is with an Italian **Home Network** (`e.g., 128.119/16`, permanent home IP `128.119.40.186`, hardware identity `IMSI`) traveling abroad and powering on their smartphone inside a foreign **Visited Network** (`e.g., 79.129/16` in Hungary):

1. **Step 1 — Local Association:** The mobile associates with a Base Station and the **Visited Mobility Manager (`Visited MME`)**, receiving a local visited/NAT care-of address (`e.g., 10.0.0.99`) while keeping its permanent `IMSI`.
2. **Step 2 — Home HSS Registration (`04` Slide `7-65`; `L07` lines 163–172):** Using the carrier ID inside the `UE`'s `IMSI`, the Visited Mobility Manager contacts the subscriber's **Home `HSS`** across inter-carrier IP links to verify authentication/roaming agreements and **register the mobile's current visited network location** (this exact handshake triggers the familiar *"Welcome to Hungary — roaming rates..."* SMS!).
   - *End state:* The **Visited Mobility Manager** knows the `UE` is locally attached (`10.0.0.99`), and the **Home `HSS` / Home Gateway** knows which Visited Gateway currently serves that subscriber.

#### Routing Datagrams from a Correspondent to a Roaming Mobile: Indirect vs Direct Routing (`04` Slides `7-66`–`7-69`)

Now suppose an external **Correspondent** wants to send packets (or initiate a voice/video session) to the roaming mobile without knowing what country the mobile is currently visiting:

| Criterion | **1. Indirect Routing (`04` Slides `7-66`–`7-67`, Standard 4G Practice)** | **2. Direct Routing (`04` Slides `7-68`–`7-69`)** |
| :--- | :--- | :--- |
| **Forwarding Path** | `(1)` Correspondent sends datagram addressed to the mobile's **permanent Home IP (`128.119.40.186`)** $\to$ `(2)` **Home Gateway** intercepts it, looks up the registered location in `HSS`, and **tunnels** it (`GTP`) to the **Visited Gateway** $\to$ `(3)` Visited Gateway decapsulates and delivers to the mobile (`4a` reply via Home GW, or `4b` directly from Visited GW to Correspondent). | `(1–2)` Correspondent first queries the **Home `HSS` / Home Agent** to obtain the mobile's current **Visited Network care-of address** $\to$ `(3–4)` Correspondent addresses subsequent datagrams **directly to the Visited Gateway**, bypassing the Home Network completely. |
| **Transparency & Ongoing Session Continuity** | **100% transparent to the Correspondent!** The Correspondent requires no special mobility software and sees one unchanged IP (`128.119.40.186`); if the mobile crosses into a *second* visited network (Hungary $\to$ Austria), the new visited network simply updates the Home `HSS` tunnel target and **ongoing `TCP` connections survive seamlessly**. | **Non-transparent to the Correspondent:** Correspondent's stack must explicitly query the Home `HSS` (also **exposing the mobile's current visited location/network** to the correspondent). If the mobile moves to a *second* visited network mid-session, complex anchor/notification updates are needed to alert the Correspondent (`04` Slide `7-69`). |
| **Routing Efficiency (`Triangle Routing` Trap)** | **Suffers `Triangle Routing` inefficiency!** Prof. Cuomo's classroom example (`L07` lines 173–186): you have an Italian SIM and visit **Budapest**; if your mother calls from **Rome**, routing `Rome -> Italy Home GW -> Budapest` is perfectly fine, **but if your friend/girlfriend sitting next to you in Budapest sends traffic to you, packets travel `Budapest -> Italy Home GW -> back to Budapest`** — adding huge round-trip latency and wasted international backbone hops! | **Eliminates Triangle Routing:** Once the initial Home `HSS` lookup finishes, packets between two users in **Budapest** stay directly inside Budapest's local network with minimal latency. |

> **SVG brief · Indirect (Triangle) Routing vs Direct Routing in Cellular Mobility**
>
> Place two side-by-side panels with identical node positions: `Home Network (Italy, 128.119/16: Home GW + Home HSS)` top-left, `Visited Network (e.g. Budapest, 79.129/16: Visited GW + Roaming Mobile NAT IP 10.0.0.99)` top-right, and `Correspondent` bottom-center. In the left panel (`Indirect Routing — Transparent, Used in 4G`), draw `1. Correspondent -> Home GW (dst = Permanent Home IP)`, `2. Home GW ===[Tunnel]===> Visited GW`, `3. Visited GW -> Mobile`, and `4a/4b` return arrows, highlighting the `Budapest -> Italy -> Budapest` detour as `Triangle Routing Inefficiency (but ongoing TCP survives visited-net changes transparently)`. In the right panel (`Direct Routing — Low Latency, Non-Transparent`), draw `1–2. Correspondent <-> Home HSS (lookup visited address)` as thin dashed setup arrows, followed by thick direct data arrows `3. Correspondent -> Visited GW -> 4. Mobile (No triangle delay, but non-transparent & complex if mobile moves again)`.
>
> **Available visual assets:** Local SVG `NETWORK/Assets/NET PIC/net-review-0304-mobility.svg` (clean, accurate two-panel comparison of `Indirect routing` vs `Direct routing`) and Deck `04` Slides `7-66` and `7-68` (PDF pp. 66, 68).

#### Qualitative 4G Intra-Network Handover and AI-Anticipatory Handover (`04` Slides `7-73`–`7-75`; `L07` lines 187–204, `P3` Intuition Only)

When an active LTE user streaming video rides a train from a **Source Base Station (`BS_1`)** into a **Target Base Station (`BS_2`)** inside the same carrier network (`04` Slides `7-74`–`7-75`):
- **Qualitative mechanism (no need to memorize the 7 step numbers, `L07` line 193):** Measuring weakening `BS_1` signal and strengthening `BS_2` signal, `BS_1` coordinates directly with `BS_2` so **`BS_2` pre-allocates radio time–frequency slots** before switching the `UE`. During the brief switchover instant, **`BS_1` stops transmitting over radio and temporarily forwards in-flight buffered packets sideways to `BS_2`** so zero streaming packets drop! Once attached, `BS_2` notifies the **`MME`**, which instructs the **`S-GW` to swing the `GTP-U` tunnel endpoint from `BS_1` to `BS_2`**, after which `BS_1` releases its radio resources.
- **Signaling cost & Anticipatory / AI-Predicted Handover (`L07` lines 194–204):** Notice that every single cell crossing triggers a burst of control messages across `BS_1`, `BS_2`, `MME`, and `S-GW` — very demanding for high-speed vehicles across tiny 5G pico-cells! Modern 5G/6G research uses **trajectory prediction / AI (anticipatory handover)** to pre-reserve target-cell resources and tunnels *before* the user crosses the boundary, cutting handover interruption latency toward zero — at the **trade-off risk of wasted control signaling, reserved radio slots, and energy** whenever the user unexpectedly stops or turns down a different street.

---

### 6.7 Part IV Practice Checkpoint

Attempt these before checking [Section 8.4](#84-part-iv-solutions).

- **`OPEN-M1-05` (20-minute Written Prompt — `EXAM — FREQUENT`, 6 pts):** *Identify and explain the three physical characteristics that distinguish a wireless link from a guided wired link. State the exact conditions under which wireless interference occurs, explain how multipath propagation arises and how modern receivers turn it from destructive into constructive, and describe how a wireless link adapts its physical modulation rate (and CQI reporting in 4G) as SNR varies.*
- **`OPEN-M1-06` (20-minute Written Prompt — `CLASS EMPHASIS` & `3/5` Historical Grading Calibration, 6 pts):** *Describe the 4G LTE network architecture. Address (a) the functional division between the Radio Access Network (RAN) and the All-IP Enhanced Packet Core (EPC), (b) SIM/IMSI identity and how radio resources are scheduled in time and frequency, (c) Control Plane vs Data Plane separation across MME, HSS, S-GW, and P-GW, and (d) the first-hop radio stack and how GTP-U tunneling supports intra-network handover and roaming.*
- **`MCQ-M1-10` (Calibrated directly on `secondIntermediateTest.md` Q2 & `L06` lines 164–184):** Why does multipath propagation occur on a wireless channel, and how can modern wireless receivers exploit it constructively?
  - **(A)** Portions of the electromagnetic wave reflect off objects and the ground, taking paths of different lengths that blur the signal at the receiver; using a known preamble to estimate path delays and attenuations (aided by MIMO) allows the receiver to time-align and combine the copies constructively.
  - **(B)** Multiple subscribers share the same copper binder group at `138 kHz`, allowing the home ATU-R to subtract NEXT via echo cancellation.
  - **(C)** Radio waves travel faster through brick walls than through air, eliminating path loss whenever carrier frequency exceeds `52 GHz`.
  - **(D)** Multipath occurs only when two different Wi-Fi networks use completely disjoint frequency bands at different times of day.
- **`MCQ-M1-11` (`L06` CSMA/CA & RTS/CTS `RECURRING ERROR`, `04` Slides `7-29`–`7-32`):** In an IEEE `802.11` wireless LAN where station `A` and station `C` are hidden terminals with respect to each other while both are within range of Access Point `B`, how does the `RTS/CTS` exchange prevent `C` from colliding with `A`'s long `DATA` frame, and what is its main trade-off?
  - **(A)** `A` uses `CSMA/CD` to abort transmission mid-frame as soon as it hears `C` directly; this adds zero control overhead.
  - **(B)** `A` sends a short `RTS` to `B`, and `B` broadcasts a `CTS` containing the reservation duration that `C` hears, causing `C` to defer (and optionally sleep to save battery), at the cost of extra control-frame overhead and delay.
  - **(C)** `C` hears `A`'s `RTS` directly through the obstacle and switches to a dedicated WDM wavelength $\lambda_C$.
  - **(D)** `DIFS` is set shorter than `SIFS` so `C`'s new data frame always preempts `B`'s link-layer `ACK`.
- **`MCQ-M1-12` (`L07` Indirect vs Direct Mobility Routing, `04` Slides `7-66`–`7-69`):** An Italian cellular subscriber (`Home Network` in Rome) is roaming in Budapest (`Visited Network`) when a colleague also located in Budapest sends IP packets to them. Under **indirect routing**, what happens and why is indirect routing nevertheless widely used?
  - **(A)** Packets travel directly across Budapest via `Bluetooth` without ever contacting Rome, exposing the subscriber's `SIM` secret key to the colleague.
  - **(B)** Packets travel from Budapest to the Home Gateway in Rome and are tunneled back to the Visited Gateway in Budapest (`triangle routing` inefficiency), yet indirect routing keeps mobility completely transparent to the correspondent and preserves ongoing `TCP` connections even if the mobile moves to another visited network.
  - **(C)** Every core BGP router on the global Internet installs a `/32` route update for the subscriber's `IMSI` every `5 ms`.
  - **(D)** Indirect routing eliminates all tunneling in the EPC so `MME` and `HSS` forward video payloads directly.

---

## 7. Reserved Unseen Timed Exam Simulation Pool

> **STRICT TUTOR RULE FOR SECTION 7:** Do **not** quote, paraphrase, or use these prompts during ordinary topic-by-topic explanations. Present them **only** when the student explicitly asks for a **20-minute written exam simulation** (pick one `SIM-OPEN-M1-*` prompt, start the clock, give zero hints until submission, then grade out of **6 points** against [Section 8.5](#85-reserved-simulation-pool-solutions)) or a **15-minute / 10-MCQ Moodle quiz simulation** (present `SIM-MCQ-M1-01` through `SIM-MCQ-M1-10` together without commentary and defer all feedback until the student submits all ten answers).

### 7.1 Unseen 20-Minute Written Open Questions (6 Points Each)

- **`SIM-OPEN-M1-01` (Cross-Medium Shared-Channel Access Synthesis):** *In both the upstream channel of a TDM Passive Optical Network (PON) and an IEEE 802.11 wireless LAN with hidden terminals, stations sharing a communication medium cannot reliably prevent collisions through simple carrier sensing alone. (a) Explain the distinct physical reason why carrier sensing fails in each of the two systems and identify where the collision actually occurs. (b) Contrast how TDM-PON and IEEE 802.11 (with CSMA/CA and RTS/CTS) resolve this problem, stating the operational and energy trade-offs of each approach. (c) Briefly explain how 4G/5G cellular networks avoid random-access data collisions altogether.*
- **`SIM-OPEN-M1-02` (Fixed Broadband Evolution from Copper to All-Optical):** *Trace the technical evolution of fixed broadband access from FTTE (ADSL) to FTTC (VDSL2) and finally to FTTH (TDM-PON and WDM-PON). Using Shannon's capacity law, copper attenuation, and binder-group crosstalk, explain why VDSL2 required shortening the copper loop and introducing ITU-T G.993.5 Vectoring, state which active and passive devices move or disappear at the cabinet and inside the customer's home when migrating to FTTH, and compare TDM-PON against WDM-PON.*
- **`SIM-OPEN-M1-03` (Wireless Architectures, Security, and Cellular Mobility):** *Compare infrastructure cellular networks (4G LTE / 5G) against infrastructureless multi-hop ad-hoc networks (MANET / VANET) and Wi-Fi. Explain (a) why multi-hop ad-hoc routing introduces severe privacy and malicious-routing risks even in vehicular networks, (b) how 4G/5G separates Control Plane from Data Plane and uses SIM/IMSI identity plus GTP-U tunneling to support seamless mobility, and (c) the trade-off between Indirect Routing and Direct Routing when a correspondent communicates with a roaming mobile user.*
- **`SIM-OPEN-M1-04` (Multi-Carrier Adaptation on Static Copper vs Mobile Radio):** *Both wired xDSL (via DMT) and wireless 4G/5G cellular access (via OFDM Resource Blocks) split wide frequency bands into narrow subcarriers, yet they operate under very different physical channel dynamics. Compare (a) why narrow subcarriers outperform a single wideband carrier on copper, (b) how the Water-Filling algorithm allocates power and bits across $(S/N)^{-1}$ on copper and how often it runs, and (c) how wireless multipath, CQI reporting, physical-layer rate adaptation, and 10 ms 2D time–frequency scheduling adapt to mobile channels.*

### 7.2 Unseen 15-Minute / 10-MCQ Mixed Quiz Simulation

- **`SIM-MCQ-M1-01`:** Following the structural separation of Telecom Italia's business and network domains discussed in Lesson 1, which pairing accurately distinguishes **TIM** from **FiberCop**?
  - **(A)** TIM operates exclusively geostationary satellites, whereas FiberCop manufactures 5G SIM cards.
  - **(B)** TIM focuses on retail access contracts and end-user services, whereas FiberCop owns and operates the wholesale fixed access/metro/core fiber-and-copper infrastructure serving multiple competing operators.
  - **(C)** TIM manages passive optical splitters inside street lamps without customer contracts, whereas FiberCop runs only unlicensed `2.4 GHz` home Wi-Fi routers.
  - **(D)** Both companies are prohibited from operating optical fibers and must use `0–4 kHz` POTS voice switches.
- **`SIM-MCQ-M1-02`:** According to Shannon's capacity formula $C = B\log_2(1 + P_S/P_N)$, why did moving from `V.90` dial-up modems (`56 kbps`) to `ADSL` (`~8–15 Mbps`) yield a massive bit-rate jump over the *same* `1.5 km` copper twisted pair?
  - **(A)** Bypassing the CO voice switch's `4 kHz` filter via POTS splitters expanded usable channel bandwidth $B$ up to `~1.1 MHz`, scaling capacity linearly in $B$ despite higher attenuation at upper frequencies.
  - **(B)** ADSL increased transmit voltage on the `0–4 kHz` voiceband by a factor of `1,000,000` while disabling analog telephone calls.
  - **(C)** Replacing `UTP` copper at the CO with unguided `60 GHz` millimeter-wave antennas eliminated all thermal noise $P_N = 0$.
  - **(D)** Carrier frequency $f$ appears directly as $C = f^2 \cdot B$ in Shannon's theorem, so higher $f$ always guarantees longer reach.
- **`SIM-MCQ-M1-03`:** In an ADSL binder group terminating at a Central Office, User A receives an expanded overlapping downstream signal (`25 – 1104 kHz`) while User B simultaneously transmits an upstream signal (`25 – 138 kHz`). Why can the resulting **NEXT** be cancelled at the Central Office, whereas an inverted scheme could **not** be cancelled at the subscribers' homes?
  - **(A)** Because FEXT only travels from the CO toward the houses and violates energy conservation in the reverse direction.
  - **(B)** Because the Central Office is the single centralized entity simultaneously transmitting User A's downstream waveform and receiving User B's upstream waveform, so its DSP knows the exact interfering signal to subtract, whereas House A and House B are independent premises with no shared knowledge of each other's transmissions.
  - **(C)** Because passive POTS splitters at the CO automatically encrypt frequencies between `25 kHz` and `138 kHz` using `CHAP`.
  - **(D)** Because customer homes lack electrical outlets to power an `ATU-R` modem.
- **`SIM-MCQ-M1-04`:** Standard ADSL DMT divides its `~1.104 MHz` spectrum into `4.3125 kHz` (`~4 kHz`) subchannels. If `25` upstream subchannels could all operate at the theoretical maximum spectral efficiency of `15 bit/s/Hz/channel` (`~4 kHz` per channel, as on Deck `02` Slide 32), what theoretical upstream capacity is obtained, and what happens in practice to a tone suffering extreme narrowband interference whose $(S/N)^{-1}$ rises above water level $K$?
  - **(A)** `14.9 Mbit/s`; that noisy tone receives `100%` of the modem's transmit power budget to force `64-QAM` delivery.
  - **(B)** `1.5 Mbit/s`; that noisy tone receives zero power ($p(f_k) = 0$) and zero bits (it is skipped as an unused tone).
  - **(C)** `56 kbit/s`; all `25` upstream tones shut down whenever a single tone exceeds $K$.
  - **(D)** `100 Mbit/s`; DMT automatically converts into single-carrier `CAP` across the entire `1.1 MHz` band.
- **`SIM-MCQ-M1-05`:** Under **Local Loop Unbundling (LLU)** in copper xDSL networks, what must a competing ISP rent from the incumbent operator, and how does **PPP (`CHAP`)** subsequently authenticate the ISP's subscriber?
  - **(A)** The competitor rents only a WDM wavelength in the transoceanic core, and `PAP` hashes a random challenge so the cleartext password never crosses the link.
  - **(B)** The competitor rents the subscriber's copper local loop plus physical collocation rack space inside the incumbent's Central Office for its `DSLAM`; during PPP authentication, `CHAP` sends a random challenge and verifies the peer's one-way hash response without transmitting the password in cleartext.
  - **(C)** The competitor digs a second copper pair into the apartment, and PPP sets its frame `Address` field to the subscriber's `64-bit IMSI`.
  - **(D)** LLU requires zero equipment at the Central Office because passive optical splitters run `IPCP` autonomously.
- **`SIM-MCQ-M1-06`:** On a single-fiber TDM-PON where `ONU A` lies `7 km` from the `OLT` and `ONU C` lies `1 km` from the `OLT`, which pair of mechanisms respectively enables `(i)` simultaneous bidirectional downstream/upstream transmission on the single fiber and `(ii)` reliable bit decoding at the `OLT` despite burst-to-burst received power differences?
  - **(A)** `(i)` Wavelength Division Duplexing (`WDD`, e.g., `1510/1490 nm` downstream and `1310 nm` upstream); `(ii)` an `OLT` Burst-Mode Receiver with Automatic Gain Control (`AGC`) resetting the `0–1` threshold per burst (alongside OLT-coordinated ONU power control).
  - **(B)** `(i)` `CSMA/CD` collision detection at the splitter; `(ii)` POTS low-pass filtering below `3.4 kHz`.
  - **(C)** `(i)` `GTP-U` over `UDP` tunneling inside the passive glass splitter; `(ii)` static `500 ms` GEO satellite guard times.
  - **(D)** `(i)` VDSL `G.993.5` anti-signal vectoring; `(ii)` `RTS/CTS` broadcasts from the passive splitter.
- **`SIM-MCQ-M1-07`:** Two wireless networks operate within radio range of the same receiver. Under which exact condition do they cause radio **interference** with each other at that receiver?
  - **(A)** Whenever both networks use `IP` packets, regardless of time or carrier frequency.
  - **(B)** Only when they transmit simultaneously in time **and** occupy the exact same or partially overlapping frequency bands.
  - **(C)** Whenever one operates at `900 MHz` in the morning and the other operates at `28 GHz` at midnight.
  - **(D)** Only when both transmitters are connected via guided single-mode optical fibers.
- **`SIM-MCQ-M1-08`:** When a student enters a university building and their smartphone immediately broadcasts an IEEE `802.11` **`Probe Request`** frame to reconnect rapidly to **`eduroam`** without waiting for periodic `AP` beacons, which mechanism is being executed?
  - **(A)** Passive scanning (`Beacon -> Association Request -> Association Response`).
  - **(B)** Active scanning (`Probe Request -> Probe Response -> Association Request -> Association Response`).
  - **(C)** LTE `5 ms` primary synchronization followed by `MME` `GTP-U` tunnel setup.
  - **(D)** Multi-hop `VANET` GPS geographic routing.
- **`SIM-MCQ-M1-09` (Practice Numerical Variant — Orthogonal CDMA):** Two CDMA senders share the same frequency band and `4-chip` slot (`M = 4`) using orthogonal codes $\mathbf{c}^{(1)} = (+1, -1, +1, -1)$ and $\mathbf{c}^{(2)} = (+1, +1, -1, -1)$. In one bit slot, Sender 1 transmits $d^{(1)} = +1$ and Sender 2 simultaneously transmits $d^{(2)} = -1$. What composite chip vector $\mathbf{Z}^* = \mathbf{Z}^{(1)} + \mathbf{Z}^{(2)}$ travels across the additive channel, and what decoded value $D^{(2)} = \frac{1}{4}\sum_{m=1}^4 Z_m^* c_m^{(2)}$ does Receiver 2 recover?
  - **(A)** $\mathbf{Z}^* = (+2, 0, 0, -2)$ and $D^{(2)} = +1$
  - **(B)** $\mathbf{Z}^* = (0, -2, +2, 0)$ and $D^{(2)} = -1$
  - **(C)** $\mathbf{Z}^* = (0, -2, +2, 0)$ and $D^{(2)} = 0$ (collision erases both bits)
  - **(D)** $\mathbf{Z}^* = (+1, +1, +1, +1)$ and $D^{(2)} = -4$
- **`SIM-MCQ-M1-10`:** Which statement correctly describes **4G LTE base-station synchronization, battery sleep modes, and border roaming**?
  - **(A)** Base stations broadcast primary sync signals once every `10 minutes`, and a phone in `deep sleep` (`5–10 s` inactivity) never needs to re-associate even after crossing ten cells.
  - **(B)** Base stations broadcast primary sync signals every `5 ms`; if data roaming is enabled near an unshielded border (e.g., Greece/Turkey or San Diego/Mexico), a UE can automatically associate with a stronger foreign carrier, while `deep sleep` (`5–10 s` inactivity) requires re-association if the UE changed cells while sleeping.
  - **(C)** In 4G LTE, user video packets flow directly through the `MME` and `HSS` while `S-GW` and `P-GW` handle only `SIM` authentication.
  - **(D)** Light sleep activates only after `24 hours` of inactivity and permanently erases the `64-bit IMSI` from the `SIM` card.

---

## 8. Separate Linked Answer Key and Distractor Diagnostics

### 8.1 Part I Solutions

- **`OPEN-M1-01` Model Grading Checklist (6 / 6 pts):**
  1. **Topology & CO Optical Interfaces (`1.5 pts`):** `(a) P2P` runs $N$ dedicated fibers from $N$ separate CO transceivers/lasers to $N$ homes; `(b) Active Curb Switch` runs 1 shared feeder fiber from 1 CO laser to a remote electronic switch branching into $N$ short drop fibers; `(c) PON` runs 1 shared feeder fiber from 1 CO `OLT` laser to a fused-glass passive optical splitter branching to $N$ (`16–64`) `ONUs/ONTs`. *(Distinguish Access PON `OLT` from Transport WDM `OLT` if mentioned.)*
  2. **Civil Trenching vs Field Power & Space (`1.5 pts`):** `(a)` incurs maximum civil digging/duct cost; `(b)` and `(c)` both save feeder trenching, **but `(b)` requires 24/7 electrical power, batteries, cooling, rented/authorized street-cabinet space, and fault/tamper maintenance**, whereas **`(c)` requires zero field electricity, minimal splice-box/lamp-post space, and has no electronics to fail**.
  3. **Downstream Capacity & Privacy (`1.5 pts`):** `(a)` gives dedicated capacity and physical privacy; `(b)` switches frames selectively per destination port; `(c)` broadcasts identical optical signals to all $N$ `ONUs` ($R/N$ shared capacity + mandatory payload encryption, though cleartext L2 headers still leak active device counts and traffic patterns).
  4. **Upstream Medium Access (`1.5 pts`):** `(a)` has dedicated fibers (no collisions); `(b)` buffers simultaneous electrical packets in switch RAM (no optical collisions); `(c)` risks optical collisions at the passive combiner because ONUs cannot hear each other, requiring **centralized dynamic OLT TDMA scheduling** (plus burst-mode `AGC`/power control).
  - *Clean diagram bonus:* Three-panel `(a)/(b)/(c)` schematic matching Deck `03` Slide 16.
- **`MCQ-M1-01` -> Correct: `(B)`.** *Why `(B)` holds:* Deck `01` Slide 6 (`Tests.pdf` Q16) defines the smart edge as performing packet inspection and path selection (e.g., MPLS ingress label imposition) so the homogeneous optical/router core switches packets rapidly without hop-by-hop policy routing. *Why distractors fail:* `(A)` inverts homogeneity/heterogeneity and puts user auth in the core; `(C)` passive splitters belong to PON access, not mesh POP backbones; `(D)` edge/core are packet-switched, and radio RBs live at the RAN base station.
- **`MCQ-M1-02` -> Correct: `(B)`.** *Why `(B)` holds:* Wide contiguous $\Delta f$ in uncongested mmWave bands boosts Shannon capacity $C = B\log_2(1+\mathrm{SNR})$ linearly, while high carrier frequency $f > 24\text{ GHz}$ suffers severe path loss/blockage, shrinking cells to `10–100 m` pico-cells with heavy site-rental/deployment cost (`L02` L110–145; `04` Slide `7-56`). *Why distractors fail:* `(A)` $f$ is not inside $\log_2(1+\mathrm{SNR})$; `(C)` high $f$ penetrates *worse*, not farther; `(D)` 5G is natively All-IP with fiber/wireless backhaul to `gNBs`, not copper to moving phones.
- **`MCQ-M1-03` -> Correct: `(C)`.** *Why `(C)` holds:* Low altitude (`500–2,000 km`) slashes propagation RTT to `20–40 ms` but narrows each satellite's ground cone and causes `90–120 min` orbital motion, requiring thousands of satellites (`5–7 yr` lifespan), continuous satellite handovers, and dynamic inter-satellite routing (`01` Slides 42–45; `Dashboards.pptx` Slide 2). *Why distractors fail:* `(A)` describes GEO (`35,786 km`, 3 satellites, `500+ ms`); `(B)` LEO constellations achieve global including high-latitude coverage; `(D)` LEO uses GHz bands (`Ku/Ka`), not `4 kHz` voiceband.

### 8.2 Part II Solutions

- **`OPEN-M1-02` Model Grading Checklist (`EXAM — FREQUENT`, 6 / 6 pts):**
  1. **Three Crosstalk Conditions & Receiver Rule (`1.5 pts`):** Interference exists at the **receiver** and requires **(1) physical proximity in the same binder group**, **(2) simultaneous transmission in time**, and **(3) overlapping frequency bands**.
  2. **FEXT vs NEXT (`1.5 pts`):** `FEXT` couples between `TX` and `RX` at **opposite ends** (attenuated over full loop distance $d$, relatively mild upstream); `NEXT` couples between `TX` and `RX` on the **same side** (strong unattenuated near-end `TX` drowns weak far-end `RX` attenuated over `1.5 km`).
  3. **FDD vs Echo-Cancelled ADSL (`1.5 pts`):** `FDD` places upstream (`25.875–138 kHz`) and downstream (`138–1104 kHz`) in disjoint bands, breaking condition `(3)` to eliminate `NEXT` at the cost of narrower downstream bandwidth $B$. `Echo-Cancelled ADSL` stretches downstream across `25–1104 kHz` to boost downstream Shannon capacity, causing severe `NEXT` at the CO when CO transmits downstream to User A while receiving upstream (`25–138 kHz`) from User B in the same binder.
  4. **Why CO-Only & Trade-Off (`1.5 pts`):** Only the **Central Office** simultaneously transmits to A and receives from B, so only the CO knows the exact outgoing waveform to subtract electronically (`Echo Cancellation`); separate houses are independent entities and cannot know a neighbor's instant signal. *Trade-off:* higher downstream bit rate vs centralized DSP computation/cost at the CO.
- **`OPEN-M1-03` Model Grading Checklist (`RECURRING ERROR` + `OFFICIAL SAMPLE`, 6 / 6 pts):**
  1. **CAP vs DMT (`1.5 pts`):** Copper attenuation and noise are strongly non-flat across `1.1 MHz`; single-carrier `CAP` is bottlenecked by worst-case notches/rolloff, whereas `DMT` splits the band into `256` narrow `4.3125 kHz` locally flat subchannels (`25` up $\approx 1.5\text{ Mbps}$ max; `249` down $\approx 14.9\text{ Mbps}$ max), adapting QAM per tone and completely skipping dead tones.
  2. **Water-Filling on $(S/N)^{-1}$ (`2 pts`):** Explicitly identify the vertical axis as **inverse SNR** $(S/N)^{-1} = N/S$ (not SNR!). With total water volume = average transmit power budget and flat water surface $K$, low floor = high SNR $\implies$ deep power $p(f_k) = K - (S/N)^{-1}_k$ and dense QAM (`64-QAM`); peak above $K$ = poor SNR $\implies p(f_k) = 0$ and `0 bits` (unused tone). Runs once at startup on static copper.
  3. **FTTC $\to$ FTTB $\to$ FTTH Translation (`2.5 pts`):** Start from `CO [OLT] —Fiber—> Powered Street Cabinet [ONU/VTU-O] —200–300 m Copper—> Home [Splitter + VTU-R VDSL Modem]`. Moving to `FTTB` pushes fiber into the building basement `ONU`, removing street-to-building copper and cabinet DSLAM (`10–50 m` indoor riser copper/Ethernet remains). Moving to `FTTH` brings fiber + passive splitter all the way to an indoor **`ONT`**: **100% of WAN copper, all `ATU/VTU` DSL modems, and all `POTS` splitters vanish**, replaced by `ONT + IP/Wi-Fi Router` (voice runs purely as VoIP).
- **`MCQ-M1-04` -> Correct: `(B)`.** *Why `(B)` holds:* Because the vertical axis is $(S/N)^{-1} = N/S$, a peak above water level $K$ has terrible SNR; water cannot reach it ($p(f_m)=0$), so `0 bits` are loaded (`02` Slides 31, 33). *Why distractors fail:* `(A)` commits the classic axis-inversion `RECURRING ERROR`; `(C)` water-filling never wastes power rescuing dead notches; `(D)` individual DMT tones are QAM carriers, never switched to wideband CAP.
- **`MCQ-M1-05` -> Correct: `(C)`.** *Why `(C)` holds:* `ITU-T G.993.5` Vectoring sends known pilot test signals, collects `VTU-R` distortion feedback to estimate the binder crosstalk matrix, and uses centralized DSP at the synchronized cabinet `DSLAM` to precode/inject cancelling anti-signals (`02` Slides 62–64). *Why distractors fail:* `(A)` describes FTTH PON, not copper vectoring; `(B)` `4 kHz` drops speed back to `56 kbps`; `(D)` independent homes cannot cancel binder crosstalk without shared signal knowledge.
- **`MCQ-M1-06` -> Correct: `(A)`.** *Why `(A)` holds:* Dedicated point-to-point links have only one peer, so PPP uses dummy broadcast address `11111111`, and `CHAP` hashes a random authenticator challenge with the shared secret (`02` Slides 69–74). *Why distractors fail:* `(B)` PPP has no 48-bit MAC header and `PAP` sends cleartext passwords; `(C)` violates the strict `Dead -> Establishment (LCP) -> Authentication -> Network (IPCP)` state machine; `(D)` PPP is a Layer-2 link protocol, not physical crosstalk cancellation or CDMA.

### 8.3 Part III Solutions

- **`OPEN-M1-04` Model Grading Checklist (`EXAM — FREQUENT`, 6 / 6 pts):**
  1. **Single-Fiber WDD & Downstream Broadcast Privacy (`1.5 pts`):** `WDD` separates downstream (`1510 nm` on `03` Slide 22 / `1490 nm` standard) and upstream (`1310 nm`) wavelengths on one fiber. Downstream is point-to-multipoint TDM broadcast: the passive splitter copies every `802.3` Ethernet frame to all `ONUs`, which filter by L2 header. Even with payload encryption, **cleartext L2 headers and timing let an eavesdropping neighbor infer active household/device counts and application traffic patterns**.
  2. **Why Upstream CSMA Fails & Where Collisions Occur (`1.5 pts`):** Upstream is multipoint-to-point on `1310 nm`. Because the fused passive splitter is directional, light from `ONU A` travels only toward the `OLT` and never enters `ONU B`'s drop fiber; even ignoring propagation delay, simultaneous senders sense their drop fibers as **"locally free"** and their bursts **collide optically at the passive splitter** (unlike downstream's single `OLT` sender or an active curb switch's RAM buffers).
  3. **Centralized Dynamic OLT TDMA (`1.5 pts`):** `ONUs` buffer `802.3` frames and transmit strictly inside synchronized time-slot grants assigned remotely by the `OLT` (variable multi-frame bursts). Scheduling **must be dynamic** so idle `ONUs` waste zero bandwidth, heavy uploaders receive larger bursts on demand, and no rogue/greedy `ONU` can monopolize the shared wavelength.
  4. **Unequal Distances (`AGC`) & WDM-PON Evolution (`1.5 pts`):** `ONUs` at `1 km, 3 km, 7 km` produce rapidly varying burst amplitudes at the `OLT` photodiode, handled by **Burst-Mode Reception with `AGC`** resetting the `0–1` threshold per burst (and OLT-directed ONU TX power leveling). **WDM-PON** assigns a dedicated wavelength $\lambda_i$ per `ONU` routed through a passive **`AWG`** optical filter, restoring virtual P2P privacy, full capacity, and collision-free upstream at higher optical hardware cost.
- **`MCQ-M1-07` -> Correct: `(B)`.** *Why `(B)` holds:* $N = 32 = 2^5$ requires $\log_2(32) = 5$ cascaded `1×2` stages; at `3 dB` per halving stage ($10\log_{10} 0.5 \approx -3\text{ dB}$), ideal splitting loss is $3\text{ dB} \times 5 = \mathbf{15\text{ dB}}$ (`03` Slide 9). *Why distractors fail:* `(A)` is a single `1×2` stage; `(C)` confuses $N=32$ with dB; `(D)` multiplies $3 \times 32$ linearly instead of $3\log_2(32)$.
- **`MCQ-M1-08` -> Correct: `(A)`.** *Why `(A)` holds:* Directional isolation across the passive splitter makes every drop fiber appear locally free, so centralized `OLT` dynamic `TDMA` scheduling is mandatory (`03` Slides 24, 27–28, 35; `Tests.pdf` Q1). *Why distractors fail:* `(B)` falls for the classic `Tests.pdf` Q1 trap — downstream and upstream use *different* WDD wavelengths (`1510/1490 nm` vs `1310 nm`), and `AGC` solves power-level thresholding, **not** time collisions; `(C)` a PON splitter is passive glass with no battery or RAM; `(D)` describes WDM-PON + an irrelevant copper POTS filter.
- **`MCQ-M1-09` -> Correct: `(B)`.** *Why `(B)` holds:* TDM-EPON broadcasts all downstream frames to every ONU (exposing L2 metadata/patterns), whereas WDM-PON replaces the power splitter with a passive wavelength-selective `AWG` routing only $\lambda_i$ to `ONU i` (`03` Slides 34, 37). *Why distractors fail:* `(A)` both TDM-PON splitters and WDM-PON AWGs are unpowered passive optics; `(C)` WDM-PON uses guided glass fiber; `(D)` TDM-PON splits cap around `≤ 64` (`~18+ dB` loss), while WDM-PON delivers multi-Gbps per wavelength.

### 8.4 Part IV Solutions

- **`OPEN-M1-05` Model Grading Checklist (`EXAM — FREQUENT`, 6 / 6 pts):**
  1. **Decreased Signal Strength / Path Loss (`1.5 pts`):** Contrast 3D unguided free-space dispersion and wall/obstacle absorption against 1D guided fiber/copper; note higher carrier frequency $f$ decays over shorter distances and reach must hold bidirectionally (`UE <-> BS`).
  2. **Interference & Exact Conditions (`1.5 pts`):** Shared bands (`e.g., 2.4 GHz` Wi-Fi/Bluetooth/appliances, neighboring cells, motor noise); state explicitly that radio interference at a receiver occurs **if and only if transmissions are simultaneous in time AND occupy identical or partially overlapping frequency bands** within spatial reach.
  3. **Multipath Propagation & Constructive Re-Sync (`1.5 pts`):** Direct ray + reflections off ground/walls/cars travel unequal path lengths and arrive with relative time delays, causing destructive self-interference/blurring. Modern receivers correlate a **known frame preamble** to **estimate path delays and attenuations**, resynchronizing/aligning echoes (with `MIMO`) so their energies combine **constructively**.
  4. **SNR–BER Rate Adaptation & 4G CQI (`1.5 pts`):** At fixed modulation, lower SNR raises `BER`; to maintain target `BER` under mobility, transceivers dynamically step modulation down (`QAM256 -> QAM16 -> BPSK`) as SNR drops and up as SNR improves. In 4G/5G, each `UE` continuously reports a personalized **`CQI` (Channel Quality Indicator)** to the base station every few ms for per-user adaptation.
- **`OPEN-M1-06` Model Grading Checklist (`CLASS EMPHASIS`, 6 / 6 pts — avoids the historical `3/5` list-only trap):**
  1. **RAN vs All-IP EPC (`1 pt`):** Partition into **Radio Access Network (`RAN`)** (`UE` + `eNodeB`) and **All-IP Enhanced Packet Core (`EPC`)** carrying both voice and data over IP.
  2. **SIM Identity & 2D OFDM Resource Grid (`1.5 pts`):** `UE` holds a **`64-bit IMSI`** on its **`SIM` card** (contractual home-carrier authentication). Radio spectrum is partitioned centrally into a **2D OFDM Time–Frequency matrix of Resource Blocks** (`0.5 ms` slots × `12` subcarriers) dynamically reassigned every **`10 ms`**.
  3. **Control Plane vs Data Plane Separation (`1.5 pts`):** Control Plane = **`MME`** (auth coordination, paging/location tracking, handover orchestration, tunnel setup) + **`HSS`** (home subscriber database, queried at home and in roaming). Data Plane = **`S-GW`** (local mobility tunnel anchor) + **`P-GW`** (edge router to public Internet providing `NAT`).
  4. **First-Hop Stack & `GTP-U` Tunneling for Mobility (`2 pts`):** Radio hop runs `IP` over **`PDCP`** (header compression + encryption), **`RLC`** (fragmentation + reliable ARQ), **`MAC`**, and **`OFDM PHY`**. Across the EPC (`eNodeB <-> S-GW <-> P-GW`), user IP datagrams are encapsulated inside **`GTP-U / UDP / Outer IP` tunnels** so intra-network handovers simply **update the tunnel endpoint IP** (`BS_1 -> BS_2`, with temporary packet forwarding between BSs) without breaking ongoing TCP sessions; briefly note `5 ms` BS sync and `light` (`100s ms`) vs `deep` (`5–10 s`) sleep modes.
- **`MCQ-M1-10` -> Correct: `(A)`.** *Why `(A)` holds:* Matches `secondIntermediateTest.md` Q2 and `L06` lines 164–184 verbatim — reflections create unequal path lengths and delayed copies, turned constructive via preamble delay/attenuation estimation + resynchronization (`MIMO`). *Why distractors fail:* `(B)` mixes up copper binder `NEXT` with wireless multipath; `(C)` walls *attenuate* radio waves severely, especially above `52 GHz`; `(D)` disjoint bands/times prevent *external interference*, whereas multipath is self-reflection of a *single* transmission.
- **`MCQ-M1-11` -> Correct: `(B)`.** *Why `(B)` holds:* Hidden node `C` cannot hear `A`'s `RTS`, **but hears AP `B`'s broadcast `CTS(duration)`**, deferring and sleeping to save battery while trading off extra control-frame overhead (`04` Slides `7-31`–`7-32`; `L06` L241–270). *Why distractors fail:* `(A)` 802.11 uses `CSMA/CA`, **never** `CSMA/CD`; `(C)` `C` is hidden from `A` and Wi-Fi does not use optical WDM; `(D)` `SIFS < DIFS` is strictly enforced so `ACK` and `CTS` beat new `DIFS` contenders.
- **`MCQ-M1-12` -> Correct: `(B)`.** *Why `(B)` holds:* Matches Prof. Cuomo's **Budapest** classroom example (`L07` L173–186; `04` Slides `7-66`–`7-67`) — routing `Budapest -> Rome Home GW -> Budapest` creates **triangle routing**, accepted in 4G because mobility remains completely transparent to the correspondent and preserves ongoing `TCP` connections across visited networks. *Why distractors fail:* `(A)` confuses indirect routing with local Bluetooth and leaks SIM keys; `(C)` Slide `7-60` explicitly notes global router-table updates do *not* scale to billions of mobiles; `(D)` EPC relies heavily on `GTP-U` tunneling and keeps `MME/HSS` strictly off the user data path.

### 8.5 Reserved Simulation Pool Solutions

- **`SIM-OPEN-M1-01` Grading Rubric (6 / 6 pts):**
  - **(a) Why carrier sensing fails & collision site (`2 pts`):** In **upstream TDM-PON**, fused passive splitters are directional — light from `ONU A` goes only toward the `OLT`, never into `ONU B`'s drop fiber, so every `ONU` senses its drop fiber as *"locally free"* and optical bursts **collide at the passive splitter**. In **802.11 Wi-Fi**, physical obstacles or distance path loss hide `A` and `C` from each other while both reach `AP B` (and radios cannot do `CD` while transmitting), so simultaneous frames **collide at receiver `AP B`**.
  - **(b) Resolution & Trade-Offs (`2.5 pts`):** **PON** uses **centralized dynamic OLT TDMA scheduling** (`ONUs` buffer frames and send variable bursts only inside OLT-granted time windows; zero data collisions and high utilization, trading off continuous OLT–ONU control signaling and burst-mode `AGC` complexity). **Wi-Fi** uses distributed **`CSMA/CA`** (`DIFS`, `SIFS < DIFS` prioritized `ACK`, random backoff) plus optional **`RTS/CTS` reservation** (`AP B`'s broadcast `CTS` silences hidden `C` and lets `C` sleep to save battery, trading off control-frame latency/overhead that is worthwhile only for long frames).
  - **(c) 4G/5G Cellular Avoidance (`1.5 pts`):** Base station (`eNodeB`/`gNB`) runs **centralized channel partitioning** over a **2D OFDM Time–Frequency Resource Block matrix**, dynamically assigning non-overlapping `(0.5 ms slot × 12 subcarriers)` blocks every `10 ms` according to user demand and `CQI`.
- **`SIM-OPEN-M1-02` Grading Rubric (6 / 6 pts):**
  - **FTTE ADSL (`1.5 pts`):** Reuses `1.2–1.5 km` copper via `POTS` splitters (`0–4 kHz` voice; `25–138 kHz` up; `138–1104 kHz` down or `25–1104 kHz` with CO-only `NEXT` echo cancellation) and `256`-tone `DMT` + water-filling (`~8–24 Mbps`).
  - **FTTC VDSL2 + Vectoring (`1.5 pts`):** Shannon $C = B\log_2(1+\mathrm{SNR})$ requires expanding $B$ to `17–30 MHz` (`4,096` tones) for `50–100 Mbps`, but high-frequency copper attenuation forces shortening copper to `200–300 m` by placing a powered `ONU/VTU-O` in the street cabinet, while high-frequency `FEXT` across the cabinet binder requires **`ITU-T G.993.5` Vectoring** (pilot test signals + `VTU-R` feedback + coordinated anti-signal injection).
  - **Migration to FTTH (`1.5 pts`):** Extending fiber into the apartment (`0 m` WAN copper) eliminates the powered street-cabinet `DSLAM/VTU-O`, **removes all `ATU/VTU` DSL modems and all `POTS` splitters**, and installs an indoor optical **`ONT`** + Ethernet IP/Wi-Fi router (voice becomes pure VoIP).
  - **TDM-PON vs WDM-PON (`1.5 pts`):** TDM-PON uses 1 passive power splitter ($3\log_2 N\text{ dB}$ loss), `WDD` (`1510/1490 nm` down broadcast + payload encryption, `1310 nm` up dynamic `TDMA` + burst-mode `AGC`), whereas **WDM-PON** assigns dedicated $\lambda_i$ pairs routed via a passive **`AWG`**, achieving virtual P2P capacity, privacy, and collision-free upstream at higher optical transceiver/filter cost.
- **`SIM-OPEN-M1-03` Grading Rubric (6 / 6 pts):**
  - **(a) MANET/VANET Multi-Hop Security (`2 pts`):** No base stations; mobile user/vehicle terminals forward packets across multiple wireless hops (using GPS geographic routing in `VANETs` for collision warnings). Because untrusted peers act as routers, intermediate nodes observe routing metadata/locations and can drop packets or **inject fake congestion/hazard alerts** to manipulate traffic.
  - **(b) 4G/5G Architecture, Identity & Tunneling (`2 pts`):** `RAN` (`UE` with contractual `64-bit IMSI` on `SIM`, `eNodeB/gNB`) + All-IP Core separating Control Plane (`MME` + `HSS` in 4G; `AMF` + `SMF` in 5G) from Data Plane (`S-GW` + `P-GW` in 4G; `UPF` in 5G); `GTP-U / UDP / Outer IP` tunnels allow handovers to switch only the tunnel endpoint; note Wi-Fi 6 integration as a SIM-authenticated indoor mobile-operator extension.
  - **(c) Indirect vs Direct Roaming Routing (`2 pts`):** Two-step registration (`Visited MME -> Home HSS`). **Indirect routing** routes `Correspondent -> Home GW -> tunnel -> Visited GW -> Mobile` (transparent to correspondent, preserves ongoing `TCP` across visited nets, but suffers **triangle routing** when both endpoints are in the same visited city, e.g., Budapest). **Direct routing** queries `Home HSS` once then sends `Correspondent -> Visited GW` directly (eliminates triangle delay, but non-transparent to correspondent, exposes visited network, and complicates handovers to a new visited network).
- **`SIM-OPEN-M1-04` Grading Rubric (6 / 6 pts):**
  - **(a) Narrow Subcarriers vs Single Carrier (`1.5 pts`):** Wideband copper channels are non-flat with deep interference notches; single-carrier `CAP` must size for worst-case SNR, whereas `DMT` creates `4.3125 kHz` locally flat subcarriers with independent QAM constellations and `0-bit` notch skipping.
  - **(b) Water-Filling on Static Copper (`2 pts`):** Plots **inverse SNR** $(S/N)^{-1} = N/S$ on the vertical axis against frequency; water depth $p(f_k) = \max(0, K - (S/N)^{-1}_k)$ gives clean low-$N/S$ tones high power/bits and leaves peaks above $K$ unused (`0 bits`). Runs **once at startup** because buried copper is time-invariant.
  - **(c) Mobile Wireless Dynamics (`2.5 pts`):** Unguided radio suffers path loss, co-channel interference, and time-varying **multipath** (turned constructive via preamble delay estimation + `MIMO`). Each `UE` reports personalized **`CQI`** every few ms so the base station adapts modulation (`QAM256 <-> QAM16 <-> BPSK` to bound `BER`) and **re-allocates 2D OFDM Time–Frequency Resource Blocks every `10 ms`**.
- **Simulation Quiz Key & Distractor Diagnostics (`SIM-MCQ-M1-01` – `SIM-MCQ-M1-10`):**
  - **`SIM-MCQ-M1-01` -> `(B)`.** TIM = retail access/customers; FiberCop = wholesale fixed infrastructure (`L01` L88–98). `(A)`, `(C)`, `(D)` fabricate false restrictions.
  - **`SIM-MCQ-M1-02` -> `(A)`.** POTS splitters unlock `~1.1 MHz` bandwidth $B$ around the `4 kHz` voice switch (`L03` L78–100). `(B)` logarithmic power gain cannot yield `250×` rate and ADSL preserves POTS; `(C)` copper stays guided copper with $P_N > 0$; `(D)` $f$ does not appear as $f^2 B$ in Shannon's theorem.
  - **`SIM-MCQ-M1-03` -> `(B)`.** Centralized CO transmits A and receives B simultaneously (`L03` L204–220). `(A)` misidentifies `NEXT` as `FEXT`; `(C)` splitters are passive analog filters, not `CHAP` encryptors; `(D)` homes obviously power `ATU-R` modems.
  - **`SIM-MCQ-M1-04` -> `(B)`.** $25 \times 15\text{ bit/s/Hz} \times 4\text{ kHz} = 1{,}500\text{ kbit/s} = 1.5\text{ Mbit/s}$ (`02` Slide 32), and $(S/N)^{-1} > K \implies p(f_k)=0$, `0 bits` (`02` Slides 31, 33). `(A)` gives downstream `14.9 Mbps` and inverts the $(S/N)^{-1}$ axis; `(C)` `56 kbps` is `V.90` and DMT isolates bad tones; `(D)` `100 Mbps` is `VDSL2` and DMT never reverts to `CAP`.
  - **`SIM-MCQ-M1-05` -> `(B)`.** LLU rents the local loop + physical CO collocation space (`01` S13; `L04` L80–88), and `CHAP` uses a 3-way random challenge + one-way hash (`02` S74). `(A)` confuses `PAP` (cleartext!) with `CHAP`; `(C)` LLU avoids digging and PPP `Address` is `11111111`; `(D)` copper LLU needs active CO `DSLAMs`.
  - **`SIM-MCQ-M1-06` -> `(A)`.** `WDD` separates downstream (`1510/1490 nm`) and upstream (`1310 nm`) wavelengths (`03` S22), and `OLT` Burst-Mode `AGC` / power control handles `1 km` vs `7 km` burst amplitude jumps (`03` S29). `(B)`, `(C)`, `(D)` mix Ethernet `CD`/POTS, LTE `GTP-U`/GEO, and copper vectoring/Wi-Fi `RTS/CTS` into passive glass.
  - **`SIM-MCQ-M1-07` -> `(B)`.** Wireless interference requires **simultaneous transmission + full/partial frequency overlap** within range (`Dashboards.pptx` S15; `L06` L150–163). `(A)` protocol layer doesn't cause RF collision across disjoint bands; `(C)` disjoint in both frequency and time; `(D)` guided fibers do not radiate RF interference into wireless receivers.
  - **`SIM-MCQ-M1-08` -> `(B)`.** Broadcasting `Probe Request` for fast reconnection to known networks (`eduroam`, home Wi-Fi) is **active scanning** (`04` Slide `7-28`; `L07` L208–217). `(A)` passive scanning waits silently for AP `Beacons`; `(C)` and `(D)` are cellular and vehicular protocols.
  - **`SIM-MCQ-M1-09` -> `(B)`.** Step-by-step check: $\mathbf{Z}^{(1)} = +1\cdot(+1,-1,+1,-1) = (+1,-1,+1,-1)$; $\mathbf{Z}^{(2)} = -1\cdot(+1,+1,-1,-1) = (-1,-1,+1,+1)$; sum $\mathbf{Z}^* = (0, -2, +2, 0)$. Correlating with $\mathbf{c}^{(2)} = (+1,+1,-1,-1)$ gives $D^{(2)} = \frac{0(+1) + (-2)(+1) + (+2)(-1) + 0(-1)}{4} = \frac{-4}{4} = \mathbf{-1} = d^{(2)}$. `(A)` forgets $d^{(2)} = -1$ flips $\mathbf{c}^{(2)}$; `(C)` ignores orthogonal cancellation; `(D)` forgets normalization by $M=4$ and sign multiplication.
  - **`SIM-MCQ-M1-10` -> `(B)`.** Verified directly on `04` Slides `7-53`–`7-54` and `L07` lines 106–132 (`5 ms` primary sync, border roaming trap, `deep sleep` after `5–10 s` requiring re-association on cell change). `(A)` wrong `10 min` timer and false sleep claim; `(C)` swaps Control Plane (`MME/HSS`) with Data Plane (`S-GW/P-GW`); `(D)` `light sleep` is `100s of ms` and sleep never erases `SIM` `IMSI`.

### 8.6 Audit of Historical Student Exam Collections

When cross-checking crowd-sourced past papers in `Assets/TESTEXAMSECC/` (`Exam_-_questions-1` and `Raccolta Domande`), keep three verified corrections in mind so you never inherit past student mistakes:

1. **Incomplete 4G Architecture outline (`Raccolta Domande` p. 3 — graded `3 / 5`):** Do **not** memorize the short 5-bullet student response in that PDF as a model answer; it lost `2 / 5` points because it omitted the `RAN` vs `All-IP EPC` partition, explicit `Control Plane` vs `Data Plane` separation, `GTP-U` over `UDP/IP` mobility tunneling, `SIM/IMSI` identity, and the `OFDM` time–frequency Resource Block grid (all included in `OPEN-M1-06` above).
2. **PON Upstream Collision Avoidance vs Power Control (`Tests.pdf` Q1):** Past student discussions sometimes blur `TDMA` and `AGC/power control`. Remember the strict causal split: **OLT dynamic `TDMA` scheduling** prevents **simultaneous optical bursts from colliding** at the splitter, whereas **Burst-Mode `AGC` / power control** handles **unequal received burst amplitudes** from `ONUs` at different distances (`1 km` vs `7 km`).
3. **Out-of-Scope Textbook Remainder Topics:** Any generic Kurose & Ross Chapter 7 questions you encounter online about **802.11 4-MAC-address headers**, **Bluetooth `625 µs` frequency hopping**, **Mobile IP (`RFC 5944`) Home/Foreign Agents**, or **TCP congestion-window halving on wireless bit errors** correspond to Deck `04` Slides `7-33`–`7-40` and `7-76`–`7-77`, which Prof. Cuomo **skipped in 2026/27** (`L07` line 35: excluded from both tests and the final exam).

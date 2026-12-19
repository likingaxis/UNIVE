# Network Infrastructures — Module 2: Transport Networks (Master Study Reference & Adaptive AI Tutor Context)

- **Course:** Network Infrastructures (MSc in Cybersecurity, Sapienza University of Rome, A.Y. 2026/27)
- **Module:** Module 2 — Transport Networks (Wide Area & Carrier Infrastructure: Optical Transport / OTN, MPLS, and Inter-Domain Routing / BGP)
- **Lecturer:** Prof. Marco Polverini (with lab sessions led by Pietro; practical container exercises are assessed separately)
- **Covered Lectures:** Lectures `L08`–`L16` (02 November 2026 – 18 December 2026), reconciled across official slide decks (`NI00`–`NI04`, `NI5`), classroom whiteboards (`NI_L1`–`NI_L8`), Prof. Polverini's course textbook draft (`NI_Notebook.pdf`, Chapters 1–3), eight recorded classroom transcripts (`L08`–`L13`, `L15`–`L16`), and historical Sapienza exam/quiz archives.
- **Assessment Scope Anchor:** All material taught through **Friday, 18 December 2026 (`L16`, completing `NI04` Slides 36–38 and covering `NI5` Slides 1–34 with `RFD`/`MRAI` skipped)** defines the complete, lecturer-confirmed syllabus for the **Winter 2027 written exam sessions (`14 Jan 2027` & `17 Feb 2027`)** (`L16` lines 101–103). *(Historical note: the 18 Dec 2026 intermediate Moodle quiz covered `L08`–`L15` through `NI04` Slide 35.)* Untaught tail slides of `NI5` (`Slides 35–56` on detailed route-filtering tables, `IRR`, and `RPKI`/`ROA`) are clearly isolated and tagged as **excluded from Jan/Feb 2027 written exams** (potentially testable from **March 2027 onward** once the complete textbook is published).

---

## 0. Adaptive AI Tutor Instructions, Assessment Rules, and Tagging Conventions

### 0.1 Role and Language Policy for an AI Tutor Using This Document

When this file is loaded as context into an AI assistant (Claude, ChatGPT, Gemini, or any local LLM), act as a **rigorous, Socratic Network Infrastructures tutor** specialized in Prof. Marco Polverini's Module 2 (Transport Networks).

1. **Default to natural technical English at all times.** Teach concepts, pose diagnostic questions, generate clean SVG diagrams on demand, and grade student answers **in English by default** — even if the student opens the conversation in Italian or mixes Italian remarks into a prompt. Switch the teaching language away from English only if the student explicitly asks to switch languages.
2. **Keep Module 2 strictly self-contained.** Do **not** quiz the student on Module 1 (Access Networks with Prof. Francesca Cuomo: copper/xDSL, PON/FTTH access splitters, Wi-Fi `CSMA/CA`, 4G/LTE cellular core), and do **not** require Katharà Docker/FRRouting CLI syntax or Linux container commands. Whenever a Module 2 mechanism touches an undergraduate or lab prerequisite (Ethernet Layer-2 MAC framing vs IP Layer-3 forwarding, OSPF link-state flooding and Dijkstra shortest paths, or `/32` loopback interfaces), rely solely on the self-contained explanations provided inside this document.
3. **Run an active five-step tutoring loop rather than lecturing passively:**
   - **Step 1 — Diagnose first:** Before dumping a multi-screen explanation, ask 1–2 short diagnostic questions to check what the student already sees (for instance: *"In an optical network without wavelength converters, why can a connection from A to C be blocked even when every fiber link still has at least one free wavelength?"*).
   - **Step 2 — Teach from physical problem to mechanism:** Explain *why* a simpler layer fails before introducing the protocol or device that fixes it (electronic TDM clock ceiling $\to$ WDM; $O/E/O$ transponder cost at pass-through nodes $\to$ OADM; 96-wavelength DWDM ceiling $\to$ IP statistical multiplexing; IP destination-based shortest-path rigidity $\to$ MPLS; global topology scale and commercial transit contracts $\to$ BGP).
   - **Step 3 — Render clean SVGs on demand from the `SVG brief` blocks:** Whenever a visual trace helps (or whenever the student asks for a diagram), generate a clean, high-contrast standalone SVG directly from the corresponding inline `> **SVG brief · ...**` block in this document, respecting every arrow direction, port number, label stack order, and color distinction specified in the brief. You may also point the student to the exact file and page listed in `**Available visual assets:**` directly below each brief.
   - **Step 4 — Use a three-step hint ladder during practice:** When the student works on any checkpoint (`OPEN-M2-*`, `MCQ-M2-*`) or simulation item (`SIM-*`), **never reveal the answer key from Section 8 on the first turn**.
     - *Hint 1 (Layer & Plane Orientation):* Point to the exact domain (optical vs electrical), plane (data vs control vs management), or direction (control message vs data packet) involved.
     - *Hint 2 (Mechanism or Constraint):* Name the governing rule (wavelength continuity, per-interface `(In Port, In Label)` lookup, `LOCAL_PREF` before `AS_PATH`, valley-free export block) and ask the student to apply it step by step.
     - *Hint 3 (Worked Elimination / Rubric Skeleton):* Walk through the final elimination or numerical check, then grade the student's response against Section 8.
   - **Step 5 — Protect the unseen simulation pool (`Section 7`):** Keep every `SIM-MCQ-M2-01..10` and `SIM-OPEN-M2-01..04` question strictly unspoiled until the student explicitly asks for a timed mock quiz or mock written exam.

### 0.2 Verified 2026/27 Assessment Format and Exam Rules

All rules below are verified directly from `Assets/SLIDES/SECOND MODULE/NI00 - TNet module introduction.pdf` (printed slides `2/7`–`7/7`, PDF pp. 3–8), `L08` transcript lines 11–63, `L15` transcript lines 9–14, and `L16` transcript lines 1–5, 101–103:

| Assessment Component | Format & Time Limit | Max Score & Validity Rules | Verified Module 2 Scope & Grading Criteria |
| :--- | :--- | :--- | :--- |
| **2nd Intermediate Self-Assessment Quiz** *(Completed Friday, 18 Dec 2026, in person on Moodle)* | **10 multiple-choice questions** (`4` options `a–d`, single best answer, no penalty) in **15 minutes** (`90 seconds` per question). | Up to **`+1.0` bonus point** (combined with Module 1's `+1.0` bonus = up to `+2.0` total bonus points). Bonus points and the 16-pt Katharà homework can be spent **once** in the **Winter session** (`14 Jan 2027` or `17 Feb 2027`, dates subject to Secretariat confirmation). | Covered **only Module 2 topics taught up to `L15` (11 Dec 2026, stopping at `NI04` Slide 35)**; excluded `14 Dec` NAMEX seminar and `18 Dec` (`L16`) material (`L15` lines 11–13). |
| **Final Written Exam — Transport Networks Theory Question** *(Winter: 14 Jan / 17 Feb 2027; Summer/Autumn: 14 Jun / 13 Jul / 16 Sep 2027)* | **1 open-ended written question** with a strict **1-page maximum length** and a recommended **20-minute budget** (40 minutes total are given for the Access + Transport open questions together; managing the 20+20 split is up to the student). | Up to **`6.0` points** (paired with `6.0` points for Module 1 Access theory + `16.0` points Katharà homework or 90-min in-class lab + `4.0` points Katharà lab theory quiz = `32` points base before midterm bonus, enabling `30 cum laude`). | **Winter 2027 (Jan/Feb):** strictly covers **`L08`–`L16` through `NI04` Slide 38 and `NI5` Slide 34** (excluding `RFD`/`MRAI` and `NI5` Slides 35–56). **From March 2027 onward:** untaught `NI5` topics (`IRR`, `RPKI`/`ROA`) may also be asked once the complete notebook is published (`L16` lines 101–103). Tests synthesis, architectural trade-offs, and concise precision. |

**How the AI Tutor Should Grade Open Written Practice (`6-Point` Sapienza Rubric):**
- **6 / 6 (Full marks):** Fits cleanly within ~250–350 words (one handwritten A4 page) + one labeled schematic sketch; covers every requested dimension accurately; distinguishes domains/planes/directions without confusion; includes a concrete numerical or topological trace where asked.
- **4–5 / 6 (Solid pass, minor gaps):** Core mechanism correct, but omits one sub-prompt, blurs a directional arrow (`FDI` vs `BDI`, `PATH` vs `RESV`, BGP `UPDATE` vs IP traffic), or writes vague prose where a concrete lookup table or header layout was expected.
- **2–3 / 6 (Partial / superficial):** Lists acronyms without explaining causal necessity, confuses optical vs electrical processing, or violates the 1-page constraint with unfocused narrative while missing key technical constraints.
- **0–1 / 6 (Insufficient):** Fundamental conceptual inversion (e.g., claiming MPLS encrypts VPN payloads, claiming all-optical OXCs perform native wavelength conversion without electronics, or exporting peer routes to an upstream transit provider).

### 0.3 Study-Depth Priority Tags and Source-Confidence Markers

Every section in this reference carries two explicit metadata tags so neither the student nor an AI tutor ever wastes study effort or invents unverified course expectations:

**Study-Depth Priority Tags:**
- **`[P1 — CORE EXAM TARGET]`**: High-probability material for both the 18 December Moodle quiz and the 6-point written open question. Master every definition, trade-off, directional arrow, and numerical example.
- **`[P2 — SUPPORTING MECHANISM]`**: Tested primarily as MCQ distractors or supporting steps inside a larger 6-point open answer. Understand the functional role and boundary conditions without memorizing secondary implementation trivia.
- **`[P3 — CONTEXT / SLIDE DETAIL]`**: Background examples, real-world network maps (TIM Sparkle, GÉANT, Google B4, GARR), or slide footnotes (`PHP` on `NI03` `43/44`–`44/44`) that sharpen intuition but are low-priority for standalone recall.
- **`[OMITTED / EXCLUDED]`**: Present on a slide or in pre-2026 student exam dumps, but explicitly set aside by Prof. Polverini in class or outside the 11 December 2026 quiz cutoff.

**Source-Confidence Markers:**
- **`[Slide + Transcript + Whiteboard]`**: Triangulated across official 2026/27 slides, verbatim classroom audio transcript, and classroom whiteboard PDFs (plus `NI_Notebook.pdf` for Chapters 1–3).
- **`[Transcript / Board Emphasis — Absent from Slide Deck]`**: Taught in detail on the classroom board and recorded in audio, even though the corresponding `.pdf`/`.pptx` deck has no dedicated slide (most notably **`iBGP`, Route Reflectors, and MPLS BGP-free transit cores** in `L15`).
- **`[Whiteboard + Slide + NI_Notebook Reconstruction — No L14 Audio]`**: Lesson `L14` (Friday, 04 December 2026) has no audio recording in the archive. Its coverage is reconstructed with high precision from Prof. Polverini's 10-page dated whiteboard (`NI_L7-2026-12-04.pdf`), official slides (`NI03` `41/44`–`44/44` and `NI04` Slides `1`–`14`), Prof. Polverini's own written textbook section (`NI_Notebook.pdf` §3.6, pp. 77–81), and his oral recap at the start of `L15` (lines 15–51).
- **`[Official Deck NI5 Slides 35–56 — Untaught as of L16 Cutoff]`**: Present at the tail of `NI5` (`Slides 35–56`: Google 2018 leak & filtering matrix, `IRR`, `RPKI`/`ROA`), but not reached when `L16` ended at 10:15 on 18 December 2026 — **excluded from Jan/Feb 2027 written exams, potentially testable from March 2027 onward** (`L16` lines 101–103).

---

## 1. Consolidated Lecturer Exam Cues, Exclusions, and Historical Trap Resolutions

Every cue below comes directly from Prof. Polverini's classroom statements, official `NI00` sample items, or graded Moodle feedback in the archive.

| Cue ID | Category | Topic | Verified Lecturer Statement / Primary Evidence | Concrete Exam Action |
| :--- | :--- | :--- | :--- | :--- |
| **`CUE-M2-01`** | `OFFICIAL SAMPLE (MCQ)` | All-optical network capabilities | `NI00` slide `3/7` (PDF p. 4) & `L08` lines 21–22: *"In an all-optical network, which function is not available? (a) wavelength conversion; (b) adding/dropping client signals; (c) wavelength multiplexing; (d) 1R regeneration."* | Select **`(a) wavelength conversion`**. In the course model, changing $\lambda$ requires `O/E/O` conversion via a transponder (`L09` lines 218–220, `L10` lines 33, 105–109), whereas WDM mux/demux, optical add/drop (`OADM`), and `1R` optical amplification operate purely in the optical domain. |
| **`CUE-M2-02`** | `OFFICIAL SAMPLE (OPEN)` | 1st- vs 2nd-generation optical networks | `NI00` slide `4/7` (PDF p. 5) & `L08` lines 21–22: *"What are the main differences between first- and second-generation optical networks? Address multiplexing, electronics, fiber types, light sources, and amplification."* | Structure a 1-page answer around all **5 mandatory pillars**: (1) TDM vs WDM; (2) per-hop `O/E/O` electronic switching vs optical pass-through/wavelength routing (`OADM`/`OXC`) with edge/regeneration electronics; (3) Multimode (`MMF`) vs thin-core Single-Mode (`SMF`); (4) wide-spectrum `LED`/`MLM` ($1.3\ \mu\text{m}$) vs narrow-spectrum `SLM` laser ($1.55\ \mu\text{m}$); (5) frequent electronic `3R` regenerators vs optical `1R` amplifiers. |
| **`CUE-M2-03`** | `EXAM CUTOFF` | Winter 2027 written exam boundary (and historical 18 Dec quiz cutoff) | `L15` lines 10–14 set the 18 Dec quiz cutoff at `NI04` Slide 35. Then **`L16` (18 Dec 2026) completed `NI04` Slides 36–38 and taught `NI5` Slides 1–34**, and Polverini explicitly stated (`L16` lines 101–103): **Jan/Feb 2027 exams cover ONLY topics taught in class**; untaught `NI5` slides (`35–56`) become testable only **from March 2027 onward** once the full notebook is published. | For **Jan/Feb 2027**, master `L08`–`L16` through `NI04` Slide 38 and `NI5` Slide 34 (including `AS_PATH` prepending, `MED`, RFC 4272 vulnerabilities, TCP/IP & Route Manipulation attacks, `TCP-AO`, `GTSM`, and Route Leaks). Treat `NI5` Slides 35–56 (`IRR`, `RPKI`/`ROA`) as **March+ extensions**. |
| **`CUE-M2-04`** | `LIMIT / EXCLUDED` | Alternative OADM internal designs | `L10` lines 73, 79 on `NI02` slide `18/41` (PDF p. 19): *"Let's forget about these others [(b), (c), (d)]. For us, we are interested only on this [(a)]... for us, it's fine to see only one."* | Study **only** OADM architecture `(a)` (WDM Demux $\to$ optical pass-through + local Drop/Add $\to$ WDM Mux) and its 4-port logical abstraction. Skip band-drop `(b)`, serial single-$\lambda$ taps `(c)`, and 4-$\lambda$ tap `(d)`. |
| **`CUE-M2-05`** | `DEFERRED -> TAUGHT` | `OPU` adaptation/grooming & `NI02` overhead table | `L11` skipped `OPU` details at line 129 and deferred `NI02` slide `41/41` at line 243 — **both were taught in full at the start of `L12`** (lines 7–21 for `OPU1/2/4` grooming; lines 57–89 for `OSC` vs `Pilot Tone` vs `Rate-Preserving` overhead). | Do **not** treat `OPU` or the `NI02` `41/41` overhead table as omitted! Both are **`P1`** exam targets (historical written exams repeatedly ask *"OTN overhead information"* and *"Type of overhead in the optical domain"*). |
| **`CUE-M2-06`** | `GRADED KEY FIX` | Cross-subnetwork `FDI` propagation | Historical student compilation `Tests.pdf` Q13 (p. 9) wrongly lists `(b) Only OTS-FDI`. Official Moodle graded feedback in `test-optical-network-2023.pdf` p. 9 proves `(a)`/`(b)` wrong and states: **`"The correct answer is: only ODU-FDI are propagated from A to B"`**. | Between two all-optical subnetworks `A` and `B` joined via an `O/E/O` stage in an OXC (`NI02` `39/41`, Node `E`), optical defect indications (`OTS-BDI`, `OMS-FDI`, `OCh-FDI`) terminate at the subnetwork boundary; **only electronic `ODU-FDI`** crosses into subnetwork `B`. |
| **`CUE-M2-07`** | `LIMIT / EXCLUDED` | Segment Routing (`SRv6`) | `L12` lines 178–179 & 223–225 on `NI03` slide `9/44` (PDF p. 10): Polverini notes `SRv6` replaces MPLS in next-generation backbones and explicitly advertises it as a **second-semester course topic**, not developed in Module 2. | Know only the one-sentence architectural context (`SRv6` collapses the MPLS layer into IPv6). **Ignore** all 2022–2023 past-exam questions on `MyLocalSID`, `Binding SID`, `Segment Lists`, and `SR Policy Database` (`test-optical-network-2023.pdf` pp. 4, 8; `Raccolta Domande` p. 4). |
| **`CUE-M2-08`** | `LIMIT / EXCLUDED` | MPLS `TC` field & QoS scheduling | `L12` line 241 (`"TC, okay, we don't use it, I mean in this course"`) and `L13` lines 178, 236 (`"out of topic for this subject"`, `"we don't touch any further"`). | Know that the 32-bit MPLS shim header contains a **3-bit `TC` (Traffic Class)** field used to signal differentiated QoS treatment, and stop there — no DiffServ/queue-scheduling bit encodings are tested. |
| **`CUE-M2-09`** | `SCOPE BOUNDARY` | Practical VPN/CLI config vs L3VPN theory | `L13` lines 33–35, 238–239, 258–266 & `L08` lines 41–55: Practical Linux/Docker/FRR CLI commands and Layer-4/IPSec tunnels taught by Pietro belong to the **Katharà homework (16 pts) and Katharà lab quiz (4 pts)**. | For Module 2 theory, master the **three-move BGP/MPLS Layer-3 VPN architecture** (`PE` `/32` loopbacks in IGP, `MP-BGP` route distribution, 2-label MPLS stack, and per-customer `VRF` tables) — no router CLI syntax is asked in the Module 2 open exam or quiz. |
| **`CUE-M2-10`** | `DEFERRED -> TAUGHT (NO AUDIO)` | MPLS Protection & Fast Reroute (`FRR`) | Deferred at the end of `L13` (line 360: *"we will see it on Friday"*), then **taught in full in `L14` (04 Dec 2026)** as documented by `NI_L7-2026-12-04.pdf` pp. 2–3, `NI03` `41/44`–`44/44`, and `NI_Notebook.pdf` §3.6 (pp. 77–81). | **In scope (`P1`)!** Master slow OSPF recovery vs `< 50 ms` target, `BFD` fast detection, **Local Link Protection** (bypass tunnel via 2-label push at PLR) vs **End-to-End Path Protection** (disjoint backup LSP from ingress LER), and the whiteboard Pros/Cons matrix. Note `PHP` appears only as a slide footnote on `NI03` `43/44`–`44/44` (`P3`). |
| **`CUE-M2-11`** | `BOARD-ONLY P1` | `iBGP`, Route Reflectors & MPLS BGP-free core | `L15` lines 231–293 & whiteboard `NI_L8-2026-12-11.pdf` pp. 6–8: Polverini spent a full board segment deriving **why transit ASes need `iBGP`**, why `AS_PATH` and `NEXT_HOP` stay unchanged across `iBGP`, how IGP resolves `NEXT_HOP`, why full-mesh `iBGP` scales as $O(N^2)$, and how **Route Reflectors** ($O(N)$ control-plane proxy, Nokia SR OS VM remark) or **MPLS border-to-border LSPs** solve it. | Do **not** rely solely on `NI04.pptx` (which has zero slides on `iBGP` or Route Reflectors!). Study Section `6.3` alongside `NI_L8-2026-12-11.pdf` pp. 6–8 — this board derivation connects OSPF, MPLS, and BGP into a single synthesis topic. |
| **`CUE-M2-12`** | `DIRECTIONAL TRAP` | Three easy-to-invert arrow pairs | Minor oral slips appear in `L12` lines 51–53 (`FDI`/`BDI`) and `L13` lines 161–170 (`PATH`/`RESV`), and `L15` lines 355–361 explicitly warns about the BGP route-vs-traffic "contradiction". | Lock in standard directions: (1) **`FDI`** goes **downstream/forward** with data; **`BDI`** goes **upstream/backward** against data (`NI02` `39/41`). (2) RSVP **`PATH`** goes **downstream** (`Ingress -> Egress`); **`RESV`** goes **upstream** (`Egress -> Ingress`, `NI03` `22/44`–`24/44`). (3) **Inbound BGP `UPDATE`s** steer **outbound IP traffic**; **outbound BGP `UPDATE`s** influence **inbound IP traffic** (`NI04` Slide 34). |
| **`CUE-M2-13`** | `LEGACY DUMP WARNING` | Old 2020–2023 archive topics | `Assets/TESTEXAMSECC/` contains legacy items on `IPSec` (`AH`, `ESP`, `SPD`, `SAD`), `ssh -NL` port forwarding, `IPv6` address compression & Path MTU Discovery, and `SRv6`. | **Skip all four** for 2026/27 Module 2 theory. None of them belongs to the 2026/27 Transport Networks lectures (`L08`–`L16`). |
| **`CUE-M2-14`** | `LIMIT / EXCLUDED` | `RFD` / `MRAI` timer attacks (`NI5` Slide 24) | `L16` line 245 on `NI5` Slide 24: after explaining **`MED` (Multi-Exit Discriminator)** manipulation in detail (lines 235–245), Polverini explicitly skipped Route Flap Damping (`RFD`) and `MRAI` timer attacks (*"I would skip this other one"*). | For Protocol Manipulation Attacks, master **`MED`** (lower value = preferred, tie-breaker after `LOCAL_PREF` and `AS_PATH`, vulnerable due to lack of message integrity). Skip `RFD`/`MRAI` timer mechanics for Jan/Feb 2027. |
| **`CUE-M2-15`** | `EXAM CUTOFF (WINTER vs MARCH+)` | Detailed Filtering, `IRR` & `RPKI`/`ROA` (`NI5` Slides 35–56) | `L16` ended at 10:15 right after defining **Route Leaks** (`NI5` Slide 34 + 3-AS board example, lines 287–299). `IRR` and `RPKI`/`ROA` were mentioned only in the 5-family overview (`L16` lines 251–254); Slides 35–56 were not covered. | For **Jan/Feb 2027**, know only the 1-line overview role of `IRR` (filter automation) and `RPKI` (origin hijack prevention) from Slide 26. Study Slides 35–56 (§6.6.4) **only if taking the written exam from March 2027 onward**. |

---

## 2. Table of Contents, Architectural Spine, and Syllabus Reconciliation Map

### 2.1 Linked Table of Contents

- [0. Adaptive AI Tutor Instructions, Assessment Rules, and Tagging Conventions](#0-adaptive-ai-tutor-instructions-assessment-rules-and-tagging-conventions)
- [1. Consolidated Lecturer Exam Cues, Exclusions, and Historical Trap Resolutions](#1-consolidated-lecturer-exam-cues-exclusions-and-historical-trap-resolutions)
- [2. Table of Contents, Architectural Spine, and Syllabus Reconciliation Map](#2-table-of-contents-architectural-spine-and-syllabus-reconciliation-map)
- [3. Part I — Transport Network Foundations (`L08`, `NI00`, `NI01`)](#3-part-i--transport-network-foundations-l08-ni00-ni01)
  - [3.1 Role, Geographical Scale, and Recursive Customer–Provider Relationships](#31-role-geographical-scale-and-recursive-customerprovider-relationships)
  - [3.2 Tributary Flows, Traffic Aggregation, and the 1,000-User FTTH Sizing Example](#32-tributary-flows-traffic-aggregation-and-the-1000-user-ftth-sizing-example)
  - [3.3 Access Topologies vs Transport Mesh and the Role of Routing](#33-access-topologies-vs-transport-mesh-and-the-role-of-routing)
  - [3.4 Logical Links vs Shared Physical Underlay: The Rome-to-Milan `traceroute` Analysis](#34-logical-links-vs-shared-physical-underlay-the-rome-to-milan-traceroute-analysis)
  - [3.5 Part I Practice Checkpoint (`OPEN-M2-01..02`, `MCQ-M2-01..04`)](#35-part-i-practice-checkpoint-open-m2-0102-mcq-m2-0104)
- [4. Part II — Optical Transport Networks and OTN Control & Management (`L09`–`L12a`, `NI02`)](#4-part-ii--optical-transport-networks-and-otn-control--management-l09l12a-ni02)
  - [4.1 Connection-Oriented Lightpaths, Service Transparency, and Lifecycle](#41-connection-oriented-lightpaths-service-transparency-and-lifecycle)
  - [4.2 Optical Spectrum, Attenuation Windows, and WDM vs TDM](#42-optical-spectrum-attenuation-windows-and-wdm-vs-tdm)
  - [4.3 Electrical vs Optical Domains, 1st- vs 2nd-Generation Networks, and Wavelength Blocking](#43-electrical-vs-optical-domains-1st--vs-2nd-generation-networks-and-wavelength-blocking)
  - [4.4 Optical Network Devices: OLT, OADM (`16 -> 10` Transponder Saving), OXC, and Muxponder Grooming](#44-optical-network-devices-olt-oadm-16---10-transponder-saving-oxc-and-muxponder-grooming)
  - [4.5 All-Optical Subnetworks, Signal Impairments, `1R/2R/3R` Regeneration, and 4-Stage Evolution](#45-all-optical-subnetworks-signal-impairments-1r2r3r-regeneration-and-4-stage-evolution)
  - [4.6 Control & Management Planes, OTN Layered Stack, `129-Alarm` Suppression (`FDI`/`BDI`), and Optical Overhead](#46-control--management-planes-otn-layered-stack-129-alarm-suppression-fdibdi-and-optical-overhead)
  - [4.7 Part II Practice Checkpoint (`OPEN-M2-03..06`, `MCQ-M2-05..12`)](#47-part-ii-practice-checkpoint-open-m2-0306-mcq-m2-0512)
- [5. Part III — Multiprotocol Label Switching (MPLS), L3VPN, Traffic Engineering, and Fast Reroute (`L12b`–`L14a`, `NI03`)](#5-part-iii--multiprotocol-label-switching-mpls-l3vpn-traffic-engineering-and-fast-reroute-l12bl14a-ni03)
  - [5.1 Why Packet Backbones Sit Above Optical Networks and Four Limitations of Pure IP](#51-why-packet-backbones-sit-above-optical-networks-and-four-limitations-of-pure-ip)
  - [5.2 Connection-Oriented Packet Networks, IP/MPLS Node Architecture, and the 32-Bit Shim Header](#52-connection-oriented-packet-networks-ipmpls-node-architecture-and-the-32-bit-shim-header)
  - [5.3 MPLS Data Plane: `FEC`, `LER`/`LSR`, `PUSH`/`SWAP`/`POP`, `LFIB` vs `FIB`, and Label Stacking](#53-mpls-data-plane-fec-lerlsr-pushswappop-lfib-vs-fib-and-label-stacking)
  - [5.4 MPLS Control Plane: `LDP`, `RSVP-TE` (`PATH`/`RESV` Soft-State Signaling), and `PCE`](#54-mpls-control-plane-ldp-rsvp-te-pathresv-soft-state-signaling-and-pce)
  - [5.5 MPLS Service 1: BGP/MPLS Layer-3 Virtual Private Networks ("Checkmate in Three Moves" + `VRF`)](#55-mpls-service-1-bgpmpls-layer-3-virtual-private-networks-checkmate-in-three-moves--vrf)
  - [5.6 MPLS Service 2: Traffic Engineering and the `1.5 Mbps` Bottleneck Walkthrough](#56-mpls-service-2-traffic-engineering-and-the-15-mbps-bottleneck-walkthrough)
  - [5.7 MPLS Service 3: Protection & Fast Reroute (`BFD`, Link Protection vs Path Protection)](#57-mpls-service-3-protection--fast-reroute-bfd-link-protection-vs-path-protection)
  - [5.8 Part III Practice Checkpoint (`OPEN-M2-07..10`, `MCQ-M2-13..20`)](#58-part-iii-practice-checkpoint-open-m2-0710-mcq-m2-1320)
- [6. Part IV — Inter-Domain Routing, BGP Traffic Engineering, and BGP Routing Security (`L14b`–`L16`, `NI04`, `NI5`)](#6-part-iv--inter-domain-routing-bgp-traffic-engineering-and-bgp-routing-security-l14bl16-ni04-ni5)
  - [6.1 Routing Taxonomy, Link-State vs Vectoring, and Why IGPs Fail Between Autonomous Systems](#61-routing-taxonomy-link-state-vs-vectoring-and-why-igps-fail-between-autonomous-systems)
  - [6.2 Autonomous Systems, `eBGP` Operations over `TCP/179`, Messages, and `AS_PATH`/`NEXT_HOP` Propagation](#62-autonomous-systems-ebgp-operations-over-tcp179-messages-and-as_pathnext_hop-propagation)
  - [6.3 Crossing a Transit AS: `iBGP` Full Mesh, IGP Next-Hop Resolution, Route Reflectors, and MPLS Cores](#63-crossing-a-transit-as-ibgp-full-mesh-igp-next-hop-resolution-route-reflectors-and-mpls-cores)
  - [6.4 Commercial Relationships (`Transit` vs `Peering`), Valley-Free Import/Export Filters, and Asymmetry](#64-commercial-relationships-transit-vs-peering-valley-free-importexport-filters-and-asymmetry)
  - [6.5 Inter-Domain Traffic Engineering (`LOCAL_PREF`, `AS_PATH` Prepending, and `MED`)](#65-inter-domain-traffic-engineering-local_pref-as_path-prepending-and-med)
  - [6.6 BGP Routing Security (`L16`, `NI5` Slides 1–34) and Post-`L16` Untaught Tail (`NI5` Slides 35–56)](#66-bgp-routing-security-l16-ni5-slides-134-and-post-l16-untaught-tail-ni5-slides-3556)
  - [6.7 Part IV Practice Checkpoint (`OPEN-M2-11..15`, `MCQ-M2-21..32`)](#67-part-iv-practice-checkpoint-open-m2-1115-mcq-m2-2132)
- [7. Reserved Unseen Timed Exam Simulation Pool (`SIM-MCQ-M2-01..10`, `SIM-OPEN-M2-01..04`)](#7-reserved-unseen-timed-exam-simulation-pool-sim-mcq-m2-0110-sim-open-m2-0104)
- [8. Separate Linked Answer Key, 6-Point Grading Rubrics, and Distractor Diagnostics](#8-separate-linked-answer-key-6-point-grading-rubrics-and-distractor-diagnostics)

### 2.2 Conceptual Prerequisite Chain (Bottom-Up Architectural Spine)

Prof. Polverini organizes Module 2 **bottom-up** along the transport protocol stack (`NI01` slide `24/24`, PDF p. 25; `L08` lines 25–32, 235–245). Every layer exists to solve a concrete scaling or control bottleneck left unresolved by the layer beneath it:

```text
  +-----------------------------------------------------------------------------------+
  | PART IV · INTER-DOMAIN ROUTING (BGP — eBGP + iBGP / RR, NI04)                     |
  | Solves: ~60,000 independent ASes & >700,000 prefixes where shortest-path IGPs     |
  |         fail scalability, hide topology poorly, and violate transit/peering $$$   |
  +-----------------------------------------------------------------------------------+
                                           ^
                                           | runs over intra-domain IP / MPLS transit backbones
  +-----------------------------------------------------------------------------------+
  | PART III · CONNECTION-ORIENTED PACKET BACKBONE (IP/MPLS, NI03)                    |
  | Solves: DWDM supports <= 96 lambdas/fiber (requiring IP statistical mux), while   |
  |         pure IP is connectionless, destination-based, and locked to shortest-path |
  |         trees -> MPLS adds flow-based LSP tunnels for L3VPN, TE, and <50 ms FRR   |
  +-----------------------------------------------------------------------------------+
                                           ^
                                           | realizes logical router-to-router links as lightpaths
  +-----------------------------------------------------------------------------------+
  | PART II · OPTICAL TRANSPORT NETWORKS & OTN MANAGEMENT (WDM + OTN, NI02)           |
  | Solves: Long-haul transmission & multi-Tbps fiber sharing without electronic TDM  |
  |         clock bottlenecks -> wavelength-routed lightpaths (OLT, OADM, OXC, 1R)    |
  |         supervised by centralized NMS/EMS and OTN overhead (OPU/ODU/OTU/OSC/PT)   |
  +-----------------------------------------------------------------------------------+
                                           ^
                                           | physical underlay shared by multiple L3 operators
  +-----------------------------------------------------------------------------------+
  | PART I · TRANSPORT NETWORK FOUNDATIONS (WAN / Carrier Principles, NI01)           |
  | Solves: Interconnecting distant access networks across regional/global distances  |
  |         under high aggregated traffic demands on resilient meshed topologies      |
  +-----------------------------------------------------------------------------------+
```

### 2.3 Slide-Numbering Reconciliation Convention

To eliminate off-by-one citation errors across PDF viewers, PowerPoint, and image filenames in `Assets/NET PIC/`, every citation in this document gives **both** the printed slide/book number and the PDF page number:

| Primary Asset File (relative to package root) | Total Pages / Slides | Exact Pagination & Offset Rule |
| :--- | :--- | :--- |
| `Assets/SLIDES/SECOND MODULE/NI00 - TNet module introduction.pdf` | `8` PDF pages | `PDF p. 1` = unnumbered title slide; printed `1/7`–`7/7` = `PDF pp. 2–8` (`PDF p. = printed + 1`). |
| `Assets/SLIDES/SECOND MODULE/NI01 - intro to transport networks.pdf` | `25` PDF pages | `PDF p. 1` = unnumbered title slide; printed `1/24`–`24/24` = `PDF pp. 2–25` (`PDF p. = printed + 1`). |
| `Assets/SLIDES/SECOND MODULE/NI02 - optical networks.pdf` | `42` PDF pages | `PDF p. 1` = unnumbered title slide; printed `1/41`–`41/41` = `PDF pp. 2–42` (`PDF p. = printed + 1`). |
| `Assets/SLIDES/SECOND MODULE/NI03 - Multi Protocol Label Switching.pdf` | `45` PDF pages | `PDF p. 1` = unnumbered title slide; printed `1/44`–`44/44` = `PDF pp. 2–45` (`PDF p. = printed + 1`). |
| `Assets/SLIDES/SECOND MODULE/NI04 - Inter Domain Routing.pptx` | `38` PPTX slides | Native PowerPoint `.pptx` with **no** Beamer `k/N` footer; cited directly as **`PPTX Slide 1`–`38`** (1-indexed). |
| `Assets/SLIDES/SECOND MODULE/NI5 - BGP Routing Security.pdf` | `56` PDF pages | RIPE NCC–derived slide deck with **no** Beamer `k/N` footer; cited directly as **`NI5 Slide 1`–`56`** (1-indexed). `Slides 1–34` taught in `L16` (`RFD`/`MRAI` on Slide 24 skipped); `Slides 35–56` untaught as of `L16`. |
| `Assets/SLIDES/SECOND MODULE/NI_L8-2026-12-11.pdf` | `8` PDF pages | Dated `L15` classroom whiteboard covering `eBGP`/`TCP/179` (`p. 1`), Default Route vs `FIRT` (`p. 2`), 5-AS `AS_PATH`/`NEXT_HOP` (`p. 3`), Control vs Data Plane (`p. 4`), Transit vs Peering (`pp. 5–6`), **`iBGP` + `Route Reflector` + `Route Server`** (`pp. 6–7`), and **`MPLS LSP` BGP-free core + valley-free sketch** (`p. 8`). |
| `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` | `86` PDF pages | Prof. Polverini's AI-assisted 2026/27 textbook draft. `PDF pp. 1–4` = Title + `ii`–`iv` TOC; printed book `pp. 1–82` = `PDF pp. 5–86` (`PDF p. = printed + 4`). Covers Ch. 1 (`pp. 1–10`), Ch. 2 (`pp. 11–55`), Ch. 3 (`pp. 56–82`); **Ch. 4 (BGP) is not yet in `NI_Notebook.pdf`**. |
| `Assets/NET PIC/net-l08-slide-XX-*.png`, `net-l09-slide-XX-*.png`, `net-l10-slide-XX-*.png` | `17` slide PNGs | `XX` in the filename matches the **printed Beamer slide number** (`PDF p. XX + 1`) of `NI01` (for `net-l08-*`) or `NI02` (for `net-l09-*` and `net-l10-*`). |

### 2.4 Chronological Lecture & Asset Reconciliation Table (`L08`–`L16`)

| Course Session & Date | Transcript & Whiteboard | Slide Deck & `NI_Notebook` Range | Reconciled Coverage & Boundary Status |
| :--- | :--- | :--- | :--- |
| **`L08`** · Mon 02 Nov 2026 | `network lesson 08 (qwen3).md` (`245` lines); `NI_L1-2026-11-02.pdf` (`4` pp.) | `NI00` `1/7`–`7/7` (`PDF pp. 2–8`); `NI01` `1/24`–`24/24` (`PDF pp. 2–25`); `NI_Notebook` Ch. 1 (`pp. 1–10`, `PDF pp. 5–14`) | Exam rules & official sample MCQ/Open items; Access vs Transport/WAN/Carrier; horizontal & vertical customer–provider relations; tributary aggregation & 1,000-FTTH calculation; P2P/Tree/Ring vs Mesh & routing roles; Rome–Milan `traceroute`, logical link vs amplified fiber spans, shared L1 underlay; bottom-up stack roadmap (`NI01` `23/24` summary skipped orally). |
| **`L09`** · Fri 06 Nov 2026 *(shortened before Mod. 1 test)* | `network lesson 09 (qwen3).md` (`255` lines); `NI_L2-2026-11-06.pdf` (`8` pp.) | `NI02` `1/41`–`16/41` (`PDF pp. 2–17`); `NI_Notebook` §2.1–§2.6.1 (`pp. 11–28`, `PDF pp. 15–32`) | Logical IP link (`10.0.0.0/24`) over connection-oriented optical lightpath; service transparency; static TDM (`N*B` electronic bottleneck) vs FDM/WDM (`c = lambda * f`, attenuation windows `0.85/1.3/1.55 um`, `100 GHz` ITU grid); 4-phase lifecycle; electrical vs optical domains; 1st- vs 2nd-gen ONs; OLT/OADM/OXC roles (metro rings vs mesh core); wavelength continuity & blocking; OLT internals (`O/E/O` transponder `EUR 20k–40k`, `96` DWDM ch, WDM mux/demux, amp, `lambda_OSC`). |
| **`L10`** · Mon 09 Nov 2026 | `network lesson 10 (qwen3).md` (`241` lines); `NI_L3-2026-11-09.pdf` (`6` pp.) | `NI02` `17/41`–`30/41` (`PDF pp. 18–31`); `NI_Notebook` §2.6.2–§2.9 (`pp. 29–44`, `PDF pp. 33–48`) | SLA monitoring (`BER` electrical vs optical power); 3-node `A–B–C` OADM derivation (`16 -> 10` transponders); OADM architecture `(a)` & 4-port drop/reuse (`(b)(c)(d)` excluded at line 73); OXC multi-fiber MEMS mirror matrix; traffic grooming & muxponder; all-optical subnetworks (`O/E/O` at edge adaptation + core regen/`lambda`-conv); impairments (`10110` attenuation, distortion, dispersion); `1R`/`2R`/`3R` & transparency trade-off; 4-stage historical evolution (`MMF/LED` -> `SMF/MLM` -> `SMF/SLM 1.55` -> `WDM + 1R`); centralized `NMS -> EMS -> Data Plane`. |
| *(Fri 13 Nov 2026)* | *Practical Katharà lab* | — | Practical container lab session with Pietro (outside Module 2 theory). |
| **`L11`** · Mon 16 Nov 2026 | `network lesson 11 transcripted.md` (`243` lines); `NI_L4-2026-11-16.pdf` (`4` pp.) | `NI02` `30/41`–`40/41` (`PDF pp. 31–41`); `NI_Notebook` §2.9–§2.11 (`pp. 42–52`, `PDF pp. 46–56`) | Data vs Control vs Management planes (timescales, centralized vs distributed, multi-vendor ossification & EMS); connection setup constraints; layered encapsulation (`R1–Switch–R2` analogy) & flow-granularity vs equipment-visibility trade-off; OTN stack (`Client -> [OPU deferred] -> ODU -> OTU || OCh -> OMS -> OTS`); `BER`, optical power, path trace; `129-alarm` storm (`1 + 4*32`) & multi-layer `FDI`/`BDI` suppression trace; `OSC` & `Pilot Tone` introduced (`41/41` table deferred to `L12`). |
| *(Fri 20 Nov 2026)* | *Practical Katharà lab* | — | Final practical lab session before theoretical Friday classes resumed (`L12` line 255). |
| **`L12`** · Mon 23 Nov 2026 | `network lesson 12 transcripted.md` (`257` lines); `NI_L5-2026-11-23.pdf` (`5` pp.) | `NI02` `33/41`, `40/41`–`41/41` (`PDF pp. 34, 41–42`); `NI03` `1/44`–`14/44` (`PDF pp. 2–15`); `NI_Notebook` §2.10–§3.2.1 (`pp. 44–62`) | Completed `OPU` rate adaptation/grooming (`10G -> 100G`, `OPU1/2/4`) & `NI02` `41/41` overhead matrix (`OSC` vs `Pilot Tone` vs `Rate-Preserving` OTN, why Pilot Tone cannot carry `DI`s); why IP sits above optical (`96`-ch DWDM limit); 4 IP limitations (connectionless/statistical mux, shortest-path, destination-based, Reverse Path Tree / subpath optimality); flow-based tunnels; POS vs MPLS-over-Ethernet (`SRv6` excluded at lines 223–225); IP/MPLS node; 32-bit MPLS shim header (`Label 20b, TC 3b [excluded], S 1b, TTL 8b`). |
| **`L13`** · Fri 27 Nov 2026 | `network lesson 13 (qwen3).md` (`363` lines); `NI_L6-2026-11-27.pdf` (`11` pp.) | `NI03` `15/44`–`40/44` (`PDF pp. 16–41`); `NI_Notebook` §3.2.1–§3.5 (`pp. 60–77`, `PDF pp. 64–81`) | `LER`/`LSR`/`LSP`/`FEC` (5-tuple classification at ingress only); `PUSH`/`SWAP`/`POP` (egress LER `POP` taught); per-interface `(In Port, In Label)` `LFIB` vs IP `FIB` & native IP coexistence; `LDP` vs `RSVP-TE` (`PATH`/`RESV`, soft state, downstream label binding, centralized `PCE`); label stacking / trunk LSP; **BGP/MPLS L3VPN** (3 moves + per-customer `VRF` for overlapping private IPs); **MPLS TE** (`1.5 Mbps` bottleneck vs OSPF metric tuning & ECMP). Protection deferred to `L14`. |
| *(Mon 30 Nov 2026)* | *Industry Seminar — Nokia* | — | Nokia engineers guest seminar (referenced in `L15` lines 275–283 regarding virtual software routers / Nokia SR OS used as BGP Route Reflectors). |
| **`L14`** · Fri 04 Dec 2026 *(no audio recording)* | **No audio file**; `NI_L7-2026-12-04.pdf` (`10` pp.) + `L15` recap lines 15–51 | `NI03` `41/44`–`44/44` (`PDF pp. 42–45`); `NI_Notebook` §3.6 (`pp. 77–81`); `NI04` `PPTX Slides 1–14` | **Part A (`NI_L7` pp. 1–3):** VPN/TE recap; slow OSPF LSA convergence vs `< 50 ms` target & `BFD`; MPLS FRR **Link Protection** (bypass tunnel, 2-label push) vs **Path Protection** (disjoint backup LSP) + Pros/Cons table (`PHP` noted on `NI03` `43/44`–`44/44`). **Part B (`NI_L7` pp. 3–10):** Two-level routing; centralized SDN vs distributed routing; Algorithm vs Protocol; Link-State (OSPF/Dijkstra) vs Vectoring (RIP/Bellman-Ford, BGP); `IGP` vs `EGP`; why IGP fails inter-domain (scale, inconsistent-metric loops, no policy); `AS` graph vs physical mesh; initial `eBGP` `/30` border setup & IXP sketch. |
| **`L15`** · Fri 11 Dec 2026 *(Mon 08 Dec holiday)* | `network lesson 15 (qwen3).md` (`374` lines); `NI_L8-2026-12-11.pdf` (`8` pp.) | `NI04` `PPTX Slides 14–35` | **18 Dec quiz scope cutoff confirmed!** Stub vs Transit AS; `eBGP` over `TCP/179`; 4 BGP messages (`OPEN`, `KEEPALIVE`, `NOTIFICATION`, `UPDATE` announce/withdraw); `>700k` prefixes (default route vs Full Internet Routing Table); `AS_PATH` & `NEXT_HOP` propagation, `FIB` vs cached BGP table, best-route-only export; **board-only `iBGP` derivation (`NI_L8` pp. 6–8)** (`R3–R4–R5`, unchanged `AS_PATH`/`NEXT_HOP`, OSPF border-subnet resolution, $O(N^2)$ full mesh, **Route Reflector** $O(N)$ software proxy, **MPLS border-to-border core**); Transit vs Peering (`TIM–Netflix`, DAZN), valley-free Import/Export filters & **Route Leaks**; `LOCAL_PREF` pipeline; `AS_PATH` length vs router hops; path asymmetry; Inbound vs Outbound TE direction rule & **Outbound Primary/Backup TE via `LOCAL_PREF`** (`NI04` Slide 35). |
| *(Mon 14 Dec 2026)* | *Industry Seminar — NAMEX* | — | NAMEX IXP guest seminar (public peering, Internet hierarchy, and IXP Route Servers; referenced in `L16` lines 7, 23, 43, 297). |
| **`L16`** · Fri 18 Dec 2026 *(final class before 2nd intermediate quiz)* | `network lesson 16 transcripted.md` (`301` lines) | `NI04` `PPTX Slides 35–38`; `NI5` `Slides 1–34` *(taught)*; `NI5` `Slides 35–56` *(untaught)* | **Winter 2027 written exam scope cutoff confirmed (`L16` lines 101–103)!** Completed `NI04` TE: why filtering backup routes fails fast failover vs `LOCAL_PREF`, multihomed outbound backup (`Slide 36`), **inbound TE via `AS_PATH` prepending (`Slide 37`)**, and why customer `LOCAL_PREF` overrides massive prepending (`Slide 38`). Then covered **BGP Routing Security (`NI5` Slides 1–34)**: trust model & IPv6 `/64`-vs-`/48` hijack; **3 RFC 4272 vulnerabilities**; accidental (Facebook/NAMEX) vs malicious causes; **TCP/IP attacks** (IP spoofing, TCP session hijacking, SYN flood on router CPU/RAM); **Route Manipulation** (**Origin Hijacking** across announced/unannounced/unallocated space, **Path Hijacking** & why harder to mitigate, **Route Leaks** with 3-AS multihomed crash example); **Protocol Manipulation** (**`MED`** attribute, lower = better; **`RFD`/`MRAI` explicitly skipped at line 245**); 5 countermeasure families overview + **BGP Session Protection** (**`TCP-AO`** MKTs/4 traffic keys/HMAC-SHA1 & **`GTSM` `TTL=255`**). Stopped at 10:15 before quiz; `NI5` Slides 35–56 (`IRR`, `RPKI`/`ROA`) excluded from Jan/Feb 2027, possible from March 2027+. |

---

## 3. Part I — Transport Network Foundations (`L08`, `NI00`, `NI01`)

### 3.1 Role, Geographical Scale, and Recursive Customer–Provider Relationships

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI01` `1/24`–`8/24`, `PDF pp. 2–9`; `NI_L1` p. 1; `NI_Notebook` §1.1–§1.3, `pp. 1–3`, `PDF pp. 5–7`; `L08` lines 65–99, 227–234)

End users — laptops, smartphones, servers, and IoT devices — never attach directly to a global backbone. They attach to **access networks** (FTTH/PON, xDSL, campus Wi-Fi, 4G/5G radio cells) whose physical footprint covers a building, a neighborhood, or a small town (a few hundred meters to a few kilometers). When host Alice in Rome exchanges packets with host Bob in Milan or New York, their two local access networks need a long-haul infrastructure capable of moving traffic across hundreds or thousands of kilometers. That wide-area transit infrastructure is a **transport network**, equivalently called a **Wide Area Network (WAN)**; the operator running it is commonly called a **carrier** (`L08` lines 79–86; `L09` lines 5–7).

Real-world transport infrastructures illustrate both physical and logical views at continental or planetary scale (`NI01` `3/24`–`5/24`, `PDF pp. 4–6`; `L08` lines 89–98):
- **TIM Sparkle submarine backbone (`NI01` `3/24`):** a **physical view** showing actual undersea and terrestrial optical fiber cables spanning continents.
- **GÉANT European research backbone (`NI01` `4/24`) and Google B4 inter-datacenter WAN (`NI01` `5/24`):** **logical views** showing router **Points of Presence (PoPs)** or datacenters and the logical links between them, abstracting away the underlying fiber ducts.

A defining architectural difference between access and transport networks is **who the customer is**, and Prof. Polverini decomposes customer–provider relationships along two orthogonal axes (`NI01` `7/24`–`8/24`, `20/24`–`21/24`; `NI_L1` pp. 1, 4; `L08` lines 81–86, 227–234):

1. **Horizontal (Administrative / Commercial) Customer–Provider Chain:**
   - At the **network edge**, the **end user** is the customer and the **access operator** is the provider selling network attachment.
   - At the **PoP boundary** between access and core, roles shift recursively: the **access network operator** (or a large multi-site enterprise, university, or cloud operator) becomes the **customer**, while the **transport carrier** is the **provider** selling ingress-to-egress **transit** across a wide geographical area (`End User -> Access Provider -> Transport Carrier -> Peer/Upstream Carriers`).
2. **Vertical (Cross-Layer Client–Server) Customer–Provider Relationship:**
   - Inside the protocol stack, a higher-layer network acts as a **client layer** requesting logical point-to-point connectivity from a lower-layer **provider (server) layer** (`NI01` `20/24`, `PDF p. 21`).
   - Throughout Module 2, the canonical vertical pair is an **IP or IP/MPLS network (Layer 3 / Layer 2.5 client)** buying logical links from a **shared Optical Transport Network (Layer 1 provider)**. Two routers in Rome and Milan configured with `10.0.0.1/24` and `10.0.0.2/24` see a single Layer-3 adjacency, while the Layer-1 carrier realizes that adjacency as an end-to-end optical **lightpath** over a multi-city fiber mesh.

> **SVG brief · Horizontal and Vertical Customer–Provider Relationships:** Draw a two-panel architectural diagram. In the top panel (*Horizontal Chain*), place `Alice (Rome)` on the far left connected into `Access Network A`, meeting `Transport Carrier WAN` at `PoP Rome`, crossing a wide-area cloud to `PoP Milan`, entering `Access Network B`, and reaching `Bob (Milan)`; bracket `End User -> Access Provider` as *Service: Network Access* and `Access Provider -> Transport Carrier` as *Service: Wide-Area Transit*. In the bottom panel (*Vertical Stack*), draw two elevated blue planes — upper plane `Client Layer (Layer-3 IP Backbone: Logical link R_Rome <-> R_Milan)` and lower plane `Provider Layer (Layer-1 Optical Mesh)` — linked by vertical dashed request/realization arrows mapping the single logical IP link onto a multi-hop physical fiber route.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI01 - intro to transport networks.pdf` printed slides `2/24`, `7/24`–`8/24`, `20/24` (`PDF pp. 3, 8–9, 21`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L1-2026-11-02.pdf` pp. 1, 4; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Fig. 1.1 (`p. 2`, `PDF p. 6`); `Assets/NET PIC/net-l08-access-transport.svg` (covers horizontal chain cleanly) and `Assets/NET PIC/Pasted image 20261124125932.png` (minimal vertical L3/L1 card).

---

### 3.2 Tributary Flows, Traffic Aggregation, and the 1,000-User FTTH Sizing Example

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI01` `9/24`–`12/24`, `PDF pp. 10–13`; `NI_L1` p. 2; `NI_Notebook` §1.4, `pp. 3–4`, `PDF pp. 7–8`; `L08` lines 99–132)

Individual end-user applications (voice calls, web sessions, music streams) generate relatively small **tributary flows** $F_1, F_2, \dots, F_N$. When those $N$ users share an access network attached to a transport **Point of Presence (PoP)**, the access network multiplexes their tributary traffic and injects a single **aggregated traffic demand** into the transport carrier:

$$
F_{\text{agg}} = \sum_{i=1}^{N} F_i
$$

From the transport carrier's perspective, visibility and control operate on coarse **aggregated demands** entering and leaving PoPs rather than on individual household sessions (`L08` lines 115–123). Because a carrier serves many PoPs and many access providers simultaneously, both traffic demand and link capacity jump by two to three orders of magnitude relative to access links (`1–2.5 Gbps` on an FTTH drop vs `400 Gbps`, `800 Gbps`, or `>= 1 Tbps` per transport link; `L08` lines 123–127).

**Worked Sizing Example — Subscribed Peak Capacity vs Statistical Multiplexing Demand (`NI01` `11/24`, `PDF p. 12`; `L08` lines 107–114):**
Consider a single access PoP serving $N = 1{,}000$ residential FTTH subscribers, each sold a `1 Gbps` peak access contract:
1. **Sum of subscribed peak rates (worst-case simultaneous peak):**
   $$
   C_{\text{peak}} = 1{,}000 \times 1\text{ Gbps} = 1{,}000\text{ Gbps} = 1\text{ Tbps}
   $$
2. **Realistic busy-hour aggregated demand (`NI01` `11/24`):** Residential users are bursty and do not transmit continuously at `1 Gbps` at the exact same instant. If each subscriber generates an average busy-hour flow of $\bar{F}_i = 50\text{ Mbps}$ (`0.05 Gbps`), **statistical multiplexing** yields an actual aggregate PoP demand of:
   $$
   F_{\text{agg, avg}} = 1{,}000 \times 50\text{ Mbps} = 50{,}000\text{ Mbps} = 50\text{ Gbps}
   $$
Even after statistical multiplexing reduces a single PoP's load from `1 Tbps` nominal to `50 Gbps` actual, a national carrier interconnecting hundreds of PoPs routinely transports **tens of terabits per second** across its core trunks.

---

### 3.3 Access Topologies vs Transport Mesh and the Role of Routing

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI01` `13/24`–`15/24`, `PDF pp. 14–16`; `NI_L1` pp. 2–3; `NI_Notebook` §1.5, `pp. 4–6`, `PDF pp. 8–10`; `L08` lines 133–173)

Because access networks optimize capillary last-mile wiring cost while transport networks carry massive aggregated traffic that cannot tolerate single-point blackouts, the two domains rely on fundamentally different graph topologies:

| Topology | Typical Domain | Path Diversity (`A <-> B`) | Resilience & Congestion Behavior | Routing Complexity |
| :--- | :--- | :--- | :--- | :--- |
| **Point-to-Point** | Access (dedicated fiber/copper drop to Central Office) | **1 path** (single direct link) | Zero link resilience: cutting the link disconnects the user. | Trivial (no path choice). |
| **Tree** *(cascade / splitter hierarchy, e.g., PON, xDSL aggregation)* | Access | **1 unique path** between any pair of nodes | Zero redundancy: cutting an upstream trunk disconnects the entire subtree beneath it; tributary flows converging onto the root trunk cause **congestion** (queuing delay $\uparrow$, packet drops) with **no alternative route** to offload traffic (`L08` lines 145–154). | Trivial (unique tree path). |
| **Ring** | Access & Metro Edge (`OADM` city rings interconnecting Central Offices) | **2 paths** (clockwise and counter-clockwise) | Survives any **single** link cut by wrapping onto the opposite direction around the ring. | Simple static rule: e.g., **clockwise = primary path**, **counter-clockwise = backup path** (`L08` lines 168–169; `L09` lines 19–21). |
| **Mesh** | **Transport Core / WAN Backbone** | **Multiple ($k \ge 2$) diverse paths** across the graph | High resilience against single or multiple link/node failures **and** ability to steer flows around near-100%-utilized bottleneck links. | **Non-trivial decision problem:** routing becomes an essential core function. |

In a meshed transport network (`NI01` `14/24`–`15/24`, `PDF pp. 15–16`), **routing** — computing and selecting end-to-end paths across the graph — fulfills three distinct operational goals (`L08` lines 163–172; `L09` lines 11–18):
1. **Service delivery:** selecting a feasible route meeting end-to-end delay or bandwidth requirements among many candidate paths (e.g., `R1 -> R2 -> R3 -> R6` vs `R1 -> R4 -> R5 -> R6`).
2. **Service restoration (resilience):** bypassing failed links or nodes onto surviving paths so aggregate customer traffic continues flowing.
3. **Load balancing / Traffic Engineering:** shifting flows away from links approaching `100%` utilization onto underutilized paths to prevent queuing delay spikes and buffer-overflow losses.

> **SVG brief · Access Topologies vs Transport Mesh Routing:** Arrange a four-quadrant comparison card. Top-left: *Point-to-Point* (`User — CO`, 1 link). Top-right: *Tree* (`CO` at root branching to two aggregation nodes and four users, highlighting in red a congested upper aggregation link where flows merge with no alternate path). Bottom-left: *Ring* (6 Central Offices on a loop showing solid blue clockwise *Primary Path* and dashed orange counter-clockwise *Backup Path* bypassing a red `X` cut). Bottom-right: *Transport Mesh* (routers `R1`..`R6` with three distinct end-to-end routes from `R1` to `R6`, showing a flow diverted off a high-utilization upper link onto an underutilized lower route).
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI01 - intro to transport networks.pdf` printed slides `13/24`–`15/24` (`PDF pp. 14–16`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L1-2026-11-02.pdf` pp. 2–3; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 1.4–1.5 (`pp. 5–6`, `PDF pp. 9–10`); `Assets/NET PIC/net-l08-slide-13-access-topologies.png`, `Assets/NET PIC/net-l08-slide-14-mesh.png`, `Assets/NET PIC/net-l08-topologies.svg`, and `Assets/NET PIC/net-l08-routing-alternatives.svg`.

---

### 3.4 Logical Links vs Shared Physical Underlay: The Rome-to-Milan `traceroute` Analysis

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI01` `16/24`–`24/24`, `PDF pp. 17–25`; `NI_L1` pp. 3–4; `NI_Notebook` §1.2, §1.6–§1.8, `pp. 1–2, 6–9`, `PDF pp. 5–6, 10–13`; `L08` lines 174–235)

Running `traceroute` (which probes Layer-3 routers using expiring IP TTLs and ICMP responses) from a host in **Rome** to a server in **Milan** yields an eight-hop Layer-3 trace (`NI01` `17/24`, `PDF p. 18`):

```text
Hop  Layer-3 Node Role (Rome -> Milan Example)              Measured RTT
---  -----------------------------------------------------  ------------
 1   Home / office local gateway (Rome access LAN)            ~0.4 ms
 2   Access provider aggregation router (Rome PoP)            ~2.1 ms
 3   Transport core router — Rome                             ~3.0 ms
 4   Transport core router — Bologna                         ~11.5 ms
 5   Transport core router — Milan                           ~19.8 ms
 6   Destination regional / metro router (Milan)             ~22.4 ms
 7   Destination access / enterprise gateway (Milan)         ~26.0 ms
 8   Destination host (Milan)                                ~28.8 ms
```

Three architectural lessons emerge directly from this trace (`L08` lines 183–234):

1. **Propagation delay dominates wide-area latency:** Inside a home or building LAN, link distance is a few meters and propagation delay is negligible (microseconds or less). Across a 300–600 km national backbone, finite electromagnetic wave speed in silica glass ($v \approx \frac{c}{n} \approx 2 \times 10^8\text{ m/s}$, roughly `5 us/km` one-way or `10 us/km` round-trip, plus intermediate equipment) makes **propagation delay** the dominant baseline component of end-to-end latency (`L08` lines 189–190).
2. **One logical Layer-3 hop hides multiple physical spans (`NI01` `18/24`, `PDF p. 19`):** `traceroute` displays `Hop 3 (Rome) -> Hop 4 (Bologna)` as a single direct hop. Physically, no unamplified single cable connects a router in Rome straight to a router 300+ km away in Bologna: **signal impairments** (attenuation, distortion, dispersion) degrade the optical wave long before 300 km. The physical realization splits that logical link into **multiple shorter fiber spans** (~50–80 km each) separated by **intermediate optical amplifiers or regenerators** (drawn as triangles on `NI_L1` pp. 3–4). Because Layer-1 amplifiers do not process IP headers or decrement IP TTL, they remain **completely invisible to `traceroute`**.
3. **Economic necessity of a shared Layer-1 physical underlay (`NI01` `19/24`–`21/24`, `PDF pp. 20–22`):** Trenching ducts along highways and installing long-haul fiber + amplifier chains across a country costs hundreds of millions of euros. If every Layer-3 operator (TIM, WindTre, Vodafone, Iliad, GARR, or major banking groups) trenched a separate national fiber network, civil works and capital cost would be prohibitive (`L08` lines 215–226). Instead, a single **Layer-1 transport carrier** operates one shared national optical fiber mesh and provisions isolated **logical point-to-point connections** on top of it for multiple competing Layer-3 client networks (for instance, realizing green logical link `RM-1 <-> FL` for Client 1 and red logical link `RM-2 <-> BL` for Client 2 over shared fiber ducts on `NI01` `20/24`–`21/24`).

> **SVG brief · One Logical IP Link vs Shared Multi-Span Physical Underlay:** Split the canvas horizontally into two stacked layers. On the upper *Client Layer (Layer 3 — IP View)*, draw two separate client router pairs: `Client A: RM-1 <-> FL` (green dashed logical link) and `Client B: RM-2 <-> BL` (red dashed logical link), noting *"Visible to `traceroute` as 1 IP hop; IP interfaces share a subnet"*. On the lower *Provider Layer (Layer 1 — Shared Optical Mesh)*, draw a 7-node national optical mesh across `Rome`, `Florence`, `Bologna`, and `Milan` where each inter-city fiber edge contains triangle amplifier symbols separating individual fiber spans; route the green physical path and red physical path through shared fiber spans along the highway corridor, illustrating both physical multi-span amplification and multi-tenant infrastructure sharing.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI01 - intro to transport networks.pdf` printed slides `17/24`–`21/24` (`PDF pp. 18–22`; note slide `20/24` pairs `RM-1 <-> FL` and `RM-2 <-> BL`, whereas whiteboard `NI_L1-2026-11-02.pdf` p. 4 labels the two client pairs `RM1 <-> ML1` and `RM2 <-> ML2`); textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 1.2 & 1.6 (`pp. 2, 7`, `PDF pp. 6, 11`); `Assets/NET PIC/net-l08-logical-physical.svg`, `Assets/NET PIC/net-l08-shared-infrastructure.svg`, and `Assets/NET PIC/net-l08-slide-20-shared-provider.png`.

*(Scope note per `CUE-M2-04`: `NI01` printed slide `23/24` summarizing the six architectural principles was skipped orally at `L08` line 235 because every bullet had already been derived above; `NI01` printed slide `24/24` is the bottom-up course stack diagram synthesized in §2.2.)*

---

### 3.5 Part I Practice Checkpoint (`OPEN-M2-01..02`, `MCQ-M2-01..04`)

*Attempt each item before consulting [Section 8.1](#81-part-i-checkpoint-solutions). If working with an AI tutor, ask for a hint first rather than the full key.*

- **`OPEN-M2-01` (20-min / 1-page style):** Compare **access networks** and **transport networks** across five dimensions: (1) geographical scale, (2) customer identity (distinguishing horizontal and vertical customer–provider relationships), (3) traffic nature and link capacity (illustrating with a numerical FTTH PoP aggregation example), (4) typical graph topologies, and (5) why routing is central in transport networks but minor in access networks.
- **`OPEN-M2-02` (Short conceptual synthesis):** When a user runs `traceroute` from Rome to Milan, `Hop 3 (Rome)` to `Hop 4 (Bologna)` appears as a single jump of `~8.5 ms` incremental RTT. Explain (a) why propagation delay dominates in this segment, (b) why that single `traceroute` hop does **not** correspond to one continuous unamplified cable, (c) why the intermediate Layer-1 devices do not show up in `traceroute`, and (d) how multiple Layer-3 operators share the same national physical infrastructure.

- **`MCQ-M2-01`:** Consider a transport carrier PoP aggregating `2,000` residential FTTH lines, each provisioned with a `1 Gbps` peak access rate. If each household generates an average of `40 Mbps` during the busy hour, which pair correctly states `(sum of subscribed peak rates, expected busy-hour aggregate demand)` entering the PoP?
  - `(a)` `2 Tbps` subscribed peak; `80 Gbps` busy-hour aggregate demand
  - `(b)` `200 Gbps` subscribed peak; `80 Gbps` busy-hour aggregate demand
  - `(c)` `2 Tbps` subscribed peak; `2 Tbps` busy-hour aggregate demand because transport networks cannot benefit from statistical multiplexing at PoPs
  - `(d)` `80 Gbps` subscribed peak; `40 Mbps` busy-hour aggregate demand

- **`MCQ-M2-02`:** Why does a tree topology used in an access network make traffic load balancing across alternative routes impossible when an upper aggregation link becomes congested?
  - `(a)` Because tree networks operate exclusively in the analog optical domain where packet buffers cannot exist
  - `(b)` Because in a tree graph there exists exactly one simple path between any pair of nodes, offering zero path diversity
  - `(c)` Because ring protection protocols force all tree traffic onto the counter-clockwise fiber span
  - `(d)` Because tributary flows in a tree cannot be multiplexed onto higher-capacity trunks

- **`MCQ-M2-03`:** In Module 2 terminology, which scenario describes a **vertical** (rather than horizontal) customer–provider relationship?
  - `(a)` A residential FTTH subscriber paying an access ISP for home Internet connectivity
  - `(b)` A regional access ISP paying a national carrier to transit traffic from Rome to Milan
  - `(c)` An IP Layer-3 backbone requesting a logical point-to-point router link from an underlying Layer-1 optical transport network
  - `(d)` Two Tier-1 ISPs exchanging local customer traffic over a settlement-free peering link

- **`MCQ-M2-04`:** A `traceroute` output shows a single hop between a core router in Rome and a core router in Bologna (`300 km` apart). Which statement accurately describes the physical infrastructure underneath that hop?
  - `(a)` A single continuous passive fiber span with no active intermediate equipment connects the two routers, because optical fibers suffer zero attenuation at `1.55 um`
  - `(b)` Multiple fiber spans interconnected by Layer-1 optical amplifiers/regenerators carry the signal, and those Layer-1 devices remain invisible to `traceroute` because they do not process IP headers or decrement TTL
  - `(c)` Every intermediate optical amplifier decrements the IPv4 TTL and sends an ICMP Time Exceeded message, which `traceroute` merges into one line
  - `(d)` Each competing Italian ISP deploys its own dedicated highway duct and amplifier chain so Layer-3 logical topologies match Layer-1 physical topologies one-to-one

*(Solutions and distractor diagnostics: [Section 8.1](#81-part-i-checkpoint-solutions))*

---

## 4. Part II — Optical Transport Networks and OTN Control & Management (`L09`–`L12a`, `NI02`)

### 4.1 Connection-Oriented Lightpaths, Service Transparency, and Lifecycle

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI02` `1/41`–`4/41`, `10/41`, `PDF pp. 2–5, 11`; `NI_L2` pp. 1–2, 4; `NI_Notebook` §2.1, §2.3, `pp. 11–12, 19–20`, `PDF pp. 15–16, 23–24`; `L09` lines 24–60, 115–122)

Suppose an ISP wants two routers — `R1` in Rome (`10.0.0.1/24`) and `R2` in Milan (`10.0.0.2/24`) — to form a direct Layer-3 adjacency (`NI02` `4/41`, `PDF p. 5`). At Layer 3, assigning both interfaces to `10.0.0.0/24` suffices logically. Underneath, the Layer-1 optical transport network must provision an end-to-end physical optical connection — called a **lightpath** — across its meshed fiber infrastructure.

Unlike IP (which is **connectionless**, letting hosts inject packets immediately without prior signaling because a single packet transmission is far shorter than a setup handshake), an optical transport network is **connection-oriented** (`L09` lines 47–59):
- **Why connection setup pays off at Layer 1:** A backbone link connecting core routers in Rome and Milan stays active for **months, years, or a decade**. Compared against a multi-year service lifetime, a one-time setup delay (seconds to minutes, or days if manual cross-connections are involved) is completely negligible (`L09` lines 55–59).
- **Service and bit-rate transparency (`L09` lines 40–45; `L10` lines 9–13):** To amortize a national fiber plant across every paying client, an optical lightpath acts as a **transparent bit pipe**. The same physical WDM infrastructure carries heterogeneous client technologies (IP routers, Ethernet switches, legacy SONET/SDH voice/TDM terminals) and heterogeneous client line rates (`100 Gbps`, `400 Gbps`, etc.) without forcing the optical switches in the middle to parse client packet headers.

Every optical connection traverses a **four-phase lifecycle** (`NI02` `10/41`, `PDF p. 11`; `L09` lines 117–122):
1. **Connection Request:** The client asks the carrier's management system for connectivity between specified endpoints (`R1` Rome $\leftrightarrow$ `R2` Milan) along with **Service Level Agreement (SLA)** parameters (required bandwidth, maximum propagation delay/jitter, target maximum Bit Error Rate `BER`, and protection/availability tier such as `99.999%`; `NI02` `31/41`, `PDF p. 32`).
2. **Connection Setup:** The control/management plane executes three tasks before any user bit flows:
   - *Route selection:* computes a physical fiber path across the mesh satisfying SLA and optical constraints.
   - *Resource allocation:* statically assigns a dedicated optical channel (a wavelength $\lambda_i$) on every traversed fiber link.
   - *Node state configuration:* positions the optical switching matrices (e.g., MEMS mirrors inside intermediate `OXC`s) and configures endpoint transponders so the path exists physically end to end.
3. **Active Service & Maintenance (Information Transfer):** Client traffic flows continuously over the established lightpath while the management plane monitors optical power / `BER` and triggers restoration if a component degrades or fails.
4. **Connection Teardown (Release):** When the contract ends, switching states are cleared and the reserved wavelength channels are returned to the free pool for future requests.

---

### 4.2 Optical Spectrum, Attenuation Windows, and WDM vs TDM

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI02` `5/41`–`9/41`, `PDF pp. 6–10`; `NI_L2` pp. 2–4; `NI_Notebook` §2.2, `pp. 12–19`, `PDF pp. 16–23`; `L09` lines 60–114)

#### 1. Static vs Statistical Multiplexing and Frequency–Wavelength Conversion
Sharing a single physical fiber across multiple simultaneous connections requires **multiplexing**. Packet networks use **statistical (dynamic) multiplexing** (on-demand packet interleaving with router buffers, high efficiency, variable queuing delay, and possible buffer drops). Connection-oriented optical networks use **static (circuit) multiplexing**: each connection receives a fixed, isolated slice of physical capacity for its entire lifetime — zero queuing contention once admitted, at the price of **connection blocking** if no slice is free at setup time (`NI02` `7/41`, `PDF p. 8`; `L09` lines 61–63; `L12` lines 116–124).

Electromagnetic carriers in optical fiber obey the inverse relation between frequency $f$ (in $\text{Hz}$) and wavelength $\lambda$ (in $\text{m}$):

$$
c = \lambda \cdot f \quad \Longleftrightarrow \quad f = \frac{c}{\lambda}
$$

Using the standard free-space speed-of-light reference printed on `NI02` slide `5/41` (`PDF p. 6`, $c \approx 3 \times 10^8\text{ m/s}$), a carrier in the third optical window at $\lambda = 1550\text{ nm} = 1.55 \times 10^{-6}\text{ m}$ corresponds to:

$$
f = \frac{3 \times 10^8\text{ m/s}}{1550 \times 10^{-9}\text{ m}} \approx 1.9355 \times 10^{14}\text{ Hz} = 193.55\text{ THz}
$$

Shorter wavelengths correspond to higher frequencies (e.g., $\lambda = 1310\text{ nm} \implies f \approx 229.0\text{ THz}$), and equally spaced frequency channels ($\Delta f = 100\text{ GHz}$) correspond to slightly non-uniform wavelength spacings ($\Delta \lambda \approx -\frac{\lambda^2}{c}\Delta f \approx 0.8\text{ nm}$ near $1550\text{ nm}$; `NI02` `9/41`, `PDF p. 10`; `NI_Notebook` Fig. 2.5, `p. 18`).

#### 2. Silica Fiber Attenuation Windows (`NI02` `6/41`, `PDF p. 7`; `L09` lines 79–85)
Optical wavelengths cannot be picked arbitrarily because silica glass absorbs and scatters light unevenly across the spectrum. Plotting fiber **attenuation in $\text{dB/km}$** (logarithmic power loss per kilometer of propagation) against wavelength $\lambda$ reveals three historical transmission windows separated by absorption peaks (including the $\text{OH}^-$ water-peak bump around $1.4\ \mu\text{m}$):

| Transmission Window | Center Wavelength | Typical Attenuation (`NI02` `6/41`) | Spectral Shape & Operational Suitability |
| :--- | :--- | :--- | :--- |
| **1st Window** *(legacy)* | $\approx 0.85\ \mu\text{m}$ (`850 nm`) | High ($\approx 0.8\text{–}2.0\text{ dB/km}$) | Steeply sloped curve $\implies$ severe power loss and pulse distortion over long spans; restricted to short-reach multimode links. |
| **2nd Window** *(client / early long-haul)* | $\approx 1.3\ \mu\text{m}$ (`1310 nm`) | Low ($\approx 0.30\text{–}0.35\text{ dB/km}$) | Local attenuation minimum with low chromatic dispersion in standard SMF; widely used for short-reach client router optics (`NI02` `16/41`) and early single-mode systems. |
| **3rd Window (C-band)** *(modern WDM core)* | $\approx 1.55\ \mu\text{m}$ (`1550 nm`) | **Absolute minimum** ($\approx 0.15\text{–}0.20\text{ dB/km}$) | **Two decisive advantages (`L09` lines 83–85):** (1) **lowest absolute power loss per km**, maximizing span reach; (2) **wide, flat attenuation curve**, allowing dozens of WDM channels to sit side by side with minimal spectral distortion and enabling optical amplification (`EDFA`). |

#### 3. Why WDM Replaced TDM as the Fiber-Sharing Mechanism (`NI02` `8/41`–`9/41`, `PDF pp. 9–10`; `L09` lines 63–114)
- **Time Division Multiplexing (TDM — 1st-Generation Bottleneck):** Time is sliced into periodic frames of duration $T$, each containing $N$ fixed time slots (`Slot 1..N`). If $N$ tributaries each arrive at bit rate $B\text{ bps}$, the TDM multiplexer must interleave all $N$ streams onto one carrier at an **aggregate electrical bit rate of $R_{\text{out}} = N \cdot B\text{ bps}$**.
  - *Concrete numerical illustration (`NI_Notebook` p. 16):* Multiplexing $N = 4$ tributaries that each deliver $1{,}000\text{ bits}$ every $1\ \mu\text{s}$ ($B = 1\text{ Gbps}$) forces the output electronic card to transmit $4{,}000\text{ bits}$ per $1\ \mu\text{s}$ ($R_{\text{out}} = 4\text{ Gbps}$, squeezing $1{,}000\text{ bits}$ into a $250\text{ ns}$ slot). Scaling to $N = 96$ tributaries at $B = 100\text{ Gbps}$ would demand a single `9.6 Tbps` electronic clock — **physically impossible for silicon/electronic circuitry** (`L09` lines 101–104).
- **Wavelength Division Multiplexing (WDM — 2nd-Generation Breakthrough):** WDM is **Frequency Division Multiplexing (FDM) at optical frequencies**. Each tributary modulates its own distinct optical carrier wavelength ("color") $\lambda_1, \lambda_2, \dots, \lambda_N$ at its native bit rate $B\text{ bps}$, and a passive optical multiplexer combines the $N$ light beams onto one shared fiber using mirrors/diffraction gratings (and separates them at the far end like a glass prism; `L09` lines 107–113, 238–242).
  - **Decisive electronic advantage:** **No electronic component ever runs at $N \cdot B$!** Each transmitter/receiver processes only its own channel at rate $B$, turning one physical fiber into $N$ parallel **virtual fibers** (up to **$N = 96$ channels** on a modern **DWDM** ITU `100 GHz` / `50 GHz` grid, separated by unused **guard bands** so adjacent modulated spectra do not overlap and interfere; `NI02` `9/41`; `L09` lines 233–235; `L12` lines 58–60, 103–105).

> **SVG brief · TDM Electronic Clock Bottleneck vs WDM Virtual Fibers & ITU Grid:** Build a three-part visual. Left panel (*TDM*): $N$ input tributaries each labeled `B bps` feed an *Electronic TDM Mux*, producing one single-color serial stream labeled `N * B bps (Electronic clock bottleneck!)` with a slotted frame inset `[1|2|...|N]`. Center panel (*WDM*): $N$ input tributaries each at `B bps` modulate separate lasers $\lambda_1$ (red), $\lambda_2$ (green), $\lambda_N$ (blue) feeding a passive *Optical WDM Mux (mirrors/prism)*, launching all $N$ wavelengths simultaneously down one fiber while every electronic card stays at `B bps`. Right panel (*ITU WDM Spectrum & Fiber Window*): plot four `100 GHz`-spaced channel lobes centered at `193.3, 193.2, 193.1, 193.0 THz` (`~1550.9–1553.3 nm`) inside the flat `1.55 um` low-attenuation window (`~0.2 dB/km`), labeling *Signal Bandwidth* and *Guard Band* between adjacent lobes.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI02 - optical networks.pdf` printed slides `6/41`–`9/41` (`PDF pp. 7–10`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L2-2026-11-06.pdf` pp. 2–4; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 2.2–2.6 (`pp. 13–19`, `PDF pp. 17–23`); `Assets/NET PIC/net-l09-slide-06-attenuation.png`, `Assets/NET PIC/net-l09-slide-09-channel-spacing.png`, `Assets/NET PIC/net-l09-tdm.svg`, `Assets/NET PIC/net-l09-fdm.svg`, and `Assets/NET PIC/net-l09-wdm.svg`.

---

### 4.3 Electrical vs Optical Domains, 1st- vs 2nd-Generation Networks, and Wavelength Blocking

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-01 & CUE-M2-02]` · `[Slide + Transcript + Whiteboard]` (`NI00` `3/7`–`4/7`; `NI02` `11/41`–`13/41`, `28/41`, `PDF pp. 12–14, 29`; `NI_L2` pp. 5–7; `NI_Notebook` §2.4–§2.5, §2.8, `pp. 21–24, 38–42`; `L09` lines 123–201; `L10` lines 13–28, 163–208)

#### 1. Functional Split Inside a Node: Electrical Domain vs Optical Domain (`L09` lines 125–146)
Every optical transport node can be partitioned horizontally into two functional domains:
- **Electrical Domain (digital bits):** Signals exist as binary bitstreams (`0`s and `1`s). Nodes can buffer frames in RAM, inspect and rewrite protocol headers, run CPU/ASIC table lookups (such as longest-prefix match), compute `BER` and `FEC` parity, multiplex sub-rate tributaries via TDM, and convert wavelengths by driving a new output laser (`O/E/O`). **Trade-off:** high power/cost/footprint, limited by electronic clock rates, and **breaks bit-rate/protocol transparency**.
- **Optical Domain (analog light rays):** Signals propagate continuously as electromagnetic waves in glass. There is **no practical optical RAM** (light cannot be buffered waiting for a table lookup) and **no header parsing** (`L09` lines 133–143). Processing relies on physical optics: dielectric thin-film filters, prisms/gratings (mux/demux), tiltable mirrors (spatial wavelength switching), and doped-fiber stimulated emission (`1R` amplification). **Advantage:** ultra-high capacity, minimal latency, and **complete transparency** to client bit rate and framing.

#### 2. First-Generation vs Second-Generation Optical Networks (`CUE-M2-02` Master Table)
Prof. Polverini's official open-exam sample prompt (`NI00` `4/7`, `PDF p. 5`) explicitly asks for the **five technological pillars** distinguishing 1st- and 2nd-generation optical networks. Memorize this exact five-row synthesis (combining `NI02` `11/41`–`13/41` and the 4-stage historical chart on `NI02` `28/41`, `L10` lines 163–208):

| Dimension *(per `NI00` `4/7`)* | **First-Generation Optical Networks** *(Point-to-Point Fiber Links)* | **Second-Generation Optical Networks** *(Wavelength-Routed Networks)* |
| :--- | :--- | :--- |
| **1. Multiplexing** | **Electrical TDM** (`SONET/SDH`): tributaries interleaved in time slots onto one optical carrier per fiber; aggregate rate capped by $N \cdot B$ electronic clock speed. | **Optical WDM / DWDM**: up to `96` independent wavelength channels ($\lambda_1 \dots \lambda_N$) share each fiber in parallel; electronics run only at per-channel rate $B$. |
| **2. Role of Electronics & Switching** | Fiber used **solely as a point-to-point transmission pipe**. Every intermediate node converts **all** transit traffic `O -> E -> O` to switch, demux, and route in the electrical domain (zero optical pass-through; high transponder cost; loss of transparency). | **"Stay in the optical domain as much as possible" (`L09` line 153):** transit wavelengths bypass intermediate electronics via optical pass-through (`OADM`) and optical wavelength switching (`OXC`). Electronics (`O/E/O`) are pushed to the **network edge** (client adaptation/grooming) and sparse **core islands** (3R regeneration or $\lambda$-conversion). |
| **3. Fiber Types** | Early deployments used **Multimode Fiber (`MMF`)** with a thick core allowing multiple ray trajectories (*modes*) of unequal length $\implies$ severe **modal dispersion** (later 1st-gen stages migrated to `SMF`). | **Single-Mode Fiber (`SMF`)** with a very thin core ($\approx 8\text{–}10\ \mu\text{m}$) confining propagation to a single fundamental spatial mode, eliminating modal dispersion (`L10` lines 189–195). |
| **4. Light Sources & Window** | Broad-spectrum **LEDs** and later **Multi-Longitudinal-Mode (`MLM`) lasers** operating in early higher-attenuation windows ($0.85\ \mu\text{m}$ / $1.3\ \mu\text{m}$); wide spectral footprint caused **chromatic dispersion** and precluded dense channel packing. | Narrow-spectrum **Single-Longitudinal-Mode (`SLM`) lasers** centered in the **$1.55\ \mu\text{m}$ (`1550 nm`) minimum-attenuation window**, concentrating power on one precise color to minimize chromatic dispersion and pack `100 GHz` ITU channels (`L10` lines 204–207). |
| **5. Amplification / Regeneration** | Frequent electronic **`3R` regenerators** (`O/E/O`: reamplify + reshape + retime) required every short span to combat high attenuation and dispersion, locking links to specific bit rates/formats. | All-optical **`1R` optical amplifiers** (e.g., `EDFA`s) boost all WDM wavelengths simultaneously in the optical domain without `O/E/O`, drastically cutting electronic regenerator count while preserving full bit-rate transparency (`L10` lines 127–133, 207–208). |

#### 3. Architecture of a 2nd-Generation Wavelength-Routed Network (`NI02` `13/41`, `PDF p. 14`; `L09` lines 153–187)
A carrier's 2nd-generation optical plant splits geographically into two tiers (`NI_L2` p. 6):
- **Metro / Edge Rings (`OADM` rings):** Within a city (e.g., Rome), neighborhood **Central Offices** where local access networks terminate are interconnected by an optical **ring** built out of **Optical Add/Drop Multiplexers (`OADM`s)**. Most wavelengths pass optically straight through each Central Office while only local wavelengths are dropped or added.
- **Core / National Backbone (`OXC` mesh):** Major cities connect across a **meshed** national backbone of multi-port **Optical Cross-Connects (`OXC`s)** and point-to-point **Optical Line Terminals (`OLT`s)**, routing end-to-end **lightpaths** across heterogeneous clients (IP routers, Ethernet switches, SONET terminals).

#### 4. Wavelength Continuity Constraint, Spatial Reuse, and Wavelength Blocking (`L09` lines 187–201, 226–236)
When intermediate `OADM`s and `OXC`s switch light purely in the optical domain (without `O/E/O` wavelength-conversion transponders), every lightpath must obey two fundamental resource rules:
1. **Distinct-Wavelength Multiplexing & Spatial Reuse Constraint:** Two lightpaths sharing **at least one common physical fiber link** must be assigned **different wavelengths** ($\lambda_i \neq \lambda_j$). Conversely, two lightpaths traversing **link-disjoint fiber paths** *can* simultaneously reuse the exact same wavelength (for example, `Lightpath 1` on `A -> B` and `Lightpath 2` on `B -> C` can both use $\lambda_{\text{red}}$!).
2. **Wavelength Continuity Constraint:** Along its entire all-optical route from ingress to egress, a single lightpath **must keep the exact same wavelength $\lambda_k$ on every traversed fiber link** (`L09` lines 188–190; `L10` line 33).

**Key Distinction — Continuity-Induced Wavelength Blocking vs True Capacity Exhaustion (`NI_L2` p. 7; `L09` lines 191–201):**
Suppose each fiber supports two wavelengths $\{\lambda_{\text{red}}, \lambda_{\text{green}}\}$ across a 3-node topology `A — B — C` (with no direct free path bypassing `B`):

```text
Fiber A — B :   lambda_red = OCCUPIED (by A->B)     lambda_green = FREE
Fiber B — C :   lambda_red = FREE                   lambda_green = OCCUPIED (by B->C)
```

- **Is capacity exhausted?** **No!** Fiber `A—B` still has 1 free channel ($\lambda_{\text{green}}$) and fiber `B—C` still has 1 free channel ($\lambda_{\text{red}}$).
- **Why is a new connection request `A -> C` blocked?** Because **no single common wavelength is simultaneously free on both `A—B` and `B—C`**, and all-optical switching at `B` cannot convert $\lambda_{\text{green}} \to \lambda_{\text{red}}$. Installing an `O/E/O` **transponder (wavelength converter)** at `B` breaks the continuity constraint and unblocks `A -> C` (`L10` lines 33–34) — whereas if *both* $\lambda_{\text{red}}$ and $\lambda_{\text{green}}$ were occupied on `A—B` (**true capacity exhaustion**), even wavelength conversion at `B` could not admit `A -> C` over `A—B`!

> **SVG brief · 1st- vs 2nd-Generation Switching and Wavelength-Continuity Blocking:** Divide the figure into an upper comparison and a lower blocking proof. Upper half: compare *1st-Gen Node B* (every transit fiber terminates into an `O/E/O` block entering the upper *Electrical Switching Domain* before returning to fiber) against *2nd-Gen Node B* (transit wavelengths $\lambda_2, \lambda_3$ glide unbroken through the lower *Optical Switching Domain*, while only local client traffic crosses `O/E`). Lower half: draw `Node A —[Fiber 1]— Node B —[Fiber 2]— Node C` with two color slots per fiber: on `Fiber 1`, mark $\lambda_1$ `OCCUPIED` and $\lambda_2$ `FREE`; on `Fiber 2`, mark $\lambda_1$ `FREE` and $\lambda_2$ `OCCUPIED`; show a candidate `A -> C` request halted at `Node B` with callout *"Continuity Blocking: free capacity exists on every link, but no common free $\lambda$ spans both links without O/E/O conversion at B"*.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI02 - optical networks.pdf` printed slides `11/41`–`13/41` (`PDF pp. 12–14`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L2-2026-11-06.pdf` pp. 5–7; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Fig. 2.8 (`p. 24`, `PDF p. 28`); `Assets/NET PIC/net-l09-slide-13-optical-network.png`, `Assets/NET PIC/net-l09-node-domains.svg`, `Assets/NET PIC/net-l09-first-generation.svg`, `Assets/NET PIC/net-l09-second-generation.svg`, `Assets/NET PIC/net-l09-wavelength-continuity.svg`, and `Assets/NET PIC/net-l09-wavelength-blocking.svg`.

---

### 4.4 Optical Network Devices: OLT, OADM (`16 -> 10` Transponder Saving), OXC, and Muxponder Grooming

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI02` `14/41`–`20/41`, `PDF pp. 15–21`; `NI_L2` pp. 7–8; `NI_L3` pp. 1–3; `NI_Notebook` §2.6, `pp. 24–35`, `PDF pp. 28–39`; `L09` lines 201–255; `L10` lines 29–98)

#### 1. Optical Line Terminal (`OLT`) and the Economics of Transponders (`NI02` `15/41`–`16/41`, `PDF pp. 16–17`)
An **OLT** terminates the endpoints of a point-to-point WDM fiber link, multiplexing client wavelengths onto an outgoing trunk fiber and demultiplexing incoming wavelengths back to clients. Internally, a reference OLT comprises four functional building blocks (`L09` lines 203–254):

1. **Transponders (`O/E/O` signal adapters):** Placed at the boundary between each external client (IP router, Ethernet card, SONET box) and the WDM mux/demux. A client router typically transmits on a short-reach, non-ITU optical laser (e.g., around **$1.3\ \mu\text{m}$**). The transponder converts the incoming client light to electrical bits (`O -> E`), performs digital **adaptation** — encapsulating the client payload into an **OTN (Optical Transport Network) frame**, appending **Forward Error Correction (`FEC`)** parity bits for binary error detection/correction, and monitoring **ingress/egress Bit Error Rate (`BER`)** — and retransmits the framed bitstream onto a precise **ITU-grid WDM wavelength in the $1.55\ \mu\text{m}$ band** (`E -> O`).
   - *Client bypass exception (`NI02` `16/41`, `L09` lines 247–250):* If a client terminal (such as the bottom SONET card on slide `16/41`) already integrates an ITU-compliant $1.55\ \mu\text{m}$ transponder outputting the exact operator-assigned $\lambda_3$, it can connect **directly to the WDM Mux/Demux**, skipping an external OLT transponder.
   - *Cost, power, and static-$\lambda$ constraint (`L09` lines 225–236; `L10` lines 31–33):* Transponders account for the **vast majority of cost, rack footprint ("fridge-sized racks"), and electrical power consumption** in an optical network. In class, Prof. Polverini cites a benchmark cost of **EUR `20,000`–`40,000` per transponder**: populating all **`96` DWDM channels** of a single fiber terminal costs **EUR `1.9`–`3.8` million** at one endpoint alone! Moreover, a deployed transponder's output wavelength is statically configured, creating a fundamental design tension: **more transponders = more usable WDM channels and fewer blocking events, vs fewer transponders = major CAPEX/OPEX savings**.
2. **Wavelength Multiplexer / Demultiplexer (`WDM Mux / Demux`):** Passive optical components (mirrors, thin-film filters, diffraction gratings/prisms) that combine $\lambda_1 \dots \lambda_N$ onto one output fiber and split an incoming multi-wavelength beam back into separate single-$\lambda$ fibers.
3. **Optical Amplifier *(optional per span budget)*:** Boosts optical launch/receive power in the optical domain so signals survive fiber span attenuation (`L09` lines 206–207, 245–246).
4. **Optical Supervisory Channel (`OSC`, $\lambda_{\text{OSC}}$) Laser/Receiver (`NI02` `16/41`, `L09` lines 251–254):** A dedicated out-of-band wavelength $\lambda_{\text{OSC}}$ (never assigned to customer traffic) injected before the fiber span and dropped immediately at the next optical node to monitor fiber health, locate fiber cuts, and carry management/defect signaling.

#### 2. Optical Add/Drop Multiplexer (`OADM`) and the `16 -> 10` Transponder Savings Proof (`NI02` `17/41`–`18/41`, `PDF pp. 18–19`; `L10` lines 45–79)
Consider three cities `A`, `B`, and `C` arranged along a linear corridor (or a segment of a metro ring interconnecting neighborhood Central Offices) `A — B — C`. Suppose the required **logical connectivity** is (`NI_L3` p. 1; `L10` lines 55–70):
- `1` optical channel between `A` and `B`
- `1` optical channel between `B` and `C`
- `3` optical channels between `A` and `C` (high transit traffic demand passing *through* city `B`)

Therefore, fiber `A—B` carries $1 + 3 = 4$ wavelengths (say $\lambda_1$ for `A<->B`, and $\lambda_2, \lambda_3, \lambda_4$ for `A<->C`), and fiber `B—C` also carries $1 + 3 = 4$ wavelengths ($\lambda_1$ reused for `B<->C`, plus $\lambda_2, \lambda_3, \lambda_4$ continuing for `A<->C`). Compare two physical realizations at intermediate Node `B` (`NI02` `17/41`, `PDF p. 18`):

```text
(a) Back-to-Back Point-to-Point OLTs at Node B (16 Transponders Total):
  Node A (OLT)            Node B (West OLT + East OLT)            Node C (OLT)
  [4 Transponders] =====> [4 Transponders] -> O/E/O -> [4 Transponders] =====> [4 Transponders]
      (4 lambdas)          (all 4 lambdas terminated     (all 4 re-emitted)       (4 lambdas)
                            to electrical, even the 3
                            transit A<->C channels!)
  Total Transponders = 4 (at A) + 4 (at B-West) + 4 (at B-East) + 4 (at C) = 16 Transponders.

(b) Optical Add/Drop Multiplexer (OADM) at Node B (10 Transponders Total):
  Node A (OLT)                   Node B (OADM)                    Node C (OLT)
                         +--- lambda_2,3,4 optical pass-through ---+
  [4 Transponders] ====> | Demux ----------------------------> Mux | ====> [4 Transponders]
                         +--> DROP lambda_1       ADD lambda_1 ----+
                              [1 Transponder]     [1 Transponder]
                               (local B<-A)        (local B->C)
  Total Transponders = 4 (at A) + 1 (B-Drop) + 1 (B-Add) + 4 (at C) = 10 Transponders!
```

- **Exact Cost & Transparency Result:** Replacing back-to-back OLTs at `B` with an **OADM** eliminates **$16 - 10 = 6$ transponders** (**`37.5%` reduction** across the 3-node system, and **`75%` reduction at Node `B`** itself from `8` down to `2` transponders!), saving EUR `120,000`–`240,000` at a single intermediate metro site while keeping the `3` transit channels $\lambda_2, \lambda_3, \lambda_4$ **100% transparent in the optical domain**.
- **4-Port Logical Model & Wavelength Reuse (`NI_L3` p. 1; `L10` lines 73–79):** Logically, an OADM is a **4-port device** (`1` incoming WDM fiber port, `1` outgoing WDM fiber port, `1` local `DROP` port, `1` local `ADD` port) realized via **Architecture `(a)` on `NI02` `18/41`** (`WDM Demux -> optical pass-through fibers + local drop/add -> WDM Mux`). Notice that dropping $\lambda_1$ locally vacates the $\lambda_1$ slot on the outgoing multiplexed beam, so Node `B` **reuses that exact dropped wavelength $\lambda_1$** on its `ADD` port toward `C`!
  - *(Exclusion reminder per `CUE-M2-04`: OADM hardware variants `(b)` band drop, `(c)` serial single-$\lambda$ thin-film taps, and `(d)` 4-$\lambda$ tap on `NI02` `18/41` were explicitly excluded in `L10` lines 73 & 79. Also note that fixed OADMs hard-wire which $\lambda$ is dropped, whereas Reconfigurable OADMs — `ROADM`s — allow software selection of dropped wavelengths, bridging toward `OXC`s.)*

> **SVG brief · OADM `16 -> 10` Transponder Saving and 4-Port Drop/Reuse:** Stack two horizontal panels comparing Node `B` on the `A — B — C` corridor (`1` channel `A<->B` on red $\lambda_1$, `1` channel `B<->C` reusing red $\lambda_1$, `3` transit channels `A<->C` on blue/green/orange $\lambda_2..\lambda_4$). Top panel *(a) Point-to-Point OLTs*: draw `4` transponder blocks inside `Node A`, `4 + 4 = 8` transponder blocks inside `Node B` (showing $\lambda_2..\lambda_4$ unnecessarily undergoing `O/E/O`), and `4` transponder blocks inside `Node C`, annotated **`Total = 16 Transponders`**. Bottom panel *(b) OADM at Node B*: draw `Node B` with a `Demux` and `Mux`, letting $\lambda_2..\lambda_4$ glide straight across optically with zero transponders while only red $\lambda_1$ drops down to `1` local transponder and re-enters on the east side from `1` local add transponder, annotated **`Total = 10 Transponders (6 saved; transit stays all-optical)`**.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI02 - optical networks.pdf` printed slides `16/41`–`18/41` (`PDF pp. 17–19`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L3-2026-11-09.pdf` p. 1; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 2.9, 2.12–2.13 (`pp. 25, 30, 32`, `PDF pp. 29, 34, 36`); `Assets/NET PIC/net-l09-slide-16-olt.png`, `Assets/NET PIC/net-l10-slide-17-oadm-savings.png`, `Assets/NET PIC/net-l10-abc-logical-vs-physical.svg`, and `Assets/NET PIC/net-l10-oadm-4port.svg`.

#### 3. Optical Cross-Connect (`OXC`), Traffic Grooming, and the `Muxponder` (`NI02` `19/41`–`20/41`, `PDF pp. 20–21`; `L10` lines 80–98)
While an `OADM` sits on a ring with **one input WDM trunk fiber and one output WDM trunk fiber** (plus local add/drop), a meshed national backbone junction requires switching arbitrary wavelengths across **many input WDM fibers and many output WDM fibers** (high nodal degree, tens to hundreds of ports). That multi-fiber core switch is an **Optical Cross-Connect (`OXC`)**:
- **All-optical MEMS switching core (`L10` lines 84–91; `NI_L3` p. 2):** Each incoming fiber first passes through a `WDM Demux` separating its constituent colors $\lambda_1 \dots \lambda_N$. Each separated light beam enters a spatial **switching matrix of electronically tiltable micro-mirrors (`MEMS`)** before feeding the outgoing `WDM Mux` stages. During **connection setup**, the centralized management system tilts the mirrors at every traversed `OXC` so an incoming $\lambda_k$ on `Input Fiber i` reflects cleanly onto `Output Fiber j`, provisioning or rerouting lightpaths remotely in software without manual fiber patching.
- **Hybrid electrical capabilities (`NI02` `20/41`, `PDF p. 21`) — `Traffic Grooming` & `Muxponders` (`L10` lines 93–98; `NI_L3` p. 2):** Dedicating an entire `100 Gbps` or `400 Gbps` wavelength (and its EUR `20k–40k` transponder) to a small regional ISP needing only `10 Gbps` wastes `90%` of the transponder's capacity. **Traffic grooming** solves this in the electrical domain: $k$ low-bit-rate customer tributaries $f_1 \dots f_k$ (e.g., multiple `10 Gbps` streams) first enter an **electrical TDM multiplexer** that packs them into one high-rate `100 Gbps` electrical frame (via `OPU` containers, §4.6), which then drives **a single shared transponder** onto one WDM wavelength $\lambda_1$. The combined device (**TDM Multiplexer + Optical Transponder**) is called a **muxponder** (`L10` line 97). Similarly, an `OXC` equipped with optional electrical transponder/switching cards can perform intermediate **wavelength conversion** and **protection switching**.

---

### 4.5 All-Optical Subnetworks, Signal Impairments, `1R/2R/3R` Regeneration, and 4-Stage Evolution

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-01 & CUE-M2-02]` · `[Slide + Transcript + Whiteboard]` (`NI02` `21/41`–`28/41`, `PDF pp. 22–29`; `NI_L3` pp. 2–5; `NI_Notebook` §2.7–§2.8, `pp. 35–42`, `PDF pp. 39–46`; `L10` lines 99–208)

#### 1. Why Real Carriers Form All-Optical Subnetworks (`NI02` `22/41`–`23/41`, `PDF pp. 23–24`; `L10` lines 99–117)
Ideally, a carrier would build one planetary **all-optical network** where electronics exist solely at the client edges, achieving universal transparency. Physically, analog optical propagation accumulates noise and distortion (`SNR` drops with distance), and meshed routing occasionally hits wavelength-continuity deadlocks. Whenever an intermediate core node must perform **digital signal regeneration (`2R`/`3R`)**, **wavelength conversion ($\lambda_1 \to \lambda_2$)**, or **BER / sub-wavelength grooming**, the signal must cross temporarily into the **electrical domain (`O/E/O`)**.

Those intermediate `O/E/O` islands partition a large carrier backbone into multiple **all-optical subnetworks** (`NI02` `23/41`) — directly analogous to how Layer-3 IP routers partition a campus into separate Layer-2 Ethernet LANs (`L10` lines 107–110):
- **At the network edge:** electronics (`O/E/O`) are mandatory for **client adaptation** (mapping heterogeneous client rates/wavelengths into homogeneous ITU-grid OTN frames).
- **Inside the core (between all-optical subnetworks):** electronics (`O/E/O`) are deployed sparingly for **regeneration** and **wavelength conversion**.

#### 2. Three Physical Signal Impairments Along Optical Fiber (`NI02` `24/41`, `PDF p. 25`; `NI_L3` pp. 3–5; `L10` lines 118–126, 177–207)
Suppose a transponder encodes the binary sequence `10110` via On-Off Keying (`1` = rectangular laser pulse of duration $T$, `0` = laser off for $T$; `L10` lines 135–139). As that pulse train travels down tens or hundreds of kilometers of glass fiber, three distinct physical phenomena corrupt it:

1. **Attenuation (Power Loss):** Glass absorption and scattering reduce pulse amplitude (optical energy/power drops in $\text{dB/km}$), pushing the `1` level closer to the receiver's noise floor and decision threshold.
2. **Distortion (Pulse Shape Deformation):** Non-ideal channel response and wavelength-dependent propagation speeds deform the clean rectangular pulse profile into an irregular, rounded waveform.
3. **Dispersion (Temporal Pulse Broadening, $T' > T$):** Energy from a transmitted pulse of duration $T$ spreads out in time to duration $T' > T$, causing adjacent bit pulses to overlap (**Inter-Symbol Interference**, corrupting `0`s into `1`s and raising `BER`). In `L10` (lines 178–206; `NI_L3` pp. 4–5), Prof. Polverini distinguishes the two physical mechanisms behind pulse spreading/deformation in fiber:
   - **Modal Dispersion (in thick-core Multimode Fiber, `MMF`):** An optical fiber consists of an inner glass **core** surrounded by a lower-refractive-index **cladding** that traps light via total internal reflection. When the core is wide (`MMF`), a single input pulse splits across many geometric ray trajectories (**modes**): the straight axial ray travels the shortest path, while high-angle bouncing rays travel significantly longer zig-zag paths. Arriving at staggered times, these rays stretch pulse duration from $T$ to $T' > T$. **Fix:** shrink the core to a few micrometers (**Single-Mode Fiber, `SMF`**) so all energy follows essentially one axial mode of uniform path length.
   - **Chromatic Dispersion / Distortion (even in thin-core `SMF` when the source spectrum is wide):** Even inside a single-mode core, the speed of light in glass depends on wavelength ($v(\lambda) = c / n(\lambda)$). If a transmitter (an `LED` or `MLM` laser) spreads **one client's bit pulse across multiple colors**, faster wavelength components arrive ahead of slower wavelength components, smearing and distorting the pulse shape. **Fix:** pair dispersion-engineered fiber with a **Single-Longitudinal-Mode (`SLM`) laser** that concentrates all emitted power onto one narrow monochromatic line at `1.55 um`.

#### 3. `1R`, `2R`, and `3R` Regeneration and the Transparency Ladder (`NI02` `25/41`–`27/41`, `PDF pp. 26–28`; `L10` lines 127–162)

| Regenerator Class | Domain & Hardware | Impairments Countered | Residual Defects Left Untouched | Transparency Impact (`CUE-M2-01`) |
| :--- | :--- | :--- | :--- | :--- |
| **`1R` (Re-amplification)** | **Purely Optical** *(Optical Amplifier, e.g. `EDFA` — **no `O/E/O`**)* | **Attenuation only** (multiplies total optical waveform amplitude). | **Amplifies accumulated noise alongside the signal** (`SNR` cannot improve) and preserves **all pulse distortion and dispersion**. Usable only while input `SNR` remains high enough (`L10` lines 129–131). | **100% Transparent:** amplifies analog or digital signals of any bit rate, pulse shape, modulation, and multiple WDM wavelengths simultaneously **inside an all-optical subnetwork**. |
| **`2R` (Re-amplification + Reshaping)** | **Electrical (`O/E/O`)** *(photodiode + threshold decision + pulse shaper, **no clock recovery**)* | **Attenuation + Distortion** (amplifies, compares against a power/duration threshold to decide `0` vs `1`, and emits clean rectangular pulses). | **Dispersion-induced timing drift (`timing jitter`) remains!** Because pulse broadening shifts threshold-crossing instants, reconstructed rectangular edges drift in time relative to the original bit grid (`NI02` `26/41`; `L10` lines 148–155). | **Partial Loss of Transparency:** requires `O/E/O` (splits all-optical subnetworks) and assumes a specific **digital pulse shape** (e.g., rectangular OOK, incompatible with arbitrary analog/Gaussian waveforms), though **still bit-rate transparent** (`NI02` `26/41`) because it uses no clock recovery circuit. |
| **`3R` (Re-amplification + Reshaping + Retiming)** | **Electrical (`O/E/O` Transponder)** *(adds **clock recovery / PLL synchronization**)* | **Attenuation + Distortion + Dispersion / Jitter** (re-synchronizes every reshaped bit pulse to the exact recovered sender clock period $T$, outputting a **"fresh" digital copy**). | Any bit error already committed before the decision threshold (where noise pushed a `0` above threshold or a `1` below) becomes permanent unless corrected by `OTN FEC`. | **Lowest Transparency:** requires `O/E/O` **and** explicit hardware knowledge of both **pulse format/encoding and exact client bit rate (clock frequency)** (`NI02` `27/41`; `L10` lines 155–162). |

#### 4. Four-Stage Historical Evolution of Optical Transmission Systems (`NI02` `28/41`, `PDF p. 29`; `L10` lines 163–208)
Slide `28/41` traces how overcoming each physical impairment progressively eliminated expensive electronic `3R` regenerators along long-haul trunks:
- **Stage `(a)` Early 1st-Gen (`LED` + Multimode Fiber + TDM):** Broad-spectrum `LED` in higher-attenuation window + modal dispersion in `MMF` $\implies$ **dense chain of `3R` (`O/E/O`) regenerators** after very short fiber spans.
- **Stage `(b)` Mid 1st-Gen (`MLM` Laser at $1.3\ \mu\text{m}$ + Single-Mode Fiber + TDM):** Thin-core `SMF` eliminates modal dispersion + `1.3 um` laser lowers attenuation $\implies$ **noticeably fewer `3R` regenerators**, though `MLM` multi-line spectrum still causes chromatic dispersion.
- **Stage `(c)` Late 1st-Gen (`SLM` Laser at $1.55\ \mu\text{m}$ + Single-Mode Fiber + TDM):** Narrow monochromatic `SLM` laser suppresses chromatic dispersion + `1.55 um` window hits minimum silica attenuation (`~0.15–0.2 dB/km`) $\implies$ **very wide spacing between `3R` regenerators**, but capacity remains capped by single-wavelength TDM electronics.
- **Stage `(d)` 2nd-Gen Optical Network (Multiple `SLM` Lasers at $1.55\ \mu\text{m}$ + `WDM Mux/Demux` + `SMF` + `1R` Optical Amplifiers):** Parallel WDM wavelengths break the TDM electronic clock barrier, and all-optical `1R` amplifiers replace intermediate `3R` `O/E/O` boxes across an entire all-optical subnetwork.

> **SVG brief · `10110` Signal Impairments, `1R/2R/3R` Waveforms, and 4-Stage Evolution:** Create a two-column study chart. Left column (*Waveform Trace on `10110`*): top trace shows ideal transmitted rectangular pulses `1-0-1-1-0` on clock grid `0, T, 2T, 3T, 4T, 5T`; second trace shows degraded fiber output (shrunk height = *attenuation*, rounded noisy tops = *distortion*, widened tails spilling past `T` boundaries = *dispersion*); below, show three outputs side by side — `1R` (taller waveform with noise spikes and distortion magnified equally), `2R` (clean rectangular pulses whose rising/falling edges are shifted off the dashed `kT` clock ticks = *residual timing jitter*), and `3R` (clean rectangular pulses locked squarely onto the dashed `kT` clock ticks). Right column (*Stages `(a)`–`(d)`*): four horizontal fiber links from `Tx` to `Rx` showing dense half-optical/half-electrical `3R` boxes in `(a) LED + MMF`, sparser `3R` boxes in `(b) MLM 1.3 um + SMF`, minimal `3R` boxes in `(c) SLM 1.55 um + SMF`, and multi-$\lambda$ `WDM Mux/Demux` with purely optical `1R` triangle amplifiers in `(d)`.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI02 - optical networks.pdf` printed slides `23/41`–`28/41` (`PDF pp. 24–29`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L3-2026-11-09.pdf` pp. 2–5; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 2.17–2.24 (`pp. 35–41`, `PDF pp. 39–45`); `Assets/NET PIC/net-l10-all-optical-subnets.svg` and `Assets/NET PIC/net-l10-slide-23-all-optical.png` through `Assets/NET PIC/net-l10-slide-27-3r.png`.

---

### 4.6 Control & Management Planes, OTN Layered Stack, `129-Alarm` Suppression (`FDI`/`BDI`), and Optical Overhead

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-05, CUE-M2-06, CUE-M2-12]` · `[Slide + Transcript + Whiteboard]` (`NI02` `29/41`–`41/41`, `PDF pp. 30–42`; `NI_L3` p. 6; `NI_L4` pp. 1–4; `NI_L5` pp. 1–2; `NI_Notebook` §2.9–§2.11, `pp. 42–53`, `PDF pp. 46–57`; `L10` lines 209–241; `L11` lines 15–243; `L12` lines 1–90)

#### 1. Data, Control, and Management Planes & the Centralized `NMS -> EMS` Hierarchy (`L10` lines 209–240; `L11` lines 17–70)

| Functional Plane | Primary Responsibility | Execution Timescale | Hardware / Architecture in Optical Transport |
| :--- | :--- | :--- | :--- |
| **Data Plane** | Forwards/switches actual customer traffic (IP packet lookup & TTL decrement in routers; passive WDM muxing, `1R` amplification, and MEMS mirror reflection along active lightpaths). | **Continuous / per-bit or nanoseconds per packet** (`100G–1T` line speed). | Rigid, ultra-fast physical hardware (fibers, filters, MEMS mirrors, `O/E/O` ASICs). |
| **Control Plane** | Computes routes, allocates wavelengths/labels, and installs forwarding/switching state when connections are requested or topologies change. | **Seconds to minutes** (event-driven upon setup request or link failure). | Software algorithms; **distributed** in classic IP (`OSPF` on every router) vs **centralized** in optical carrier networks. |
| **Management Plane** | Operator configuration (CLI or automated APIs), equipment inventory, continuous SLA **performance monitoring** (`BER`, optical power), and **fault management** (alarm localization). | **Continuous polling + multi-month/year lifecycle**. | Centralized **Network Management System (`NMS`)** communicating through vendor **Element Management Systems (`EMS`)** (`NI02` `30/41`, `PDF p. 31`). |

- **Why the intermediate `EMS` tier exists (`L10` lines 229–235; `L11` lines 39–45):** Multi-million-euro optical hardware suffers from strong **vendor ossification** (closed, proprietary device interfaces with limited direct cross-vendor interoperability). If a carrier deploys Nokia `OXC`s alongside Cisco `OLT`s, Nokia's `EMS` manages Nokia shelves and Cisco's `EMS` manages Cisco shelves; each `EMS` then exposes standardized northbound APIs to the carrier's single overarching **`NMS`** ("the brain" tracking topology, inventory, active lightpaths, performance, and faults).

#### 2. Encapsulation Discipline & the OTN Six-Layer Architecture (`NI02` `32/41`–`35/41`, `PDF pp. 33–36`; `L11` lines 71–161; `L12` lines 5–42)
In any layered stack, two universal architectural laws govern visibility (`L11` lines 75–120):
1. **Peer-Destination Decapsulation Rule:** Moving down the stack adds encapsulation headers; moving up strips them **only at the node that is the destination of that specific layer**. *(Prof. Polverini's `R1 — Ethernet Switch — R2` reminder, `L11` lines 81–95: `R1` encapsulates an IP packet destined for a remote host inside an Ethernet frame whose destination MAC is `R2`'s ingress interface; the intermediate L2 switch forwards the Ethernet frame without decapsulating IP because the switch is not the L2 destination, whereas `R2` strips Ethernet because `R2` IS the L2 destination, then forwards the IP packet without stripping IP because `R2` is not the final L3 host!)*
2. **Client-Granularity vs Infrastructure-Visibility Trade-Off (`L11` lines 96–120; `L12` lines 21–42):**
   - **Upper layers** hide physical equipment details while preserving **fine-grained visibility of individual customer flows** $\implies$ **ideal for monitoring customer SLA quality (`BER`)**.
   - **Lower layers** multiplex all customers together (losing individual client visibility) while exposing **every individual physical component** (muxes, amplifiers, fiber spans) $\implies$ **ideal for localizing faulty hardware**.

The **ITU-T OTN (Optical Transport Network)** standard splits into **three upper electronic digital sublayers** (`OPU`, `ODU`, `OTU`) and **three lower analog optical sublayers** (`OCh`, `OMS`, `OTS`), ordered strictly from top (client edge) to bottom (single fiber span):

```text
=========================== ELECTRICAL DOMAIN (Digital Frames & Headers) ===========================
  [ Client PDU ]       IP packet / Ethernet frame / SONET stream (owned by Client domain)
        |
        v  + OPU Header (Adaptation & Sub-Wavelength TDM Grooming: OPU1, OPU2, ..., OPU4)
  [    OPU     ]  Optical Channel Payload Unit  (Note: orally called "Optical Packet Unit" in L11/L12)
        |          Scope: End-to-end client adaptation into fixed-rate transponder capacity (e.g. 10x10G -> 100G)
        v  + ODU Header (End-to-End Provider Path Trace, Tandem Monitoring, ODU-FDI/BDI)
  [    ODU     ]  Optical Channel Data Unit
        |          Scope: End-to-end across the ENTIRE optical provider network (crosses intermediate O/E/O!)
        v  + OTU Header + FEC Trailer (Frame Delineation, Forward Error Correction, BER, OTU-FDI/BDI)
  [    OTU     ]  Optical Channel Transport Unit
        |          Scope: Point-to-point electrical span across ONE single all-optical subnetwork
========|=================== O/E/O Transponder Boundary (Bits <-> Light Rays) ======================
        v
============================ OPTICAL DOMAIN (Analog Wavelengths & Light) ===========================
  [    OCh     ]  Optical Channel (single client wavelength lambda_i; Pilot Tone overhead)
        |          Scope: Single-lambda lightpath from ingress transponder to egress/regen transponder
        |                 across ONE all-optical subnetwork (switches optically through OADMs/OXCs)
        v  WDM Multiplexing (combines lambda_1 ... lambda_N onto one fiber)
  [    OMS     ]  Optical Multiplex Section (multi-lambda WDM beam)
        |          Scope: Between adjacent WDM Mux/Demux stages (OLT <-> OADM <-> OXC; hides 1R amps!)
        v  Amplifier-by-Amplifier Fiber Segmentation (+ dedicated lambda_OSC per fiber span)
  [    OTS     ]  Optical Transmission Section
                   Scope: Single physical fiber span between ANY two adjacent optical devices
                          (OLT <-> 1R Amplifier, 1R Amplifier <-> 1R Amplifier, 1R Amplifier <-> OADM)
====================================================================================================
```

*(Note on `NI02` `34/41`–`35/41`: slides also label `OCC` [Optical Channel Carrier, the physical modulated wavelength carrying an `OCh`] and "Non-associated overhead" [out-of-band signaling like $\lambda_{\text{OSC}}$ that travels outside the client payload frame]. Note also `CUE-M2-05`: `OPU` rate adaptation — selecting sized containers `OPU1`, `OPU2`, `OPU4` so a `10 Gbps` client occupies one slot of a `100 Gbps` transponder while leaving remaining slots for other groomed clients — was taught in full at `L12` lines 7–21!)*

#### 3. Performance Monitoring Indicators & Fault Management (`129-Alarm` Storm + `FDI`/`BDI` Escalation)
To verify SLAs and localize failures, OTN combines three management primitives (`NI02` `36/41`–`39/41`, `PDF pp. 37–40`; `L11` lines 163–221):
1. **Bit Error Rate (`BER` — Electrical Domain Only):** Fraction of corrupted bits detected/corrected via `OTU` `FEC` parity (`OPU/ODU/OTU` boundary). Impossible to measure inside the optical domain where bits do not exist.
2. **Optical Power (dBm — Optical Domain):** Measured per fiber span (`OTS`/`OMS` via $\lambda_{\text{OSC}}$ or photodiodes) or per wavelength (`OCh` via Pilot Tone). Power dropping below threshold signals excessive attenuation or a fiber cut.
3. **Path Trace (Unique Element / Connection Identifiers):** Because a national carrier manages tens of thousands of fibers and lightpaths, every fiber (`OTS`), optical channel (`OCh`), and digital trail (`OTU`/`ODU`) carries a unique **trace identifier** (e.g., endpoint router IPs) to verify correct wiring and pinpoint which element failed (`L11` lines 175–179).

**The Alarm Storm Problem — Exact `129-Alarm` Derivation (`NI02` `38/41`, `PDF p. 39`; `L11` lines 185–189):**
Suppose **32 end-to-end lightpaths** traverse a 4-node optical chain `Node 1 —[X]— Node 2 — Node 3 — Node 4 — ...` and the single physical fiber between `Node 1` and `Node 2` is cut:
- `Node 2` (immediately downstream of the severed fiber) detects loss of incoming `OTS` supervisory power and sends **`1` physical fiber-cut (`OTS`) alarm** to the `NMS`.
- Simultaneously, the `32` channel transponders/monitors at `Node 2`, `Node 3`, `Node 4`, and the far endpoint (`4` downstream monitoring points along the chain) each detect loss of light on all `32` individual lightpaths, firing $4 \times 32 = 128$ secondary channel alarms!
- Total simultaneous alarms flooding the `NMS` for **one single fiber cut**:
  $$
  N_{\text{alarms}} = 1\text{ (root-cause OTS alarm)} + 4 \times 32\text{ (secondary lightpath alarms)} = 1 + 128 = 129\text{ alarms}
  $$

**Alarm Suppression via Defect Indications (`FDI` vs `BDI`) — Worked Multi-Subnetwork Trace (`NI02` `39/41`, `PDF p. 40`; `L11` lines 190–221; `CUE-M2-06` & `CUE-M2-12`):**
To isolate the single root cause, OTN runs **alarm suppression**: the first device **immediately downstream** of the failed component raises its root-cause alarm to the `NMS` **and** injects **Defect Indication (`DI`)** signals. Any node receiving a `DI` knows the failure happened upstream of itself and **suppresses its own redundant alarms to the `NMS`**.

Lock in the exact directional definitions (`NI02` `39/41`; `NI_Notebook` Fig. 2.28, `p. 50`) — ignoring the brief oral slip at `L12` lines 51–53:
- **`FDI` (Forward Defect Indication):** propagates **downstream (forward)** in the **same direction as the disrupted data signal** to silence downstream nodes.
- **`BDI` (Backward Defect Indication):** propagates **upstream (backward)** in the **opposite direction** back to the upstream transmitter so it knows its outgoing span failed.

Trace every sublayer step on `NI02` slide `39/41` (`OLT A —[X cut]— Amp B — Amp C — OADM D — OXC/Regen E`, where `Node E` contains `O/E/O` transponders feeding two downstream all-optical subnetworks `F—G` and `H—I`):

```text
  |<------------------- All-Optical Subnetwork 1 ------------------->| |<-- Subnetwork 2a/2b -->|
                                                                     (O/E/O)     +--> [F]--->[G]
  [OLT A] ===X===> [Amp B] ======> [Amp C] ======> [OADM D] =======> [Node E] ===|
          <-------         ------>         ------>          ------->    |        +--> [H]--->[I]
          OTS-BDI          OMS-FDI         OMS-FDI          OCh-FDI     +--> ODU-FDI (electrical
         (upstream)      (downstream)    (downstream)     (downstream)       end-to-end across B!)
             ^
      [Amp B raises the SINGLE root-cause "OTS failure alarm" to NMS!]
```

1. **At `Amplifier B` (first node downstream of cut `A—X—B`):** `Amp B` sees loss of incoming `OTS` signal ($\lambda_{\text{OSC}}$ lost) and raises the **only unsuppressed root-cause `OTS failure alarm`** to the `NMS`.
   - Why not propagate `OTS-FDI` past `Amp B`? Because fiber span `B—C` is physically healthy (`Amp C`'s local `OTS` span from `B` has normal optical power from `B`'s `OSC` laser, so `Amp C` never raises an `OTS` alarm; `L11` lines 206–211).
   - Instead, `Amp B` sends **`OTS-BDI` upstream** (`B -> A`) to notify `OLT A`, and escalates one layer up to send **`OMS-FDI` downstream** (`B -> C -> D`) via $\lambda_{\text{OSC}}$ because the entire multiplexed WDM group coming from `A` is missing!
2. **At `OADM D` (end of the `A..D` `OMS` section):** `OADM D` demultiplexes the missing wavelengths from `A` (suppressing its own `OMS` alarm upon receiving `OMS-FDI`) and merges healthy local `ADD` wavelengths onto fiber `D—E`. Because fiber `D—E`'s `OMS` now mixes dead channels (from `A`) with healthy channels (added at `D`), `D` cannot declare the whole `D—E` `OMS` dead — it escalates one layer higher and sends per-channel **`OCh-FDI` downstream** (`D -> E`) only for the affected channels from `A` (`L11` lines 215–217)!
3. **At `Node E` (`O/E/O` boundary into Subnetworks `F—G` and `H—I` — `CUE-M2-06` Moodle Exam Target!):** `Node E`'s transponders terminate **All-Optical Subnetwork 1** (`OCh` and `OTU` end here!). Receiving `OCh-FDI` suppresses `Node E`'s transponder alarms. Across the electrical backplane into the new outgoing wavelengths of **All-Optical Subnetworks `F—G` and `H—I`**, fresh optical carriers (`OTS`, `OMS`, `OCh`) are healthy — **only the end-to-end electronic `ODU-FDI` flag is propagated downstream from `E` to `G` and `I`**! *(This proves why Moodle graded answer `(d) only ODU-FDI are propagated from A to B` is 100% right and `OTS-FDI` is wrong.)*

#### 4. Optical Layer Overhead Comparison Matrix (`NI02` `40/41`–`41/41`, `PDF pp. 41–42`; `L11` lines 221–242; `L12` lines 55–89)
Adding management headers in the **electrical domain** is trivial (extra digital bytes in `OTU`/`ODU`). Adding "overhead" in the **analog optical domain** without `O/E/O` conversion uses two physical techniques (`NI02` `40/41`):
- **Optical Supervisory Channel (`OSC`, $\lambda_{\text{OSC}}$):** A dedicated wavelength (e.g., `1510 nm` outside the client band) transmitted by its own low-cost transceiver on **every individual fiber span (`OTS`)**, dropped and re-injected at every amplifier, `OADM`, and `OXC` (never amplified through as a client lightpath).
- **Pilot Tone:** A small, low-power sub-modulation tone placed inside the **unused frequency guard band** immediately adjacent to a specific client wavelength $\lambda_i$ by that client's ingress transponder (`L11` lines 234–242; `L12` lines 57–63). Its power must remain much lower than $\lambda_i$ so it does not interfere with client data, giving it low bit rate — just enough to encode that `OCh`'s unique trace ID and let intermediate nodes tap its optical power without `O/E/O`.

Memorize `NI02` slide `41/41` (`Table 2.1` in `NI_Notebook.pdf`, `p. 52`) and the causal **why** behind every cell (`L12` lines 65–89):

| Overhead Type | Domain & Scope | Path Trace Supported | Defect Indicators (`FDI`/`BDI`) | Performance Monitoring | Client Compatibility |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Optical Supervisory Channel (`OSC`)** | Optical (out-of-band dedicated $\lambda_{\text{OSC}}$, terminated **per fiber span**) | **`OTS`** *(1-to-1 mapped to a single fiber span; does not follow an `OCh` end-to-end)* | **`OTS`, `OMS`, `OCh`** *(survives upstream fiber cuts because downstream node `B` generates fresh $\lambda_{\text{OSC}}$ onto healthy span `B->C`!)* | **`None`** *(for individual clients: $\lambda_{\text{OSC}}$ comes from a separate laser, so if client transponder $\lambda_1$ dies, $\lambda_{\text{OSC}}$ stays completely healthy!)* | **`Any`** (transparent) |
| **Pilot Tone** | Optical (guard-band sub-tone bound **1-to-1 to client $\lambda_i$** across one all-optical subnet) | **`OCh`** *(travels inseparably with $\lambda_i$ through `OADM`s/`OXC`s)* | **`None`!** *(Critical `L12` lines 77–85 cue: when a fiber cut kills $\lambda_i$, its pilot tone dies with it — downstream `Amp B` has no transponder on $\lambda_i$ to re-originate a pilot tone!)* | **`Optical power`** *(tracking the pilot tone's power tracks that exact client channel $\lambda_i$'s optical health)* | **`Any`** (transparent) |
| **Rate-Preserving (`OTN` Digital Headers)** | Electrical (`OTU`/`ODU` digital wrapper + `FEC` at `O/E/O` boundaries) | **`OTU`, `ODU`** *(per all-optical subnet and end-to-end across subnets)* | **`OTU`, `ODU`** *(digital header flags carried across `O/E/O` boundaries into subsequent subnets)* | **`BER` (Bit Error Rate)** *(exact binary error count via `OTU` `FEC` — impossible in optical domain)* | **`Any`** (via `OPU` adaptation) |

> **SVG brief · OTN 6-Layer Stack, `FDI`/`BDI` Staircase Escalation, and `OSC` vs Pilot Tone Spectrum:** Build a two-panel master reference. Top panel (*Multi-Subnetwork Fault & Overhead Scope*): draw `Client -> OLT A —[X Fiber Cut]— Amp B — Amp C — OADM D — OXC/Regen E (O/E/O) — OLT F -> Client`; show per-span green `OSC` loops dropping at every device (`A-B`, `B-C`, `C-D`, `D-E`, `E-F`), continuous blue `Pilot Tone / OCh` arches spanning each all-optical subnetwork (`A..E` and `E..F`), and end-to-end purple `ODU` bar spanning `A..F`; overlay the red fault arrows from `Amp B` (`OTS-BDI` left to `A`; staircase `OMS-FDI` right to `D` -> `OCh-FDI` to `E` -> `ODU-FDI` across `E..F`). Bottom panel (*WDM Spectrum Inset*): plot two high-power client lobes $\lambda_1, \lambda_2$, a tiny low-power *Pilot Tone* spike tucked into $\lambda_1$'s guard band, and a separate out-of-band supervisory carrier $\lambda_{\text{OSC}}$.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI02 - optical networks.pdf` printed slides `30/41`–`41/41` (`PDF pp. 31–42`); whiteboards `Assets/SLIDES/SECOND MODULE/NI_L4-2026-11-16.pdf` pp. 1–4 and `Assets/SLIDES/SECOND MODULE/NI_L5-2026-11-23.pdf` pp. 1–2; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 2.25–2.29 & Table 2.1 (`pp. 44–53`, `PDF pp. 48–57`).

---

### 4.7 Part II Practice Checkpoint (`OPEN-M2-03..06`, `MCQ-M2-05..12`)

*Attempt each item before consulting [Section 8.2](#82-part-ii-checkpoint-solutions).*

- **`OPEN-M2-03` (`OFFICIAL SAMPLE` — `NI00` `4/7`, 20-min / 1-page):** *"What are the main differences between first- and second-generation optical networks? Address multiplexing, electronics, fiber types, light sources, and amplification."*
- **`OPEN-M2-04` (20-min / 1-page):** With reference to **Fault Management in an Optical Transport Network (OTN)**, explain through a concrete multi-node example (1) why a single fiber cut causes an alarm storm (deriving the `129`-alarm count for `32` lightpaths), (2) how `FDI` and `BDI` suppress redundant alarms across `OTS`, `OMS`, `OCh`, and `ODU` sublayers, and (3) why **Pilot Tones cannot carry Defect Indicators** whereas the **Optical Supervisory Channel (`OSC`)** and **electronic `OTU`/`ODU` headers** can.
- **`OPEN-M2-05` (20-min / 1-page):** Explain the role and internal architecture of an **OLT**, an **OADM** (architecture `(a)`), and an **OXC** in a second-generation optical network. Prove numerically on a 3-node `A—B—C` corridor (`1` channel `A–B`, `1` channel `B–C`, `3` channels `A–C`) how replacing back-to-back OLTs with an OADM reduces transponder count, and explain how **traffic grooming (`muxponder` / `OPU`)** allows multiple low-rate customers to share a single transponder.
- **`OPEN-M2-06` (Short synthesis):** Describe the three physical impairments affecting an optical pulse train (`10110`) along a fiber (distinguishing modal vs chromatic dispersion), and compare **`1R`**, **`2R`**, and **`3R` regeneration** in terms of domain, impairments corrected, residual jitter/noise, and progressive loss of service transparency.

- **`MCQ-M2-05` (`OFFICIAL SAMPLE` — `NI00` `3/7`):** In an all-optical network, which function is **not** available?
  - `(a)` Wavelength conversion
  - `(b)` Adding/dropping client signals
  - `(c)` Wavelength multiplexing
  - `(d)` `1R` regeneration

- **`MCQ-M2-06` (`CUE-M2-06` — Moodle-verified historical item):** Consider two all-optical subnetworks `A` and `B` interconnected through an `OXC` equipped with `O/E/O` regeneration/transponder cards. Assuming a fiber cut occurs inside subnetwork `A` along a multi-subnetwork lightpath traversing `A` into `B`, which defect indications propagate from subnetwork `A` into subnetwork `B`?
  - `(a)` All `FDI` signals (`OTS-FDI`, `OMS-FDI`, `OCh-FDI`, and `ODU-FDI`) propagate from `A` to `B`
  - `(b)` Only `OTS-FDI` signals propagate from `A` to `B`
  - `(c)` No `FDI` signals of any layer propagate from `A` to `B`
  - `(d)` Only `ODU-FDI` signals propagate from `A` to `B`

- **`MCQ-M2-07`:** Why did second-generation optical transport networks adopt **Wavelength Division Multiplexing (`WDM`)** over **Time Division Multiplexing (`TDM`)** to scale single-fiber capacity?
  - `(a)` Because `WDM` allows intermediate optical switches to buffer packets in optical RAM during congestion
  - `(b)` Because `TDM` forces endpoint electronics to operate at the aggregate bit rate $N \cdot B$, hitting an electronic clock-speed ceiling, whereas `WDM` keeps each channel's electronics running at its individual tributary rate $B$
  - `(c)` Because `WDM` eliminates fiber attenuation at `0.85 um`, removing the need for optical amplifiers on transoceanic cables
  - `(d)` Because `TDM` is a statistical multiplexing scheme incapable of providing deterministic bandwidth

- **`MCQ-M2-08`:** Along a two-hop all-optical route `A — B — C` (with no `O/E/O` transponders at intermediate node `B`) where each fiber supports `{lambda_1, lambda_2, lambda_3}`, suppose `A—B` currently has `{lambda_1, lambda_2}` occupied (`lambda_3` free) and `B—C` currently has `{lambda_2, lambda_3}` occupied (`lambda_1` free). A new lightpath request arrives from `A` to `C` over `A—B—C`. What happens and why?
  - `(a)` It is admitted by assigning `lambda_3` on `A—B` and optically switching it onto `lambda_1` at `B` via `MEMS` mirrors
  - `(b)` It is blocked due to true capacity exhaustion because at least one fiber link along `A—B—C` has zero free wavelengths
  - `(c)` It is blocked due to the **wavelength continuity constraint**, because no single common wavelength is free on both `A—B` and `B—C` simultaneously
  - `(d)` It is admitted by encapsulating `lambda_3` inside `lambda_1` via optical label stacking at `B`

- **`MCQ-M2-09`:** Consider a linear 3-node corridor `A — B — C` supporting `2` channels between `A` and `B`, `2` channels between `B` and `C`, and `5` pass-through channels between `A` and `C`. How many transponders are saved across the entire 3-node system by deploying an **OADM** at Node `B` instead of two back-to-back point-to-point **OLTs** at Node `B`?
  - `(a)` `5` transponders saved (`28 -> 23`)
  - `(b)` `10` transponders saved (`28 -> 18`)
  - `(c)` `14` transponders saved (`28 -> 14`)
  - `(d)` `6` transponders saved (`16 -> 10`)

- **`MCQ-M2-10`:** Which statement accurately distinguishes a **`2R` regenerator** from both a **`1R` amplifier** and a **`3R` regenerator**?
  - `(a)` `2R` operates purely in the optical domain without `O/E/O` conversion and removes timing jitter
  - `(b)` `2R` performs `O/E/O` conversion to re-amplify and reshape distorted digital pulses without recovering the bit clock, leaving dispersion-induced timing jitter uncompensated while remaining bit-rate transparent
  - `(c)` `2R` requires exact knowledge of the client clock rate to re-synchronize bit boundaries, whereas `3R` is bit-rate transparent
  - `(d)` `2R` eliminates modal dispersion inside multimode fibers without splitting an all-optical network into subnetworks

- **`MCQ-M2-11`:** With reference to the **Forward Defect Indicator (`FDI`)** in OTN fault management:
  - `(a)` It is generated by the node immediately **upstream** of a fiber cut and travels backward toward the source
  - `(b)` It can only be generated and transported in the electrical domain via `ODU` headers
  - `(c)` It is generated by the node immediately **downstream** of a failure and propagates forward in the direction of the disrupted flow so downstream nodes suppress redundant alarms to the `NMS`
  - `(d)` It is carried across severed fiber spans by the low-power **Pilot Tone** inside each client wavelength's guard band

- **`MCQ-M2-12`:** Which management task **can** be accomplished using an optical **Pilot Tone** (and **cannot** be accomplished using the per-span **Optical Supervisory Channel `OSC`** alone)?
  - `(a)` Measuring the exact binary Bit Error Rate (`BER`) of an `OTU` frame
  - `(b)` Monitoring the optical power and `OCh` path trace of an **individual client wavelength** across an all-optical subnetwork, including detecting degradation of that specific client's ingress transponder
  - `(c)` Transmitting `OMS-FDI` downstream after a complete fiber cut
  - `(d)` Performing sub-wavelength TDM grooming of multiple `10 Gbps` clients into one `100 Gbps` channel

*(Solutions, 6-point rubrics, and distractor diagnostics: [Section 8.2](#82-part-ii-checkpoint-solutions))*

---

## 5. Part III — Multiprotocol Label Switching (MPLS), L3VPN, Traffic Engineering, and Fast Reroute (`L12b`–`L14a`, `NI03`)

### 5.1 Why Packet Backbones Sit Above Optical Networks and Four Limitations of Pure IP

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI03` `1/44`–`5/44`, `PDF pp. 2–6`; `NI_L5` pp. 2–4; `NI_Notebook` §2.12, §3.1, `pp. 53–59`, `PDF pp. 57–63`; `L12` lines 91–179; `L13` lines 3–26)

#### 1. Why Not Interconnect All Access Networks Directly with Optical Lightpaths? (`L12` lines 99–112; `L13` lines 5–10)
After seeing how second-generation WDM networks carry transparent multi-hundred-gigabit lightpaths across a country, a natural engineering question arises: *why place an electronic IP/MPLS packet layer on top of the optical network at all?* Two hard physical and economic constraints make a pure-optical Internet impossible:
1. **Wavelength Scalability Ceiling (`<= 96` DWDM channels per fiber):** Dense WDM supports at most **~96 wavelengths per fiber**, whereas thousands of access networks, enterprise sites, and regional PoPs need pairwise connectivity, and most individual PoP-to-PoP demands are far smaller than a dedicated `100G`/`400G` wavelength. An electronic packet layer (**an ISP**) uses **statistical multiplexing** to aggregate hundreds of smaller access flows into wavelength-sized trunks that economically fill expensive lightpaths.
2. **Complex Packet-Level Services Require Electronics:** Fine-grained packet classification, virtual private network isolation, fast packet-level rerouting, and dynamic routing policies require digital header inspection and memory tables available only in the electrical domain.

#### 2. Four Structural Limitations of Conventional Pure-IP Backbones (`NI03` `2/44`–`4/44`, `PDF pp. 3–5`; `L12` lines 113–169; `L13` lines 11–24)
While pure IP solves statistical multiplexing, running a carrier backbone on **plain IP alone** runs into four architectural limitations whenever customers demand Service Level Agreements (`QoS`, `VPN`s, `Traffic Engineering`, `< 50 ms` `Fast Protection`):

1. **Connectionless + Statistical Multiplexing = Best-Effort Service (No Resource Reservation):** IP senders inject packets without prior admission control ("walking into a restaurant without booking a table", `L12` lines 117–129). As offered link utilization $\rho = \frac{\text{Demand}}{\text{Capacity}}$ approaches `100%`, router buffer occupancy explodes nonlinearly: **average queuing delay** shoots toward its buffer ceiling with high stochastic jitter, followed by **tail-drop packet loss** (`NI_L5` p. 3; `L12` lines 136–140). Real-time voice/video and enterprise SLAs cannot rely on pure best effort.
2. **Destination-Based Forwarding (`NI03` `3/44`):** At every hop, a conventional IP router inspects **only the Destination IP address** (via Longest-Prefix Match in a `Destination -> Next Hop` table). Forwarding entries are bound to **destination paths**, **not to individual flows**: two packets carrying the same destination IP (even from different sources or different applications with opposite latency vs bandwidth needs) **always receive the exact same next-hop decision**.
3. **Shortest-Path Routing Rigidity (`L13` lines 16–23):** Intra-domain IP routing protocols (`OSPF`, `IS-IS`) run Dijkstra's algorithm to route **all** traffic to destination $D$ over the single minimum-metric path. If an upper path offers `100 Gbps` capacity with `1 ms` delay and a lower path offers `10 Gbps` capacity with `1 us` delay, pure IP picks **one** path for everything — starving either the bandwidth-intensive flow or the ultra-low-latency flow.
4. **The Reverse Path Tree (Path Aggregation & Subpath Optimality, `NI03` `4/44`, `PDF p. 5`; `L12` lines 146–163):** The union of shortest paths from **all** routers in a graph toward a fixed destination $D$ forms a **directed tree rooted at $D$** (the **Reverse Path Tree**). By **subpath optimality** (if the shortest path from Rome to Milan passes through Bologna, its suffix from Bologna to Milan *must* be the shortest path from Bologna to Milan) combined with destination-only lookup, **once two flows destined to $D$ meet at any intermediate node, they merge permanently and can never diverge onto separate downstream paths**, causing severe downstream trunk congestion even while parallel links sit idle!

---

### 5.2 Connection-Oriented Packet Networks, IP/MPLS Node Architecture, and the 32-Bit Shim Header

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-07 & CUE-M2-08]` · `[Slide + Transcript + Whiteboard]` (`NI03` `5/44`–`14/44`, `PDF pp. 6–15`; `NI_L5` pp. 4–5; `NI_L6` pp. 1–2; `NI_Notebook` §3.1.3–§3.2.1, `pp. 59–62`, `PDF pp. 63–66`; `L12` lines 169–254; `L13` lines 27–54, 124–146)

#### 1. Flow-Based Virtual-Circuit Tunneling & Transport Stack Evolution (`NI03` `5/44`–`9/44`)
**Multiprotocol Label Switching (`MPLS`)** brings **connection-oriented virtual-circuit tunneling** into an IP packet backbone while retaining statistical multiplexing (`NI03` `6/44`–`8/44`, `PDF pp. 7–9`). Between the **exact same pair of ingress and egress routers** (or even between two applications running on the exact same pair of end hosts `H1` and `H2`, `L12` lines 203–218), an operator can establish **two distinct end-to-end tunnels** (`Circuit 26 -> ... -> 17` over a high-bandwidth upper route, and `Circuit 27 -> ... -> 34` over a low-latency lower route on `NI03` `8/44`). Intermediate nodes no longer inspect the IP destination header; they switch packets in a **flow-based match-action table** keyed by `(Incoming Link/Port, Label)`.

```text
Legacy 1st-Gen Packet Transport (POS)      Modern Carrier Backbone            Next-Gen Evolution [EXCLUDED]
+-----------------------------------+    +-------------------------+         +-----------------------------+
|                IP                 |    |           IP            |         |          IP / SRv6          |
+-----------------------------------+    +-------------------------+         +-----------------------------+
|                PPP                | -> |    MPLS  ("Layer 2.5")  |   -->   |          Ethernet           |
+-----------------------------------+    +-------------------------+         +-----------------------------+
|       SONET / SDH (TDM O/E/O)     |    |        Ethernet         |         |     Optical (WDM / OTN)     |
+-----------------------------------+    +-------------------------+         +-----------------------------+
|              Optical              |    |   Optical (WDM / OTN)   |          (Cue CUE-M2-07: SRv6 on NI03
+-----------------------------------+    +-------------------------+           9/44 is a 2nd-semester topic,
  Packet over SONET/SDH (NI03 5/44)       MPLS over Ethernet (NI03 5/44)       NOT tested in Module 2!)
```

#### 2. Integrated IP/MPLS Router Architecture & Native IP Coexistence (`NI03` `12/44`–`13/44`, `18/44`–`19/44`)
An MPLS network node is **not** a standalone non-IP switch; it is an **integrated IP/MPLS router** combining two planes (`NI03` `12/44`–`13/44`, `PDF pp. 13–14`):
- **Control Component:** runs standard Layer-3 IP routing protocols (`OSPF`, `IS-IS`, `BGP`) **plus** label binding/signaling protocols (`LDP` or `RSVP-TE`).
- **Forwarding Component:** maintains **both** a traditional **IP Routing/Forwarding Table (`FIB`)** and an **MPLS Label Forwarding Table (`LFIB`)**.
  - **Why dual-plane coexistence matters (`L13` lines 132–146; `NI_L6` p. 3):** If a best-effort flow already wants to follow the default IGP shortest path, the operator **does not need to set up an MPLS tunnel for it**! Leaving ordinary best-effort traffic as native unlabelled IP packets saves MPLS label space, shrinks `LFIB` table memory, relieves ingress edge routers from expensive multi-field classification, and eliminates tunnel-setup signaling overhead — reserving MPLS tunnels strictly for traffic requiring `VPN`s, `Traffic Engineering`, `Fast Reroute`, or `QoS`.

#### 3. The 32-Bit MPLS Shim Header ("Layer 2.5") (`NI03` `11/44`, `14/44`, `PDF pp. 12, 15`; `L12` lines 239–254; `L13` lines 45–54)
MPLS inserts a compact **32-bit (4-byte) shim header** directly **between the Layer-2 frame header** (Ethernet or PPP) **and the Layer-3 packet header** (IPv4 or IPv6), earning MPLS its nickname **"Layer 2.5"**. In Ethernet frames, the Layer-2 `EtherType` is set to **`0x8847`** for MPLS unicast (`NI03` `14/44`):

```text
  |<------ Layer-2 Header ------>|<-------- 32-bit MPLS Shim Header -------->|<--- Layer-3 Packet --->|
  | Ethernet (EtherType=0x8847)  |       Label       |  TC  | S |    TTL     |   IPv4 / IPv6 Packet   |
  |          or PPP              |     (20 bits)     | (3b) |(1)|  (8 bits)  |  (Header + Payload)    |
                                  0                19 20  22  23 24        31
```

- **`Label` (`20 bits`):** Unstructured integer in $[0, 2^{20}-1] = [0, 1{,}048{,}575]$ (`L13` lines 47–48). Unlike an IP address (which carries hierarchical global network/host structure), an MPLS label is just a **flat, link-local lookup index** identifying a Forwarding Equivalence Class on one hop.
- **`TC` — Traffic Class (`3 bits`, formerly `EXP`):** Carries QoS / DiffServ class-of-service priority (`0..7`). *(Per `CUE-M2-08`, internal `TC` bit encodings and queue disciplines are excluded from Module 2 exams.)*
- **`S` — Bottom of Stack flag (`1 bit`):** Enables **label stacking (nested MPLS tunnels)**! When multiple 32-bit MPLS shim headers are pushed onto one packet, **`S = 0` on every outer MPLS header**, and **`S = 1` ONLY on the innermost (bottom) MPLS header** immediately preceding the Layer-3 IP header (`L12` lines 243–246; `L13` lines 50–54). When an egress router `POP`s a label with `S = 1`, it knows the next byte belongs to an IP header rather than another MPLS label!
- **`TTL` — Time To Live (`8 bits`):** Decremented at every MPLS hop (just like IP `TTL`) to prevent infinite forwarding loops and support MPLS `traceroute`.
- **Why "Multiprotocol"? (`NI03` `11/44`; `L12` lines 247–254):** MPLS sits cleanly **above any Layer-2 transport** (Ethernet, PPP over SONET/SDH, ATM, Frame Relay) and **below any Layer-3 network payload** (IPv4, IPv6, or Layer-2 Ethernet frames).

---

### 5.3 MPLS Data Plane: `FEC`, `LER`/`LSR`, `PUSH`/`SWAP`/`POP`, `LFIB` vs `FIB`, and Label Stacking

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI03` `15/44`–`21/44`, `25/44`, `PDF pp. 16–22, 26`; `NI_L6` pp. 1–6; `NI_Notebook` §3.2.1, §3.2.3, `pp. 60–63, 66–67`; `L13` lines 55–131, 197–228)

#### 1. Core Terminology & Acronym Disambiguation (`NI03` `15/44`–`16/44`)
- **`FEC` — Forwarding Equivalence Class:** The set of all packets that are **classified into the same rule at the MPLS ingress, forwarded over the exact same path, and given the exact same treatment** at every hop (`NI03` `15/44`; `L13` lines 75–77). *(Watch the cross-chapter acronym collision: in Part II Optical/OTN, `FEC` meant **Forward Error Correction**; in Part III MPLS, `FEC` always means **Forwarding Equivalence Class**!)*
- **`LER` — Label Edge Router:** Border IP/MPLS router at the ingress or egress boundary of an MPLS domain (`NI03` `15/44`, `17/44`).
  - **Ingress `LER`:** inspects the incoming unlabelled IP packet's headers — **classification** across up to the classic **5-tuple** `(Source IP, Destination IP, L4 Protocol, Source Port, Destination Port)` with optional wildcards (`L13` lines 66–71) — assigns the packet to a `FEC`, and executes **`PUSH`** (inserting an MPLS shim header). **Classification happens ONLY ONCE at the ingress `LER`** (`test-optical-network-2023.pdf` p. 6)!
  - **Egress `LER`:** executes **`POP`** (removing the MPLS shim header) and hands the exposed IP packet up to its conventional IP routing table (`FIB`) for forwarding outside the MPLS domain.
- **`LSR` — Label Switching Router:** Internal transit router inside the MPLS domain. An `LSR` **never inspects the inner IP header** and **never re-classifies 5-tuples**; it matches `(Incoming Port, Outermost Label)` in its MPLS forwarding table (`LFIB`) and executes **`SWAP`** (overwriting the outermost 20-bit label with the next hop's expected label and transmitting out the matched interface).
- **`LSP` — Label Switched Path:** The unidirectional connection-oriented sequence of `LER -> LSR_1 -> ... -> LSR_k -> LER` traversed by packets of a given `FEC` (the packet-domain counterpart of an optical lightpath; because LSPs are unidirectional, bidirectional communication uses two separate LSPs).

#### 2. Per-Interface Label Space & Why Labels Swap at Every Hop (`NI03` `18/44`–`21/44`; `L13` lines 83–131, 200–203)
Look closely at the MPLS Forwarding Table (`LFIB`) structure on `NI03` slides `18/44`–`19/44` (`PDF pp. 19–20`):

```text
Traditional IP Routing Table (FIB)              MPLS Forwarding Table (LFIB)
+---------------+----------+                    +---------+----------+--------+----------+-----------+
| Destination   | Next Hop |                    | In Port | In Label | Action | Out Port | Out Label |
+---------------+----------+                    +---------+----------+--------+----------+-----------+
| 151.99.5.0/24 |    A     |  <-- handed up --- |   p0    |   0026   |  POP   |    IP    |     —     |
| 12.119.53.0/24|    A     |      after POP!    |   p1    |   0045   |  SWAP  |    p3    |   0078    |
| 161.80.5.0/24 |    B     |                    |   p2    |   0034   |  SWAP  |    p0    |   0065    |
+---------------+----------+                    |   p3    |   0011   |  SWAP  |    p1    |   0040    |
                                                +---------+----------+--------+----------+-----------+
```

- **Two worked packet traces on `NI03` `19/44`:**
  1. Packet arrives on `In Port p1` carrying `Label 0045` (and inner IP destination `161.80.5.4`): matches row 2 $\implies$ **`SWAP`** `0045 -> 0078` and transmit immediately out `p3` to `Router C` (**inner IP `161.80.5.4` is never even read!**).
  2. Packet arrives on `In Port p0` carrying `Label 0026` (and inner IP destination `161.80.5.4`): matches row 1 $\implies$ **`POP`** removes label `0026`; `Out Port = IP` passes the decapsulated IPv4 packet internally up to the **IP Routing Table**, where `161.80.5.4` matches `161.80.5.0/24 -> Next Hop Router B`!
- **Per-Interface Uniqueness Rule (`L13` lines 110–119, 201–203):** Because the lookup key is the **pair `(In Port, In Label)`**, labels have **link-local (per-interface) scope**:
  - Two *different* `FEC`s arriving on **different input ports** (say `(p1, 25)` and `(p3, 25)`) **can legally use the exact same label number `25`** without ambiguity!
  - Conversely, on the **same input link/port `p1`**, **one label value `100` can never identify two different `FEC`s** — if `(p1, 100)` appeared twice with different output ports, forwarding would be ambiguous (a control-plane error). *(Note: simplified textbook diagrams such as the Egress LER box on `NI03` `21/44` sometimes omit `In Port` when a router uses a single global "per-platform" label pool, where each label value is unique across all ports of that router.)*
- **Why `SWAP` labels instead of keeping one constant label end-to-end? (`L13` lines 93–97):** Remember how forcing one constant $\lambda$ end-to-end caused **wavelength-continuity blocking** in optical networks! Allowing each router to pick its own free local incoming label and `SWAP` at every hop completely eliminates global label-continuity blocking across independently managed links.
- **Standard Egress `POP` vs Penultimate Hop Popping (`PHP`) (`P3` Slide Note on `NI03` `43/44`–`44/44`):** In `L13` and `NI03` `16/44`–`21/44` (`LSP A -> B -> C -> D -> F`: `PUSH 12` at `A`, `SWAP 12->35` at `B`, `SWAP 35->06` at `C`, `SWAP 06->67` at `D`, `POP 67` at Egress `F`), the **Egress `LER` itself performs `POP`** (requiring Egress `F` to do *two* table lookups: `LFIB` to pop `67`, then `IP FIB` to forward the IP packet). On `NI03` slides `43/44`–`44/44`, a footnote notes **Penultimate Hop Popping (`PHP`)**: in production MPLS, the egress router can ask the **second-to-last (penultimate) LSR** to `POP` the tunnel label one hop early, so the packet arrives at the egress router already stripped to native IP (or to its inner VPN label), saving the egress router one lookup! Know **Egress `LER` `POP`** as the primary `L13` model and recognize **`PHP`** if mentioned in a protection or VPN diagram.

#### 3. Label Stacking and Hierarchical Trunk LSPs (`NI03` `25/44`, `PDF p. 26`; `L13` lines 50–54, 197–227)
Because the `S` bit marks the bottom of the label stack, any MPLS router can **`PUSH` a new outer MPLS label on top of an already-labelled MPLS packet**, nesting multiple `LSP`s inside a single outer **Trunk LSP** (`NI03` `25/44`):

```text
Ingress to Trunk Node             Inside Trunk Core LSR            Trunk Egress Node
  (1, 25) -> (2, 7, Push[42])       (5, 42) -> (6, 3)               (2, 3) -> Pop[3], then:
  Packet: [IP | L_in=7 (S=1) | L_out=42 (S=0)]                     (7) -> (5, 15)  -> [IP | 15]
                                    Core LSR swaps ONLY             (1) -> (5, 28)  -> [IP | 28]
  (3, 35) -> (2, 1, Push[42])       outer label 42 -> 3!
  Packet: [IP | L_in=1 (S=1) | L_out=42 (S=0)]
```

**Golden Rule of Label Stacking (`test-optical-network-2023.pdf` p. 6):** At every hop, an MPLS router inspects and acts **ONLY on the top (outermost) label in the stack**! Core routers along the trunk (`42 -> 3`) are completely blind to whether 2 or 10,000 inner customer `LSP`s ride inside `42`, enabling both **scalable single-operation Fast Reroute** (§5.7) and **BGP/MPLS Layer-3 VPNs** (§5.5).

---

### 5.4 MPLS Control Plane: `LDP`, `RSVP-TE` (`PATH`/`RESV` Soft-State Signaling), and `PCE`

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-12]` · `[Slide + Transcript + Whiteboard]` (`NI03` `22/44`–`24/44`, `PDF pp. 23–25`; `NI_L6` pp. 4–5; `NI_Notebook` §3.2.2, `pp. 63–66`, `PDF pp. 67–70`; `L13` lines 78–82, 147–196)

How do `(In Port, In Label) -> (Action, Out Port, Out Label)` entries get installed across every router of an `LSP`? Manual CLI configuration is slow and error-prone, so MPLS uses control-plane signaling protocols (`L13` lines 79–82, 187–196):
- **`LDP` (Label Distribution Protocol):** Lightweight distributed protocol where routers automatically distribute label bindings following standard **IGP shortest paths** (used when simple PE-to-PE connectivity suffices, e.g., basic L3VPN transport tunnels).
- **`RSVP-TE` (Resource Reservation Protocol — Traffic Engineering):** Connection-setup signaling protocol capable of establishing **explicitly routed (non-shortest-path) `LSP`s** and **reserving link bandwidth/buffer capacity** along a path computed either autonomously or by a centralized **Path Computation Element (`PCE`)** — a server tracking global topology, link capacities, and active `LSP`s that solves a constrained optimization problem and hands the explicit hop list `<A, B, C, D>` to Ingress `LER A` (`L13` lines 187–195; `NI_L6` p. 5).

#### Step-by-Step `RSVP-TE` `PATH` and `RESV` Setup Trace (`NI03` `22/44`–`24/44`; `NI_L6` p. 4; `L13` lines 147–196)
Lock in standard RSVP directions (`NI03` `22/44`–`24/44`, `Sender -> Receiver` = **downstream**; note and correct Prof. Polverini's momentary oral swap of the words "upstream/downstream" in `L13` lines 161–170, `CUE-M2-12`):

```text
  Explicit Route chosen by PCE:   Ingress LER A  ------>  LSR B  ------>  LSR C  ------>  Egress LER D
                                               p2    p1        p2    p1        p2    p1

  1. PATH (Downstream: A -> D)    --[PATH: FEC, BW, Prev=A]--> --[PATH: Prev=B]--> --[PATH: Prev=C]-->
     * Sent hop-by-hop as IP packets (Router Alert ON) so explicit route <A,B,C,D> overrides IGP shortest path!
     * Each node checks available BW/buffer; if admissible, caches SOFT STATE (FEC, Ingress Port, Previous Hop).

  2. RESV (Upstream: D -> A)      <--[RESV: Label=100]-- <--[RESV: Label=250]-- <--[RESV: Label=300]--
     * Travels exact reverse hop sequence using cached Previous Hop soft state!
     * Downstream-assigned label binding: receiving node picks the label IT expects and populates its LFIB:
         - D installs: In=(p1, 300) -> POP          and tells C: "send to me with Label 300"
         - C installs: In=(p1, 250) -> Out=(p2,300) and tells B: "send to me with Label 250"
         - B installs: In=(p1, 100) -> Out=(p2,250) and tells A: "send to me with Label 100"
         - A installs: FEC -> PUSH 100, Out=p2.  *** LSP IS NOW UP AND DATA TRAFFIC CAN FLOW! ***
```

Four high-yield exam subtleties in `RSVP-TE`:
1. **Why `PATH` is addressed hop-by-hop (`L13` lines 155–159):** If Ingress `A` addressed the `PATH` IP packet directly to Egress `D`'s IP address without explicit hop-by-hop steering, ordinary IP routing at `A` would forward `PATH` along the **default IGP shortest path**, defeating explicit non-shortest-path Traffic Engineering!
2. **Admission Control (Blocking on insufficient resources, `L13` lines 173–184):** If `PATH` requests `3 Mbps` of reserved bandwidth/buffer and `LSR B`'s outgoing link has no unreserved capacity left, `B` rejects the `PATH` message and blocks tunnel setup.
3. **Downstream Label Allocation (`L13` lines 162–171):** In `RESV`, the **downstream node** (`D` with respect to `C`, `C` with respect to `B`) chooses the label number (`300`, `250`, `100`) because *that* node is the one that will look up `(In Port, In Label)` in its own `LFIB` when data packets arrive!
4. **Completion Instant, Soft-State Refresh, and Teardown (`NI03` `22/44`–`24/44`; `L13` lines 171, 185, 195):** The `LSP` is **not** operational when `PATH` reaches `D`; it becomes operational **only when `RESV` arrives back at Ingress `LER A`**. Because RSVP state is **soft state** (cached state with an expiration timer), `PATH` and `RESV` messages are periodically refreshed while active, and an explicit teardown message (`ResvTear` / `PathTear`) or refresh timeout releases reserved bandwidth and erases `LFIB` entries.

> **SVG brief · MPLS `LFIB`/`FIB` Forwarding and `RSVP-TE` `PATH`/`RESV` Signaling:** Split into two stacked diagrams. Top (*Data Plane Trace*): draw `Ingress LER A — LSR B — LSR C — Egress LER D`; show unlabelled `[IP]` entering `A`, `PUSH 100` -> `[100|IP]`, `SWAP` at `B` -> `[250|IP]`, `SWAP` at `C` -> `[300|IP]`, and `POP` at `D` handing `[IP]` into `D`'s *IP Routing Table (`FIB`)*. Bottom (*Control Plane Ladder*): draw vertical timelines under `A`, `B`, `C`, `D` with blue Cylinder icons labeled *Soft State (`PrevHop`, `InPort`)*; plot yellow rightward arrows **`PATH` (Downstream: explicit route + BW request)** from `A -> B -> C -> D`, followed by green leftward arrows **`RESV` (Upstream: `Label=300`, `Label=250`, `Label=100` + `LFIB` install)** from `D -> C -> B -> A`, marking a bold star at `A` on `RESV` arrival: *"LSP Active -> Data Transfer Starts"*, followed by periodic refresh arrows and bottom `ResvTear`.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI03 - Multi Protocol Label Switching.pdf` printed slides `18/44`–`25/44` (`PDF pp. 19–26`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L6-2026-11-27.pdf` pp. 2–6; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 3.3–3.6 (`pp. 61–67`, `PDF pp. 65–71`).

---

### 5.5 MPLS Service 1: BGP/MPLS Layer-3 Virtual Private Networks ("Checkmate in Three Moves" + `VRF`)

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-09]` · `[Slide + Transcript + Whiteboard]` (`NI03` `27/44`–`35/44`, `PDF pp. 28–36`; `NI_L6` pp. 7–9; `NI_Notebook` §3.4, `pp. 68–74`, `PDF pp. 72–78`; `L13` lines 234–335)

#### 1. The Enterprise Multi-Site L3VPN Problem (`NI03` `28/44`–`29/44`, `PDF pp. 29–30`)
Consider a carrier (`AS 100`, public backbone prefix `80.0.0.0/8`) operating PoPs in Rome (`LER 1`), Milan (`LER 2`), and Turin (`LER 3`), interconnected through core transit routers `LSR 1` and `LSR 2`. Two separate corporate customers buy **Layer-3 VPN** intranet connectivity over this shared carrier backbone:
- **Customer 1 (`VPN 1`):** branches in **Rome (`10.0.0.0/24`)** and **Milan (`200.1.6.0/24`)**.
- **Customer 2 (`VPN 2`):** branches in **Turin (`10.0.0.0/24`)** and **Rome (`193.1.1.0/24`)**.

Standard router roles in carrier L3VPNs (`NI03` `31/44`–`35/44`; note in `L13` lines 267–270 Prof. Polverini orally expands `PE`/`CE` as "Provider Equipment / Customer Provider Equipment", while the slides print the standard IETF terms **Provider Edge `PE`**, **Customer Edge `CE`**, and **Provider core `P`**):
- **`CE` (Customer Edge router):** Router on the customer's premises. **Design goal (`L13` lines 264–270):** keep the VPN completely **transparent ("plug-and-play") to the customer** — the `CE` runs ordinary IP routing (e.g., a simple BGP/static peering with its attached `PE`) with **zero MPLS configuration on the `CE`**.
- **`PE` (Provider Edge router = `LER`):** Carrier border router attaching to one or more `CE`s (`PE-1` Rome, `PE-2` Milan, `PE-3` Turin). All VPN intelligence lives here.
- **`P` (Provider core router = `LSR`):** Internal carrier transit router (`LSR 1`, `LSR 2`). Must remain **100% unaware of customer VPN prefixes** so the core scales to thousands of enterprise VPNs.

Three hard networking obstacles block plain IP from delivering this service (`L13` lines 242–256, 303–329):
1. **Non-routability of RFC 1918 private addresses:** Enterprise branches use private prefixes (`10.0.0.0/24`, `192.168.x.0/24`) that public Internet routers drop and lack routes for.
2. **Overlapping private IP address spaces across different customers (`NI03` `29/44`!):** Customer 1 in Rome and Customer 2 in Turin **both legitimately use `10.0.0.0/24`**! Even in Rome (`PE-1`), two attached customers `A` and `B` can both use `10.0.1.0/24` (`L13` lines 303–308). Within a *single* customer's intranet prefixes must be unique, **across *different* VPNs prefixes freely overlap**.
3. **Traffic isolation without requiring customer tunnel management** (note **Moodle Security Distinction, `test-optical-network-2023.pdf` p. 5:** BGP/MPLS L3VPN provides **logical traffic separation and addressing isolation** comparable to dedicated circuits, **NOT cryptographic payload encryption or message authentication** — if a customer wants ciphertext confidentiality, they run IPSec/TLS on top!).

#### 2. "Checkmate VPNs in Three Moves" + Per-Customer `VRF` Tables (`NI03` `30/44`–`35/44`, `PDF pp. 31–36`)

- **Move 1 — Any-to-Any `PE` Loopback Connectivity via Core IGP (`NI03` `31/44`, `PDF p. 32`; `L13` lines 273–288):**
  Assign each `PE` a unique virtual **`/32` loopback address** (`PE-1 Rome = 80.80.80.1/32`, `PE-2 Milan = 80.80.80.4/32`, `PE-3 Turin = 80.80.80.5/32` — unlike a physical interface, a virtual loopback stays `UP` as long as the router is alive even if one physical link fails) and flood those `/32` prefixes inside `AS 100` using an **intra-domain IGP (`OSPF` or `IS-IS`)**. Every `PE` and `P` router now knows the shortest internal path to every `PE` loopback, allowing `PE`-to-`PE` MPLS `LSP`s to be established (via `LDP` hop-by-hop or `RSVP-TE` explicit routing).

- **Move 2 — Distribute Customer Prefixes Among `PE`s via `MP-BGP` (`NI03` `32/44`, `PDF p. 33`; `L13` lines 289–297, 330–334):**
  Each `CE` advertises its local private subnets to its attached `PE` (e.g., via a simple `CE–PE` BGP session). The `PE` routers establish a **full-mesh of internal `iBGP` peerings** (or peer via a Route Reflector) running **Multi-Protocol BGP (`MP-BGP`)**, an extension of BGP that treats L3VPN routes as a separate address family tagging every prefix with a **`Customer / L3VPN Identifier`** (Route Distinguisher / VPN label binding). Thus `LER 1 (Rome)` announces to `LER 2` and `LER 3`: *"To reach `(Customer 1, 10.0.0.0/24)` and `(Customer 2, 193.1.1.0/24)`, send traffic to my loopback `80.80.80.1`"*. Notice that internal **`P` (`LSR`) routers do NOT participate in `MP-BGP`** and hold zero customer prefixes!

- **Move 3 — Two-Label MPLS Stack + Per-Customer `VRF` Tables (`NI03` `33/44`–`35/44`, `PDF pp. 34–36`; `L13` lines 298–330):**
  How do `PE-1` (ingress) and `PE-2` (egress) prevent overlapping `10.0.1.0/24` prefixes of `VPN-A` and `VPN-B` from colliding? They combine **per-customer `VRF` tables at ingress** with **two stacked MPLS labels across the core**:
  1. **At Ingress `PE-1` (`VRF` vs Global Routing Table, `NI03` `34/44`–`35/44`):** `PE-1` maintains **two distinct types of routing tables**:
     - One **Global Routing Table** holding public provider core routes (`80.0.0.0/8`, `PE` `/32` loopbacks from `OSPF`).
     - One isolated **`VRF` (VPN Routing and Forwarding) virtual routing table per attached customer VPN** (`VRF-A`, `VRF-B`), statically bound to the physical/logical sub-interface connecting to that customer's `CE`! When an unlabelled private IP packet arrives from `CE-1 (VPN-A)`, `PE-1` looks up the destination IP **exclusively inside `VRF-A`** — completely eliminating ingress ambiguity even if `VRF-B` also contains `10.0.1.0/24`!
  2. **Two-Label Push at Ingress `PE-1` & Core Switching (`NI03` `33/44`):** Matching `VRF-A`'s `MP-BGP` entry, `PE-1` pushes **two MPLS shim headers**:
     - **Inner (Internal) Label `L1` (`S = 1`):** allocated by egress `PE-2` via `MP-BGP` to identify the target **`VRF` / outgoing `CE` interface** on `PE-2`.
     - **Outer (External) Label `L2` (`S = 0`):** identifies the **`PE-1 -> PE-2` transport `LSP`** across the provider backbone.
     ```text
     CE-1 ---> [PE-1 (VRF-A)] ---> [ L2 (S=0) | L1 (S=1) | Private IP ] ---> [ P / LSR ]
                                                                             Swaps ONLY outer L2 -> L3!
          <--- [PE-2 (VRF-A)] <--- [ L3 (S=0) | L1 (S=1) | Private IP ] <--- (Zero VPN state in P!)
          Pops L3, reads inner L1 -> selects outgoing CE-2 interface / VRF-A, pops L1 -> delivers Private IP!
     ```
  3. **At Egress `PE-2`:** `PE-2` pops outer tunnel label `L3` (or `P` pops it via `PHP`), inspects **inner label `L1`**, and immediately knows the packet belongs to `VPN-A` / outgoing port toward `CE-2` without colliding with `VPN-B`'s overlapping private prefixes!

> **SVG brief · BGP/MPLS L3VPN Architecture (`VRF` Isolation + 2-Label Stack):** Draw provider cloud `AS 100` containing `PE-1 (Rome, Lo0: 80.80.80.1/32)`, core transit `P (LSR)`, and `PE-2 (Milan, Lo0: 80.80.80.4/32)`. Attach light-blue `VPN-A` (`CE-A1` left, `CE-A2` right, both using overlapping private space `10.0.1.0/24`) and orange `VPN-B` (`CE-B1` left, `CE-B2` right, also using `10.0.1.0/24`). Inside `PE-1` and `PE-2`, draw three separate table blocks: grey *Global Routing Table (OSPF)*, light-blue *`VRF-A`*, and orange *`VRF-B`*. Across the top, draw a dashed control arrow `MP-BGP (iBGP): Prefix + VPN ID + Inner Label L1`; through `P`, draw the PE-to-PE tunnel carrying packet `[Outer L2->L3 (S=0, PE-PE LSP) | Inner L1 (S=1, selects VRF-A / CE-A2 port) | Private IP 10.0.1.100]`.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI03 - Multi Protocol Label Switching.pdf` printed slides `29/44`–`35/44` (`PDF pp. 30–36`); whiteboard `Assets/SLIDES/SECOND MODULE/NI_L6-2026-11-27.pdf` pp. 7–9; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 3.7–3.13 (`pp. 69–73`, `PDF pp. 73–77`).

---

### 5.6 MPLS Service 2: Traffic Engineering and the `1.5 Mbps` Bottleneck Walkthrough

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI03` `36/44`–`40/44`, `PDF pp. 37–41`; `NI_L6` pp. 10–11; `NI_Notebook` §3.5, `pp. 74–77`, `PDF pp. 78–81`; `L13` lines 336–360)

**Traffic Engineering (`TE`)** is the operational practice of steering traffic flows across network resources to prevent localized congestion, bound queuing delay/loss, and balance link utilization. Prof. Polverini proves why conventional IP routing fails at TE — and why MPLS succeeds — on a canonical 7-node bottleneck topology (`NI03` `36/44`–`39/44`, `PDF pp. 37–40`):

```text
  [R1] (Demands: R1->R3 = 2 Mbps [Blue], R1->R4 = 2 Mbps [Red])
     \
      \          [R2] (Demand: R2->R4 = 1 Mbps [Black])
       \        /
        v      v
        [ LSR1 ]
         /    \
  4.5   /      \  1.5 Mbps   <-- BOTTLENECK LINK (LSR1 — LSR2)!
  Mbps /        \
      v          v
  [ LSR3 ]-----[ LSR2 ]
    /     4.5 Mbps     \
   v                    v
 [R3]                  [R4]
```

Evaluate all four routing attempts side by side (`L13` lines 336–359):

| Attempt & Mechanism | Route Taken by `R1->R3` (`2M`) | Route Taken by `R1->R4` (`2M`) | Route Taken by `R2->R4` (`1M`) | Resulting Core Link Loads (`Load / Capacity`) | Outcome & Diagnostic Reason |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Default Shortest-Path IGP (`OSPF`/`RIP`)** *(`NI03` `36/44`)* | `LSR1 -> LSR3` | `LSR1 -> LSR2` *(1 core hop)* | `LSR1 -> LSR2` *(1 core hop)* | `LSR1–LSR3`: `2.0 / 4.5M` (`44%`)<br>**`LSR1–LSR2`: `3.0 / 1.5M` (`200%`!)**<br>`LSR3–LSR2`: `0.0 / 4.5M` (`0%`) | **FAILS (Severe Congestion):** `LSR1` merges both flows destined to `R4` (`2 + 1 = 3 Mbps`) onto the `1.5 Mbps` link while `LSR3–LSR2` sits `100%` idle! |
| **2. Increase OSPF Cost on `LSR1–LSR2`** *(`NI03` `37/44`; note slide caption typo `"link R1-R2"` means `LSR1–LSR2`)* | `LSR1 -> LSR3` | `LSR1 -> LSR3 -> LSR2` | `LSR1 -> LSR3 -> LSR2` | **`LSR1–LSR3`: `5.0 / 4.5M` (`111%`!)**<br>`LSR1–LSR2`: `0.0 / 1.5M` (`0%`)<br>`LSR3–LSR2`: `3.0 / 4.5M` (`67%`) | **FAILS (Congestion Shifted):** Destination-based forwarding forces `LSR1` to move **both** `R4`-destined flows together (`2 + 2 + 1 = 5 Mbps > 4.5 Mbps`), leaving `LSR1–LSR2` completely unused! |
| **3. OSPF Equal-Cost Multi-Path (`ECMP`, 50/50 split)** *(`NI03` `38/44`)* | `LSR1 -> LSR3` | `50%` (`1M`) direct;<br>`50%` (`1M`) via `LSR3` | `50%` (`0.5M`) direct;<br>`50%` (`0.5M`) via `LSR3` | `LSR1–LSR3`: `3.5 / 4.5M` (`78%`)<br>**`LSR1–LSR2`: `1.5 / 1.5M` (`100%`!)**<br>`LSR3–LSR2`: `1.5 / 4.5M` (`33%`) | **FAILS (100% Bottleneck Saturation):** Splitting `3 Mbps` equally puts `1.5 Mbps` onto the `1.5 Mbps` link (`100%` utilization $\implies$ unbounded queuing delay spikes and zero burst headroom; `L13` lines 353–355). |
| **4. MPLS Traffic Engineering Explicit `LSP`** *(`NI03` `39/44`)* | Default IP or LSP:<br>`LSR1 -> LSR3` | **Explicit MPLS LSP:**<br>`<R1, LSR1, LSR3, LSR2, R4>` | Default native IP:<br>`LSR1 -> LSR2` | `LSR1–LSR3`: **`4.0 / 4.5M` (`88.9%`)**<br>`LSR1–LSR2`: **`1.0 / 1.5M` (`66.7%`)**<br>`LSR3–LSR2`: **`2.0 / 4.5M` (`44.4%`)** | **SUCCEEDS (All Constraints Met!):** Flow-based label switching separates `R1->R4` from `R2->R4` at `LSR1` even though both share destination `R4`! |

**Path Computation Taxonomy (`NI03` `40/44`, `PDF p. 41`):**
- **Who computes the TE path?** Either **centralized** (an external **`PCE`** solving an integer/linear optimization model and pushing explicit hop lists via `RSVP-TE`, `L13` lines 358–360) or **distributed/autonomous** (ingress routers running Constrained Shortest Path First, `CSPF`, against link-state QoS attributes).
- **How are multiple LSPs optimized?** Either **On-line** (computing a path greedily one by one as each new `LSP` request arrives) or **Off-line** (joint global optimization across the entire matrix of active traffic demands simultaneously).

---

### 5.7 MPLS Service 3: Protection & Fast Reroute (`BFD`, Link Protection vs Path Protection)

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-10]` · `[Whiteboard + Slide + NI_Notebook Reconstruction — No L14 Audio]` (`NI03` `41/44`–`44/44`, `PDF pp. 42–45`; `NI_L7-2026-12-04.pdf` pp. 2–3; `NI_Notebook` §3.6, `pp. 77–81`, `PDF pp. 81–85`)

*(Source-confidence note: Deferred at `L13` line 360 and taught in the first half of `L14` on 04 December 2026; reconstructed directly from Prof. Polverini's dated whiteboard `NI_L7` pp. 2–3, `NI03` `41/44`–`44/44`, and `NI_Notebook.pdf` §3.6.)*

#### 1. Why Pure IP Recovery Is Too Slow & Multilayer Coordination (`NI03` `41/44`–`42/44`)
- **Slow IGP Reconvergence (`seconds to tens of seconds`):** When a link fails in a traditional IP network running `OSPF`, recovery requires (1) hello-timer or hardware failure detection, (2) generating and **flooding Link-State Advertisements (`LSA`s)** across the entire domain, (3) every router re-executing **Dijkstra's algorithm**, and (4) updating hardware `FIB` entries (`NI_L7` p. 2; `NI_Notebook` p. 78). Losing `1–10+ seconds` of traffic at `100 Gbps` drops hundreds of gigabits — acceptable for best-effort web browsing, unacceptable for carrier voice/VPN SLAs.
- **Target Recovery Timescale (`< 50 ms`):** Optical `OTN` Automatic Protection Switching (`APS`) restores traffic in **`< 50 ms`** *(note: `NI03` slide `41/44` prints `¡ 50 ms`, a standard LaTeX encoding artifact for `< 50 ms` outside math mode, confirmed verbatim in `NI_Notebook.pdf` p. 78!)*. MPLS Protection aims to match **`< 50 ms` sub-50-millisecond** carrier recovery at the packet layer (`NI03` `41/44`).
- **Multilayer Protection (`NI03` `42/44`, `PDF p. 43`; `NI_Notebook` Fig. 3.18, `p. 79`):** If `IP/MPLS` rides over an `OTN` layer that runs its own optical protection, `OTN` can switch a cut fiber onto a backup lightpath transparently underneath IP/MPLS; conversely, when `IP/MPLS` runs directly over dark fiber/Ethernet without `OTN` protection (or when a router interface itself dies, which `OTN` cannot see!), **MPLS Fast Reroute (`FRR`)** recovers the traffic directly at Layer 2.5.
- **Fast Local Detection via `BFD` (`NI_L7` p. 2):** To react in `< 50 ms`, routers cannot wait for multi-second `OSPF` dead timers. Adjacent MPLS routers exchange ultra-lightweight millisecond keepalives using **`BFD` (Bidirectional Forwarding Detection)** (`NI_L7` p. 2: `R1 <---> R2, BFD`). The instant a few consecutive `BFD` packets miss (a few milliseconds), the upstream router immediately flips to a **pre-computed, pre-installed backup MPLS entry** in its `LFIB` — **zero global flooding and zero online Dijkstra wait!**

#### 2. Local Link Protection (Bypass Tunnel) vs End-to-End Path Protection (Backup LSP) (`NI03` `43/44`–`44/44`; `NI_L7` pp. 2–3)

```text
(A) MPLS Fast Reroute — LOCAL LINK PROTECTION (NI03 43/44 & NI_L7 p. 2):
                       [LSR-U1] --------> [LSR-U2]
                         ^                  |   Protection Tunnel (Bypass LSP):
            PUSH 35      |   [29 | 45]      |   carries original label 29 intact underneath!
         ([29 | 35])     |  (SWAP 35->45)   v  (PHP pops outer label 45 -> arrives with [29]!)
  [Ingress] ---[19]---> [PLR] ====X====> [Merge LSR] ---[POP/PHP]---> [Egress]
                       (SWAP 19->29,     Faulty Link!
                        then PUSH 35!)

(B) MPLS Protection — END-TO-END PATH PROTECTION / BACKUP LSP (NI03 44/44 & NI_L7 p. 3):
            +--[44]--> [LSR-B1] --[55]--> [LSR-B2] --[66]--> [LSR-B3] --(PHP)--+  (Disjoint Backup LSP)
            |                                                                  v
  [Ingress LER] --[19]--> [LSR-P1] ====X====> [LSR-P2] --------(PHP)-------> [Egress LER]
       ^                  (Fault notification must travel back to Ingress LER!)
```

Compare both pre-provisioned mechanisms across Prof. Polverini's exact whiteboard `Pros / Cons` matrix (`NI_L7` p. 3; `NI_Notebook` pp. 79–81):

| Feature | **Local Link Protection (`FRR` Bypass Tunnel)** *(`NI03` `43/44`, `NI_L7` p. 2)* | **End-to-End Path Protection (`Backup LSP`)** *(`NI03` `44/44`, `NI_L7` p. 3)* |
| :--- | :--- | :--- |
| **Who Switches Traffic Upon Failure?** | The **Point of Local Repair (`PLR`)** — the `LSR` **immediately upstream** of the failed link — reacts locally as soon as `BFD` / loss-of-signal fires. | The **Ingress `LER`** at the start of the `LSP` switches traffic onto a pre-installed, completely link/node-disjoint **Backup `LSP`** (`44 -> 55 -> 66`). |
| **Label Operations Used** | **Label Stacking (`SWAP` + `PUSH`):** `PLR` swaps `19 -> 29` (the label expected by the downstream Merge `LSR`) and **`PUSH`es outer bypass label `35`**. Bypass `LSR`s swap `35 -> 45` and pop the outer label (`PHP`), delivering `[29]` cleanly to the Merge `LSR`! | **Single-Label Switch at Ingress:** Ingress `LER` stops pushing primary label `19` and instead pushes backup `LSP` label `44`. No label stacking needed. |
| **Reaction Speed (`Pros / Cons`)** | **Fastest possible (`< 50 ms`):** zero signaling delay back to the ingress edge; repair is 100% local to the failed link! | **Slower reaction:** failure notification must first propagate upstream from the broken interior link all the way back to the **Ingress `LER`** before switchover occurs. |
| **Label & Signaling Scalability** | **Highly scalable:** **ONE single bypass tunnel** around a core link simultaneously protects **hundreds or thousands of primary `LSP`s** traversing that link via outer-label stacking (`L13` lines 217–227)! | **Higher state & resource cost:** requires pre-computing, signaling, and holding a separate end-to-end backup `LSP` (and optional reserved backup bandwidth) per protected primary `LSP`. |
| **Post-Failure Path Optimality & Fault Scope** | **Suboptimal detour ("crankback / hairpin"):** traffic travels up to the broken link and loops locally around it; basic link bypass protects a specific link (requires node-bypass extension if the Merge `LSR` dies). | **Globally optimal backup route & full node/link disjointness:** computed end-to-end from ingress to egress, avoiding local detours and surviving **any link or intermediate node failure** along the primary `LSP`. |

> **SVG brief · MPLS TE `1.5 Mbps` Bottleneck and `FRR` Link vs Path Protection:** Left panel (*MPLS TE*): draw `R1, R2` feeding `LSR1` above the `LSR1-LSR2-LSR3` triangle (`4.5M, 4.5M`, bottleneck `LSR1-LSR2 = 1.5M`) feeding `R3, R4`; plot blue `R1->R3 (2M)` on `LSR1->LSR3`, black `R2->R4 (1M)` on `LSR1->LSR2 (1.0/1.5M OK)`, and red explicit MPLS LSP `R1->R4 (2M)` detoured along `LSR1->LSR3->LSR2 (4.0/4.5M & 2.0/4.5M OK)`. Right panel (*MPLS Protection*): top sub-diagram shows *Local Link Protection* where `PLR` pushes outer tunnel `[29|35] -> [29|45] -> [29]` locally around a red `Fault!` on the `29` link; bottom sub-diagram shows *Path Protection* where `Ingress LER` redirects from failed primary `19 -> 29` onto top green disjoint *Backup LSP* `44 -> 55 -> 66`.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI03 - Multi Protocol Label Switching.pdf` printed slides `36/44`–`44/44` (`PDF pp. 37–45`); whiteboards `Assets/SLIDES/SECOND MODULE/NI_L6-2026-11-27.pdf` pp. 10–11 and `Assets/SLIDES/SECOND MODULE/NI_L7-2026-12-04.pdf` pp. 2–3; textbook `Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf` Figs. 3.14–3.20 (`pp. 75–81`, `PDF pp. 79–85`).

---

### 5.8 Part III Practice Checkpoint (`OPEN-M2-07..10`, `MCQ-M2-13..20`)

*Attempt each item before consulting [Section 8.3](#83-part-iii-checkpoint-solutions).*

- **`OPEN-M2-07` (20-min / 1-page — Historical Written Exam Prompt):** Explain **packet forwarding and LSP setup in MPLS** through a complete 4-router example (`R1 -> R2 -> R3 -> R4`). Cover: (1) the 32-bit MPLS shim header fields, (2) 5-tuple `FEC` classification at the ingress `LER` and the three data-plane actions (`PUSH`, `SWAP`, `POP`) with concrete `(In Port, In Label) -> (Out Port, Out Label)` `LFIB` tables, and (3) how `RSVP-TE` `PATH` and `RESV` messages install those entries using soft state and downstream label binding.
- **`OPEN-M2-08` (20-min / 1-page — Historical Written Exam Prompt):** Describe **how to implement a Layer-3 Virtual Private Network (`L3VPN`) using BGP/MPLS** ("three moves"). Explicitly explain how the architecture allows two different corporate customers to use **overlapping private IP prefixes** (e.g., `10.0.1.0/24`) without ambiguity at either the **ingress `PE`** or the **egress `PE`**, while keeping core **`P` routers** completely free of customer VPN routes.
- **`OPEN-M2-09` (20-min / 1-page):** Explain **why conventional destination-based shortest-path IP routing fails at Traffic Engineering** (referencing the Reverse Path Tree / subpath optimality property), and demonstrate on a concrete core bottleneck topology (`4.5 Mbps` / `1.5 Mbps` triangle) why default OSPF, OSPF link-metric tuning, and OSPF `ECMP` all fail whereas an explicit **MPLS `LSP`** succeeds.
- **`OPEN-M2-10` (20-min / 1-page — Historical Written Exam Prompt):** Explain why **MPLS protection is far faster than traditional IP (`OSPF`) failure recovery** (including the role of `BFD`), and compare **MPLS Local Link Protection (`FRR` bypass tunnel)** against **End-to-End Path Protection (`Backup LSP`)** in terms of label operations, reaction speed, scalability across many `LSP`s, and post-failure path optimality.

- **`MCQ-M2-13` (Moodle-verified historical item, `test-optical-network-2023.pdf` p. 6):** With reference to Multi-Protocol Label Switching (`MPLS`), which statement is true?
  - `(a)` An ingress Label Edge Router (`LER`) classifying a packet into an `LSP` performs the `PUSH` operation
  - `(b)` When label stacking is used, intermediate `LSR`s perform switching by inspecting all labels in the stack simultaneously
  - `(c)` `MPLS` requires 5-tuple `FEC` traffic classification at every intermediate `LSR` hop along an `LSP`
  - `(d)` `MPLS` was adopted in modern carrier backbones primarily because IP routers lack the hardware capacity to forward native IP packets at high bit rates

- **`MCQ-M2-14` (Moodle-verified historical item, `test-optical-network-2023.pdf` p. 5):** Considering a Layer-3 VPN realized according to the `BGP/MPLS` model:
  - `(a)` A Provider Edge (`PE`) router keeps a single shared `VRF` table storing prefixes for all VPN customers it serves
  - `(b)` `MPLS` natively encrypts and cryptographically authenticates payloads exchanged between private customer sites
  - `(c)` Two different VPN customers served by the same provider must use strictly non-overlapping private IP prefixes
  - `(d)` The ingress `PE` uses MPLS label stacking so the inner label indicates to the egress `PE` which customer `VRF` / outgoing interface should receive the packet

- **`MCQ-M2-15`:** Inside the 32-bit MPLS shim header, what does `S = 1` indicate?
  - `(a)` The packet carries reserved high-priority real-time traffic (`Traffic Class = 1`)
  - `(b)` This MPLS header is the **outermost (top)** label in a multi-label stack
  - `(c)` This MPLS header is the **innermost (bottom)** label in the stack, so decapsulating (`POP`ping) it exposes the encapsulated Layer-3 (e.g., IP) packet
  - `(d)` Synchronized soft-state refresh is active for `RSVP-TE`

- **`MCQ-M2-16`:** An `LSR` has two incoming links on `Port 1` and `Port 3`. Can two **different** `LSP`s belonging to completely unrelated `FEC`s both arrive at this `LSR` carrying `Label = 25` — one on `Port 1` and one on `Port 3`?
  - `(a)` No, because MPLS labels must be globally unique across the entire MPLS domain
  - `(b)` Yes, when the `LFIB` matches on the pair `(In Port, In Label)`, `(Port 1, 25)` and `(Port 3, 25)` are distinct lookup keys; ambiguity occurs only if two different `FEC`s share the same label on the **same** link/port
  - `(c)` No, because `S = 0` forbids reusing numeric label values below `100`
  - `(d)` Yes, because the `LSR` always inspects the inner IPv4 destination address to break label ties

- **`MCQ-M2-17`:** During `RSVP-TE` setup of an explicitly routed `LSP` along `A -> B -> C -> D`, which statement accurately describes message directions and label allocation?
  - `(a)` `PATH` travels upstream (`D -> A`) allocating labels, and the `LSP` becomes active as soon as `PATH` reaches `A`
  - `(b)` `PATH` is sent by `A` as a single IP packet addressed directly to `D` with no hop-by-hop processing so it follows the default `OSPF` shortest path
  - `(c)` `PATH` travels downstream (`A -> B -> C -> D`) installing soft state (`Previous Hop`, `In Port`) and checking resource availability, while `RESV` travels upstream (`D -> C -> B -> A`) carrying downstream-assigned label bindings; the `LSP` is ready once `RESV` reaches `A`
  - `(d)` `RESV` floods link-state topology databases to every router in the `AS` so all nodes run Dijkstra simultaneously

- **`MCQ-M2-18`:** In the `NI03` Traffic Engineering triangle (`LSR1–LSR2 = 1.5 Mbps`, `LSR1–LSR3 = 4.5 Mbps`, `LSR3–LSR2 = 4.5 Mbps`; demands `R1->R3 = 2 Mbps`, `R1->R4 = 2 Mbps`, `R2->R4 = 1 Mbps`), what happens if the operator leaves `MPLS` disabled and simply increases the `OSPF` link cost of bottleneck `LSR1–LSR2`?
  - `(a)` All three links operate below capacity because `LSR1` moves only `R1->R4` onto `LSR1–LSR3–LSR2`
  - `(b)` Destination-based forwarding forces `LSR1` to shift **both** `R1->R4` (`2 Mbps`) and `R2->R4` (`1 Mbps`) onto `LSR1–LSR3–LSR2`, overloading `LSR1–LSR3` at `5.0 Mbps > 4.5 Mbps` while leaving `LSR1–LSR2` completely unused
  - `(c)` `LSR1–LSR2` operates at `1.0 Mbps` and `LSR3–LSR2` operates at `2.0 Mbps`
  - `(d)` `OSPF` automatically creates a 2-label `LSP` around `LSR1–LSR2`

- **`MCQ-M2-19`:** Why does **MPLS Local Link Protection (`FRR` bypass tunnel)** use **label stacking** (`PUSH`ing an outer bypass label on top of the swapped primary label at the Point of Local Repair)?
  - `(a)` Because MPLS routers drop any packet carrying fewer than two labels during a failure
  - `(b)` Because pushing one outer bypass tunnel label lets **a single pre-configured bypass tunnel** carry and protect **many distinct primary `LSP`s** around the broken link while preserving each primary `LSP`'s inner label expected at the downstream Merge `LSR`
  - `(c)` To encrypt packets while they traverse untrusted backup routers
  - `(d)` To notify the Ingress `LER` to run Dijkstra before any packet is diverted

- **`MCQ-M2-20`:** In a `BGP/MPLS L3VPN`, which routers inside the service provider's `AS 100` store customer VPN prefixes and `VRF` tables?
  - `(a)` Only the internal Provider core (`P` / `LSR`) routers
  - `(b)` Every `PE` and every `P` router across `AS 100`
  - `(c)` Only the Provider Edge (`PE` / `LER`) routers attached to customer sites; internal `P` routers switch purely on the outer `PE`-to-`PE` MPLS label and hold zero customer VPN routes
  - `(d)` Only the Customer Edge (`CE`) routers, which push both the inner and outer MPLS labels before sending packets to the `PE`

*(Solutions, 6-point rubrics, and distractor diagnostics: [Section 8.3](#83-part-iii-checkpoint-solutions))*

---

## 6. Part IV — Inter-Domain Routing, BGP Traffic Engineering, and BGP Routing Security (`L14b`–`L16`, `NI04`, `NI5`)

### 6.1 Routing Taxonomy, Link-State vs Vectoring, and Why IGPs Fail Between Autonomous Systems

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Whiteboard + Slide Reconstruction for L14b, Confirmed by L15 Oral Recap]` (`NI04` `PPTX Slides 1–14`; `NI_L7-2026-12-04.pdf` pp. 3–10; `L15` lines 15–51)

#### 1. Two-Level Internet Decomposition and Control-Plane Taxonomy (`NI04` `Slides 2–10`; `NI_L7` pp. 3–6)
Delivering an IP packet from host `H1` in Rome to host `H2` on another continent traverses multiple independently owned networks — called **Autonomous Systems (`AS`es)** (access ISPs, regional carriers, Tier-1 backbones, university or cloud networks). Consequently, Internet routing decomposes into **two hierarchical levels** (`L15` lines 17–21):
1. **Inter-Domain Routing (AS Level — Exterior Gateway Protocol, `EGP`):** Determines the sequence of Autonomous Systems (`AS A -> AS B -> AS C -> AS D`) the packet must traverse.
2. **Intra-Domain Routing (Router Level — Interior Gateway Protocol, `IGP`):** Determines the internal router-by-router sequence from ingress to egress inside each individual `AS`.

Keep three foundational distinctions sharp (`NI04` `Slides 3, 5, 6, 9, 10`; `NI_L7` pp. 3–6; `L15` lines 21–32):
- **Routing vs Forwarding (`NI04` `Slide 5`):** **Routing** (control plane) encompasses the protocols and algorithms that exchange reachability data and compute `FIB` tables; **Forwarding** (data plane) is the per-packet lookup moving an arriving packet from an input port to an output port using decisions already installed in the `FIB`.
- **Centralized vs Distributed Control Plane (`NI_L7` p. 3; `L15` lines 21–27):** A centralized controller (as in `SDN` or optical `NMS`/`PCE`) gathers topology on one server and pushes forwarding rules to switches, but at global Internet scale a single controller would be a **catastrophic single point of failure and scalability bottleneck** (not to mention politically impossible across competing operators). The global Internet control plane is therefore **distributed**.
- **Routing Protocol vs Routing Algorithm & the `2 x 2` Matrix (`NI04` `Slides 3, 6–10`; `NI_L7` pp. 4–6; `L15` lines 28–32):**
  - A **routing protocol** defines message formats and rules for exchanging network state among routers; a **routing algorithm** is the mathematical procedure computing paths from that state.

| Distributed Approach | Information Collected & Algorithm | Output Visibility (`L15` lines 30–32) | **`IGP` (Intra-Domain)** | **`EGP` (Inter-Domain)** |
| :--- | :--- | :--- | :--- | :--- |
| **Global / Link-State** | Every router floods link-state advertisements (`LSA`s) across the entire domain so all nodes hold the **exact weighted topology graph**, then locally runs **Dijkstra's algorithm**. | Outputs the **complete end-to-end router path** (requires uniform, shared metric policy across all nodes). | **`OSPF`, `IS-IS`** | *(None — infeasible across the global Internet!)* |
| **Vectoring** *(Distance-Vector / Path-Vector)* | **Zero global topology knowledge:** routers talk **only to direct neighbors**, exchanging distance/path vectors (derived from **Bellman-Ford**). | Outputs **only the next hop** (and in BGP, the sequence of `AS`es — internal router topology of every other `AS` stays completely hidden!). | **`RIP`** *(Distance-Vector: hop count)* | **`BGP`** *(Path-Vector: `AS_PATH` + Policy)* |

#### 2. Three Reasons Why Link-State / Shortest-Path `IGP`s Fail Inter-Domain (`NI04` `Slides 9, 12–14, 21–22`; `NI_L7` pp. 7–9; `L15` lines 33–36, 45–51)
Why can we not simply run one giant global `OSPF` instance across the whole Internet?
1. **Scalability Failure (`~60,000` ASNs & `>700,000` IPv4 Prefixes):** Today's public Internet comprises roughly **`60,000` allocated Autonomous System Numbers** (`NI04` `Slide 12`) announcing **more than `700,000` active IPv4 prefixes** (`NI04` `Slide 18`; `L15` lines 91–94). Flooding link-state updates worldwide whenever any router link flaps anywhere on Earth — and re-running Dijkstra over millions of routers — cannot converge or scale.
2. **Topology Confidentiality & Inconsistent-Metric Loops (`NI04` `Slide 14`; `NI_L7` p. 8):** On an **AS Graph**, vertices are entire Autonomous Systems and edges are active BGP sessions — hiding the messy, often geographically non-contiguous physical mesh of internal routers (`NI04` `Slide 14`). Competing commercial carriers refuse to expose internal router topologies and link capacities to rivals, and if two domains assign discordant cost metrics without coordination, shortest-path calculations produce persistent **forwarding loops** (`NI_L7` p. 8).
3. **Commercial Policy Enforcement (Decisive Reason, `NI04` `Slides 9, 21–22`; `L15` lines 34–36, 205–222):** Inside one company (`IGP`), every router cooperates toward a single shared optimization metric. Across the Internet (`EGP`), every `AS` is an independent economic actor bound by paid **transit** and unpaid **peering** contracts. Minimizing physical router hops (`NI04` `Slide 21`) or minimizing `AS` hop count (`NI04` `Slide 22`) routinely routes non-local third-party traffic across settlement-free peering links — **violating commercial agreements**. Inter-domain routing **must** therefore support **policy-based routing**, where each `AS` independently filters routes and ranks paths according to business policy rather than raw distance.

---

### 6.2 Autonomous Systems, `eBGP` Operations over `TCP/179`, Messages, and `AS_PATH`/`NEXT_HOP` Propagation

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI04` `PPTX Slides 11–20`; `NI_L7` p. 9; `L15` lines 37–155)

#### 1. Stub AS vs Transit AS & Default Route vs Full Internet Routing Table (`NI04` `Slide 15`; `L15` lines 51–62, 93–103)
Every Autonomous System participating in public inter-domain routing holds a globally unique public **Autonomous System Number (`ASN`)** and attaches to neighboring `AS`es through **AS Border Routers**:
- **Stub `AS` (`AS 4` on `NI04` `Slide 15`):** A **leaf** in the `AS` graph (typical access ISP, campus network like Sapienza, or single-homed enterprise). A stub `AS` **only originates packets from its own hosts or terminates packets addressed to its own prefixes** — third-party transit traffic never crosses it (`L15` lines 52–58).
  - *Routing table requirement (`L15` lines 94–101):* A single-homed stub border router **does NOT need the `>700,000`-entry Internet table**! Because every external destination exits through its sole upstream provider (`AS 3`), a single **Default Route (`0.0.0.0/0 -> AS 3`)** suffices.
- **Transit `AS` (`AS 3` or Tier-1 `AS 6` on `NI04` `Slide 15`):** A backbone carrier interconnecting multiple customer, peer, and upstream `AS`es to carry non-local traffic across wide areas.
  - *Routing table requirement (`L15` lines 95–103):* Transit border routers **must install the Full Internet Routing Table (`>700,000` active `FIB` prefixes)** ("default-free zone"), because deciding whether an upstream packet exits toward `AS 6` or `AS 5` depends on the exact destination `/24` prefix!

#### 2. `eBGP` Session Lifecycle over `TCP Port 179` and the Four BGP Message Types (`NI04` `Slides 16–17`; `NI_L7` p. 9; `L15` lines 39–91)
Configuring IP addresses on the point-to-point link between two border routers of different `AS`es (e.g., a `/30` or `/24` peering subnet between `R1` in `AS 1` and `R2` in `AS 2`) provides Layer-3 link reachability, **yet zero inter-domain traffic flows until a BGP session is established** (`L15` lines 41–44). Once both operators configure their neighbor's IP and `ASN`, the two BGP daemons open a reliable **`TCP` connection on port `179`**, exchange **all active best routes once**, and thereafter exchange **only incremental updates** whenever reachability changes (`NI04` `Slide 16`):

| BGP Message Type | Exact Operational Role (`NI04` `Slide 17`, `L15` lines 71–91) |
| :--- | :--- |
| **`OPEN`** | Sent immediately after the `TCP/179` 3-way handshake to establish the BGP peering session, authenticating/negotiating BGP version, sender `ASN`, and hold timer. |
| **`KEEPALIVE`** | Lightweight periodic heartbeat exchanged while the `TCP/179` session is idle to confirm the peer BGP process and link remain alive. |
| **`NOTIFICATION`** | Sent when an error or administrative shutdown occurs; immediately **closes the BGP peering session**. |
| **`UPDATE`** | **The core routing workhorse** performing two actions:<br>1. **Announcement (`Prefix + Attributes`):** advertises reachability to an IP prefix (e.g., Sapienza bringing a new public `/24` exam-booking subnet online, `L15` lines 83–89) along with path attributes (`AS_PATH`, `NEXT_HOP`, etc.).<br>2. **Withdrawal:** instructs neighbors that a previously announced prefix is no longer reachable, causing peers to purge that route (and fall back to any cached backup route). |

#### 3. `AS_PATH` and `NEXT_HOP` Propagation, Best-Route Selection, and `BGP Table` vs `FIB` (`NI04` `Slides 19–20`; `L15` lines 103–155)
Trace Prof. Polverini's 5-AS diamond (`L15` lines 103–140; mirrored with real carrier ASNs `AT&T Research AS 6341 -> AT&T AS 7018 -> Sprint AS 1239 / Global Crossing AS 3549` on `NI04` `Slide 20`):

```text
  [Prefix P] in [AS 1 (Origin AS)]
                     |
                     | eBGP UPDATE:  Prefix = P,  AS_PATH = [1],  NEXT_HOP = R1_IP
                     v
                  [AS 2]
                 /      \
   eBGP UPDATE: /        \ eBGP UPDATE:
   Prefix = P  /          \ Prefix = P
   AS_PATH = [2, 1]        \ AS_PATH = [2, 1]      <-- Blue route (direct, length 2)
   NEXT_HOP = R2a_IP        \ NEXT_HOP = R2b_IP
              v              v
           [AS 3] -------> [AS 4] ---------------> [AS 5]
                eBGP UPDATE:       Exports ONLY single Best Route:
                Prefix = P         Prefix = P, AS_PATH = [4, 2, 1], NEXT_HOP = R4_IP!
                AS_PATH = [3, 2, 1]  <-- Red route (via AS 3, length 3)
                NEXT_HOP = R3_IP
```

Four rules govern every BGP speaker in this propagation (`L15` lines 112–140):
1. **Origin AS & `eBGP` Prepending:** `AS 1` (the **Origin AS**, always sitting at the rightmost end of `AS_PATH`) originates `P` with `AS_PATH = [1]`. Whenever any `AS` exports a route **externally over `eBGP`**, it **prepends its own `ASN` to the front (left) of `AS_PATH`** (`[2, 1]`, `[3, 2, 1]`) and **updates `NEXT_HOP`** to the IP address of its own outgoing border interface. *(Built-in loop prevention: if an `AS` ever receives an `UPDATE` whose `AS_PATH` already contains its own `ASN`, it discards the `UPDATE` immediately!)*
2. **At Most ONE Best Route (`NI04` `Slide 19`):** When `AS 4` receives multiple candidate routes for the same prefix `P` (blue `[2, 1]` and red `[3, 2, 1]`), `AS 4` applies its local policy (or shortest `AS_PATH` tie-breaker when preferences tie) to select **at most one Best Route** (blue `[2, 1]`; note a router may also reject all candidates if import policy forbids them).
3. **Control-Plane `BGP Table (RIB)` vs Data-Plane `FIB` (`L15` lines 128–138):**
   - **Only the single Best Route** (`[2, 1]` via `R2b_IP`) is installed into the hardware **Forwarding Information Base (`FIB`)** in the data plane to forward live packets.
   - **Non-selected valid routes (`[3, 2, 1]`) are NOT deleted!** They stay **cached in software inside the control-plane `BGP Table`**, ready for instant promotion into the `FIB` if `AS 2 -> AS 4` fails and `[2, 1]` is withdrawn.
4. **Best-Route-Only Export Rule (`L15` lines 138–140):** A BGP speaker advertises to its neighbors **ONLY the single Best Route it actually uses itself** (assuming export policy permits). Thus `AS 4` sends `AS 5` only `AS_PATH = [4, 2, 1]` — never `[4, 3, 2, 1]`.

---

### 6.3 Crossing a Transit AS: `iBGP` Full Mesh, IGP Next-Hop Resolution, Route Reflectors, and MPLS Cores

**Tags:** `[P1 — CORE EXAM TARGET · CUE-M2-11]` · `[Transcript / Board Emphasis — Absent from NI04 Slide Deck]` (`L15` lines 231–293)

*(High-yield warning: `NI04.pptx` draws every `AS` as a single cloud and omits `iBGP` slides entirely, whereas Prof. Polverini spent lines 231–293 of `L15` deriving internal transit-AS mechanics on the board. Master every step below!)*

Zoom inside **Transit `AS 2`** (`R3 — R4 — R5`) sitting between **Origin `AS 1`** (`R1 — R2`, originating `Prefix P = 10.0.0.0/24`) and **Downstream `AS 3`** (`R6`):

```text
   AS 1 (Origin)                  AS 2 (Transit AS: runs OSPF internally!)                  AS 3
+-----------------+        +---------------------------------------------------+        +----------+
| [10.0.0.0/24]   |  eBGP  |                 iBGP (AS_PATH=[1], NEXT_HOP=R2!)  |  eBGP  |          |
|  [R1]-----[R2]  |<======>|  [R3] <================+=================> [R5]   |<======>|   [R6]   |
|                 |  link  |    \                   v                   /      |        |          |
+-----------------+  N_23  |     +---------------> [R4] <--------------+       |        +----------+
                   (R2-R3) |       OSPF advertises border subnet N_23 (R2-R3)  |
                           +---------------------------------------------------+
```

#### 1. `eBGP` vs `iBGP` and Why Internal Routers Need Reachability (`L15` lines 235–263)
 BGP operates in two distinct flavors:
- **External BGP (`eBGP`):** BGP session over `TCP/179` between border routers belonging to **different Autonomous Systems** (`R2 <-> R3` and `R5 <-> R6`).
- **Internal BGP (`iBGP`):** BGP session over `TCP/179` between routers belonging to the **exact same Autonomous System** (`R3`, `R4`, `R5` inside `AS 2`).

Trace how `Prefix P = 10.0.0.0/24` crosses `AS 2` (`L15` lines 241–263):
1. **Ingress `eBGP` at `R3`:** `R2` sends `eBGP UPDATE(Prefix=10.0.0.0/24, AS_PATH=[1], NEXT_HOP=R2)` to `R3`. `R3` installs `10.0.0.0/24 -> R2` in its `FIB` (valid because `R2` is `R3`'s direct neighbor on subnet $N_{23}$).
2. **Propagation across `AS 2` via `iBGP` (Attributes Unchanged!):** Egress border router `R5` cannot announce `10.0.0.0/24` to `AS 3` unless `R3` tells `R5` about it, and internal core router `R4` (in a pure-IP core) will **drop** data packets sent from `R5` toward `10.0.0.0/24` unless `R4`'s `FIB` also has an entry for `10.0.0.0/24`! Therefore, `R3` sends the `UPDATE` over **`iBGP`** to `R4` and `R5`.
   - **Core `iBGP` Attribute Rule (`L15` lines 250–252):** Across `iBGP`, **`R3` does NOT prepend `AS 2` to `AS_PATH` and does NOT overwrite `BGP NEXT_HOP`** — `R4` and `R5` receive `AS_PATH = [1]` and `NEXT_HOP = R2`! (`AS 2` is prepended and `NEXT_HOP` becomes `R5` **only** when `R5` exports over **`eBGP`** to `R6`!)
3. **Recursive `NEXT_HOP` Resolution via Intra-Domain `IGP` (`OSPF`) (`L15` lines 252–263):** When `R5` receives `NEXT_HOP = R2`, `R5` is **not** directly connected to `R2` (its physical neighbors are `R4` and `R6`) — a `FIB` entry must point to a directly attached neighbor! To resolve this, `AS 2`'s intra-domain **`IGP` (`OSPF`) must advertise the external border subnet $N_{23}$ connecting `R2` and `R3`**. `R5` looks up `R2` in its `OSPF` table, sees that subnet $N_{23}$ is reached via internal neighbor **`R4`**, and installs **`FIB: 10.0.0.0/24 -> Next Hop R4`** (while `R4` resolves `R2` via `OSPF` to **`R3`**)!

#### 2. The $O(N^2)$ `iBGP` Full-Mesh Scaling Bottleneck & Two Carrier Solutions (`L15` lines 263–293)
Because `iBGP` does **not** prepend anything to `AS_PATH`, allowing an `iBGP` router to re-advertise an `iBGP`-learned route to another `iBGP` peer would cause routing loops inside the `AS` (`iBGP` split-horizon rule). Consequently, naive `iBGP` requires a **full mesh** of sessions between every pair of routers in the `AS`:

$$
N_{\text{iBGP sessions}} = \frac{N(N - 1)}{2} = \Theta(N^2)
$$

Configuring $N = 10$ routers requires `45` bidirectional sessions (`90` peer configuration blocks — roughly `~100` manual session configs as Prof. Polverini noted in `L15` line 265); for a carrier with $N = 500$ routers, `124,750` `iBGP` sessions become unmanageable. Carriers solve this in two complementary ways:

| Scaling Solution | How It Works (`L15` lines 268–293) | Impact on `iBGP` Sessions & Core `FIB`s | Hardware / Deployment Insight |
| :--- | :--- | :--- | :--- |
| **Option 1: Route Reflector (`RR`)** | Deploy a centralized BGP daemon acting as an internal **control-plane `UPDATE` proxy**. Every router in `AS 2` opens **1 `iBGP` session to the `RR`**, and the `RR` reflects `iBGP` updates to all other internal routers. | Drops `iBGP` session count from **$\Theta(N^2)$ to $\Theta(N)$** (`N` sessions total!). Internal routers still install external prefixes in their `FIB`s (if forwarding native IP). | **Zero user data packets ever traverse the `RR`!** Because the `RR` lives strictly in the **control plane** (CPU-bound, zero high-speed packet switching), carriers run `RR`s as **virtual software routers (`VM`s) on standard x86 servers** (e.g., **Nokia virtual `SR OS`** discussed in the 30 Nov Nokia seminar, `L15` lines 275–283). *(Note: an **IXP Route Server** applies this exact same $\Theta(N^2) \to \Theta(N)$ proxy model to **`eBGP` public peering** at an Internet Exchange Point, `L15` lines 271–274!)* |
| **Option 2: MPLS Border-to-Border `LSP`s (`BGP-Free Core`)** | Pre-establish **MPLS `LSP` tunnels** directly from every ingress border router (`R3`) to every egress border router (`R5`). Run `iBGP` (or an `RR`) **only among border routers**. | Internal core (`P`) routers (`R4`) need **ZERO `iBGP` sessions** and **ZERO external BGP prefixes (`0` of the `700k` routes!) in their `FIB`s**! | `R3` pushes the `R3 -> R5` MPLS label onto transit IP packets; internal router `R4` switches purely on the outer MPLS label without ever inspecting the destination IP (`L15` lines 288–293). |

> **SVG brief · Crossing a Transit AS (`eBGP` + `iBGP` + `OSPF` Resolution, Route Reflector vs MPLS Core):** Draw a three-tier architectural schematic of `AS 1 (R2) ==eBGP== AS 2 (R3 — R4 — R5) ==eBGP== AS 3 (R6)`. Top tier (*Naive Full Mesh + OSPF Next-Hop Resolution*): show green `eBGP UPDATE (10.0.0.0/24, AS_PATH=[1], NH=R2)` arriving at `R3`, replicated unchanged over dashed `iBGP` arcs to `R4` and `R5`, while an orange `OSPF` underlay arrow advertises border link `R2-R3` so `R5`'s `FIB` resolves `10.0.0.0/24 -> internal NH R4` before `R5` exports `eBGP UPDATE (AS_PATH=[2,1], NH=R5)` to `R6`. Bottom-left inset (*Option 1 — Route Reflector*): show a server icon `RR (Control-Plane Software VM — No Data Traffic!)` connected via $O(N)$ star `iBGP` spokes to `R3, R4, R5` while solid blue data packets stay strictly on `R5 -> R4 -> R3`. Bottom-right inset (*Option 2 — MPLS BGP-Free Core*): show `iBGP` running only `R3 <-> R5` over a purple `MPLS Tunnel LSP (R5 -> R4 -> R3)` with callout on `R4`: *"Switches on MPLS label only; 0 BGP prefixes in FIB"*.
> **Available visual assets:** No dedicated `iBGP` or Route-Reflector slide exists in `Assets/SLIDES/SECOND MODULE/NI04 - Inter Domain Routing.pptx`; however, Prof. Polverini's full `L15` classroom derivation is captured in whiteboard **`Assets/SLIDES/SECOND MODULE/NI_L8-2026-12-11.pdf` pp. 6–8** (`iBGP` `R3–R4–R5` on p. 6, $O(N^2)$ full mesh + Route Reflector + Route Server on p. 7, MPLS `LSP` BGP-free core on p. 8), alongside `NI_L7-2026-12-04.pdf` p. 9 (`eBGP` border setup) and `NI03` printed slides `31/44`–`33/44` (`PDF pp. 32–34`).

---

### 6.4 Commercial Relationships (`Transit` vs `Peering`), Valley-Free Import/Export Filters, and Asymmetry

**Tags:** `[P1 — CORE EXAM TARGET]` · `[Slide + Transcript + Whiteboard]` (`NI04` `PPTX Slides 21–33`; `NI_L7` p. 10; `L15` lines 156–229, 294–352)

#### 1. Transit (`Customer–Provider`) vs Peering (`Peer–Peer`) (`NI04` `Slides 23–26`; `L15` lines 156–205)
Every inter-domain `eBGP` link embodies one of two bilateral commercial agreements:
1. **Customer–Provider (Transit Relationship, `NI04` `Slide 23`):** An asymmetric commercial contract (e.g., a regional Wi-Fi/FTTH ISP buying connectivity from TIM or Tier-1 carrier Sparkle, `L15` lines 176–182). The **customer pays money** to the **upstream provider**; in return, the provider carries **all** traffic to and from the entire global Internet on the customer's behalf.
2. **Peer–Peer (Peering Relationship, `NI04` `Slides 24–26`):** A mutually beneficial agreement — typically **settlement-free** (no per-Mbps transit fee exchanged) — creating a direct **shortcut** between two operators that exchange large volumes of traffic (`L15` lines 166–175, 189–205):
   - *Real-world driver (`TIM <-> Netflix` & `DAZN Serie A` lesson, `L15` lines 189–195):* Content providers (Netflix, DAZN) want low-latency, high-throughput delivery to millions of residential eyeballs, while eyeball ISPs (TIM) want superior streaming quality for subscribers and lower upstream transit bills. Direct peering bypasses multi-hop upstream transit chains.
   - *Private Peering vs Public Peering (`L15` lines 171–174; `NI_L7` p. 10):* **Private peering** connects two border routers via a dedicated point-to-point link; **Public peering** connects dozens or hundreds of `AS`es over a shared Layer-2 switching fabric at an **Internet Exchange Point (`IXP`)** such as **NAMEX** in Rome.
   - **Strict Scope Limit of Peering (`NI04` `Slide 24`):** **Peers provide connectivity ONLY between their respective local prefixes and customer cones — peers NEVER provide transit to reach third-party peers or upstream providers!** Any path traversing **two consecutive peering links** (or going `Peer -> ISP -> Upstream Provider` or `Upstream Provider -> ISP -> Peer`) violates commercial policy.

#### 2. Enforcing Valley-Free Policy: Import Filters, `LOCAL_PREF` Ranking, Export Filters, and Route Leaks (`NI04` `Slides 27–30`; `L15` lines 294–338)
How does an ISP configure BGP (`NI04` `Slide 30` pipeline: `Receive BGP Updates -> Apply Import Policy -> Best Route Selection -> Install in FIB -> Apply Export Policy -> Transmit BGP Updates`) so commercial contracts hold automatically? Through **two complementary policy levers** (`NI04` `Slide 27`):

1. **Import Filtering & Economic Route Preference Order (`NI04` `Slides 27–28`; `L15` lines 295–307, 333–337):**
   - *Import sanity filtering (`L15` lines 305–307):* Accept from a **customer** only prefixes legitimately owned by that customer (or its downstream customers); accept from a **peer** only prefixes belonging to that peer's customer cone (dropping e.g. a spoofed announcement claiming one of your own customer's prefixes); accept full Internet routes from **upstream providers**.
   - *Economic `LOCAL_PREF` ranking (`NI04` `Slide 27`):* Assign the BGP **`LOCAL_PREF` (Local Preference)** attribute (an integer where **higher = strictly preferred**, evaluated **first** before `AS_PATH` length!) according to economic gain:
     $$
     \text{LOCAL\_PREF}(\text{Customer Route}) \;>\; \text{LOCAL\_PREF}(\text{Peer Route}) \;>\; \text{LOCAL\_PREF}(\text{Provider Route})
     $$
     *(Intuition: sending traffic to a **customer** earns revenue; sending to a **peer** is settlement-free; sending to a **provider** costs money!)*

2. **Outbound Export Filtering Matrix — Preventing Unauthorized Transit & Route Leaks (`NI04` `Slide 29`; `L15` lines 307–331):**
   If you do not announce a route to a neighbor, that neighbor does not know your link can reach that destination and **can never send data traffic for that destination through you** ("hiding the door behind the whiteboard", `L15` lines 307–311):

| Neighbor Role You Export **TO** | Routes Learned from **Own AS + Customers** *(Smiley + Heart)* | Routes Learned from **Peers** *(Plus)* | Routes Learned from **Upstream Providers** *(Diamond)* | Economic & Security Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **To a Customer** | **EXPORT** | **EXPORT** | **EXPORT** | Customers pay you for **full global Internet reachability** (`Full Table` or `Default Route`). |
| **To a Peer** | **EXPORT** | **BLOCK (Filter!)** | **BLOCK (Filter!)** | Peers may reach **only** you and your paying customers. Exporting peer or provider routes to a peer lets that peer use you as **free transit**! |
| **To an Upstream Provider** | **EXPORT** | **BLOCK (Filter!)** | **BLOCK (Filter!)** | Providers must announce you and your customers globally. Exporting peer or other-provider routes to an upstream provider causes the global Internet to transit through you (paying *your* provider bill!) — a **Route Leak** (`L15` line 331)! |

*(Historical note on `NI04` `Slide 29` graphic: the top-right upward arrow carries a minor slide-label typo `"From provider"` instead of `"To provider"`, though the black squiggly filter bar is correctly drawn across **both** upward provider arrows and **both** side peer arrows, blocking diamonds and pluses on all four!)*

#### 3. Shorter `AS_PATH` $\neq$ Shorter Physical Path & Routing Asymmetry (`NI04` `Slides 31–33`; `L15` lines 339–352)
- **"Shorter Doesn't Always Mean Shorter" (`NI04` `Slide 31`):** When `LOCAL_PREF` ties, BGP prefers a shorter `AS_PATH` such as `[4, 1]` (`2` AS hops) over `[3, 2, 1]` (`3` AS hops) — **even if `AS 4` internally forwards the packet across `9` slow physical routers while `AS 3 + AS 2` cross only `2` routers**! Exporting every AS's internal router count to fix this would destroy Internet scalability.
- **Bidirectional Path Asymmetry (`NI04` `Slides 32–33`; `L15` lines 345–352):** Internet paths have **zero guarantee of symmetry**:
  1. *Intra-AS physical asymmetry with symmetric `AS_PATH`s (`NI04` `Slide 32`, `Cornell <-> BELNET` via `Abilene`/`GÉANT`):* Forward and reverse directions traverse the exact reverse `AS` sequence, yet "hot-potato" exit choices inside transit `AS`es steer forward packets via `Chicago/UK` and return packets via `New York/NL/BE`.
  2. *Full inter-domain `AS_PATH` asymmetry (`NI04` `Slide 33`, `MSU / JANET / CUHK`):* Independent local import/export policies cause `A -> C` to traverse completely different carrier `AS`es than `C -> A`.

> **SVG brief · Valley-Free BGP Import/Export Filters and `AS_PATH` vs Physical Hop Count:** Left panel (*Valley-Free Export Matrix on `AS X`*): place `AS X` in the center with two *Upstream Providers* at the top, two *Peers* on the left/right, and two *Customers* at the bottom; use distinct badges — Heart (*Customer route*), Circle (*Own ISP route*), Plus (*Peer route*), Diamond (*Provider route*); draw wide unfiltered downward arrows **To Customers** carrying all four badges (`Heart + Circle + Plus + Diamond`), and draw jagged black **Filter Gate** bars across the arrows **To Peers** and **To Providers** blocking `Plus` and `Diamond` (labeled *"Blocked to prevent unpaid transit / Route Leaks"*) while letting only `Heart + Circle` pass. Right panel (*`AS_PATH` Abstraction Gap*): show top router choosing `AS 4 -> AS 1` (`AS_PATH` length `2`, hiding a winding 9-router chain inside `AS 4`) over `AS 3 -> AS 2 -> AS 1` (`AS_PATH` length `3`, only 1 router per AS).
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI04 - Inter Domain Routing.pptx` `PPTX Slides 23–33`; whiteboard `Assets/SLIDES/SECOND MODULE/NI_L7-2026-12-04.pdf` p. 10 (IXP peering sketch).

---

### 6.5 Inter-Domain Traffic Engineering (`LOCAL_PREF`, `AS_PATH` Prepending, and `MED`)

**Tags:** `[P1 — CORE EXAM TARGET · IN WINTER 2027 WRITTEN EXAM SCOPE (`CUE-M2-03` & `CUE-M2-12`)]` · `[Slide + Transcript]` (`NI04` `PPTX Slides 34–38`; `NI5` `Slide 24`; `L15` lines 353–373; `L16` lines 45–100, 235–244)

#### 6.5.1 Control-vs-Data Direction Rule & Outbound Traffic Engineering via `LOCAL_PREF`

Inter-domain Traffic Engineering rests on one fundamental **directional inversion** between BGP control messages and IP data packets (`NI04` `Slide 34`; `L15` lines 355–362; `L16` lines 49–54):

```text
  * To steer OUTBOUND IP DATA TRAFFIC (packets LEAVING your AS):
        Data Traffic:      [Your AS]  ===================>  [Neighbor AS]   (Outbound Traffic)
        BGP Announcements: [Your AS]  <===================  [Neighbor AS]   (Inbound Routes!)
    --> Tweak/filter INBOUND BGP UPDATEs (via LOCAL_PREF). Direct, deterministic local control!

  * To influence INBOUND IP DATA TRAFFIC (packets ENTERING your AS):
        Data Traffic:      [Your AS]  <===================  [Neighbor AS]   (Inbound Traffic)
        BGP Announcements: [Your AS]  ===================>  [Neighbor AS]   (Outbound Routes!)
    --> Tweak/filter OUTBOUND BGP UPDATEs (AS_PATH prepending or MED). Indirect only — subject to neighbors' own LOCAL_PREF!
```

1. **Outbound Primary / Backup Link Engineering via `LOCAL_PREF` (`NI04` `Slide 35`; `L15` lines 362–373; `L16` lines 55–78):**
   Suppose customer `AS 65000` connects to upstream provider `AS 1` over **two physical border links** for redundancy (`Link 1 = Primary Link` on border router `BR-1`; `Link 2 = Backup Link` on border router `BR-2`). Goal: under normal operation, **100% of outbound traffic leaving `AS 65000` must exit over the Primary Link**, failing over as fast as possible to the Backup Link if the Primary fails.
   - **Why simply dropping/filtering inbound updates on the Backup Link is bad (`L16` lines 63–70):** Dropping all routes learned on `BR-2` forces traffic onto `BR-1`, **but nobody in `AS 65000` caches a backup route**! If the Primary Link fails, `BR-1` must withdraw all routes, a **human operator** must notice and manually remove the filter on `BR-2`, and routers must wait for new BGP updates — taking minutes or hours.
   - **Clean Solution using `LOCAL_PREF`:**
     1. On `BR-1` (Primary Link), configure an **import policy** assigning **`LOCAL_PREF = 100`** to all inbound routes from `AS 1`.
     2. On `BR-2` (Backup Link), configure an **import policy** assigning **`LOCAL_PREF = 50`** to all inbound routes from `AS 1`.
     3. **Exact Scope of `LOCAL_PREF` (`L15` lines 369–372; `L16` lines 71–78):** `LOCAL_PREF` has **highest priority** in BGP best-route selection (**higher = better**) and **AS-local scope** — it is **never transmitted over `eBGP` outside `AS 65000`**, while it **is propagated internally via `iBGP`** so all routers install `BR-1`'s `LP=100` routes in their `FIB` while keeping `BR-2`'s `LP=50` routes **cached in their BGP table (`RIB`)** for automatic failover when `BR-1` withdraws.
2. **Multihomed Outbound Backup Across Two Distinct Providers (`NI04` `Slide 36`; `L16` lines 78–84):**
   Customer `AS 2` buys primary transit from `AS 1` (`Set LOCAL_PREF = 100` for all routes from `AS 1`) and backup transit from a second upstream provider `AS 3` (`Set LOCAL_PREF = 50` for all routes from `AS 3`). Even for destinations where `AS 3` advertises a shorter `AS_PATH` than `AS 1`, **`LOCAL_PREF` (`100 > 50`) strictly overrides `AS_PATH` length**, pinning all outbound traffic onto `AS 1` unless `AS 1`'s link fails.

#### 6.5.2 Inbound Traffic Engineering: `AS_PATH` Prepending, the `LOCAL_PREF` Override Trap, and `MED`

Unlike outbound TE (where an operator holds full local control), **inbound TE is fundamentally harder** because the **remote neighbor AS** makes the final route-selection decision (`L16` lines 85–90). Since `LOCAL_PREF` never crosses `eBGP`, an operator must influence neighbors indirectly via **outbound `UPDATE` attributes**:

1. **Inbound TE via `AS_PATH` Prepending (`NI04` `Slide 37`; `L16` lines 89–95):**
   Suppose customer `AS 2` (`192.0.2.0/24`) connects to single provider `AS 1` over a Primary Link and a Backup Link and wants **inbound traffic** to enter via the Primary Link. On the Primary Link, `AS 2` announces `192.0.2.0/24` normally with **`AS_PATH = [2]` (length `1`)**; on the Backup Link, `AS 2` artificially **prepends its own `ASN` multiple times**: **`AS_PATH = [2, 2, 2]` (length `3`)**. Because both links are customer links inside `AS 1` (tied `LOCAL_PREF`), `AS 1` picks the shorter `AS_PATH = [2]` and sends inbound traffic down the Primary Link.
2. **Why `AS_PATH` Prepending Fails Against Valley-Free `LOCAL_PREF` (`NI04` `Slide 38`; `L16` lines 95–100):**
   Now suppose `AS 2` connects its Primary Link to provider `AS 1` (`AS_PATH = [2]`) and its Backup Link to a **second provider `AS 3`** with massive prepending (`AS_PATH = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]`, length `12`!), while `AS 1` and `AS 3` peer with each other. Which path does `AS 3` choose to reach `192.0.2.0/24`? **`AS 3` STILL sends inbound traffic directly down the Backup Link!** Why?
   - Route via `AS 1` (`AS_PATH = [1, 2]`, length `2`): learned from a **peer** $\implies$ **lower `LOCAL_PREF` (peer route)**.
   - Direct route from `AS 2` (`AS_PATH = [2, ..., 2]`, length `12`): learned from a **paying customer** $\implies$ **higher `LOCAL_PREF` (customer route)**!
   Because BGP evaluates **`LOCAL_PREF` (`customer > peer`) strictly BEFORE `AS_PATH` length**, even `12` prepended copies of `AS 2` lose to `LOCAL_PREF`.
3. **Inbound TE via `MED` — Multi-Exit Discriminator (`NI5` `Slide 24`; `L16` lines 235–244):**
   When a customer (`AS 2`) has multiple links to the **same** neighbor (`AS 1`), it can alternatively attach the optional **`MED`** integer attribute to its outbound `UPDATE`s to suggest a preferred entry point:
   - **Opposite sign to `LOCAL_PREF`:** **`MED` is lower = better** (e.g., `MED = 10` on the Primary Link vs `MED = 100` on the Backup Link).
   - **Low tie-breaker priority:** `MED` is evaluated **after `LOCAL_PREF` and `AS_PATH` length** — useful only when higher-priority attributes tie.

> **SVG brief · BGP Traffic Engineering (`LOCAL_PREF` Outbound Backup, `AS_PATH` Prepending Trap, and `MED`):** Left panel (*Outbound TE, `NI04` Slides 34–35*): draw `AS 65000` connected to `AS 1` via *Primary Link* (`BR-1: Set LOCAL_PREF = 100`) and *Backup Link* (`BR-2: Set LOCAL_PREF = 50`); show hollow pink downward arrows for *Inbound BGP `UPDATE`s*, dashed `iBGP` inside `AS 65000` sharing `LP=100` (with `LP=50` cached in `RIB`), and a bold dark-grey upward arrow for *Outbound IP Traffic* exiting exclusively through `BR-1`. Right panel (*Inbound TE & Prepending Trap, `NI04` Slides 37–38*): show `AS 2 (192.0.2.0/24)` advertising `AS_PATH=[2]` to `AS 1` and massively prepended `AS_PATH=[2,2,...,2]` (length `12`) to `AS 3` (with `AS 1 <-> AS 3` peering link at top), highlighting why `AS 3` still sends inbound traffic down the backup link: *"Customer `LOCAL_PREF` > Peer `LOCAL_PREF` is evaluated BEFORE `AS_PATH` length!"*. Add a small footer callout contrasting **`LOCAL_PREF` (higher = better, AS-local, #1 priority)** vs **`MED` (lower = better, sent to neighbor, low tie-breaker)**.
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI04 - Inter Domain Routing.pptx` `PPTX Slides 34–38` (all taught across `L15`–`L16`) and `Assets/SLIDES/SECOND MODULE/NI5 - BGP Routing Security.pdf` `Slide 24` (`MED`).

---

### 6.6 BGP Routing Security (`L16`, `NI5` Slides 1–34) and Post-`L16` Untaught Tail (`NI5` Slides 35–56)

#### 6.6.1 Trust Model, Sub-Prefix Hijack, and RFC 4272 Vulnerabilities

**Tags:** `[P1 — CORE EXAM TARGET · IN WINTER 2027 WRITTEN EXAM SCOPE]` · `[Slide + Transcript]` (`NI5` `Slides 1–13`; `L16` lines 101–162)

Vanilla BGP was designed in a cooperative research Internet and rests purely on **mutual trust**: in theory only the legitimate resource holder allocated a prefix by an **RIR** (e.g., **RIPE NCC** in Europe) should announce it, whereas **in practice any `AS` can announce any prefix** (`NI5` `Slide 4`; `L16` lines 110–114).

- **Motivating Sub-Prefix Hijack Walkthrough (`NI5` `Slides 5–7`; `L16` lines 109–124):**
  *(Note: `NI5` uses IPv6 prefixes such as `/48` and `/64` — Prof. Polverini noted that full IPv6 mastery is not required, only recognizing that `/64` is longer/more specific than `/48`.)*
  Legitimate `AS 2` owns `2001:db8:2000::/48` (hosting server `2001:db8:2000::a`), so `AS 1` installs `2001:db8:2000::/48 -> AS 2` in its `BGP Table` and `FIB`. Attacker `AS 3` then injects a fake `BGP UPDATE` announcing the **more specific prefix `2001:db8:2000::/64`** (contained inside `AS 2`'s `/48`). By **Longest-Prefix Match**, `AS 1` installs `2001:db8:2000::/64 -> AS 3` in its `FIB` and diverts all traffic destined for `2001:db8:2000::a` to `AS 3` — resulting in either **Denial of Service (blackholing)** or a **Man-in-the-Middle (MITM)** interception!

- **Three Fundamental BGP Vulnerabilities (`RFC 4272`, `NI5` `Slides 9–12`; `L16` lines 125–148):**
  1. **No Encryption, Integrity, or Source Authentication (`NI5` `Slide 10`):** BGP has no built-in mechanism to verify message integrity, authenticate the true peer source, prevent replay (no freshness service), or encrypt messages. *(Prof. Polverini's emphasis, `L16` lines 133–136: **confidentiality** is the least critical service here because routing reachability is public, whereas **source authenticity** and **message integrity** are critical.)*
  2. **No Origin Validation (`NI5` `Slide 11`):** BGP performs no check on whether the originating `AS` is actually authorized by an RIR to announce a prefix (`AS 2` and an attacker can both claim `Prefix P`).
  3. **No Authentication of BGP Attributes (`AS_PATH`, etc., `NI5` `Slide 12`):** Recipients cannot validate path attributes inside a `BGP UPDATE`; a malicious `AS 5` can forge `AS_PATH = [AS 5, AS 2]` to claim a fake direct link to `AS 2` and lure traffic away from legitimate path `[AS 3, AS 2]`.

- **Accidental vs Malicious Causes (`NI5` `Slide 13`; `L16` lines 152–163):**
  Most real-world BGP outages are **accidental** — a single typo ("fat finger") or misconfigured filter causing mis-origination, mistaken prepending, or massive withdrawals (Prof. Polverini cited the **Facebook BGP withdrawal outage** spotted immediately by NAMEX CEO Flavio Luciani, showing how one bad CLI command can disconnect a global service — and why BGP hijacking is a far cheaper DoS weapon than volumetric packet flooding, `L16` lines 149–159). **Malicious** incidents fall into three families analyzed below.

#### 6.6.2 Threat & Attack Taxonomy (`NI5` Slides 14–24, 34)

**Tags:** `[P1 — CORE EXAM TARGET · IN WINTER 2027 WRITTEN EXAM SCOPE]` · `[Slide + Transcript]` (`NI5` `Slides 14–24, 34`; `L16` lines 163–245, 287–299)

1. **TCP/IP Protocol Attacks (`NI5` `Slides 14–17`; `L16` lines 164–188):**
   Because BGP runs over `TCP/179`, it inherits transport/network vulnerabilities with no BGP-native defense:
   - **IP Spoofing (`Slide 15`):** Impersonating a BGP peer's IP to open an unauthorized session, break an existing session, or inject/delete routes.
   - **TCP Session Hijacking (`Slide 16`):** Intruding into an active BGP session by discovering the 4-tuple `(Src IP, Dst IP, Src Port, Dst Port)` plus the active **TCP sequence/ACK numbers** to inject a `TCP RST` (tearing down peering) or spoofed `UPDATE`s.
   - **SYN Flooding DoS (`Slide 17`; `L16` lines 177–187):** Flooding `TCP/179` with spoofed `SYN` segments to exhaust socket **CPU and RAM** during the 3-way handshake. *(Carrier hardware insight: a `EUR 100k` core router spends its silicon budget on high-speed ASIC packet forwarding, while its **control-plane CPU and RAM are surprisingly lightweight** — making a router's control plane easier to crash via SYN flood than a laptop!)*

2. **BGP Route Manipulation Attacks (`NI5` `Slides 18–22, 34`; `L16` lines 188–233, 287–299):**
   Goals: **blackholing (DoS)**, **eavesdropping / MITM**, or **traffic analysis / harvest-now-decrypt-later** (`L16` lines 189–191). Classified into three types:
   - **BGP Origin Hijack (`Slides 19–21`; `L16` lines 193–224):** Attacker `AS 5` originates a prefix `P` it does not own (appearing as the **origin/first AS** in `AS_PATH`). Crucially, origin hijacks target three distinct regions of IP address space:
     | Target IP Space | Operational Impact & Attacker Use | Detectability (`L16` lines 211–224) |
     | :--- | :--- | :--- |
     | **Allocated & Announced** | Service disruption (blackholing), traffic diversion (MITM), or fake/phishing service impersonation. | **Easiest (still hard):** visible outage or performance drop alerts the legitimate owner. |
     | **Allocated & Unannounced** *(unused subnet of an organization)* | Zero service disruption to the owner, **preferred by spammers**; damages the legitimate holder's IP reputation. | **Very hard ("empty house on vacation" analogy):** nobody notices until the owner inspects or uses the block. |
     | **Unallocated** *(unassigned by IANA/RIRs, plus reserved special blocks)* | Works wherever full **bogon filters** are missing; no WHOIS owner, no complaints — **ideal for spammers**. | **Hardest of all:** unused *and* unowned, so no victim exists to complain. |
   - **BGP Path Hijack (`Slide 22`; `L16` lines 143–148, 225–233):** Attacker `AS 5` does **not** claim to be the origin of `P`; instead it modifies `AS_PATH` to insert itself as an **intermediate transit AS** (`[AS 5, AS 1]` vs legitimate `[AS 3, AS 2, AS 1]`), attracting traffic for MITM (if a real path to `AS 1` exists) or blackholing (if none exists).
     - **Key Exam Distinction (`L16` lines 229–233):** Although Origin Hijacking and Path Hijacking produce the exact same practical effects (DoS or MITM), **Path Hijacking is vastly harder to mitigate** than Origin Hijacking (where cryptographic origin validation exists).
   - **BGP Route Leaks (`RFC 7908`, `NI5` `Slide 34`; `L16` lines 287–299 — closing topic of Module 2!):** *"The propagation of BGP announcements beyond their intended scope"* — illegitimate propagation of **legitimate** prefixes (not bogus routes), usually caused by human error or missing export filters.
     - **Worked 3-AS Multihomed Crash Scenario (`L16` lines 288–299):** Small access provider `AS 1` is a **multihomed customer** of two upstream providers (`AS 2` and `AS 3`, which also peer with each other). `AS 2` announces the Full Internet Routing Table to `AS 1`. Due to a missing export filter, **`AS 1` leaks `AS 2`'s full table upward to `AS 3`**. `AS 3` (preferring customer routes!) now directs massive global transit traffic (potentially `~1 Tbps` scale) through under-dimensioned access ISP `AS 1` $\implies$ `AS 1`'s routers exhaust resources and **crash**, disconnecting `AS 3` and large portions of the Internet!

3. **Protocol Manipulation Attacks (`NI5` `Slides 23–24`; `L16` lines 233–245):**
   - **Altering `MED` (Multi-Exit Discriminator):** Because BGP has no message integrity check, an attacker can tamper with the `MED` attribute in transit to manipulate an `AS`'s tie-breaking route selection.
   - *Explicitly Skipped (`CUE-M2-14`):* **Route Flap Damping (`RFD`)** and **Minimum Route Advertisement Interval (`MRAI`)** timer attacks (`NI5` `Slide 24`) were **explicitly skipped** in `L16` line 245.

#### 6.6.3 Five Countermeasure Families & BGP Session Protection (`TCP-AO` and `GTSM`)

**Tags:** `[P1 — CORE EXAM TARGET · IN WINTER 2027 WRITTEN EXAM SCOPE]` · `[Slide + Transcript]` (`NI5` `Slides 25–33`; `L16` lines 246–286)

Prof. Polverini grouped BGP defenses into **five families** (`NI5` `Slide 26`; `L16` lines 247–255):
1. **Protection of BGP Speakers:** Hardening the router itself (privilege levels, passwords, access control so attackers cannot gain root/config access).
2. **Protection of BGP Sessions:** Defending the `TCP/179` session against TCP/IP attacks and BGP attribute tampering (detailed below!).
3. **Route Filtering:** Inbound/outbound prefix and `AS_PATH` filters enforcing commercial policy, preventing route leaks, and mitigating hijacks.
4. **Internet Routing Registries (`IRR`):** Databases used to automate BGP filter generation *(overview only in `L16`; details in §6.6.4)*.
5. **`RPKI` & BGP Origin Validation (`BGP OV`):** Cryptographic framework specifically preventing **origin hijacking** *(overview only in `L16`; details in §6.6.4)*.

In `L16`, Polverini covered **BGP Session Protection** in full detail via **two complementary mechanisms** (`NI5` `Slides 27–33`; `L16` lines 255–286):

| Mechanism | Type & Threat Countered | Exact Operation (`NI5` `Slides 27–33`, `L16` lines 257–286) | Configuration / Deployment Requirement |
| :--- | :--- | :--- | :--- |
| **`TCP-AO`** *(TCP Authentication Option; supersedes legacy `TCP MD5`)* | **Cryptographic** (symmetric-key `MAC`). Counters IP spoofing, TCP session hijacking, and in-transit **attribute tampering** (e.g., `MED` alteration). | Both BGP peers share pre-configured **Master Key Tuples (`MKTs` / key-chain)**. From each `MKT` (`key-string` + connection-specific parameters like peer IPs/ports), a hash (`HMAC-SHA1`) derives **4 Traffic Keys (`TK`s)**: `Send_SYN`, `Receive_SYN`, `Send_other`, `Receive_other`. **Sender** computes a **`MAC`** over each TCP segment with its `TK` and attaches it; **Receiver** recomputes the `MAC` locally and **accepts only on exact match** $\implies$ guarantees **integrity + peer authentication**. | Both peers must share **identical master keys / key-chains**, **matching send/receive IDs** (`sender send-id 115 <-> receiver recv-id 115`), and the **same MAC algorithm** (`NI5` `Slide 31`). |
| **`GTSM`** *(Generalized TTL Security Mechanism / BGP TTL Security)* | **Non-cryptographic** (lightweight IP-header check). Counters **remote** spoofed BGP packet injection and **CPU-exhaustion DoS** attacks. | By default, directly connected `eBGP` peers send packets with **`TTL = 1`** — which a **remote attacker `14` hops away** easily bypasses by setting **`TTL = 15`** so the packet arrives with `TTL = 1` (`NI5` `Slide 32`)! With **`GTSM` enabled**, both directly connected `eBGP` peers set **`TTL = 255`** on all outgoing BGP packets and **immediately drop any incoming BGP packet with `TTL < 255`** (`NI5` `Slide 33`). By physics, any remote attacker $\ge 1$ hop away arrives with `TTL <= 240` (or $\le 254$) and is discarded without consuming BGP CPU — only an attacker physically collocated on the link can reach `TTL = 255`. | Configured on **both ends** of a **directly connected `eBGP` peering** session. |

> **SVG brief · BGP Security: Origin vs Path Hijack, 3-AS Route Leak, and `TCP-AO` vs `GTSM`:** Create a three-panel schematic. Top-left (*Origin vs Path Hijack, `NI5` Slides 19, 22*): show `AS 1 (Prefix P) -> AS 2 -> AS 3 -> AS 4` (`P, AS3 AS2 AS1`) attacked by red `AS 5` advertising either `P, AS5` (*Origin Hijack — claims ownership*) or `P, AS5 AS1` (*Path Hijack — claims fake transit; harder to mitigate*). Top-right (*3-AS Multihomed Route Leak, `L16` lines 288–299*): show small customer `AS 1` dual-homed to upstream providers `AS 2` and `AS 3` (`AS 2 <-> AS 3` peering), red leaked full-table arrow `AS 2 -> AS 1 -> AS 3`, and giant transit traffic arrow crushing `AS 1` (*"Under-dimensioned access ISP crashes!"*). Bottom (*Session Protection: `TCP-AO` & `GTSM`, `NI5` Slides 29–30, 32–33*): on left, `MKT + Conn Params -> HMAC-SHA1 -> TK -> MAC` verified at receiver (`=` $\to$ Accept / Reject); on right, `GTSM` showing legitimate direct peer arriving with `TTL = 255` (accepted) vs remote attacker 14 hops away sending `TTL = 255` arriving as `TTL = 240 < 255` (red X dropped).
> **Available visual assets:** `Assets/SLIDES/SECOND MODULE/NI5 - BGP Routing Security.pdf` `Slides 1–34` (taught in `L16`).

---

#### 6.6.4 Post-`L16` Untaught Deck Tail (`NI5` Slides 35–56: Detailed Filtering, `IRR`, and `RPKI`/`ROA`)

**Tags:** `[OMITTED / EXCLUDED FROM JAN/FEB 2027 WRITTEN EXAMS (`CUE-M2-15`)]` · `[Official Deck NI5 Slides 35–56 — Untaught as of L16 Cutoff · Possible from March 2027 Onward]`

At 10:15 on 18 December 2026 (`L16` line 299), class stopped immediately after Route Leaks (`NI5` `Slide 34`) to begin the intermediate quiz. The remaining slides (`NI5` `Slides 35–56`) are summarized concisely here **strictly for March 2027+ readiness** (do **not** prioritize them for January/February 2027):

1. **Google Prefix Leak (Nov 2018) & Detailed Route Filtering (`NI5` `Slides 35–43`):**
   - *Nov 2018 Google Leak (`Slides 35, 37`):* `MainOne` learned Google prefixes over an IXP and mistakenly leaked them to China Telecom (`CT`), which propagated them to `TTK`/`NTT`, disrupting G Suite and Google Search — preventable by proper outbound filters at `MainOne` and/or inbound filters at `CT`.
   - *Filtering Principles (`Slides 38–43`):* Filter **as close to the edge** and **as precisely** as possible using **Explicit Permit** (*permit then deny any*) or **Explicit Deny** (*deny then permit any*), combining **Prefix Lists** (blocking special-purpose/private, unallocated IANA bogons, too-specific routes, own local AS prefixes, IXP LAN prefixes, and unwanted default routes) and **`AS_PATH` Filters** (regex matching permitted ASNs).
2. **Internet Routing Registry (`IRR`) & Customer Cone Automation (`NI5` `Slides 44–48`):**
   - Distributed routing-policy databases (`RIPE NCC`, `APNIC`, `RADB`, etc.) storing objects such as **`route`/`route6`** (binding an IPv4/IPv6 prefix to its authorized `origin` ASN) and **`as-set`** (expanding an AS's recursive **Customer Cone** — all direct and indirect downstream customers reachable via customer-to-provider links). Operators automate inbound prefix and `AS_PATH` filter generation by recursively expanding a peer/customer's `as-set` and pulling all corresponding `route(6)` objects.
3. **`RPKI` & BGP Origin Validation (`NI5` `Slides 49–56`):**
   - **Resource Public Key Infrastructure (`RPKI`)** cryptographically binds IP prefixes and ASNs to their legitimate holders via signed **Route Origin Authorizations (`ROA`s)** stored in RPKI repositories, each specifying **`{Prefix, Max-Length, Origin ASN}`**.
   - A local RPKI Validator fetches and verifies ROAs into a **Validated Cache** and feeds routers to perform **BGP Origin Validation (`BGP OV`)**, checking both **Origin ASN** and **`max-length`** (blocking both exact **Prefix Hijacks** and more-specific **Sub-Prefix / De-aggregation Hijacks**).
   - **Three Validation States & Operational Action (`Slide 56`):**
     - **`VALID`** (matches a ROA's Origin ASN & max-length) $\implies$ **accept**.
     - **`INVALID`** (covered by a ROA, but wrong Origin ASN or prefix longer than `max-length`) $\implies$ **discard**.
     - **`NOT-FOUND`** (no covering ROA exists yet) $\implies$ **accept** (*"Do not consider dropping prefixes with `Not-Found` RPKI validation state!"*).

---

### 6.7 Part IV Practice Checkpoint (`OPEN-M2-11..15`, `MCQ-M2-21..32`)

*Attempt each item before consulting [Section 8.4](#84-part-iv-checkpoint-solutions). Items `OPEN-M2-11..14` and `MCQ-M2-21..28` lie inside the `L15` cutoff; items `OPEN-M2-15` and `MCQ-M2-29..32` test `L16` material (`NI04` Slides 36–38 & `NI5` Slides 1–34 — all 100% in scope for the Winter 2027 written exams!).*

- **`OPEN-M2-11` (20-min / 1-page — Historical Written Exam Prompt):** Explain **what BGP is, why intra-domain link-state protocols (`OSPF`) cannot be used for inter-domain routing**, and trace how BGP establishes sessions (`TCP/179`, four message types) and propagates reachability (`AS_PATH`, `NEXT_HOP`, control-plane `BGP table` vs data-plane `FIB`, best-route-only export) across an `AS` graph.
- **`OPEN-M2-12` (20-min / 1-page — `L15` Board Synthesis):** Consider a **Transit Autonomous System (`AS 2`)** containing ingress border router `R3`, internal core router `R4`, and egress border router `R5` interconnecting `AS 1` (`R2`, originating `10.0.0.0/24`) and `AS 3` (`R6`). Explain: (1) why `eBGP` alone is insufficient and how `iBGP` + an intra-domain `IGP` (`OSPF`) cooperate so `R4` and `R5` populate valid `FIB` next hops, (2) why `iBGP` full mesh scales poorly ($\Theta(N^2)$), and (3) how **Route Reflectors** (including why they can run as software VMs) and **MPLS border-to-border `LSP`s** solve this scaling problem in two different ways.
- **`OPEN-M2-13` (20-min / 1-page):** Contrast **Customer–Provider (Transit)** and **Peer–Peer (Peering)** commercial relationships in the Internet ecosystem. Present the complete **BGP Import / Export filtering rules and `LOCAL_PREF` preference order** that enforce these agreements, explain what a **route leak** is with a concrete 3-AS example, and show why minimizing physical router hops or `AS_PATH` length alone violates commercial contracts.
- **`OPEN-M2-14` (Short synthesis):** State the directional relationship between **BGP `UPDATE` announcements** and **IP data traffic** for Inbound vs Outbound Traffic Engineering, and design an **Outbound Primary/Backup link configuration** for a dual-connected `AS 65000` attached to upstream `AS 1` using `LOCAL_PREF` (specifying why simply filtering backup updates is inferior, whether `LOCAL_PREF` travels over `iBGP` and `eBGP`, and how failover occurs).
- **`OPEN-M2-15` (20-min / 1-page — `L16` BGP Routing Security Synthesis):** Address the following points within one page:
  1. State the **three fundamental BGP vulnerabilities (`RFC 4272`)** and contrast **BGP Origin Hijacking** (including announced vs unannounced vs unallocated IP space) against **BGP Path Hijacking** and a **3-AS multihomed Route Leak**.
  2. Explain how **BGP Session Protection** defends the `TCP/179` session using both **`TCP-AO`** (cryptographic) and **`GTSM` / TTL Security** (non-cryptographic), clearly stating which attack each stops.

- **`MCQ-M2-21`:** Which pair correctly matches a routing protocol's scope (`IGP` vs `EGP`) and algorithmic family (`Link-State` vs `Vectoring`)?
  - `(a)` `OSPF`: `EGP` using Path-Vector; `BGP`: `IGP` using Link-State and Dijkstra
  - `(b)` `OSPF`: `IGP` using Link-State and Dijkstra; `BGP`: `EGP` using Path-Vector and Policy-Based selection
  - `(c)` `RIP`: `EGP` using Link-State; `BGP`: `EGP` using global topology flooding
  - `(d)` `IS-IS`: `EGP` using Distance-Vector; `OSPF`: `IGP` using Bellman-Ford

- **`MCQ-M2-22`:** Why does a **single-homed Stub Autonomous System** border router NOT need to install the `>700,000`-prefix Full Internet Routing Table in its `FIB`, whereas a **Transit Autonomous System** border router does?
  - `(a)` Because stub ASes only communicate using private IPv4 addresses (`10.0.0.0/8`) via MPLS labels
  - `(b)` Because every external packet leaving a single-homed stub AS exits toward the exact same upstream provider (so a single `0.0.0.0/0` default route suffices), whereas a transit AS connects to multiple upstream/peer/customer ASes and must pick different next-hop neighbors per destination prefix
  - `(c)` Because `TCP port 179` blocks tables larger than `1,000` prefixes on stub routers
  - `(d)` Because transit ASes forbid `KEEPALIVE` messages and re-download the full table every `10 ms`

- **`MCQ-M2-23`:** Suppose `AS 4` receives two valid `eBGP UPDATE` announcements for prefix `P`: Route 1 with `AS_PATH = [2, 1]` and Route 2 with `AS_PATH = [3, 2, 1]`. Assuming equal `LOCAL_PREF`, `AS 4` selects Route 1 as its Best Route. What does `AS 4` do with Route 2 and what does it advertise to downstream neighbor `AS 5`?
  - `(a)` `AS 4` installs both Route 1 and Route 2 in its hardware `FIB` for 50/50 load balancing and advertises both `[4, 2, 1]` and `[4, 3, 2, 1]` to `AS 5`
  - `(b)` `AS 4` permanently deletes Route 2 from all control-plane memory so it must re-open `TCP/179` if Route 1 fails
  - `(c)` `AS 4` installs **only** Route 1 in its data-plane `FIB`, keeps Route 2 **cached in its control-plane BGP table** as a standby route, and advertises **only** `[4, 2, 1]` to `AS 5`
  - `(d)` `AS 4` advertises `[2, 1]` to `AS 5` without prepending `4` to `AS_PATH`

- **`MCQ-M2-24`:** Inside Transit `AS 2` (`R3 — R4 — R5`), ingress border router `R3` learns prefix `P` via `eBGP` from `R2` (`AS 1`) with `AS_PATH = [1]` and `BGP NEXT_HOP = R2`, then distributes this update via **`iBGP`** to egress border router `R5`. Which statement accurately describes the attributes `R5` receives over `iBGP` and how `R5` populates its `FIB`?
  - `(a)` Over `iBGP`, `R3` prepends `AS 2` (`AS_PATH = [2, 1]`) and `R5` installs `FIB Next Hop = R2` directly without consulting `OSPF`
  - `(b)` Over `iBGP`, `AS_PATH` (`[1]`) and `BGP NEXT_HOP` (`R2`) arrive **unchanged** at `R5`; `R5` queries `AS 2`'s intra-domain `IGP` (`OSPF`), which advertises the `R2–R3` border subnet, to resolve `R2` to its directly connected internal next hop `R4` in the `FIB`
  - `(c)` `iBGP` runs over `UDP` flooding and automatically builds an MPLS `LSP` without `LDP` or `RSVP`
  - `(d)` `R5` drops the `iBGP` update because `R2` belongs to `AS 1`

- **`MCQ-M2-25`:** Why can a carrier deploy a BGP **Route Reflector (`RR`)** as a virtualized software router (`VM`) on a standard general-purpose CPU server rather than buying high-throughput hardware switching silicon?
  - `(a)` Because a Route Reflector compresses all `700,000` prefixes into a single `/8` summary route
  - `(b)` Because a Route Reflector operates **exclusively in the control plane** (reflecting `iBGP UPDATE` messages to reduce sessions from $\Theta(N^2)$ to $\Theta(N)$), while **zero user data-plane packets ever pass through the Route Reflector**
  - `(c)` Because a Route Reflector is used only in single-router stub ASes with `< 10 Mbps` of traffic
  - `(d)` Because Route Reflectors operate in the analog optical domain using `MEMS` mirrors

- **`MCQ-M2-26`:** An ISP `AS X` maintains `eBGP` sessions with **Upstream Providers**, **Settlement-Free Peers**, and **Paying Customers**. To comply with standard valley-free commercial policies and prevent **route leaks**, which export policy must `AS X` enforce?
  - `(a)` Export all routes (`own, customer, peer, provider`) to customers, peers, and providers alike
  - `(b)` Export **all** best routes (`own, customer, peer, provider`) **to paying customers**, while exporting **only `own + customer` routes** (blocking `peer` and `provider` routes) **to peers and upstream providers**
  - `(c)` Export `provider` routes to `peers` so peers can reach the global Internet through `AS X` for free
  - `(d)` Export only `peer` routes to customers and block `customer` routes from reaching upstream providers

- **`MCQ-M2-27`:** Why does selecting the BGP route with the **shortest `AS_PATH`** NOT guarantee selecting the route with the **lowest physical router hop count or lowest propagation delay**?
  - `(a)` Because `AS_PATH` counts only settlement-free peering links and omits transit providers
  - `(b)` Because `AS_PATH` operates on the coarse **`AS` graph abstraction** where a single `ASN` hop can hide a sprawling internal mesh of many physical routers and long geographic spans, whereas a `3`-AS path might traverse only `1` router per `AS`
  - `(c)` Because BGP selects the longest `AS_PATH` by default whenever `LOCAL_PREF` values are equal
  - `(d)` Because `iBGP` prepends every internal `OSPF` router ID to `AS_PATH`

- **`MCQ-M2-28`:** Customer `AS 65000` has two physical links (`BR-1` Primary, `BR-2` Backup) to the same upstream provider `AS 1` and wants all **outbound data traffic** leaving `AS 65000` to use `BR-1` unless `BR-1`'s link fails. Which configuration achieves this cleanly?
  - `(a)` Filter out all **outbound** BGP `UPDATE`s sent by `AS 65000` on `BR-1`
  - `(b)` Configure an **import policy** on **inbound** BGP `UPDATE`s received from `AS 1` that assigns higher **`LOCAL_PREF` (`100`)** on `BR-1` and lower **`LOCAL_PREF` (`50`)** on `BR-2`, distributing the choice inside `AS 65000` via `iBGP`
  - `(c)` Send `LOCAL_PREF = 100` inside `eBGP UPDATE` messages from `AS 65000` to `AS 1` to force `AS 1` to drop backup packets
  - `(d)` Set `TCP` port `179` to `50` on `BR-2` so `KEEPALIVE` messages run at half speed

- **`MCQ-M2-29` *(`L16` — `AS_PATH` Prepending Trap)*:** Multihomed customer `AS 2` announces `192.0.2.0/24` with `AS_PATH = [2]` to primary provider `AS 1` and with massively prepended `AS_PATH = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]` (length `12`) to backup provider `AS 3`. Assuming `AS 1` and `AS 3` peer with each other and follow standard valley-free policies, which path does `AS 3` use to reach `192.0.2.0/24`?
  - `(a)` Via peer `AS 1` (`AS_PATH = [1, 2]`), because length `2` is shorter than length `12`
  - `(b)` Directly down the backup link to `AS 2`, because `AS 3` assigns a higher **`LOCAL_PREF`** to its paying **customer** route than to the **peer** route from `AS 1`, and `LOCAL_PREF` is evaluated strictly before `AS_PATH` length
  - `(c)` `AS 3` drops both routes because `AS_PATH` contains repeated copies of `AS 2`
  - `(d)` `AS 3` splits traffic 50/50 across `AS 1` and `AS 2` using `ECMP`

- **`MCQ-M2-30` *(`L16` — Origin vs Path Hijacking & Address Space)*:** Which statement accurately distinguishes **BGP Origin Hijacking** from **BGP Path Hijacking** and characterizes hijacks of **unannounced/unallocated** IP space?
  - `(a)` In a Path Hijack, the attacker claims to be the origin AS of the prefix; hijacks of unannounced space immediately cause loud service outages
  - `(b)` In an Origin Hijack, the attacker claims to be the unauthorized origin AS (first/rightmost AS in `AS_PATH`), whereas in a Path Hijack the attacker inserts itself as an intermediate transit AS (harder to mitigate); hijacks of unannounced or unallocated IP space cause no service outage and are preferred by spammers because they are very hard to detect
  - `(c)` Path Hijacking can only cause blackholing and can never perform man-in-the-middle interception
  - `(d)` Unallocated IP blocks are automatically protected by WHOIS owner complaints

- **`MCQ-M2-31` *(`L16` — `TCP-AO` vs `GTSM`)*:** How does **`GTSM` (BGP TTL Security)** prevent a remote attacker located `14` hops away from injecting forged BGP packets into a directly connected `eBGP` session?
  - `(a)` By encrypting the IP header with `HMAC-SHA1` using four derived Traffic Keys
  - `(b)` By setting `TTL = 1` on outgoing packets so remote attackers cannot guess the hop distance
  - `(c)` By configuring both directly connected `eBGP` peers to send BGP packets with **`TTL = 255`** and **discard any received BGP packet with `TTL < 255`**, since any remote attacker $\ge 1$ hop away physically arrives with `TTL <= 254`
  - `(d)` By blocking all `TCP SYN` packets on port `179` whenever `MED > 100`

- **`MCQ-M2-32` *(`L16` — `MED` & 3-AS Route Leak)*:** Which pair of statements is **both** true regarding the **`MED` (Multi-Exit Discriminator)** attribute and a **3-AS multihomed BGP Route Leak**?
  - `(a)` Higher `MED` is preferred over `LOCAL_PREF`; a route leak injects fabricated unallocated IP blocks
  - `(b)` Lower **`MED`** is preferred as a tie-breaker after `LOCAL_PREF` and `AS_PATH` (signaling a preferred inbound entry link); a **route leak** propagates legitimate routes beyond their intended scope (e.g., a small multihomed customer leaking Provider A's full table to Provider B, causing global transit traffic to overwhelm and crash the customer's network)
  - `(c)` `MED` is strictly AS-local and never crosses `eBGP`; a route leak only affects stub networks with default routes
  - `(d)` `MED` replaces `TCP-AO` for message integrity; a route leak is prevented by setting `TTL = 255`

*(Solutions, 6-point rubrics, and distractor diagnostics: [Section 8.4](#84-part-iv-checkpoint-solutions))*

---

## 7. Reserved Unseen Timed Exam Simulation Pool (`SIM-MCQ-M2-01..10`, `SIM-OPEN-M2-01..04`)

> **Tutor & Self-Study Protocol:** Hold every question in Section 7 **strictly unseen** during regular chapter study. Use **Simulation A** as a closed-book **15-minute mock test** for the **18 December 2026 Moodle quiz** (every item lies 100% inside the `L08`–`L15` / `NI04` Slide 35 cutoff). Use **Simulation B** by picking **one** unseen open prompt and writing a complete answer on **at most one A4 page in strictly 20 minutes**, then grading against [Section 8.5](#85-reserved-timed-simulation-solutions-and-6-point-rubrics).

### 7.1 Simulation A — 18 December 2026 Intermediate Moodle Quiz (`10 MCQs`, `15 Minutes`, Max `+1.0 pt`)

- **`SIM-MCQ-M2-01` *(Transport Foundations)*:** Two competing Italian Layer-3 operators (`Operator X` and `Operator Y`) each configure a direct logical IPv4 link (`/30`) between their respective core routers in Rome and Milan over a shared national Layer-1 optical carrier. Which statement is correct?
  - `(a)` `traceroute` executed by `Operator X` will display every intermediate optical amplifier and `OXC` between Rome and Milan as separate IP hops
  - `(b)` Both operators' logical Layer-3 links appear as single IP hops to their routers while physically traversing multiple amplified fiber spans over the same shared Layer-1 mesh, where propagation delay dominates baseline end-to-end latency
  - `(c)` Sharing a physical Layer-1 mesh forces `Operator X` and `Operator Y` to merge their IP routing tables into one common `OSPF` domain
  - `(d)` Because fiber attenuation at `1.55 um` is zero, Rome and Milan are connected by one unamplified passive glass span

- **`SIM-MCQ-M2-02` *(Optical Spectrum & Multiplexing)*:** Why is the `1.55 um` (`1550 nm`, `~193.5 THz`) wavelength window preferred for modern long-haul Dense WDM (`DWDM`) transport systems?
  - `(a)` It exhibits the highest attenuation (`> 2 dB/km`) in silica fiber, preventing reflections between adjacent channels
  - `(b)` It combines the **lowest absolute fiber attenuation** (`~0.15–0.2 dB/km`) with a **flat spectral response** across a wide band, minimizing multi-channel signal distortion and supporting all-optical `1R` amplification
  - `(c)` It allows broad-spectrum `LED` transmitters on multimode fiber to achieve zero modal dispersion without lasers
  - `(d)` It forces WDM multiplexers to increase their electronic output clock speed to $96 \times B$ bits per second

- **`SIM-MCQ-M2-03` *(Optical Devices & Grooming)*:** A carrier operates a `100 Gbps` WDM transponder (`EUR 30,000`) at an edge site where four small regional ISP customers each request only a `10 Gbps` transport service between the same pair of cities. Which mechanism avoids wasting `60%–90%` of transponder capacity and CAPEX?
  - `(a)` Deploying four separate dedicated `100 Gbps` WDM wavelengths, one per `10 Gbps` customer, using `MEMS` mirrors
  - `(b)` **Traffic grooming** via a **muxponder** (electrical TDM multiplexing / `OPU` container adaptation combining multiple low-rate client tributaries in the electrical domain onto one shared high-rate transponder and single WDM wavelength)
  - `(c)` Injecting the four `10 Gbps` client streams into the guard band of the Optical Supervisory Channel (`OSC`)
  - `(d)` Using a `1R` optical amplifier to compress four wavelengths into one color without `O/E/O` conversion

- **`SIM-MCQ-M2-04` *(Impairments, Regeneration & Evolution)*:** Moving from Stage `(b)` (`MLM` laser at `1.3 um` over Single-Mode Fiber) to Stage `(c)` (`SLM` laser at `1.55 um` over Single-Mode Fiber) in the historical evolution of optical transmission systems (`NI02` `28/41`) drastically reduced the required number of intermediate `3R` regenerators primarily because:
  - `(a)` Replacing Single-Mode Fiber with thick-core Multimode Fiber eliminated modal dispersion
  - `(b)` Switching from a multi-wavelength `MLM` laser to a narrow monochromatic `SLM` laser suppressed **chromatic dispersion/distortion**, while shifting from `1.3 um` to `1.55 um` lowered **fiber attenuation**
  - `(c)` Stage `(c)` replaced electrical TDM with `96`-channel WDM and `OADM` metro rings
  - `(d)` `SLM` lasers perform `3R` clock recovery directly inside the glass cladding

- **`SIM-MCQ-M2-05` *(OTN Layers, Alarm Storms & Overhead)*:** Along a 4-node optical chain carrying **`16` active end-to-end lightpaths** (monitored at all `4` downstream nodes just as in `NI02` `38/41`), a single upstream fiber span is severed. Without alarm suppression, how many total alarms (`1` physical fiber/OTS alarm + secondary transponder lightpath alarms) reach the `NMS`, and which optical-domain overhead channel carries the resulting `OMS-FDI` / `OCh-FDI` suppression signals inside the all-optical subnetwork?
  - `(a)` `65` total alarms (`1 + 4 * 16`); carried by the **Optical Supervisory Channel (`OSC`)**
  - `(b)` `65` total alarms (`1 + 4 * 16`); carried by each channel's guard-band **Pilot Tone**
  - `(c)` `16` total alarms; carried by `RSVP-TE` `ResvTear` messages
  - `(d)` `129` total alarms regardless of lightpath count; carried by `OPU` rate-adaptation headers

- **`SIM-MCQ-M2-06` *(IP Limitations & MPLS Data Plane)*:** Consider an integrated `IP/MPLS` router whose `LFIB` contains row `(In Port = p0, In Label = 26) -> (Action = POP, Out Port = IP, Out Label = —)` and row `(In Port = p1, In Label = 45) -> (Action = SWAP, Out Port = p3, Out Label = 78)`. What happens when an MPLS packet with outermost `Label = 26` and inner `Destination IP = 161.80.5.4` arrives on `p0`?
  - `(a)` The router drops the packet because `Out Label` is empty
  - `(b)` The router strips (`POP`s) label `26` and passes the exposed IPv4 packet internally to its **IP Routing Table (`FIB`)**, which performs Longest-Prefix Match on `161.80.5.4` to select the outgoing IP next hop
  - `(c)` The router swaps `26` to `78` and forwards the packet out `p3` without reading `161.80.5.4`
  - `(d)` The router re-classifies the packet's 5-tuple into a new `FEC` and pushes two new labels

- **`SIM-MCQ-M2-07` *(MPLS Control Plane — `RSVP-TE` & `PCE`)*:** A centralized Path Computation Element (`PCE`) computes a non-shortest-path Traffic Engineering route `<R1, R2, R3, R4>` and instructs ingress `LER R1` to establish the `LSP` via `RSVP-TE`. Why does `R1` address the `PATH` IP packet hop-by-hop (`R1 -> R2`, then `R2 -> R3`, then `R3 -> R4`) instead of addressing a normal IP packet straight to `R4`?
  - `(a)` Because `R4` does not possess an IPv4 address in an MPLS network
  - `(b)` Because an ordinary IP packet addressed directly to `R4` would be forwarded by intermediate routers along the **default IGP shortest path**, bypassing the explicit non-shortest TE route `<R1, R2, R3, R4>` and failing to install soft state on the desired hops
  - `(c)` Because `PATH` messages carry downstream label bindings from `R4` back to `R1`
  - `(d)` Because `RSVP-TE` cannot traverse more than one Layer-2 Ethernet link per connection

- **`SIM-MCQ-M2-08` *(MPLS Protection — `FRR` vs `OSPF`)*:** Comparing **MPLS Fast Reroute — Local Link Protection** (`NI03` `43/44`) against **End-to-End Path Protection (`Backup LSP`, `NI03` `44/44`)**:
  - `(a)` Path Protection reacts faster than Local Link Protection because it waits for `OSPF` `LSA` flooding across the whole `AS`
  - `(b)` Local Link Protection reacts **locally at the upstream Point of Local Repair (`PLR`)** (e.g., triggered in milliseconds by `BFD`) by pushing an outer bypass tunnel label around the broken link — achieving faster switchover and protecting many `LSP`s with one bypass tunnel, at the cost of a potentially suboptimal local detour path
  - `(c)` Local Link Protection requires stripping all MPLS labels and falling back to best-effort IP routing at the failed link
  - `(d)` Path Protection uses a 3-label stack at the broken link whereas Local Link Protection never uses label stacking

- **`SIM-MCQ-M2-09` *(BGP Crossing a Transit AS — `L15` Board Topic)*:** Transit `AS 2` has `20` internal routers (`4` border routers and `16` internal core `P` routers). The operator wants to **eliminate both** the $\frac{20 \times 19}{2} = 190$-session full-mesh `iBGP` configuration burden **and** the need for the `16` internal core `P` routers to store `>700,000` external BGP prefixes in their hardware `FIB`s. Which architectural combination achieves **both** goals?
  - `(a)` Replace `eBGP` with `OSPF` on external peering links to neighboring ASes
  - `(b)` Deploy a **Route Reflector (`RR`)** among the `4` border routers (`O(N)` control-plane `iBGP` sessions) **combined with border-to-border MPLS `LSP` tunnels** across `AS 2` so the `16` internal `P` routers switch purely on MPLS labels with zero BGP routes in their `FIB`s
  - `(c)` Install a `0.0.0.0/0` default route pointing every border router of `AS 2` at every other border router in a circle
  - `(d)` Run a Route Reflector alone without MPLS tunneling, since a Route Reflector automatically encapsulates data-plane packets inside `TCP/179`

- **`SIM-MCQ-M2-10` *(BGP Policy, Route Leaks & `L15` Outbound TE)*:** `AS 200` buys transit from upstream `Provider P1`, peers settlement-free with `Peer X`, and sells transit to `Customer C1`. Which pair of actions correctly (i) **prevents a BGP route leak** and (ii) **steers `AS 200`'s outbound data traffic** toward a preferred link when two valid routes exist?
  - `(a)` (i) Block routes learned from `Provider P1` and `Peer X` from being exported to `Peer X` or `Provider P1` (exporting only `AS 200` + `Customer C1` routes to them); (ii) assign higher **`LOCAL_PREF`** on **inbound** BGP `UPDATE`s arriving over the preferred link
  - `(b)` (i) Export `Provider P1` routes to `Peer X`; (ii) assign higher `LOCAL_PREF` on **outbound** BGP `UPDATE`s exported to `Provider P1`
  - `(c)` (i) Block `Customer C1` routes from reaching `Provider P1`; (ii) minimize physical internal `OSPF` router count inside `Provider P1`
  - `(d)` (i) Export all `700,000` prefixes to `Peer X`; (ii) send `NOTIFICATION` messages every `30 seconds` on the backup link

---

### 7.2 Simulation B — Unseen Final Written Exam Prompts (`Pick 1 Prompt`, `20 Minutes`, `Max 1 Page`, `Max 6.0 pts`)

- **`SIM-OPEN-M2-01` *(Optical Underlay & OTN Management Synthesis)*:**
  A national carrier operates a second-generation WDM optical network divided into multiple all-optical subnetworks. Explain concisely within one page:
  1. Why intermediate electronics (`O/E/O`) are still required at specific boundaries despite second-generation optical switching (`OADM` / `OXC`), and how those `O/E/O` points map onto the **OTN sublayers (`OPU`, `ODU`, `OTU`, `OCh`, `OMS`, `OTS`)**.
  2. The trade-off between **client-flow granularity** and **physical-equipment visibility** as you move from upper OTN layers to lower OTN layers.
  3. Compare the three OTN overhead mechanisms (**`OSC`**, **Pilot Tone**, and **Rate-Preserving digital OTN headers**) across **path trace**, **performance monitoring (`BER` vs optical power)**, and **defect indication (`FDI`/`BDI`) capability during a fiber cut**.

- **`SIM-OPEN-M2-02` *(IP vs MPLS Architecture, `RSVP-TE` & Traffic Engineering Synthesis)*:**
  Pure IP backbones rely on destination-based forwarding and shortest-path routing (`OSPF`), whereas carrier backbones deploy **IP/MPLS**. Address the following points within a one-page limit:
  1. Why carriers still place an electronic IP/MPLS packet layer above WDM optical networks, and why pure IP's **Reverse Path Tree (subpath optimality)** blocks flow-level Traffic Engineering.
  2. How an integrated **IP/MPLS router** processes both native IP packets and MPLS-labelled packets (`shim header`, `FEC` classification at ingress `LER`, `PUSH`/`SWAP`/`POP` in the `LFIB`).
  3. Using a concrete bottleneck network example, show how an explicitly routed `LSP` signaled via **`RSVP-TE` (`PATH` and `RESV`)** eliminates congestion that neither `OSPF` metric tuning nor `ECMP` can resolve.

- **`SIM-OPEN-M2-03` *(MPLS Label Stacking Across Carrier Services: `L3VPN` and `Fast Reroute`)*:**
  **MPLS label stacking** (`S` bit in the 32-bit shim header) is the foundational mechanism enabling both **BGP/MPLS Layer-3 VPNs** and **MPLS Fast Reroute (`FRR` Local Link Protection)**. Within one page:
  1. Explain how the `S` flag works and state the golden rule governing which label(s) intermediate transit `LSR`s inspect.
  2. Show step-by-step how a **2-label stack + per-customer `VRF` tables + `MP-BGP`** solve overlapping private IP addresses (`10.0.1.0/24`) in an `L3VPN` without burdening core `P` routers.
  3. Show step-by-step how a **2-label stack + `BFD`** enable `< 50 ms` **Local Link Protection** around a failed core link, and contrast its pros and cons against **End-to-End Path Protection (`Backup LSP`)**.

- **`SIM-OPEN-M2-04` *(Inter-Domain Routing, Transit-AS `eBGP`/`iBGP`, and Commercial Policy Synthesis — Strictly Within `L15` Scope)*:**
  Explain how **Border Gateway Protocol (`BGP`)** solves global inter-domain routing across independent Autonomous Systems. Address within one page:
  1. Why link-state `IGP`s (`OSPF`) cannot be used between Autonomous Systems (addressing scalability, topology hiding, and commercial policy).
  2. How a route announcement (`Prefix + AS_PATH + NEXT_HOP`) crosses a multi-router **Transit `AS`** from ingress border router to egress border router (`eBGP`, `iBGP`, `OSPF` next-hop resolution, and how **Route Reflectors** or **MPLS tunnels** overcome the $\Theta(N^2)$ `iBGP` full-mesh problem).
  3. How **Valley-Free Import/Export filters** and **`LOCAL_PREF`** enforce **Transit vs Peering** contracts, prevent **route leaks**, and implement **Outbound Primary/Backup Traffic Engineering**.

---

## 8. Separate Linked Answer Key, 6-Point Grading Rubrics, and Distractor Diagnostics

### 8.1 Part I Checkpoint Solutions

#### `OPEN-M2-01` — 6-Point Rubric & Concise 1-Page Model Structure
- **Grading Breakdown (`6.0 pts` total):**
  - `1.0 pt` — Geographical scale (`hundreds of m – few km` local access vs `hundreds – thousands of km` regional/national/global transport WAN/carrier).
  - `1.5 pts` — Customer identity & **both** relationship axes: *Horizontal* (`End user -> Access ISP` vs `Access ISP / large org -> Transport Carrier` selling transit) and *Vertical* (`Layer-3 IP client` requesting logical links from `Layer-1 Optical provider`).
  - `1.5 pts` — Tributary aggregation $F_{\text{agg}} = \sum_{i=1}^N F_i$ & numerical FTTH PoP contrast (`1,000 x 1 Gbps = 1 Tbps` nominal subscribed peak vs `1,000 x 50 Mbps = 50 Gbps` actual busy-hour statistical-multiplexing demand; `1–2.5G` access drops vs `400G/800G/1T+` transport trunks).
  - `1.0 pt` — Topologies (`Point-to-Point`, `Tree` with zero diversity/root congestion, `Ring` with static clockwise primary / counter-clockwise backup vs `Transport Mesh` offering rich path diversity).
  - `1.0 pt` — Three roles of routing in a transport mesh (optimal path delivery, failure restoration around cuts, load balancing / congestion avoidance).

#### `OPEN-M2-02` — Key Points (`6.0 pts` scale)
1. **Propagation delay dominance (`1.5 pts`):** Over `~300 km` (`Rome -> Bologna`), finite light velocity in glass ($\approx 2 \times 10^8\text{ m/s}$, `~5 us/km` one-way) makes physical propagation time the dominant baseline latency term, unlike meter-scale LANs.
2. **Multi-span physical reality (`1.5 pts`):** Attenuation, distortion, and dispersion degrade optical signals over tens of kilometers; a `300 km` hop is physically segmented into multiple fiber spans (`~50–80 km`) separated by intermediate optical amplifiers/regenerators.
3. **Invisibility to `traceroute` (`1.5 pts`):** `traceroute` relies on Layer-3 routers decrementing IP `TTL` and returning `ICMP Time Exceeded`. Layer-1 amplifiers/OXCs operate below Layer 3, never parse IP headers or touch `TTL`, and thus remain invisible.
4. **Shared Layer-1 carrier (`1.5 pts`):** Civil-engineering trenching costs prevent each ISP from digging separate national highway ducts; one shared Layer-1 optical mesh provisions isolated lightpaths realizing separate logical Layer-3 links for multiple client operators (`TIM`, `Wind`, banks).

#### Part I MCQs (`MCQ-M2-01` – `MCQ-M2-04`)
- **`MCQ-M2-01` -> `(a)`** · Subscribed peak $= 2{,}000 \times 1\text{ Gbps} = 2{,}000\text{ Gbps} = 2\text{ Tbps}$; actual busy-hour aggregate demand via statistical multiplexing $= 2{,}000 \times 40\text{ Mbps} = 80{,}000\text{ Mbps} = 80\text{ Gbps}$. *(Distractors: `(b)` miscalculates `2,000 x 1G`; `(c)` ignores statistical multiplexing; `(d)` swaps peak/average.)*
- **`MCQ-M2-02` -> `(b)`** · By graph definition, a tree has a **unique path** between any two vertices (zero alternative routes to offload a congested trunk; `L08` lines 151–154). *(Distractors: `(a)` trees can be electrical/copper DSL; `(c)` confuses tree with ring; `(d)` trees explicitly aggregate tributaries.)*
- **`MCQ-M2-03` -> `(c)`** · Vertical relationships cross protocol-stack layers (`Client Layer 3 IP` over `Server/Provider Layer 1 Optical`, `NI01` `20/24`; `L08` lines 227–234). `(a)`, `(b)`, and `(d)` are horizontal administrative relationships.
- **`MCQ-M2-04` -> `(b)`** · One logical IP link maps onto multiple amplified physical fiber spans; Layer-1 amplifiers do not process IP `TTL` (`NI01` `17/24`–`18/24`). *(Distractors: `(a)` `1.55 um` still has `~0.15–0.2 dB/km` loss; `(c)` Layer-1 devices never emit ICMP; `(d)` national fiber underlays are shared across operators.)*

---

### 8.2 Part II Checkpoint Solutions

#### `OPEN-M2-03` (`OFFICIAL SAMPLE` — `NI00` `4/7`) — 6-Point Model Answer Skeleton
- **Grading Breakdown (`6.0 pts` total: `1.0 pt` architectural framing + `1.0 pt` per mandatory pillar):**
  - *Framing (`1.0 pt`):* First-generation optical networks used fiber merely as a high-grade point-to-point copper replacement while keeping switching/intelligence in electronics; second-generation (**wavelength-routed**) networks keep transit signals in the optical domain end-to-end as **lightpaths**, preserving protocol and bit-rate transparency.
  - *1. Multiplexing (`1.0 pt`):* 1st-gen used **electrical TDM** (`SONET/SDH`), forcing output electronics to run at aggregate rate $N \cdot B$ (electronic clock bottleneck); 2nd-gen uses **optical WDM/DWDM** (up to `96` parallel $\lambda$ channels on an ITU `100 GHz`/`50 GHz` grid), keeping per-channel electronics at tributary rate $B$.
  - *2. Electronics (`1.0 pt`):* 1st-gen performed **`O/E/O` conversion at every intermediate node** for switching/routing; 2nd-gen performs all-optical pass-through and switching via **`OADM`s** (metro rings) and **`OXC`s** (MEMS mirror meshes), confining `O/E/O` transponders to the **network edge** (client adaptation/OTN framing/grooming) and sparse **core boundaries** (regeneration or $\lambda$-conversion between all-optical subnetworks).
  - *3. Fiber types (`1.0 pt`):* Early 1st-gen used thick-core **Multimode Fiber (`MMF`)** suffering severe **modal dispersion** from unequal ray-path lengths; 2nd-gen uses thin-core **Single-Mode Fiber (`SMF`)** confining propagation to one spatial mode.
  - *4. Light sources (`1.0 pt`):* 1st-gen used broad-spectrum **`LED`s** and **`MLM` lasers** in higher-attenuation windows (`0.85` / `1.3 um`), suffering **chromatic dispersion**; 2nd-gen uses monochromatic **`SLM` lasers** centered in the **`1.55 um`** minimum-attenuation (`~0.15–0.2 dB/km`), flat-spectrum window.
  - *5. Amplification (`1.0 pt`):* 1st-gen required frequent bit-rate-specific electronic **`3R` regenerators (`O/E/O`)**; 2nd-gen uses transparent all-optical **`1R` optical amplifiers** boosting all WDM channels simultaneously without `O/E/O`.

#### `OPEN-M2-04` (OTN Fault Management, `129` Alarms, `FDI`/`BDI`, and Overhead) — 6-Point Rubric
- `1.5 pts` — **Alarm storm derivation:** Without suppression, `1` fiber cut triggers `1` root-cause `OTS` loss-of-signal alarm at the downstream amplifier/node **plus** secondary channel alarms at every downstream transponder monitoring the `32` failed lightpaths across `4` nodes: $1 + 4 \times 32 = 129\text{ alarms}$, obscuring root-cause localization at the `NMS`.
- `2.5 pts` — **`FDI`/`BDI` staircase trace (`NI02` `39/41`):** First node **downstream** of cut (`Amp B`) sends `1` root-cause `OTS` alarm to `NMS`, sends **`OTS-BDI` upstream** (`B -> A`), and sends **`OMS-FDI` downstream** (`B -> C -> D`) to silence mux alarms; `OADM D` (merging healthy local add channels) escalates to per-channel **`OCh-FDI` downstream** (`D -> E`); `Node E` (`O/E/O` boundary into downstream all-optical subnetworks) terminates optical `OCh-FDI` and injects electronic **`ODU-FDI` downstream** across subsequent all-optical subnetworks. Any node receiving a `DI` suppresses its own alarm.
- `2.0 pts` — **Why Pilot Tone fails for `DI`s while `OSC` and `OTU/ODU` succeed (`L12` lines 77–85):** A Pilot Tone is a low-power guard-band modulation generated by the ingress client transponder on $\lambda_i$; a fiber cut severs $\lambda_i$ and its Pilot Tone together, and downstream `Amp B` has no transponder on $\lambda_i$ to regenerate it. By contrast, **`OSC` ($\lambda_{\text{OSC}}$)** is generated fresh on **every individual fiber span**, so `Amp B` transmits `OMS-FDI`/`OCh-FDI` over healthy span `B->C`'s `OSC`; across `O/E/O` boundaries, digital **`OTU`/`ODU` headers** carry `ODU-FDI` bits electronically.

#### `OPEN-M2-05` (`OLT`, `OADM` `16 -> 10` Proof, `OXC`, and Grooming) — 6-Point Rubric
- `1.5 pts` — **OLT:** Endpoint of point-to-point WDM link: `O/E/O` transponders (`1.3 um` client $\to$ `1.55 um` ITU $\lambda$, OTN framing/FEC/BER; high cost `EUR 20k–40k`, rack size, power), WDM Mux/Demux, optical amplifier, $\lambda_{\text{OSC}}$.
- `2.0 pts` — **OADM & `16 -> 10` derivation:** Metro-ring 4-port device (`Demux -> optical pass-through + local Drop/Add reusing dropped lambda -> Mux`). On `A—B—C` (`1` ch `A–B`, `1` ch `B–C`, `3` ch `A–C` $= 4\ \lambda$/fiber): back-to-back OLTs require $4 + (4 + 4) + 4 = 16$ transponders; OADM at `B` passes the `3` `A–C` channels optically and uses only $1$ drop + $1$ add transponder at `B`, totaling $4 + (1 + 1) + 4 = 10$ transponders (**6 saved**).
- `1.5 pts` — **OXC:** Multi-fiber core mesh switch (`M` input fibers $\times$ `M` output fibers) using Demux + **`MEMS` movable mirror matrix** + Mux configured by `NMS`/`EMS` at setup.
- `1.0 pt` — **Traffic Grooming (`Muxponder`):** Electrical TDM mux (`OPU1/2/4` slots) + shared high-rate transponder packing $k$ low-rate client streams onto one WDM $\lambda$ to share transponder cost.

#### `OPEN-M2-06` (Impairments & `1R`/`2R`/`3R` Regeneration) — 6-Point Rubric
- `2.5 pts` — Three impairments on `10110`: **Attenuation** (power loss), **Distortion** (pulse shape deformation), **Dispersion** (pulse duration stretching $T' > T$ causing ISI: **modal dispersion** from multi-ray path lengths in thick-core `MMF` solved by thin-core `SMF`; **chromatic dispersion** from wavelength-dependent speed $v(\lambda)$ across wide-spectrum `LED`/`MLM` sources solved by narrow `SLM` lasers).
- `3.5 pts` — **`1R` vs `2R` vs `3R`:** `1R` (optical amp, no `O/E/O`, fixes attenuation only, amplifies noise/distortion, **fully transparent**); `2R` (`O/E/O` threshold + pulse shaper, fixes attenuation + distortion, **leaves dispersion-induced timing jitter**, loses analog/pulse-shape transparency while staying bit-rate transparent); `3R` (`O/E/O` + **clock recovery/retiming**, fixes all three to emit a fresh copy, **loses both format and bit-rate transparency**).

#### Part II MCQs (`MCQ-M2-05` – `MCQ-M2-12`)
- **`MCQ-M2-05` -> `(a)`** · Official `NI00` `3/7` sample! **Wavelength conversion** requires `O/E/O` electronics (`transponder`) in the course model (`L09` lines 218–220; `L10` lines 33, 105–109), whereas optical add/drop (`OADM`), WDM mux/demux, and `1R` optical amplification work purely in the optical domain.
- **`MCQ-M2-06` -> `(d)`** · Moodle-verified key (`test-optical-network-2023.pdf` p. 9, `CUE-M2-06`)! Optical `OTS`, `OMS`, and `OCh` layers terminate at the `O/E/O` boundary separating all-optical subnetwork `A` from `B`; **only electronic end-to-end `ODU-FDI`** crosses into subnetwork `B` (`NI02` `39/41`).
- **`MCQ-M2-07` -> `(b)`** · TDM requires $N \cdot B$ output electronics; WDM keeps electronics at tributary rate $B$ per channel (`NI02` `8/41`; `L09` lines 95–114). *(Distractors: `(a)` no optical RAM; `(c)` `0.85 um` is high-loss; `(d)` TDM is static/deterministic.)*
- **`MCQ-M2-08` -> `(c)`** · Every link still has free capacity (`lambda_3` on `A—B`, `lambda_1` on `B—C`), so capacity is **not** exhausted (`(b)` false); blocking occurs solely because **no common wavelength is free on both spans** and `B` lacks `O/E/O` wavelength conversion (`(a)`, `(d)` false).
- **`MCQ-M2-09` -> `(b)`** · Each fiber carries $2 + 5 = 7$ wavelengths. Back-to-back OLTs: $7(\text{A}) + 7(\text{B-west}) + 7(\text{B-east}) + 7(\text{C}) = 28$ transponders. OADM at `B`: $7(\text{A}) + 2(\text{B-drop}) + 2(\text{B-add}) + 7(\text{C}) = 18$ transponders. Saved $= 28 - 18 = 10$ transponders (`2` saved per each of the `5` transit channels!).
- **`MCQ-M2-10` -> `(b)`** · `NI02` `26/41` & `L10` lines 133–151: `2R` uses `O/E/O` to amplify + reshape pulses without clock recovery, leaving timing jitter while preserving bit-rate transparency.
- **`MCQ-M2-11` -> `(c)`** · `NI02` `38/41`–`39/41` & `test-optical-network-2023.pdf` p. 3: `FDI` is sent **downstream** by the node **downstream** of the cut to suppress redundant downstream alarms (`(a)` confuses upstream/BDI; `(b)` ignores optical `OMS-FDI`/`OCh-FDI` on `OSC`; `(d)` Pilot Tones die on a fiber cut).
- **`MCQ-M2-12` -> `(b)`** · `NI02` `41/41` & `L11` lines 238–242 / `L12` lines 74–89: Pilot Tone is bound 1-to-1 to client $\lambda_i$, providing `OCh` trace and per-channel optical power monitoring (catching ingress transponder faults invisible to `OSC`). `BER` `(a)` and grooming `(d)` require electrical OTN; `OMS-FDI` `(c)` requires `OSC`.

---

### 8.3 Part III Checkpoint Solutions

#### `OPEN-M2-07` (MPLS Packet Forwarding & `RSVP-TE` `LSP` Setup) — 6-Point Rubric
- `1.0 pt` — **32-bit MPLS Shim Header ("Layer 2.5", `EtherType 0x8847`):** `Label` (`20 bits`, flat integer $0..2^{20}-1$), `TC` (`3 bits`, QoS class), `S` (`1 bit` Bottom-of-Stack: `0` outer, `1` innermost before IP), `TTL` (`8 bits`, loop prevention).
- `2.5 pts` — **Data-Plane Forwarding Trace (`R1 -> R2 -> R3 -> R4`):**
  - Ingress `LER R1`: 5-tuple classification `(Src IP, Dst IP, Proto, Src Port, Dst Port)` assigns packet to a `FEC` (**once at ingress only!**) and executes **`PUSH 100`** out `p2`.
  - Transit `LSR R2`: matches `(In=p1, Label=100)` in `LFIB` $\implies$ **`SWAP`** to `(Out=p2, Label=250)` without reading IP header.
  - Transit `LSR R3`: matches `(In=p1, Label=250)` in `LFIB` $\implies$ **`SWAP`** to `(Out=p2, Label=300)`.
  - Egress `LER R4`: matches `(In=p1, Label=300)` in `LFIB` $\implies$ **`POP`** (since `S=1`, exposes IP packet and hands it up to `R4`'s **IP `FIB`** for Longest-Prefix Match). *(Bonus note: `PHP` can pop one hop early at `R3`.)*
- `2.5 pts` — **`RSVP-TE` Signaling (`PATH` & `RESV`):**
  - **`PATH` downstream (`R1 -> R2 -> R3 -> R4`):** addressed hop-by-hop (so explicit route overrides IGP shortest path); checks bandwidth/buffer availability (admission control) and caches **Soft State** (`FEC`, `In Port`, `Previous Hop`).
  - **`RESV` upstream (`R4 -> R3 -> R2 -> R1`):** follows exact reverse path via cached `Previous Hop`, carrying **downstream-assigned label bindings** (`R4` chooses `300`, `R3` chooses `250`, `R2` chooses `100`) and populating each `LFIB`. `LSP` becomes active **when `RESV` reaches `R1`**; maintained by periodic soft-state refresh and removed via `ResvTear`.

#### `OPEN-M2-08` (BGP/MPLS Layer-3 VPN — "Three Moves" + `VRF`) — 6-Point Rubric
- `1.0 pt` — **Problem & Roles:** Interconnect enterprise `CE` sites using private, potentially **overlapping** prefixes (`10.0.1.0/24` in both `VPN-A` and `VPN-B`) transparently (`CE` runs plain IP, zero MPLS), while core `P` (`LSR`) routers stay VPN-free. (Note: provides traffic/address **isolation**, not cryptographic encryption.)
- `1.0 pt` — **Move 1 (`PE` Connectivity):** Assign each `PE` a `/32` virtual loopback (`80.80.80.1/32`, `.4/32`, ...) advertised in core **IGP (`OSPF`/`IS-IS`)** and build `PE`-to-`PE` `LSP`s (`LDP` or `RSVP-TE`).
- `1.5 pts` — **Move 2 (`MP-BGP` Signaling):** `CE`s advertise private subnets to attached `PE`s; `PE`s run full-mesh `iBGP` (or Route Reflector) with **`MP-BGP`**, tagging each prefix with a **VPN/Customer Identifier** and binding an **inner VPN label `L1`** pointing to that `PE`'s `/32` loopback.
- `2.5 pts` — **Move 3 (`VRF` at Ingress + 2-Label Stack Across Core & Egress):**
  - *Ingress disambiguation:* Each `PE` separates its **Global Routing Table** from **per-customer `VRF` tables** bound to incoming `CE` interfaces (`CE-A1` interface looks up `10.0.1.100` solely in `VRF-A`).
  - *Core & Egress disambiguation:* Ingress `PE-1` pushes **Inner VPN Label `L1` (`S=1`)** + **Outer `PE-1 -> PE-2` Tunnel Label `L2` (`S=0`)**. Core `P` routers `SWAP` **only outer `L2 -> L3`** (zero VPN routes in `P`!). Egress `PE-2` pops outer `L3`, reads **inner `L1`** to pick `VRF-A` / outgoing `CE-A2` port directly without ambiguous IP collision, pops `L1`, and delivers the native private IP packet.

#### `OPEN-M2-09` (Why IP Fails TE & `1.5 Mbps` MPLS TE Walkthrough) — 6-Point Rubric
- `2.0 pts` — **Why pure IP fails:** Destination-based lookup + shortest-path IGP constructs a **Reverse Path Tree** toward each destination $D$; by **subpath optimality**, any two flows destined to $D$ that meet at an intermediate node merge permanently onto the same downstream suffix path regardless of capacity.
- `2.5 pts` — **Three failed IP attempts on `LSR1–LSR2 (1.5M)` / `LSR1–LSR3 (4.5M)` / `LSR3–LSR2 (4.5M)` with `R1->R3 (2M)`, `R1->R4 (2M)`, `R2->R4 (1M)`:**
  1. *Default OSPF:* both `R4` flows take `LSR1–LSR2` (`2 + 1 = 3.0M > 1.5M` congestion; `LSR3–LSR2 = 0M`).
  2. *High OSPF cost on `LSR1–LSR2`:* moves *both* `R4` flows together onto `LSR1–LSR3–LSR2`, overloading `LSR1–LSR3` (`2 + 2 + 1 = 5.0M > 4.5M`) while `LSR1–LSR2 = 0M`.
  3. *OSPF 50/50 `ECMP`:* splits `3.0M` to `R4` equally, leaving `LSR1–LSR2` at `1.5 / 1.5M = 100%` saturation (zero headroom / queuing spikes).
- `1.5 pts` — **MPLS TE Solution:** Explicit `LSP` `<R1, LSR1, LSR3, LSR2, R4>` (computed by `PCE` / optimization) steers only `R1->R4 (2M)` via `LSR3` while `R2->R4 (1M)` stays on `LSR1–LSR2` $\implies$ loads `4.0/4.5M`, `2.0/4.5M`, `1.0/1.5M` (all feasible!).

#### `OPEN-M2-10` (MPLS Fast Reroute vs OSPF & Link vs Path Protection) — 6-Point Rubric
- `2.0 pts` — **Timescale & `BFD`:** `OSPF` reconvergence takes **seconds to tens of seconds** (detection + global `LSA` flooding + Dijkstra + `FIB` install). MPLS targets OTN-grade **`< 50 ms`** recovery by combining millisecond local **`BFD`** keepalives with **pre-computed, pre-installed backup `LFIB` entries** requiring zero global flooding before switchover.
- `2.0 pts` — **Local Link Protection (`NI03` `43/44`):** Upstream **Point of Local Repair (`PLR`)** swaps the primary label to the label expected by the downstream Merge `LSR` (`19 -> 29`) and **`PUSH`es an outer bypass tunnel label (`35`)** (`2`-label stack).
- `2.0 pts` — **End-to-End Path Protection (`NI03` `44/44`) & Trade-Off Matrix (`NI_L7` p. 3):** Fault signal travels back to **Ingress `LER`**, which switches onto a pre-established disjoint **Backup `LSP`** (`44 -> 55 -> 66`). *Link Protection Pros:* fastest local reaction (`< 50 ms`), `1` bypass tunnel protects $N$ primary `LSP`s; *Cons:* suboptimal local detour path. *Path Protection Pros:* globally optimal disjoint backup route, survives intermediate node failures; *Cons:* slower signaling back to ingress + per-`LSP` backup state/resource cost.

#### Part III MCQs (`MCQ-M2-13` – `MCQ-M2-20`)
- **`MCQ-M2-13` -> `(a)`** · Moodle-verified key (`test-optical-network-2023.pdf` p. 6)! Ingress `LER` classifies into an `LSP` and performs `PUSH`. *(Distractors: `(b)` `LSR`s read **only the outermost** label; `(c)` classification happens **only at ingress `LER`**; `(d)` MPLS was adopted for **network/service control** [VPN, TE, FRR, QoS], not because IP routers lacked raw forwarding speed.)*
- **`MCQ-M2-14` -> `(d)`** · Moodle-verified key (`test-optical-network-2023.pdf` p. 5)! *(Distractors: `(a)` one separate `VRF` **per VPN**, not one shared `VRF`; `(b)` MPLS provides **isolation**, NOT encryption/authentication; `(c)` overlapping private prefixes across different VPNs are explicitly supported!)*
- **`MCQ-M2-15` -> `(c)`** · `S = 1` marks the **bottom (innermost)** label of the stack (`S = 0` on all outer labels; `NI03` `14/44`; `L12` lines 243–246).
- **`MCQ-M2-16` -> `(b)`** · `LFIB` lookup matches `(In Port, In Label)`, so labels are link/interface-local (`L13` lines 116–119, 201–203).
- **`MCQ-M2-17` -> `(c)`** · `PATH` goes **downstream** (`A -> D`) installing soft state and checking admission; `RESV` goes **upstream** (`D -> A`) with downstream-assigned labels; `LSP` is active when `RESV` reaches `A` (`NI03` `22/44`–`24/44`; `L13` lines 148–195).
- **`MCQ-M2-18` -> `(b)`** · `NI03` `37/44` & `L13` lines 347–349: raising `LSR1–LSR2`'s OSPF cost shifts *both* `R4`-destined flows onto `LSR1–LSR3` (`2 + 2 + 1 = 5.0 Mbps > 4.5 Mbps`).
- **`MCQ-M2-19` -> `(b)`** · Pushing one outer bypass tunnel label lets **one** local protection tunnel transparently carry hundreds of primary `LSP`s around the fault while keeping their inner labels intact for the Merge `LSR` (`NI03` `43/44`; `L13` lines 217–227).
- **`MCQ-M2-20` -> `(c)`** · Only `PE` routers hold `VRF`s and run `MP-BGP`; internal `P` routers switch purely on outer tunnel labels with zero customer routes (`NI03` `32/44`–`35/44`).

---

### 8.4 Part IV Checkpoint Solutions

#### `OPEN-M2-11` (Why Not OSPF Inter-Domain + BGP Session & Propagation Mechanics) — 6-Point Rubric
- `2.0 pts` — **Three reasons `OSPF` (link-state) fails inter-domain:** (1) *Scalability:* `~60,000` ASes & `>700,000` prefixes make global `LSA` flooding and global Dijkstra infeasible; (2) *Confidentiality & autonomous metrics:* operators hide internal router topologies behind the `AS` graph (`NI04` `Slide 14`), and uncoordinated metrics cause loops; (3) *Commercial policy:* shortest-path routing violates paid transit vs unpaid peering contracts.
- `1.5 pts` — **Session & 4 messages:** Path-vector `EGP` running over **`TCP port 179`** (initial active-table dump + incremental changes): **`OPEN`** (session setup), **`KEEPALIVE`** (periodic liveness), **`NOTIFICATION`** (error/teardown), **`UPDATE`** (`Announcement = Prefix + Attributes` or `Withdrawal`).
- `2.5 pts` — **`AS_PATH`/`NEXT_HOP` trace & `BGP Table` vs `FIB`:** Origin `AS 1` sends `(P, AS_PATH=[1], NEXT_HOP=R1)`; each `eBGP` exporter prepends its `ASN` (`[2, 1]`) and updates `NEXT_HOP` (dropping loops if own `ASN` appears). Receiving multiple routes, an `AS` picks **at most one Best Route** per local policy, installs **only the Best Route in the hardware `FIB`**, caches standby routes in the **control-plane `BGP Table`**, and exports **only the Best Route** to permitted neighbors.

#### `OPEN-M2-12` (Crossing a Transit AS: `eBGP` + `iBGP` + `OSPF`, Route Reflector vs MPLS Core) — 6-Point Rubric
- `2.5 pts` — **`iBGP` + `OSPF` recursive resolution (`R2 [AS1] ==eBGP== R3 — R4 — R5 [AS2] ==eBGP== R6 [AS3]`):** `R3` distributes `(10.0.0.0/24, AS_PATH=[1], NEXT_HOP=R2)` across `AS 2` via **`iBGP` without modifying `AS_PATH` or `NEXT_HOP`**. Because `R2` is not directly connected to `R4` or `R5`, `AS 2`'s **`OSPF` IGP advertises the `R2–R3` border subnet**, allowing `R5` to resolve `NEXT_HOP=R2` to internal neighbor `R4` in its `FIB` (and `R5` prepends `AS 2` + sets `NEXT_HOP=R5` only when exporting over `eBGP` to `R6`).
- `1.0 pt` — **$\Theta(N^2)$ Full-Mesh Bottleneck:** `iBGP` split-horizon requires $\frac{N(N-1)}{2}$ sessions (`~45` sessions / `~90–100` configs for $N=10$).
- `2.5 pts` — **Two Carrier Solutions:**
  1. *Route Reflector (`RR`):* every router peers once with the `RR`, cutting `iBGP` sessions from $\Theta(N^2)$ to **$\Theta(N)$**; because **zero user data packets traverse the `RR`** (pure control-plane proxy), it runs cleanly as a **virtual software router (`VM`) on a general-purpose CPU server** (Nokia `SR OS` VM).
  2. *MPLS Border-to-Border `LSP`s (`BGP-Free Core`):* `R3` tunnels transit packets inside an `R3 -> R5` MPLS `LSP`; `iBGP` runs only among border routers, and internal core router `R4` switches on MPLS labels with **zero external BGP routes in its `FIB`**.

#### `OPEN-M2-13` (Transit vs Peering, Valley-Free Policy Matrix & Route Leaks) — 6-Point Rubric
- `1.5 pts` — **Transit vs Peering:** *Transit (`Customer–Provider`):* asymmetric, customer pays provider for global reachability. *Peering (`Peer–Peer`, private or public `IXP`):* typically settlement-free mutual shortcut (`TIM <-> Netflix`) restricted strictly to traffic between the two peers and their respective customer cones (**no transit across two peering links**).
- `2.5 pts` — **Policy Matrix:** Economic preference **`LOCAL_PREF(Customer) > LOCAL_PREF(Peer) > LOCAL_PREF(Provider)`**. **Export filter rule:** export **all** best routes (`own + customer + peer + provider`) **to paying customers**; export **only `own + customer` routes** (blocking `peer` and `provider` routes!) **to peers and upstream providers**.
- `2.0 pts` — **Route Leak & Why Distance Fails:** Exporting a provider-learned or peer-learned route to another peer or upstream provider (**route leak**) lures non-customer third-party traffic through your `AS`, turning a peering link into unauthorized free transit or forcing you to pay your upstream bill for outsiders (`NI04` `Slides 21–22, 29`).

#### `OPEN-M2-14` (Control-vs-Data Direction Rule & `LOCAL_PREF` Outbound Backup) — 6-Point Rubric
- `2.0 pts` — **Directional inversion (`NI04` `Slide 34`):** **Outbound data traffic** flows opposite to **inbound BGP `UPDATE`s** (controlled directly by tweaking inbound routes); **inbound data traffic** flows opposite to **outbound BGP `UPDATE`s** (influenced only indirectly via outbound announcements).
- `4.0 pts` — **`AS 65000` Outbound Primary/Backup Design (`NI04` `Slide 35`; `L16` lines 63–78):** Explain why simply filtering inbound backup updates on `BR-2` is poor (no backup route cached in `RIB` $\implies$ slow manual intervention + convergence on failure). Instead, apply import policy setting **`LOCAL_PREF = 100`** on inbound `UPDATE`s from `AS 1` at `BR-1` (Primary) and **`LOCAL_PREF = 50`** at `BR-2` (Backup). `LOCAL_PREF` is **AS-local** (propagated inside `AS 65000` via `iBGP` so all internal routers and `BR-2` route outbound packets via `BR-1` while caching `LP=50` in `RIB`; **never sent over `eBGP`** to `AS 1`). Upon Primary Link failure, `BR-1` withdraws `LP=100` routes and `AS 65000` fails over automatically to `BR-2`'s cached `LP=50` routes.

#### `OPEN-M2-15` (`L16` BGP Routing Security Synthesis) — 6-Point Rubric
- `1.5 pts` — **Three RFC 4272 vulnerabilities (`NI5` `Slides 9–12`):** (1) No built-in integrity, source authentication, freshness, or confidentiality (authenticity & integrity critical; confidentiality least critical); (2) No origin validation (authority of an AS to announce a prefix); (3) No authentication of `UPDATE` attributes (`AS_PATH`, `MED`).
- `2.0 pts` — **Origin Hijack vs Path Hijack vs 3-AS Route Leak (`NI5` `Slides 19–22, 34`):**
  - *Origin Hijack:* unauthorized AS originates prefix (announced $\to$ DoS/MITM, easier to spot; unannounced $\to$ spam/reputation harm, "empty house" hard to spot; unallocated $\to$ no WHOIS/victim, hardest to spot).
  - *Path Hijack:* attacker inserts itself as intermediate AS in `AS_PATH` (same DoS/MITM effect, **much harder to mitigate** than origin hijack).
  - *Route Leak (`RFC 7908`):* accidental illegitimate propagation of legitimate routes beyond intended scope — e.g., multihomed access ISP `AS 1` leaking `AS 2`'s full table to `AS 3` $\implies$ `AS 3` routes global transit through under-dimensioned `AS 1`, crashing `AS 1` and causing a widespread outage.
- `2.5 pts` — **BGP Session Protection (`TCP-AO` + `GTSM`, `NI5` `Slides 27–33`):**
  - **`TCP-AO` (cryptographic):** shared `MKTs` derive 4 `Traffic Keys` (`Send/Receive_SYN`, `Send/Receive_other`) from `key-string + connection parameters` (`HMAC-SHA1`); sender appends `MAC`, receiver recomputes & verifies $\implies$ provides **integrity + peer authentication**, stopping TCP session hijacking, IP spoofing, and attribute tampering (e.g., `MED`).
  - **`GTSM` (non-cryptographic):** directly connected `eBGP` peers send `TTL = 255` and **drop `TTL < 255`**, defeating remote spoofing / CPU DoS (unlike default `TTL = 1`, which a remote attacker $k$ hops away bypasses by sending `TTL = k + 1`).

#### Part IV MCQs (`MCQ-M2-21` – `MCQ-M2-32`)
- **`MCQ-M2-21` -> `(b)`** · `NI04` `Slides 7–10`: `OSPF` = Link-State `IGP` (Dijkstra); `BGP` = Path-Vector Policy-Based `EGP`.
- **`MCQ-M2-22` -> `(b)`** · `L15` lines 94–103: single-homed stub `AS` exits entirely via one provider (`0.0.0.0/0` default route suffices); transit `AS` chooses among multiple neighbors per prefix (`>700,000`-entry Full Internet Routing Table).
- **`MCQ-M2-23` -> `(c)`** · `L15` lines 126–140: **only Best Route (`[2, 1]`) enters data-plane `FIB`** and **only Best Route (`[4, 2, 1]`) is exported to `AS 5`**, while valid standby `[3, 2, 1]` stays **cached in the control-plane BGP table**.
- **`MCQ-M2-24` -> `(b)`** · `L15` lines 250–263 (`CUE-M2-11`): `iBGP` leaves `AS_PATH=[1]` and `NEXT_HOP=R2` untouched; `R5` uses `OSPF` (advertising border subnet `R2–R3`) to resolve `R2` to internal neighbor `R4` in its `FIB`.
- **`MCQ-M2-25` -> `(b)`** · `L15` lines 268–283: `RR` is purely a **control-plane `iBGP` proxy** ($\Theta(N^2) \to \Theta(N)$) handling zero user data-plane packets, making CPU-based software VMs (Nokia `SR OS`) ideal.
- **`MCQ-M2-26` -> `(b)`** · `NI04` `Slide 29` & `L15` lines 311–331: export everything to customers; export **only `own + customer`** (blocking `peer` and `provider`) to peers and providers.
- **`MCQ-M2-27` -> `(b)`** · `NI04` `Slide 31` & `L15` lines 339–345: `AS_PATH` counts `AS`-level hops on the abstract `AS` graph (`[4, 1]` can hide 9 routers inside `AS 4`, whereas `[3, 2, 1]` might cross 3 total routers).
- **`MCQ-M2-28` -> `(b)`** · `NI04` `Slides 34–35` & `L15` lines 359–373: outbound traffic is steered by setting higher **`LOCAL_PREF` (`100 > 50`)** via import policy on **inbound `UPDATE`s** and sharing inside `AS 65000` via `iBGP` (`LOCAL_PREF` is never sent over `eBGP`, ruling out `(c)`).
- **`MCQ-M2-29` -> `(b)`** · `NI04` `Slide 38` & `L16` lines 95–100: `AS 3` ranks customer routes (`AS 2`) above peer routes (`AS 1`) via **`LOCAL_PREF`**, which is evaluated strictly **before `AS_PATH` length**, overriding even `12` prepended hops. *(BGP only rejects loops containing the receiver's own ASN `AS 3`, ruling out `(c)`.)*
- **`MCQ-M2-30` -> `(b)`** · `NI5` `Slides 19–22` & `L16` lines 193–233: Origin Hijack forges the origin AS; Path Hijack forges an intermediate transit hop and is harder to mitigate; unannounced/unallocated space causes no outage and is favored by spammers for stealth.
- **`MCQ-M2-31` -> `(c)`** · `NI5` `Slides 32–33` & `L16` lines 275–286: `GTSM` sends `TTL = 255` and drops `< 255`, stopping any remote attacker $\ge 1$ hop away without cryptography (`(a)` describes `TCP-AO`; `(b)` is the vulnerable default).
- **`MCQ-M2-32` -> `(b)`** · `NI5` `Slides 24, 34` & `L16` lines 235–244, 287–299: **`MED`** is lower = better (low tie-breaker after `LOCAL_PREF` and `AS_PATH`, exchanged across `eBGP` to signal preferred inbound entry), and a **route leak** propagates legitimate prefixes beyond intended scope (e.g., multihomed customer crashing under leaked transit traffic).

---

### 8.5 Reserved Timed Simulation Solutions and 6-Point Rubrics

#### Simulation A — 18 December 2026 Moodle Quiz Key (`SIM-MCQ-M2-01` – `SIM-MCQ-M2-10`)
1. **`SIM-MCQ-M2-01` -> `(b)`** · Logical Layer-3 links appear as 1 IP hop while sharing multi-span amplified physical fibers underneath where propagation delay dominates (`NI01` `17/24`–`21/24`). *(Distractors: `(a)` Layer-1 devices don't decrement IP `TTL`; `(c)` clients remain isolated Layer-3 domains; `(d)` `1.55 um` still requires periodic amplification.)*
2. **`SIM-MCQ-M2-02` -> `(b)`** · `NI02` `6/41` & `L09` lines 82–85: `1.55 um` offers both **minimum attenuation** (`~0.15–0.2 dB/km`) and a **flat attenuation curve** (minimal distortion across dense WDM channels + `1R` optical amplification).
3. **`SIM-MCQ-M2-03` -> `(b)`** · `L10` lines 93–98 & `L12` lines 9–21: **traffic grooming** via a **muxponder** (`OPU` electrical TDM multiplexing + `1` shared `100G` transponder) lets multiple `10G` customers share one wavelength and one transponder's CAPEX.
4. **`SIM-MCQ-M2-04` -> `(b)`** · `NI02` `28/41` & `L10` lines 195–207: Stage `(b)` already used `SMF` (so modal dispersion was already solved); moving `(b) -> (c)` replaced `MLM 1.3 um` with narrow **`SLM 1.55 um`**, conquering **chromatic dispersion** and lowering **attenuation**. *(WDM + `1R` arrived in Stage `(d)`, ruling out `(c)`.)*
5. **`SIM-MCQ-M2-05` -> `(a)`** · Exact `NI02` `38/41` formula with $K = 16$ lightpaths across `4` downstream nodes: $1\text{ (root OTS alarm)} + 4 \times 16\text{ (lightpath alarms)} = 65\text{ alarms}$; optical `OMS-FDI`/`OCh-FDI` ride on per-span **`OSC`** because Pilot Tones die when the fiber is cut (`L12` lines 77–85, ruling out `(b)`).
6. **`SIM-MCQ-M2-06` -> `(b)`** · Direct from `NI03` `18/44`–`19/44`: `(p0, 26) -> POP, Out=IP` strips the MPLS shim header and hands `161.80.5.4` up to the router's **IP Routing Table (`FIB`)**.
7. **`SIM-MCQ-M2-07` -> `(b)`** · `L13` lines 155–159: addressing an ordinary IP packet straight to `R4` would cause routers to route `PATH` along the **default IGP shortest path** rather than the explicit non-shortest TE path `<R1, R2, R3, R4>`. (`RESV`, not `PATH`, carries labels upstream, ruling out `(c)`.)
8. **`SIM-MCQ-M2-08` -> `(b)`** · `NI03` `43/44`–`44/44` & `NI_L7` pp. 2–3: Local Link Protection reacts locally at the `PLR` (with `BFD`) via outer-label stacking (`PUSH` bypass tunnel), trading path optimality for sub-`50 ms` local speed and `1`-for-$N$ tunnel scalability.
9. **`SIM-MCQ-M2-09` -> `(b)`** · `L15` lines 268–293 (`CUE-M2-11`): an `RR` alone (`(d)`) cuts `iBGP` sessions to $\Theta(N)$ **without** removing external BGP prefixes from core `FIB`s (the `RR` never tunnels data packets!); combining **border-router `iBGP`/`RR`** with **border-to-border MPLS `LSP`s** achieves both $\Theta(N)$ sessions **and** a BGP-free `P` core!
10. **`SIM-MCQ-M2-10` -> `(a)`** · `NI04` `Slides 29, 34–35` & `L15` lines 318–331, 359–372: block `provider` and `peer` routes on exports to `peers` and `providers` (preventing route leaks), and set higher **`LOCAL_PREF` on inbound `UPDATE`s** to steer outbound IP traffic.

---

#### Simulation B — Complete 6-Point Rubrics & 1-Page Model Answers (`SIM-OPEN-M2-01` – `SIM-OPEN-M2-04`)

##### `SIM-OPEN-M2-01` — 6-Point Rubric & 1-Page Model Answer (`~290 words`)
- **Rubric (`6.0 pts`):** `2.0 pts` for `O/E/O` boundary reasons + exact 6-layer OTN mapping; `1.5 pts` for granularity vs equipment-visibility law; `2.5 pts` for 3-way `OSC` vs `Pilot Tone` vs `Rate-Preserving OTN` comparison (explicitly explaining why Pilot Tone cannot send `FDI`/`BDI` after a cut).
- **Model 1-Page Answer:**
  > Even in second-generation wavelength-routed networks (where `OADM`s and `OXC`s switch transit wavelengths optically), **`O/E/O` electronics** remain mandatory at two boundaries: (i) at the **network edge** for **client adaptation and sub-wavelength TDM grooming** (mapping non-ITU client optics/rates into ITU `1.55 um` OTN frames), and (ii) at sparse **core boundaries** for **`3R` regeneration** (when `SNR`/dispersion limits are reached) and **wavelength conversion** ($\lambda_1 \to \lambda_2$ to resolve continuity blocking). These `O/E/O` islands partition the backbone into **all-optical subnetworks**.
  >
  > OTN mirrors this split across six sublayers: in the **electrical domain**, **`OPU`** adapts/grooms client bit rates (`OPU1..4`), **`ODU`** tracks the digital trail **end-to-end across the entire provider network** (crossing intermediate `O/E/O` nodes), and **`OTU`** adds framing + `FEC` across **one all-optical subnetwork**. In the **optical domain**, **`OCh`** represents one client $\lambda_i$ across one all-optical subnetwork, **`OMS`** spans adjacent WDM Mux/Demux stages, and **`OTS`** spans a single fiber segment between adjacent optical devices (including `1R` amplifiers).
  >
  > Moving **down** the stack (`OPU -> OTS`) **increases physical-equipment visibility** (exposing muxes, amplifiers, and individual fiber spans for fault localization) while **losing individual client-flow granularity** once WDM multiplexes channels together; conversely, **upper layers** (`OPU`/`ODU`/`OTU`/`OCh`) isolate single customers for SLA monitoring.
  >
  > Consequently, the three OTN overheads divide duties cleanly:
  > 1. **`OSC` (out-of-band per-span $\lambda_{\text{OSC}}$):** provides **`OTS` trace** and carries **`OTS`/`OMS`/`OCh` Defect Indicators (`FDI`/`BDI`)** (surviving upstream cuts because downstream nodes generate fresh $\lambda_{\text{OSC}}$), with **no per-client performance metric**.
  > 2. **Pilot Tone (low-power guard-band tone tied to $\lambda_i$):** provides **`OCh` trace** and **per-channel optical power** monitoring, **zero `DI` support** (a fiber cut kills $\lambda_i$ and its pilot tone together).
  > 3. **Rate-Preserving digital OTN headers (`OTU`/`ODU`):** provide **`OTU`/`ODU` trace**, exact binary **`BER`** via `FEC`, and cross-subnetwork **`OTU`/`ODU` `DI`s** (`ODU-FDI`).

##### `SIM-OPEN-M2-02` — 6-Point Rubric & 1-Page Model Answer (`~300 words`)
- **Rubric (`6.0 pts`):** `1.5 pts` for `96`-$\lambda$ DWDM statistical-mux motivation + Reverse Path Tree / subpath optimality; `2.0 pts` for dual `IP FIB` + `MPLS LFIB` node, 32-bit shim header, ingress-only `FEC` classification, and `PUSH/SWAP/POP`; `2.5 pts` for `1.5M/4.5M` TE bottleneck trace + hop-by-hop `RSVP-TE` `PATH`/`RESV`.
- **Model 1-Page Answer:**
  > Because DWDM supports at most **`~96` wavelengths per fiber**, carriers cannot dedicate a lightpath to every access PoP pair; an electronic IP layer is needed above WDM to **statistically multiplex** many access demands into wavelength-sized trunks. However, **pure IP** forwards packets solely by **Destination IP** along **IGP shortest paths (`OSPF`)**. All shortest paths toward destination $D$ form a **Reverse Path Tree**: by **subpath optimality** and destination-only lookup, any two flows toward $D$ that meet at an intermediate router merge permanently onto the same suffix path, preventing flow-level Traffic Engineering.
  >
  > An integrated **IP/MPLS router** retains standard **IP `FIB`** forwarding for best-effort shortest-path traffic while adding an **MPLS `LFIB`** keyed by `(In Port, In Label)` using a 32-bit **Layer-2.5 shim header** (`Label 20b | TC 3b | S 1b | TTL 8b`, `EtherType 0x8847`). Only the **Ingress `LER`** classifies 5-tuple headers into a **Forwarding Equivalence Class (`FEC`)** and executes **`PUSH`**. Core **`LSR`s** inspect only the outermost label to **`SWAP`** hop-by-hop; the **Egress `LER`** executes **`POP`** (`S=1`) and passes the exposed IP packet to its IP `FIB`.
  >
  > Consider core triangle `LSR1–LSR2` (`1.5 Mbps`), `LSR1–LSR3` (`4.5 Mbps`), `LSR3–LSR2` (`4.5 Mbps`) carrying `R1->R3` (`2M`), `R1->R4` (`2M`), and `R2->R4` (`1M`). Default `OSPF` puts `3.0M > 1.5M` on `LSR1–LSR2`; raising `LSR1–LSR2`'s `OSPF` cost shifts *both* `R4` flows to `LSR1–LSR3` (`5.0M > 4.5M`); `50/50 ECMP` saturates `LSR1–LSR2` at `1.5/1.5M` (`100%`). With **MPLS TE**, a `PCE` computes explicit route `<R1, LSR1, LSR3, LSR2, R4>` for `R1->R4 (2M)` alone: `R1` sends **`RSVP-TE PATH` downstream** hop-by-hop (checking capacity and caching soft-state `Previous Hop`), and `R4` returns **`RESV` upstream** installing downstream-assigned labels. Loads become `4.0/4.5M`, `2.0/4.5M`, and `1.0/1.5M` — completely congestion-free.

##### `SIM-OPEN-M2-03` — 6-Point Rubric & 1-Page Model Answer (`~300 words`)
- **Rubric (`6.0 pts`):** `1.0 pt` for `S` bit (`0` outer, `1` bottom) + outermost-label-only `LSR` rule; `2.5 pts` for `L3VPN` (`IGP /32` + `MP-BGP` + ingress `VRF` + outer/inner label trace); `2.5 pts` for `< 50 ms` `BFD` + `FRR` Link Protection 2-label trace vs Path Protection Pros/Cons.
- **Model 1-Page Answer:**
  > Multiple 32-bit MPLS shim headers can be pushed onto a single packet (**label stacking**). Every outer label sets Bottom-of-Stack **`S = 0`**, while only the innermost label immediately preceding the IP header sets **`S = 1`**. **Golden forwarding rule:** intermediate transit `LSR`s inspect and `SWAP` **exclusively the top (outermost) label**, remaining completely blind to inner labels and payloads.
  >
  > **1. BGP/MPLS Layer-3 VPNs:** When two enterprises (`VPN-A`, `VPN-B`) both use overlapping private prefix `10.0.1.0/24`, the provider (`AS 100`) first advertises `/32` `PE` loopbacks in `OSPF` and distributes `(VPN-ID, Prefix, Inner Label L1)` among `PE`s via **`MP-BGP`**. At **Ingress `PE-1`**, each `CE` port binds to an isolated per-customer **`VRF` table** (`VRF-A` vs `VRF-B`), resolving ingress ambiguity. `PE-1` pushes **Inner Label `L1` (`S=1`)** + **Outer `PE-1->PE-2` Tunnel Label `L2` (`S=0`)**. Core **`P` routers** swap only `L2 -> L3` with **zero VPN state**. **Egress `PE-2`** pops `L3` and uses inner `L1` to select `VRF-A` / outgoing `CE` interface directly without IP collision.
  >
  > **2. MPLS Fast Reroute (`FRR` Local Link Protection) vs Path Protection:** Unlike `OSPF` reconvergence (`seconds` for `LSA` flooding + Dijkstra), adjacent MPLS routers run millisecond **`BFD`** keepalives to achieve **`< 50 ms`** recovery. In **Local Link Protection**, the upstream **Point of Local Repair (`PLR`)** swaps the primary label to the label expected by the downstream Merge `LSR` (`19 -> 29`) and **`PUSH`es an outer bypass tunnel label (`35`, `S=0`)** around the broken link. *Pros:* ultra-fast local switchover (no signaling back to ingress) and **1 bypass tunnel protects $N$ primary `LSP`s**; *Cons:* local detour path can be suboptimal. Conversely, **End-to-End Path Protection** notifies the **Ingress `LER`** to switch onto a pre-computed disjoint **Backup `LSP`**, yielding an optimal node-disjoint path at the cost of slower upstream notification and per-`LSP` backup state.

##### `SIM-OPEN-M2-04` — 6-Point Rubric & 1-Page Model Answer (`~310 words`)
- **Rubric (`6.0 pts`):** `1.5 pts` for 3 reasons `OSPF` fails inter-domain; `2.5 pts` for transit-AS `eBGP -> iBGP (unchanged AS_PATH/NEXT_HOP) + OSPF resolution` + `Route Reflector (VM)` vs `MPLS BGP-free core`; `2.0 pts` for Transit vs Peering, Valley-Free Import/Export + Route Leaks, and `LOCAL_PREF` Outbound TE.
- **Model 1-Page Answer:**
  > Link-state `IGP`s (`OSPF`) fail between Autonomous Systems for three reasons: (1) **scalability** (`~60,000` ASNs and `>700,000` prefixes preclude global topology flooding and Dijkstra), (2) **topology confidentiality & metric autonomy** (carriers hide internal router meshes behind the `AS` graph), and (3) **commercial policy** (distance minimization violates paid **transit** vs unpaid **peering** contracts). **BGP** therefore uses a distributed **path-vector** approach over **`TCP port 179`** (`OPEN`, `KEEPALIVE`, `NOTIFICATION`, `UPDATE`).
  >
  > Consider `Prefix P` originated by `AS 1 (R2)` entering **Transit `AS 2` (`R3 — R4 — R5`)** toward `AS 3 (R6)`. `R2` sends `eBGP UPDATE(P, AS_PATH=[1], NEXT_HOP=R2)` to `R3`. `R3` propagates this route across `AS 2` via **`iBGP` without changing `AS_PATH` or `NEXT_HOP`**. Because `R2` is not directly attached to `R4` or `R5`, `AS 2`'s internal **`OSPF`** advertises the `R2–R3` border subnet so `R5` resolves `NEXT_HOP=R2` to internal neighbor `R4` in its `FIB`, then prepends `AS 2` (`[2, 1]`) and sets `NEXT_HOP=R5` when exporting over **`eBGP`** to `R6`. Naive `iBGP` requires a $\Theta(N^2)$ full mesh; carriers eliminate this via (i) a **Route Reflector (`RR`)** reducing `iBGP` sessions to $\Theta(N)$ (deployed as a **software `VM`** on a CPU server because **zero data packets traverse the `RR`**), and/or (ii) **border-to-border MPLS `LSP`s** (`R5 -> R4 -> R3`) so core router `R4` switches on labels with **zero BGP routes in its `FIB`**.
  >
  > Economically, an ISP sets **`LOCAL_PREF`: `Customer > Peer > Provider`**, exports **all** best routes (`own + customer + peer + provider`) **to paying customers**, and exports **only `own + customer` routes** (blocking `peer` and `provider` routes) **to peers and upstream providers**; leaking a peer/provider route to another peer/provider creates an unauthorized transit **route leak**. Finally, because **outbound data traffic flows opposite to inbound `UPDATE`s**, a dual-connected `AS 65000` steers outbound traffic onto a Primary Link by setting higher **`LOCAL_PREF` (`100 > 50`)** on inbound `UPDATE`s at the primary border router and sharing that choice via `iBGP`.

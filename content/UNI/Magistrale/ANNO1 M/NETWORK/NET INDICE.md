# Network Infrastructures — Course Index & AI Asset Map

> **Purpose:** Single entry point for both the student and AI assistants to locate every slide deck, whiteboard PDF, lecture/lab transcript, note, diagram, and exam-practice resource under `NETWORK/`.
> **Last updated:** 2026-12-13

---

## Directory Layout (Quick Guide for AI)

| Folder | What lives here |
| :--- | :--- |
| `NETWORK/` | [Course index](NET%20INDICE.md), [Carbon instructions](CLAUDE_HANDOFF_NEW_CHAT.md) and [personal English theory draft](NET%20UNICO.md). |
| `FIRST MODULE/` | [Module 1 English AI study context](<FIRST MODULE/MOD1_AI_CONTEXT.md>) (`L01`–`L07`, with inline SVG briefs & figure references) and student lecture notes (`NET LESSON 1, 2, 4, 6, 7.md`). |
| `SECOND MODULE/` | Student drafts and AI-assisted lecture notes. The new Transport context will be written here. |
| `LABORATORY/` | Lab UNICO guides ([NETWORK LAB CODICI UNICO.md](<LABORATORY/NETWORK LAB CODICI UNICO.md>), [NETWORK LAB TEORIA UNICO.md](<LABORATORY/NETWORK LAB TEORIA UNICO.md>)), `Lezioni/`, `LABGPT/`, and `IA/` homework contexts. |
| `Assets/SLIDES/` | Official slide decks and professor whiteboards, split into `FIRST MODULE/`, `SECOND MODULE/`, and `LAB/`. |
| `Assets/TRANSCRIPTION NETWORK/` | Theory lecture transcripts only. Prefer the **`(qwen3).md`** files (L01–L10, L13, L15) and **`transcripted.md`** for **L11–L12** (all generated with `qwen3-asr-1.7b`). |
| `Assets/TRANSCRIPTIONLAB/` | Lab session transcripts (`LECTURE 1..6.md`). |
| `Assets/TESTEXAMSECC/` | Past/sample quizzes, intermediate tests, and question banks. |
| `Assets/NET PIC/` | 100 visual assets (SVGs and slide/screenshot PNGs) embedded in theory and lab notes. |

---

## Study References & Method

- [Carbon — start here](CLAUDE_HANDOFF_NEW_CHAT.md) — the single brief for writing both theory contexts from the original lectures *(per user instruction on 13 December 2026, standalone `VISUAL_AND_SVG_PLAN.md` is omitted and English SVG briefs + exact existing figure references are embedded directly inside each module context)*.
- [Module 1 AI Study Context — Access Networks (`MOD1_AI_CONTEXT.md`)](<FIRST MODULE/MOD1_AI_CONTEXT.md>) — self-contained English AI-tutor reference reconstructing `L01`–`L07` (Prof. Francesca Cuomo) from `qwen3` transcripts, Decks `01`–`04`, `Dashboards.pptx` Slides 1–20, and historical exam papers, with inline English SVG briefs, asset pointers, checkpoints, unseen simulation pool, and separate linked answer key.
- [NET UNICO](NET%20UNICO.md) is the student’s personal theory draft. Keep it separate from the AI references.
- [[NET REVIEW 03-04 - PON and Wireless|PON and Wireless Infrastructures - Study and Test Review]] — *(note: `.md` file not currently present on disk; its 4 diagrams `net-review-0304-*.svg` remain in `Assets/NET PIC/`)*.
- [Exam roadmap for both modules](Assets/Network_Infrastructures_Exam_Roadmap.md) - LearnHarness snapshot with 10 study blocks and the December 2026 to January 2027 calendar.
- [Module 2 study method](Assets/Network_Infrastructures_Module2_Study_Method_Charter.md) and [study roadmap](Assets/Network_Infrastructures_Module2_Study_Roadmap.md), including the screened question bank and readiness tracker.
- [[SECOND MODULE/NET LESSON 8|Lesson 8 — Introduction to Transport Networks]] — student-maintained notes, editorially cleaned on 6 November 2026, with local SVG diagrams, original slide figures and source links.
- [[SECOND MODULE/NET LESSON 9|Lesson 9 — Optical Networks]] — student-maintained notes, editorially revised on 15 November 2026, with local SVG diagrams, original NI02 figures and source links.
- The November Module 2 AI compendium was retired on 13 December. Module 1 (`FIRST MODULE/MOD1_AI_CONTEXT.md`) is now complete; until the fresh Module 2 context (`SECOND MODULE/NET UNICO MODULE 2.md`) is written, use the Module 2 lecture sources below.

---

## Module 1 — Access Networks (Lectures 1–7, 25/09 – 26/10/2026)

### Slides & Official Reference Files (`Assets/SLIDES/FIRST MODULE/`)
- [01_Infrastructures_Functional_Areas_and_Access_Networks.pdf](<Assets/SLIDES/FIRST MODULE/01_Infrastructures_Functional_Areas_and_Access_Networks.pdf>) — Functional areas, access/core structure, LEO satellite overview.
- [02_Infrastructures_XDSL.pdf](<Assets/SLIDES/FIRST MODULE/02_Infrastructures_XDSL.pdf>) — xDSL, ADSL (NEXT/FEXT, DMT, PPP), VDSL (vectoring).
- [03_Infrastructures_PON.pdf](<Assets/SLIDES/FIRST MODULE/03_Infrastructures_PON.pdf>) — PON downstream/upstream, EPON, WDM-PON.
- [04_Wireless_infrastructures_new.pdf](<Assets/SLIDES/FIRST MODULE/04_Wireless_infrastructures_new.pdf>) — Wireless access, hidden terminal, TDMA/FDMA/CDMA, Wi-Fi, 4G/Mobile IP.
- [Dashboards.pptx](<Assets/SLIDES/FIRST MODULE/Dashboards.pptx>) — Additional Module 1 presentation from Drive.
- [Recordings_26_Access_Networks.docx](<Assets/SLIDES/FIRST MODULE/Recordings_26_Access_Networks.docx>) — Official Module 1 schedule table with dates, topics, slide numbers, and Zoom recording links (25/09 – 26/10/2026).

### Lesson-by-Lesson Map (Module 1)

| Lesson | Date (`Recordings_26`) | Primary Transcript (`qwen3-asr-1.7b`) | Student Notes (`FIRST MODULE/`) | Verified Slide Deck(s) & Whiteboards |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | 2026-09-25 | [network lesson 01 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 01 (qwen3).md>) *(from student audio)* | [NET LESSON 1.md](<FIRST MODULE/NET LESSON 1.md>) | `01_...pdf` (Slides 3–32) |
| **L02** | 2026-09-28 | [network lesson 02 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 02 (qwen3).md>) *(from student audio)* | [NET LESSON 2.md](<FIRST MODULE/NET LESSON 2.md>) | `01_...pdf` (Slides 33–41) + `Dashboards.pptx` (Slide 1) |
| **L03** | 2026-10-02 | [network lesson 03 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 03 (qwen3).md>) *(from Drive Mod 1, Parts 1–2)* | — *(reconstructed in `MOD1_AI_CONTEXT.md` §3.4, §4.1–4.3)* | `01_...pdf` (Slides 42–45, 50) + `02_...pdf` (Slides 1–33) + `Dashboards.pptx` (Slides 2–8) |
| **L04** | Oct 2026 | [network lesson 04 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 04 (qwen3).md>) *(from Drive Mod 1)* | [NET LESSON 4.md](<FIRST MODULE/NET LESSON 4.md>) *(note: student draft filename `NET LESSON 4` actually covers PON/`L05`)* | `02_...pdf` (Slides 36–76) + `01_...pdf` (Slides 23, 25) |
| **L05** | 2026-10-12 | [network lesson 05 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 05 (qwen3).md>) *(from student audio)* | *(covered in student `NET LESSON 4.md`; full reconstruction in `MOD1_AI_CONTEXT.md` §5)* | `03_...pdf` (Slides 6–37) + `Dashboards.pptx` (Slides 9–11) |
| **L06** | 2026-10-19 | [network lesson 06 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 06 (qwen3).md>) *(from student audio)* | [NET LESSON 6.md](<FIRST MODULE/NET LESSON 6.md>) | `04_...pdf` (Slides 1–18, 26, 29–32, 37) + `Dashboards.pptx` (Slides 12–18) |
| **L07** | 2026-10-26 | [network lesson 07 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 07 (qwen3).md>) *(from student audio, 26/10)* | [NET LESSON 7.md](<FIRST MODULE/NET LESSON 7.md>) | `04_...pdf` (Slides 19–23, 28, 42–56, 62, 64–69, 71–75) + `Dashboards.pptx` (Slides 19–20) |

---

## Module 2 — Transport Networks (Lectures 8+, 02/11/2026 – ongoing)

### Slides, Professor Notebook & Whiteboards (`Assets/SLIDES/SECOND MODULE/`)
- **Slide Decks:**
  - [NI00 - TNet module introduction.pdf](<Assets/SLIDES/SECOND MODULE/NI00 - TNet module introduction.pdf>) — Module 2 intro & logistics.
  - [NI01 - intro to transport networks.pdf](<Assets/SLIDES/SECOND MODULE/NI01 - intro to transport networks.pdf>) — Access vs transport, carriers, traffic aggregation, logical vs physical topology, RPKI/ROA preview.
  - [NI02 - optical networks.pdf](<Assets/SLIDES/SECOND MODULE/NI02 - optical networks.pdf>) — Optical networks, WDM, OLT/OADM/OXC, impairments, OTN management, protection (`1+1`/`1+R`).
  - [NI03 - Multi Protocol Label Switching.pdf](<Assets/SLIDES/SECOND MODULE/NI03 - Multi Protocol Label Switching.pdf>) — MPLS architecture, FIB/LFIB, RSVP-TE, label stacking, L3VPN, FRR/BFD.
  - [NI04 - Inter Domain Routing.pptx](<Assets/SLIDES/SECOND MODULE/NI04 - Inter Domain Routing.pptx>) — Inter-domain routing / BGP.
- **Professor AI-Assisted Notebook:**
  - [NI_Notebook.pdf](<Assets/SLIDES/SECOND MODULE/NI_Notebook.pdf>) — Professor's study notebook (written with ChatGPT, instructor-reviewed; covers Ch. 1–3+).
- **In-Class Whiteboards (`NI_L*`):**
  - [NI_L1-2026-11-02.pdf](<Assets/SLIDES/SECOND MODULE/NI_L1-2026-11-02.pdf>) (L08)
  - [NI_L2-2026-11-06.pdf](<Assets/SLIDES/SECOND MODULE/NI_L2-2026-11-06.pdf>) (L09)
  - [NI_L3-2026-11-09.pdf](<Assets/SLIDES/SECOND MODULE/NI_L3-2026-11-09.pdf>) (L10)
  - [NI_L4-2026-11-16.pdf](<Assets/SLIDES/SECOND MODULE/NI_L4-2026-11-16.pdf>) (L11)
  - [NI_L5-2026-11-23.pdf](<Assets/SLIDES/SECOND MODULE/NI_L5-2026-11-23.pdf>) (L12)
  - [NI_L6-2026-11-27.pdf](<Assets/SLIDES/SECOND MODULE/NI_L6-2026-11-27.pdf>) (L13)
  - [NI_L7-2026-12-04.pdf](<Assets/SLIDES/SECOND MODULE/NI_L7-2026-12-04.pdf>) (L14)

### Lesson-by-Lesson Map (Module 2)

| Lesson | Date | Primary Transcript (`qwen3-asr-1.7b`) | Whiteboard | Slides | Notes (`SECOND MODULE/`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L08** | 2026-11-02 | [network lesson 08 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 08 (qwen3).md>) *(also compacted legacy: [network lesson 8 transcripted.md](<Assets/TRANSCRIPTION NETWORK/network lesson 8 transcripted.md>))* | `NI_L1-2026-11-02.pdf` | `NI00`, `NI01` | [NET LESSON 8.md](<SECOND MODULE/NET LESSON 8.md>) |
| **L09** | 2026-11-06 | [network lesson 09 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 09 (qwen3).md>) | `NI_L2-2026-11-06.pdf` | `NI02` (pp. 1–16) | [NET LESSON 9.md](<SECOND MODULE/NET LESSON 9.md>) |
| **L10** | 2026-11-09 | [network lesson 10 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 10 (qwen3).md>) | `NI_L3-2026-11-09.pdf` | `NI02` (through p. 31) | [NET LESSON 10.md](<SECOND MODULE/NET LESSON 10.md>), [Draft](<SECOND MODULE/NET LESSON 10 DRAFT DURING LECTURE.md>), [Gemini](<SECOND MODULE/NET LESSON 10 gemini.md>) |
| **L11** | 2026-11-16 | [network lesson 11 transcripted.md](<Assets/TRANSCRIPTION NETWORK/network lesson 11 transcripted.md>) | `NI_L4-2026-11-16.pdf` | `NI02` (pp. 30–42) | [NET LESSON 11.md](<SECOND MODULE/NET LESSON 11.md>) |
| **L12** | 2026-11-23 | [network lesson 12 transcripted.md](<Assets/TRANSCRIPTION NETWORK/network lesson 12 transcripted.md>) | `NI_L5-2026-11-23.pdf` | `NI02` (p. 41), `NI03` (1–14) | [NET LEZIONE 12.md](<SECOND MODULE/NET LEZIONE 12.md>) |
| **L13** | 2026-11-27 | [network lesson 13 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 13 (qwen3).md>) *(from Drive Mod 2, Parts 1–2)* | `NI_L6-2026-11-27.pdf` | `NI03` from slide 15 through traffic engineering. L13 line 360 defers protection. | *(pending integration)* |
| **L14** | 2026-12-04 | *(audio missing — online lecture not recorded)* | `NI_L7-2026-12-04.pdf` | `NI03` protection (slides 41–44) and start of inter-domain routing. See `NI_L7` pp. 2–4 and 4–10 respectively. | *(whiteboard evidence, no audio)* |
| **L15** | 2026-12-11 | [network lesson 15 (qwen3).md](<Assets/TRANSCRIPTION NETWORK/network lesson 15 (qwen3).md>) *(Parts 1–3 merged, BGP & TE)* | *(pending if any)* | `NI04` | *(pending)* |
| **L16+** | 2026-12-14+ | *(pending recordings — Dec 14 NAMEX seminar / final lecture)* | *(pending)* | `NI04` | *(pending)* |

### Legacy / Edited Theory Transcripts (`Assets/TRANSCRIPTION NETWORK/`)
Kept on disk because existing note/memory links point to them; prefer the **`(qwen3).md`** files above for full verbatim coverage:
- [network lesson 8 transcripted.md](<Assets/TRANSCRIPTION NETWORK/network lesson 8 transcripted.md>) *(AI-compacted version with 44 timestamp anchors)*
- [network lesson 9 transcripted.md](<Assets/TRANSCRIPTION NETWORK/network lesson 9 transcripted.md>) *(older partial/edited L09 transcript linked from `NET LESSON 9.md`)*

---

## Laboratory — Kathara (`LABORATORY/`, `Assets/SLIDES/LAB/`, `Assets/TRANSCRIPTIONLAB/`)

- **Consolidated Lab UNICO Notes:**
  - [NETWORK LAB CODICI UNICO.md](<LABORATORY/NETWORK LAB CODICI UNICO.md>) — Commands, lab configs, troubleshooting, and `net-lab-*.svg` diagrams.
  - [NETWORK LAB TEORIA UNICO.md](<LABORATORY/NETWORK LAB TEORIA UNICO.md>) — Lab theory synthesis.
- **Lab Slides (`Assets/SLIDES/LAB/`):**
  1. [Kathara intro & tools.pdf](<Assets/SLIDES/LAB/Kathara intro & tools.pdf>)
  2. [Kathara ARP, IP addressing and routing.pdf](<Assets/SLIDES/LAB/Kathara ARP, IP addressing and routing.pdf>)
  3. [Kathara SSH.pdf](<Assets/SLIDES/LAB/Kathara SSH.pdf>)
  4. [Kathara DHCP, OSPF.pdf](<Assets/SLIDES/LAB/Kathara DHCP, OSPF.pdf>)
  5. [Kathara VPN.pdf](<Assets/SLIDES/LAB/Kathara VPN.pdf>)
  6. [Kathara Firewalls.pdf](<Assets/SLIDES/LAB/Kathara Firewalls.pdf>)
- **Lab Transcripts (`Assets/TRANSCRIPTIONLAB/`):**
  - [LECTURE 1.md](<Assets/TRANSCRIPTIONLAB/LECTURE 1.md>) (Kathara intro), [LECTURE 2.md](<Assets/TRANSCRIPTIONLAB/LECTURE 2.md>) (ARP/IP/routing), [LECTURE 3.md](<Assets/TRANSCRIPTIONLAB/LECTURE 3.md>) (SSH), [LECTURE 4.md](<Assets/TRANSCRIPTIONLAB/LECTURE 4.md>) (DHCP/OSPF), [LECTURE 5.md](<Assets/TRANSCRIPTIONLAB/LECTURE 5.md>) (VPN), [LECTURE 6.md](<Assets/TRANSCRIPTIONLAB/LECTURE 6.md>) (Firewalls).
- **Lab Subfolders (`LABORATORY/`):**
  - `Lezioni/LAB 1.md`..`LAB 6.md` — short student lab notes.
  - `LABGPT/ML01.md`..`ML06.md` — GPT-assisted lab study guides.
  - `IA/` — Homework contexts ([KATHARA_HW_CONTEXT.md](<LABORATORY/IA/KATHARA_HW_CONTEXT.md>), [AUDIT_CHATGPT_CONTEXT.md](<LABORATORY/IA/assets/AUDIT_CHATGPT_CONTEXT.md>), [LABS_REFERENCE_TEMPLATES.md](<LABORATORY/IA/assets/LABS_REFERENCE_TEMPLATES.md>), [PAST_HOMEWORKS_CATALOG.md](<LABORATORY/IA/assets/PAST_HOMEWORKS_CATALOG.md>)) and past homework PDFs in `IA/assets/homeworks/`.

---

## Exams, Quizzes & Visual Assets

- **Exam & Quiz Bank (`Assets/TESTEXAMSECC/`):**
  - [Tests.pdf](<Assets/TESTEXAMSECC/Tests.pdf>)
  - [secondIntermediateTest.md](<Assets/TESTEXAMSECC/secondIntermediateTest.md>)
  - [Risposte QUIZ II Parte.pdf](<Assets/TESTEXAMSECC/Risposte QUIZ II Parte.pdf>)
  - [test-optical-network-2023.pdf](<Assets/TESTEXAMSECC/test-optical-network-2023.pdf>)
  - [Exam_-_questions-1 (1)_261124_113057.pdf](<Assets/TESTEXAMSECC/Exam_-_questions-1 (1)_261124_113057.pdf>)
  - [Raccolta Domande Network Infrastructures_261124_113126.pdf](<Assets/TESTEXAMSECC/Raccolta Domande Network Infrastructures_261124_113126.pdf>)
  - *(Note: historical/reconstructed questions — verify answers against 2026/27 slides and transcripts.)*
- **Previous-Year Reference (`Assets/`):**
  - [Bible of Network Infrastructures-3.pdf](<Assets/Bible of Network Infrastructures-3.pdf>) — 2025/26 theory compendium (180 pp.; Part I pp. 2–77, Part II pp. 78–180 including Optical/OTN, MPLS, and BGP/RPKI; secondary reference to filter against 2026/27 slides, whiteboards, and `qwen3` transcripts).
- **Images & Diagrams (`Assets/NET PIC/`):**
  - 100 files total: `net-l08-*` (9), `net-l09-*` (21), `net-l10-*` (13), `net-lab-*` (33), `net-review-0304-*` (4), `Pasted image *.png` (18), `download.svg`, `download 1.svg`.

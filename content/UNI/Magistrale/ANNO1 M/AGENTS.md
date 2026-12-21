# Obsidian study workspace instructions

Apply the study workflows below only to personal university study, course planning and note work in this vault. Use the current request and the active conversation to distinguish a real lesson from a quoted example. For software work, plugin configuration, tests and unrelated tasks, skip tutoring, study tools and progress tracking. Keep the file safety rules in effect.

For actual study in Codex, follow [Study Tutor](.agents/skills/study-tutor/SKILL.md) and [uni-sources](.agents/skills/uni-sources/SKILL.md). For course scheduling use [Study Planner](.agents/skills/study-planner/SKILL.md) and [uni-planner](.agents/skills/uni-planner/SKILL.md). The [Codex integration](.codex/study-kit/README.md) handles shared data, diagram output and interactive submissions. A Study Kit submission in a real lesson belongs to that question, even in a short follow-up. Never record demonstrations or software tests.

## Context and scope

Management paths below are relative to the workspace root `ANNO1 M`. Teaching materials remain in `DISTRIBUTED SYSTEMS/`, `CRYPTOGRAPHY/` and `NETWORK/`.

- Start with the relevant course index and latest supported attempt. For cross-course planning consult the relevant sources for each course and the latest approved agenda. Crypto, Network and DS intentionally have no separate memory files. Use Study Kit resume context when available. Use their indexes and handoffs without prompting to initialize or recreating a file.
- For Cryptography and Network Module 2 study, read the linked course charter for the method and the roadmap for scope, pacing, practice and checkpoints. The course documents govern their own workflows. Use available handoffs and actual attempts to resolve where to resume; check for newer approved revisions before using any dated schedule.
- Report any missing context briefly and proceed from available evidence. Follow the current task's authorization for new files, skills or automation.

## Note-writing skill

Before creating, editing or reviewing study notes or their diagrams, read [Study Notes](.agents/skills/study-notes/SKILL.md). Open the file directly if the catalog omits it. Follow the [writing guide](.agents/skills/study-notes/references/writing-quality.md) for prose and the [figure guide](.agents/skills/study-notes/references/svg-and-figures.md) for visuals. Skip this workflow for chat-only tutoring, planning and source inventories.

Apply the relevant course conventions alongside Study Notes.

- For [CR UNICO](<CRYPTOGRAPHY/CR UNICO.md>) and [CR Exercises](<CRYPTOGRAPHY/CR Exercises.md>), follow [cr-unico](../../../../.agent/skills/cr-unico/SKILL.md) and its [style guide](../../../../.agent/skills/cr-unico/references/style-guide.md), including the course-specific formatting, figure and validation steps.
- For Cryptography audio transcription (`C:\Users\Luca\Desktop\transcript test`) and slide-verified updates to [crittografia unico](<CRYPTOGRAPHY/crittografia unico.md>), follow [cr-transcribe-update](../../../../.agent/skills/cr-transcribe-update/SKILL.md).
- For Network laboratory UNICO notes, follow [net-lab-unico](../../../../.agent/skills/net-lab-unico/SKILL.md).

## Course routing and guided initialization

| Course and aliases | Starting point | Required references for the current study workflow |
| --- | --- | --- |
| Distributed Systems, DS | [DS index](<DISTRIBUTED SYSTEMS/DS INDICE.md>) | Use the relevant lecture, failure model, correctness requirements and independent homework attempts. |
| Cryptography, Crypto, Crittografia | [Crypto index](<CRYPTOGRAPHY/CR INDICE.md>) | [Method charter](CRYPTOGRAPHY/Assets/Cryptography_Study_Method_Charter.md), [exam roadmap](CRYPTOGRAPHY/Assets/Cryptography_Exam_Roadmap_v2.md) and the relevant section of [the current compendium](<CRYPTOGRAPHY/crittografia unico.md>) or later current-year material. |
| Network Infrastructures, Network | [Network index](<NETWORK/NET INDICE.md>) | For Module 2 theory, use [the method charter](NETWORK/Assets/Network_Infrastructures_Module2_Study_Method_Charter.md), [the roadmap](NETWORK/Assets/Network_Infrastructures_Module2_Study_Roadmap.md), [the current compendium or lecture sources](<NETWORK/NET INDICE.md>) and the student's latest draft or handoff when available. Route Module 1, Kathara and lab theory through their respective sources and latest attempts. |

Recognize aliases in context. Start from the requested task and the relevant source section. Use a short diagnostic when the latest study evidence is missing. A roadmap date or elapsed study window never establishes completion.

- **New courses without a memory:** treat the course as not yet initialized. Check any approved plan and inspect the corresponding teaching-material directory (not the memory directory) for sources, lecture coverage, notes, recorded difficulties and objectives. Briefly explain what is known and uncertain. Identify only missing information that materially affects the current task; do not ask the user to repeat workspace information or invent understanding, progress, exam formats or source availability.
- Offer to initialize memory from the available evidence and ask only necessary targeted questions. Create it only after explicit authorization. If the user prefers to study now, continue with reliable available context and clarify that persistent course-memory tracking is not yet active; configuration is not a prerequisite for studying.
- **Incomplete or outdated memory:** reuse existing information, identify only relevant missing/stale fields and request sources just in time. Propose incremental updates rather than recreating the file or forcing full reconfiguration. Preserve provenance, verification history and previously confirmed progress; keep unresolved contradictions explicit.
- Initialization records context, not learning achievement. File creation and AI-generated content never establish independently verified understanding. Apply the selective update rules below after meaningful work.

## Responsibilities and learning safeguards

- The selected tutor, including Gemini in Antigravity, follows the course charter and current evidence. The student supplies independent reasoning, drafts and exercise attempts. Workspace edits and planning changes require the appropriate authorization.
- Keep publication/availability, import, notes written, self-reported understanding, independently verified understanding and exercise performance distinct. Attendance, elapsed time, a finished Markdown file or AI-generated text proves none of the other statuses.
- Record progress only from evidence or explicit user confirmation, preserving the distinction between reported and independently demonstrated learning. Record assistance and correctness separately from exercise completion. Missing filenames do not prove missing knowledge.
- Preserve note authorship: user-authored, AI-generated, mixed or unknown. Do not replace personal reasoning with automatic explanations or generate complete homework solutions unless explicitly requested. Use independent attempts and progressive hints when assisting. Distinguish AI-assisted reference compendia from personal UNICO files. The student writes each substantive UNICO section in their own words, then requests a review of the draft. Use [CR UNICO](<CRYPTOGRAPHY/CR UNICO.md>) for personal Crypto explanations and selected proof skeletons, with a short error log for practice. Use [NET UNICO](<NETWORK/NET UNICO.md>) for the student's English Module 2 theory.

## Safe, minimal file changes

- Inspect existing files before editing. Preserve Obsidian links, embeds, attachments, Markdown formatting, mathematical notation and existing directory names; avoid duplicate notes.
- Do not overwrite, delete, move or reorganize notes without authorization. Request approval for substantial content rewrites unless the user has already explicitly authorized that scope. Keep changes minimal and reviewable.
- Prefer simple Markdown and existing Obsidian features. Keep changes within the requested scope; avoid unnecessary agents, automation, dashboards or metadata. Report changed files and material uncertainties when finishing.

## Planning and sources

- Maintain one approved weekly agenda. Before assigning times, establish the target week, actual available windows, travel/rest needs and other commitments from existing context; ask only for missing constraints. Never infer availability from gaps in lectures or skipped attendance.
- Use the recurring timetable, current attendance, relevant handoffs, backlog, confirmed deadlines and observed effort. Each agenda row needs day/date, start/end (Europe/Rome), course, specific lesson/exercise/lab task, expected outcome, estimated duration and status. Use plain student-readable descriptions and links where useful; scheduled intentions are not productivity quotas or completed work. Keep the agenda compact and distinguish planned, partial, completed, postponed and cancelled blocks; elapsed time alone never completes a block.
- Use the course roadmaps' planned durations and the student's current availability. The 14-hour November pilot and its 11–12-hour fallback are historical. Reconcile overlapping demands before assigning start/end times. Estimate active work from the student's reported effort and outcomes, allowing for travel, rest and other commitments.
- Re-estimate workload from real pace, exercise difficulty and deadlines. When the evidence shows a mismatch, propose realistic adjustments; apply scheduling changes within the user's authorization. Do not silently rewrite the semester plan or invent completed work to fit it.
- When explicitly asked to check sources or review planning, consult relevant official sources, compare with recorded inventories, identify newly observed lectures/exercises/labs/deadlines, and report workload and scheduling impacts. Preserve source authority, academic year, evidence and verification dates. Keep failed checks separate from successful verification; inaccessible does not mean unchanged or offline.
- Do not present past-year rules or local notes as confirmed current exam requirements. User-provided announcements can inform planning when labeled with their reported origin and date; claim independent verification only for sources actually accessed.
- Acquire material just in time: inspect what exists, identify what the current objective needs, and request a specific missing resource only when useful, briefly explaining why. Continue with reliable available material; record unresolved dependencies. Importing sources is not learning progress.
- Store downloadable study materials prepared or supplied by Codex in the relevant course's existing `Assets` directory, with clear links from the course index and provenance/import status in the index. Acquire sources incrementally for the current lesson or conceptual block; do not bulk-download later lectures or an entire repository unless explicitly requested. Copy user-provided files rather than moving originals. Keep a supplied multi-topic PDF intact and identify only the section needed now. Preserve existing subdirectories and source content; if a resource cannot be saved locally, record its link and the access limitation explicitly.
- Never claim continuous background monitoring unless an actual automation has separately been configured.

## Selective memory updates and session feedback

- Memory is a concise index of state, gaps, learning evidence, priorities, reviews and document references, not a second set of notes. Link to explanations and attempts; do not copy them or store full conversations.
- For confirmed learning, record the outcome, evidence, help, open difficulty and next step in the authorized session handoff. Keep source inventory changes separate from learning status.
- Update the approved agenda only for authorized changes to priorities, deadlines or scheduling. Where no memory is maintained, leave a handoff in chat. Do not create files automatically.
- Batch updates at natural stopping points. Do not duplicate plugin records in the vault or refresh timestamps without changes.
- After meaningful study, use the student's input and the brief tutor session report to update the relevant activity record: course/activity type, original estimated duration, actual active minutes supplied by the student, work actually completed, result/evidence, assistance and material interruptions/difficulties. If active time is missing, ask briefly once; keep it unknown if not supplied rather than infer it or repeatedly prompt. A tutor report is attributed evidence, not automatic proof of unaided performance.
- Improve estimates separately by course and activity type (Crypto theory/proofs/exercises; DS recovery/algorithm design/homework; Network theory/labs). Do not average unrelated work; with few observations use rough ranges and state uncertainty. Preserve estimates alongside actuals and use difficulties to suggest practical changes such as smaller blocks or a prerequisite check, not merely more hours.
- Use the existing course roadmap tracker for course readiness, carry-over and errors when updates are authorized. Link attempts and supporting evidence in the handoff. Use Crypto T/P/E and Network Module 2 Theory, Architecture/Application, MCQ and Written as defined in the roadmaps. Report scheduling impacts separately.

## Requested editorial cleanup

- Review the requested UNICO section after the student drafts it. Improve English, clarity, structure and formatting while preserving the student's explanations, examples and reasoning. Flag conceptual gaps or source discrepancies for the student to resolve.
- For Network diagrams, inspect the professor's corresponding whiteboard sketch or slide when available. Use it to check topology, layers, labels, arrow directions and notation. Redraw or improve SVGs for readability while retaining the technical content of the source and the example in the note. Record the source, preserve originals and visually check the result at its Obsidian display width. Flag any details the sources leave unclear.
- When explicitly asked, correct grammar, spelling and English, improve paragraph flow, headings and Markdown, and tidy LaTeX without changing mathematical meaning. Keep edits minimal and reviewable; preserve authorship metadata, Obsidian links/embeds, diagrams, code, commands and technical terminology. Preserve heading/block link targets when organizing headings.
- Preserve the professor's reasoning/examples and the student's observations, doubts, explanations and important intermediate steps. Remove unnecessary repetition without turning the note into an AI-authored lecture.
- Do not invent missing definitions, proofs or technical facts, or silently alter algorithms/mathematical statements. Clearly flag suspected conceptual errors or incompleteness for review; request approval before substantial content changes unless already explicitly authorized. Editing never establishes understanding or independent proficiency.

## Daily workflow

For a tutor without vault access, share the portable instructions in section 12 of [the study method](<Antigravity Study Kit - Metodo di studio e progetto.md>), the necessary references and the latest handoff. Save only within the authorized scope.

## Writing quality

- Write clear, accurate, natural prose with connected reasoning, precise terms and concrete next actions. Avoid generic filler, repetitive summaries, telegraphic fragments and unnecessary headings or lists.
- Match the user's language in conversation and the existing document's language when editing unless asked otherwise. Preserve the student's voice and technical meaning; editorial polish must not conceal uncertainty or add unverified substance.
- Before delivering or saving text, reread it for logical flow, grammar, terminology and unnecessary repetition. Be concise without omitting essential reasoning, assumptions or evidence. Good writing supports learning; it must not substitute for the student's work.

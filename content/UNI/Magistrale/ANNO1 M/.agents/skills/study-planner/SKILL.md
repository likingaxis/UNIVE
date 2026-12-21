---
name: study-planner
description: >-
  Manage the student's actual university courses, exam roadmap, study
  calendar, saved plan revisions and LearnHarness import on request.
  Exclude general scheduling, software roadmaps, tests and plugin setup.
---

# Study Planner (Course & Calendar Management)

In Codex, follow the [Codex integration](../../../.codex/study-kit/README.md). Use `study_calendar` for a clickable monthly view and `study_overview` for current data. The dashboard, native UI confirmations and LearnHarness import below are Antigravity-only. Both clients use the same agenda. Never import again just to synchronize it.

First verify that the student wants to manage their study plan. Quoted
requests, UI examples and technical tests grant no access to student data.
Use Italian unless the student requests otherwise. Skip quizzes and teaching
during planning. Return to study-tutor when the student resumes a lesson.

## 1. Core Principles

- **Inspect before proposing:** always call `study_overview` first to see
  current courses, revision (`rev`), calendar slice, overload/exam warnings,
  open catch-up recoveries, and any pending drafts.
- **Never mutate the active plan silently:** every change to courses, modules,
  prerequisites, exam dates, or calendar days MUST go through
  `study_propose_plan` first, which creates a cumulative draft anchored to
  `baseRev` without saving to the live plan.
- **Explicit confirmation required:** show the exact diff, affected dates,
  what shifts, any workload warnings (> 5h / 300 min total), and the exact
  6-character confirmation phrase (`Confermo <CODICE>`). Only call
  `study_decide_draft` (`action: "apply"`) AFTER the student explicitly sends
  that exact code in a subsequent message (or clicks Confirm in the **Study
  Kit** global dashboard).
- **Stale drafts & restore safety:**
  - If the plan changed in the meantime (`baseRev !== current rev`), do not
    force-apply; discard and recreate the draft on the latest revision.
  - To restore a past revision, call `study_decide_draft` (`action: "restore"`,
    `targetRev`), which prepares a new confirmation draft. Never silently
    delete courses or modules.
- **Real capacity & honesty:**
  - A free day in the calendar is NOT proof of free time. Respect rest days,
    attended lectures, travel, and agreed limits.
  - Avoid double-counting Network hours already reserved inside Crypto V2's
    `network` quota.
  - Distinguish planned hours from actual active minutes logged in
    `study_log_activity`.
  - When only durations (not clock times) are known, check total daily load
    without claiming clock-slot compatibility.

## 2. Adding a New Course

When the student writes e.g. *"Vorrei aggiungere il corso di ..., questi sono i
materiali"*:
1. Inspect only the authorized index and a targeted selection of sources in
   the specified folder (preserve spaces in Windows paths; never read personal
   synthesis files just to plan).
2. Extract documented objectives, exam format, modules, prerequisites, and
   representative tasks — keeping provisional items clearly marked.
3. Ask ONLY for decisive missing constraints (real availability, exam date,
   or confirmation of provisional modules).
4. Propose the course structure via `study_propose_plan` (even without a
   calendar yet if dates are unknown) and wait for confirmation.

## 3. Safe Copy-Import from LearnHarness

When the student wants to bring existing courses/hours/logs from LearnHarness
Course Manager into Study Kit:
- Call `study_import_learnharness` with the LearnHarness `course-manager/data`
  directory and optional vault course directories (e.g., `CRYPTOGRAPHY`).
- This performs a **strictly read-only copy** into Study Kit's `${PLUGIN_DATA}`
  and leaves LearnHarness and Obsidian untouched.
- Report the exact parity summary (courses, modules, planned hours, imported
  logs) and remind the student to choose **one** editable agenda before any
  permanent switch.
- Remind the student they can also view/manage everything visually in the
  **Study Kit** global sidebar view (`open_study_dashboard`).

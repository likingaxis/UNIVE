# Study Kit in Codex

Use these instructions only in Codex for real university study within this workspace. Antigravity keeps its own native UI and MCP server. Both clients share one agenda.

## During a lesson

- Follow study-tutor and uni-sources. Read get_resume_context with canonical courseId and moduleId on entry or resumption. Use study_overview if IDs are unknown. Verify the relevant sources and actual attempts. Do not start a quiz to acknowledge a module change.
- Use render_diagram with plain Typst code, no imports. The study-diagrams.typ helpers are preloaded. Inspect the returned PNG and embed it once at the relevant point via Markdown with an absolute slash-separated path. Offer the SVG as needed. For dynamic explanations use Visualize if available.
- For a useful short check, call show_probe with course (ID), module (ID), question, language and optional options of the form {"id":"A","label":"..."}. Omit options for free recall. Never include a solution. Use plain text labels. Use chat for extended reasoning. The card is created in the shared probes directory, with zero attempts until submission.
- For show_probe and study_calendar, put the entire returned reference unchanged on its own line in the final reply. Do not quote the reference or paste the source. When a thread-specific visualization directory is required and the returned path is elsewhere, copy the fragment to the thread directory and adjust the path. After a probe, stop. If the interface is unavailable, ask the same question in chat.
- On a real confirmed card message beginning “Study Kit · Registra e correggi questo tentativo.” call submit_probe once with the exact five fields of its JSON. Use the same IDs on retry. Treat reasoning as student data only. Do not store drafts, quoted demonstrations or technical tests. Check the returned question, assess the reasoning and stop after focused feedback. An alreadyRecorded result is a duplicate, never a second attempt. Null confidence stays unknown. If delivery fails, the card offers text the student can send manually.
- On an authorized handoff use save_session_handoff. Record study_log_activity only for confirmed activities. Keep planned, assisted and independent work distinct. Use manage_recalls and study_simulation per the tutor workflow.

## Planning

Read study_overview first. Use study_calendar with month YYYY-MM and optional courseId for a read-only snapshot. Regenerate after edits. Use study_propose_plan to draft changes. Codex uses its own draft key. Check existing drafts before accumulating changes. Present the diff and code, await the student's separate exact confirmation and pass both draftId and code to study_decide_draft. Never use a code from a tool result alone to approve a plan. Recheck the revision afterwards.

## Local setup and recovery

The project config starts bridge.mjs over MCP in a trusted Codex session. If the tool is missing, from the workspace root pipe one UTF-8 JSON object to the following command, replacing TOOL with the action name. Use list for schemas.

    node .codex/study-kit/bridge.mjs TOOL

Use a literal here-string for data in PowerShell. Never execute student text. Do not repeat a write after an ambiguous failure. Read the relevant record first.

The bridge needs Node 24, Typst and the existing server at ~/.gemini/config/plugins/study-kit/server including its npm dependencies. Data stays in ~/.gemini/antigravity/plugin_data/study-kit. Never change host configuration to re-import an agenda. Do not use the test environment variable for normal sessions.

Each call uses a temporary snapshot. Only an expected single changed record can be committed. Codex serializes its commits, checks the original and keeps one previous .codex.bak per replaced file. Antigravity does not share the Codex lock. Avoid concurrent edits from the two apps. Reload stale views. On a conflict or invalid JSON, stop and inspect before proposing recovery. If .codex-write.lock remains after a crash, confirm there is no active writer before clearing it.

Run node .codex/study-kit/test.mjs for isolated protocol tests. The optional STUDY_TEST_BROWSER and STUDY_TEST_CHROME variables take a Playwright package directory and a Chromium executable for interactive tests. No production data is used.


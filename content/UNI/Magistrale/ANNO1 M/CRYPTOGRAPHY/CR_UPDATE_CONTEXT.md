# Cryptography — Context & Workflow for Integrating New Lectures into `crittografia unico.md`

> **Purpose:** Reusable self-contained instruction and context file. Reference or attach this file in **any new chat** (Antigravity, Codex, or external AI chats) whenever new Cryptography lecture audio recordings or transcripts arrive, to keep [crittografia unico.md](<crittografia unico.md>), its split files, and [CR INDICE.md](<CR INDICE.md>) consistently updated and validated.

---

## 1. Workspace Map & File Roles

All paths below are relative to `c:\Users\Luca\Desktop\UNI2\quartz\content\UNI\Magistrale\ANNO1 M\CRYPTOGRAPHY\` (workspace root `ANNO1 M`):

- **Master source of truth (AI study compendium for ChatGPT):** [crittografia unico.md](<crittografia unico.md>)
  - Currently contains: **Exam/Omitted-Proofs Guide** + **Parts I–IV** (verified 2026/27 Lectures 1–13) + **Part V** (`[Provisional — Bianco 2025/26]`, §4.7 end through Chapter 9).
  - *Distinct from the student's personal Obsidian synthesis* [CR UNICO.md](<CR UNICO.md>): never mix personal `CR UNICO.md` prose/SVG rules (`cr-unico`) into `crittografia unico.md`, and never mark AI-integrated compendium sections as student mastery.
- **Split derivatives for ChatGPT context limits (kept synced from `crittografia unico.md`):**
  - Verified 2026/27 file: [crittografia_L1_L13.md](crittografia_L1_L13.md) *(extend/rename or add `crittografia_L14_plus.md` cleanly when L14+ are verified — see §6)*.
  - Unverified provisional tail: [crittografia_post_L13.md](crittografia_post_L13.md) *(shrinks as verified lectures get promoted out of Part V)*.
- **Course inputs & logs:**
  - Slides (2026/27): `Assets/SLIDES/crypto_lecture<NN>_2627*.pdf`
  - Transcripts: `Assets/TRANSCRIPTION/CR LESSON <N> Transcripted.md`
  - Course index: [CR INDICE.md](<CR INDICE.md>)
  - Persistent course memory: [CRYPTOGRAPHY.md](../_STUD2/MEMORIES/CRYPTOGRAPHY.md)
  - Workspace rules: [AGENTS.md](../AGENTS.md)
  - Companion Antigravity skill & helper scripts: [cr-transcribe-update SKILL.md](../../../../../.agent/skills/cr-transcribe-update/SKILL.md)

---

## 2. Baseline Status Snapshot *(Verified 2026-12-04)*

> **Important:** Always inspect `Assets/SLIDES/`, `Assets/TRANSCRIPTION/`, and lines 1–70 of [crittografia unico.md](<crittografia unico.md>) before editing; treat this snapshot only as the baseline prior to your run.

- **Last baseline integrated into `crittografia unico.md`:**
  - Slides reconciled: **L1–L9, L11–L13** (L10 had no slide PDF; L13 was integrated from rendered slide pages).
  - Transcripts reconciled: **L3–L10, L12–L13** (`L1, L2, L11` lacked transcripts at the 2026-11-18 build).
- **Already generated on disk (2026-12-03) and awaiting integration:**
  - `Assets/TRANSCRIPTION/CR LESSON 1 Transcripted.md`
  - `Assets/TRANSCRIPTION/CR LESSON 2 Transcripted.md`
  - `Assets/TRANSCRIPTION/CR LESSON 14 Transcripted.md`
  - `Assets/TRANSCRIPTION/CR LESSON 15 Transcripted.md`
  - `Assets/TRANSCRIPTION/CR LESSON 16 Transcripted.md`
  - *(Note: Lecture 11 still has no transcript; recording folder reported empty.)*
- **Official 2026/27 slide URLs (only download needed lectures incrementally):**
  - `https://raw.githubusercontent.com/dventuri83/dventuri83.github.io/master/assets/pdf/crypto_lecture<NN>_2627.pdf`
  - Fallback directory listing if filename differs: `https://api.github.com/repos/dventuri83/dventuri83.github.io/contents/assets/pdf`

---

## 3. Standard Update Workflow (Step by Step)

### Step 1 — Identify the target lectures `<N>` and input state
Determine which lecture numbers `N` need integration:
- **If audio recordings are provided instead of `.md` transcripts:** follow [cr-transcribe-update SKILL.md](../../../../../.agent/skills/cr-transcribe-update/SKILL.md) (§§2–3) to transcribe with `C:\Users\Luca\Desktop\transcript test\main.py --preset crypto_it_en` and import via `scripts/import_transcript.py` into `Assets/TRANSCRIPTION/CR LESSON <N> Transcripted.md`. Never overwrite an existing transcript without explicit authorization.
- **If `CR LESSON <N> Transcripted.md` already exists:** read it completely (remember ASR transcripts may have misrecognized math/names from Qwen3-ASR 1.7B, e.g., corrupted variable names, so never copy ASR errors blindly).

### Step 2 — Acquire and visually inspect matching 2026/27 slides
1. Check `Assets/SLIDES/crypto_lecture<NN>_2627*.pdf`. Download **only** the missing target lecture PDF(s) incrementally (never bulk-download future decks unless asked).
2. **Read every page visually** (`read_file` on the PDF or rendered PNG pages). Because Prof. Venturi's GoodNotes slides are handwritten, text extraction/OCR misses formulas and diagrams.
3. Reconcile sources by priority:
   - **Slides (`2026/27`)** = primary authority for formal definitions, theorem statements, exact game names (`Game^...`), parameters, diagrams, and order of topics.
   - **Transcript (`2026/27`)** = authority for verbal intuition, motivations, classroom Q&A, extra caveats, homework/exercise hints, and explicit statements on omitted proofs or exam difficulty.

### Step 3 — Update `crittografia unico.md` (Two Cases)

#### Case A — Retroactive transcript for a lecture already in verified Parts I–IV (e.g., `L1`, `L2`)
1. Read the existing section (`§1` for L1, `§2` for L2, etc.) and the matching transcript.
2. **Integrate only genuine missing value:** intuitive examples, verbal explanations clarifying dense steps, spoken proofs/sketches, student doubts/questions, and **any omitted-proof statements, homework, or exam advisories**.
3. Do not break existing notation, solved problems, or compact prose. Update the provenance line and exam tables at lines 1–69 (e.g., remove `L1, L2` from the *"no local transcript"* list).

#### Case B — New current-year lectures beyond the latest verified boundary (e.g., `L14, L15, L16, ...`)
1. Read:
   - Lines `1–70` of `crittografia unico.md` (provenance + Exam/Omitted-Proofs/Exercises/Advisories + TOC + Notation).
   - The end of the latest verified 2026/27 section (currently the end of Part IV / Lecture 13).
   - The corresponding topics inside **Part V (`[Provisional — Bianco 2025/26]`)**.
2. **Write the verified 2026/27 lecture(s)** right after the latest verified lecture (continuing Part IV if extending CRHs/symmetric end, or creating the next numbered Part—e.g. `# Part V — Number Theory & Public-Key Foundations (Lectures 14–...)`—and shifting the provisional Bianco remainder to the final `# Part VI — Post-Lecture-<K> Material [Provisional — Bianco 2025/26]`).
3. **Promote & de-duplicate Part V:** Remove or replace the now-verified topic block inside the `[Provisional — Bianco 2025/26]` tail so the same theorem/definition is never duplicated across verified and provisional sections. Keep only topics *not yet reached* in 2026/27 inside `[Provisional — Bianco 2025/26]`.
   - When promoting content from Bianco, **keep all corrections** already made there and adapt notation/definitions to match Venturi's 2026/27 slides.
   - If the transcript is garbled on a detail absent from slides, flag the uncertainty explicitly instead of guessing.
4. **Update top-of-file metadata & Exam Guide (`L1–L69`):**
   - Update verified lecture range (`Parts I–... (Lectures 1–<N>)`, verified slides/transcripts lists).
   - Add any newly skipped/sketched/deferred proofs to **Table A**, new exercises/homework to **List B**, and explicit professor exam/proof advice to **Section C**.
   - Update **Table of Contents** and **Unified Notation Quick Reference** if new primitives/symbols (`DL`, `CDH`, `DDH`, `RSA`, `\Sigma`-protocols, etc.) enter the verified scope.

---

## 4. Style, Formatting & Highlighting Rules (Strict)

Maintain the exact cleaned style of `crittografia unico.md` (`~297k` baseline, compact & high-signal for ChatGPT):
1. **Connected, dense, crystal-clear prose:** Explain definitions, assumptions, game steps, and reductions cleanly with zero filler transitions, zero ceremonial recaps, and zero meta-commentary comparing against old Bianco/Laurenti typos.
2. **Consistent 2026/27 notation:** Use Venturi's conventions (`\lambda`, `1^\lambda`, `U_n`, `\operatorname{negl}(\lambda)`, `\approx_c`, `\approx_s`, `\equiv`, `AUTH`, `Strong` vs. `Weak UF-CMA`).
3. **Highlight omitted proofs, homework, & exam cues prominently:** Use standard Markdown/GitHub blockquote headers (no Obsidian `[!...]` callouts):
   - `> ### ⚠️ [PROOF OMITTED / SCOPE — Lecture N]`
   - `> ### 🎯 [EXAM CALIBRATION / PROOF ADVICE — Lecture N]`
   - `> ### 📝 [ASSIGNED EXERCISE / HOMEWORK — Lecture N]`
4. **LaTeX & Markdown hygiene (must pass validator cleanly):**
   - Math delimiters: **ONLY** single-line `$...$` (never span a newline inside `$...$`) and `$$...$$`.
   - **Forbidden syntax:** `\(`, `\)`, `\[`, `\]`, `![[`, `[[`, `[!`, `\cmd` inside backticks, consecutive triple newlines `\n\n\n`, placeholder markers (`TODO`, `FIXME`), unbalanced `{}` / `\begin...\end` / `\left...\right`.

---

## 5. Post-Edit Sync, Validation & Records

1. **Validate `crittografia unico.md`:** Run from `ANNO1 M`:
   ```powershell
   python "..\..\..\..\.agent\skills\cr-transcribe-update\scripts\check_crittografia_unico.py" --lesson <N>
   ```
   Confirm `ALL CHECKS PASSED.` (ignoring only the pre-existing `CR INDICE.md` warnings on `CR LESSON 1..8.md` moved into `PRE SWERS/`, if still present) and zero unbalanced `$`/`$$` or `\n\n\n`.
2. **Sync the split files for ChatGPT:**
   Split directly from `crittografia unico.md` at the `# Part ... [Provisional — Bianco 2025/26]` heading so verified and provisional files never drift:
   - Keep `crittografia_L1_L13.md` updated for any `L1–L13` edits (or keep `crittografia_verified.md` / `crittografia_L14_plus.md` if verified lectures exceed ChatGPT's preferred single-file size around ~220k chars).
   - Regenerate `crittografia_post_L<K>.md` (or overwrite `crittografia_post_L13.md` / rename cleanly to match the new boundary `K`, removing stale split files only if authorized) containing strictly the remaining `[Provisional — Bianco 2025/26]` part. Verify even `$` / `$$` counts on every generated split file.
3. **Update `CR INDICE.md` & course memory (`AGENTS.md` compliance):**
   - Ensure `CR INDICE.md` lists the slide PDF + `CR LESSON <N> Transcripted.md` with date/provenance.
   - Add a concise factual bullet in [CRYPTOGRAPHY.md](../_STUD2/MEMORIES/CRYPTOGRAPHY.md) (`§11`) recording what lectures/files were imported/promoted into `crittografia unico.md`, **without** changing study-completion or understanding status.
   - Report clickable `file:///` links, lines/chars before & after, promoted Part V topics, omitted proofs/exam cues added, and any remaining audio/slide gaps.

---

## 6. Copy-Paste Prompts for Future Chats

### Option 1 — New chat **with** workspace access (Antigravity / Codex)
> Read `CRYPTOGRAPHY/CR_UPDATE_CONTEXT.md` (and `.agent/skills/cr-transcribe-update/SKILL.md` if audio needs transcribing).
> Integrate Lecture(s) `<N>` (e.g. `1, 2, 14, 15, 16`) into `CRYPTOGRAPHY/crittografia unico.md` using the local transcripts and official 2026/27 slide PDFs (download missing slide PDFs into `CRYPTOGRAPHY/Assets/SLIDES/` first and inspect every slide page visually). Promote any newly covered topics out of the provisional Bianco Part V, highlight any omitted proofs / exercises / exam advice, keep the split files in sync, run `check_crittografia_unico.py`, and report all updates and gaps.

### Option 2 — New external chat **without** workspace access (e.g. ChatGPT web)
> Attach `CRYPTOGRAPHY/CR_UPDATE_CONTEXT.md`, the slide PDF(s) for Lecture `<N>`, `Assets/TRANSCRIPTION/CR LESSON <N> Transcripted.md`, the top 70 lines of `crittografia unico.md`, and the matching `[Provisional]` section from `crittografia_post_L13.md`, then prompt:
> *"Following `CRYPTOGRAPHY/CR_UPDATE_CONTEXT.md`, reconcile the attached 2026/27 slides and ASR transcript for Lecture `<N>`. Produce: (1) a ready-to-paste Markdown + LaTeX section matching the style, notation, and `> ### ⚠️/🎯/📝` exam-cue callouts of `crittografia unico.md`; (2) the updated rows for the top Guide (Tables A/B/C and TOC); and (3) the exact subsection to delete/replace inside Part V so nothing is duplicated."*

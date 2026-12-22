# Cryptography — Context & Workflow for Integrating New Lectures into `crittografia unico.md`

> **Purpose:** Reusable self-contained instruction and context file. Reference or attach this file in **any new chat** (Antigravity, Codex, or external AI chats) whenever new Cryptography lecture audio recordings, transcripts, or slide decks arrive, to keep [crittografia unico.md](<crittografia unico.md>), its split files, and [CR INDICE.md](<CR INDICE.md>) consistently updated, audited, and validated.

---

## 1. Workspace Map & File Roles

All paths below are relative to the active Cryptography folder `C:\Users\samu1\Downloads\CRYPTOGRAPHY\`:

- **Master source of truth (AI study compendium for ChatGPT):** [crittografia unico.md](<crittografia unico.md>)
  - Contains: **Exam Scope / Omitted Proofs / Exercises / Professor Advice Guide (`L1–L20`)** + **Parts I–VI** (verified 2026/27 Lectures `1–20`) + **Part VII** (`[Provisional — Bianco 2025/26]`, remaining uncovered sections pending L21+).
  - *Distinct from the student's personal Obsidian synthesis* [CR UNICO.md](<CR UNICO.md>): never mix personal `CR UNICO.md` prose/SVG rules into `crittografia unico.md`, and never mark AI-integrated compendium sections as student mastery.
- **Split derivatives for ChatGPT context limits (kept synced bit-for-bit from `crittografia unico.md`):**
  - Verified `L1–L13` + full top Exam Guide: [crittografia_L1_L13.md](crittografia_L1_L13.md) *(~220k chars, right at ChatGPT's single-file sweet spot)*.
  - Verified `L14–L20` continuation: [crittografia_L14_L20.md](crittografia_L14_L20.md) *(extend to `L14_L21+` or split cleanly if it approaches ~220k chars)*.
  - Unverified provisional tail: [crittografia_post_L20.md](crittografia_post_L20.md) *(shrinks as verified lectures get promoted out of the final `[Provisional]` part; historical splits `crittografia_L14_L16.md`, `crittografia_post_L16.md`, `crittografia_post_L13.md` remain untouched unless removal is explicitly requested)*.
- **Course inputs & logs:**
  - Slides (2026/27): `Assets/SLIDES/crypto_lecture<NN>_2627*.pdf`
  - Transcripts: `Assets/TRANSCRIPTION/CR LESSON <N> Transcripted.md`
  - Course index: [CR INDICE.md](<CR INDICE.md>)
  - Study method: [Charter](Assets/Cryptography_Study_Method_Charter.md)

---

## 2. Baseline Status Snapshot *(Verified 2026-12-22)*

> **Important:** Always inspect `Assets/SLIDES/`, `Assets/TRANSCRIPTION/`, and lines `1–100` of [crittografia unico.md](<crittografia unico.md>) before editing; treat this snapshot only as the baseline prior to your run.

- **Last baseline integrated into `crittografia unico.md`:**
  - Slides reconciled: **L1–L9, L11–L20** (`L10` reconciled from transcript; `crypto_lecture10_2627.pdf` is now on disk if a retroactive visual slide check is ever requested).
  - Transcripts reconciled: **L1–L10, L12–L20** (all 19 transcripts audited for exam advice, exercises, omitted proofs, and reduction traps on 2026-12-22).
- **Known gaps / pending material on disk:**
  - **Lecture 11:** `crypto_lecture11_2627.pdf` (23 pp.) is integrated; recording folder reported empty (no local transcript).
  - **Lecture 21:** `Assets/SLIDES/crypto_lecture21_2627.pdf` (15 pp.) is already on disk, **awaiting transcript** (intentionally left pending; Part VII §5 preserves the provisional Bianco rewinding proof for Claim 2 of $\mathrm{SS}+\mathrm{HVZK} \implies$ Passive Security until L21 is integrated).
- **Official 2026/27 slide URLs (only download needed lectures incrementally):**
  - `https://raw.githubusercontent.com/dventuri83/dventuri83.github.io/master/assets/pdf/crypto_lecture<NN>_2627.pdf`
  - Fallback directory listing if filename differs: `https://api.github.com/repos/dventuri83/dventuri83.github.io/contents/assets/pdf`

---

## 3. Standard Update Workflow (Step by Step)

### Step 1 — Identify target lectures `<N>` and input state
Determine which lecture numbers `N` need integration:
- **If audio recordings are provided instead of `.md` transcripts:** transcribe into `Assets/TRANSCRIPTION/CR LESSON <N> Transcripted.md` without overwriting any existing transcript unless explicitly authorized.
- **If `CR LESSON <N> Transcripted.md` already exists:** read **100%** of the file (watch for truncation / `ByteOffset` when >46 KB!). Remember Qwen3-ASR 1.7B transcripts contain misrecognized math, variable names, and cryptographer names—never copy ASR errors blindly.

### Step 2 — Acquire and visually inspect matching 2026/27 slides
1. Check `Assets/SLIDES/crypto_lecture<NN>_2627*.pdf`. Download **only** missing target lecture PDFs incrementally.
2. **Read every slide page visually** (`read_file` on the PDF screenshots). Prof. Venturi's GoodNotes slides are handwritten, so raw OCR misses formulas, matrices, arrows, and diagrams.
3. Reconcile sources by priority:
   - **Slides (`2026/27`)** = primary authority for formal definitions, theorem statements, exact game names (`Game^...`), parameters, diagrams, and topic order (while still catching and noting live classroom typo corrections!).
   - **Transcript (`2026/27`)** = authority for verbal intuition, motivations, classroom Q&A, extra caveats, terminology synonyms (e.g., *"plain model"*, *"malleability"*), homework/exercise hints, and explicit remarks on omitted proofs, exam format, or difficulty.

### Step 3 — Mandatory Exam-Advice, Exercise & Trap Extraction Checklist
While reading each transcript, explicitly capture (for the top Exam Guide + inline callouts):
- **Omitted / sketched / deferred proofs** (`Table A` + `> ### ⚠️`): *"not going to prove"*, *"skip"*, *"beyond scope"*, *"left as exercise"*, *"next lecture"*.
- **Exercises & homework** (`List B` + `> ### 📝`): distinguish mandatory homework, optional/simple exercises, and worked in-class reductions; always include full clean solutions unless deferred.
- **Exam calibration, traps & terminology** (`Section C` + `> ### 🎯`): exam structure/logistics (e.g., OPIS), difficulty benchmarks, reduction pitfalls (e.g., why `sk` is required in HVZK, why `q` must be prime, why `x_i` is sampled before `y_i = f(x_i)` in FDH), and alternate exam terms (*"plain model"*, *"malleability"*, *"non-degenerate"*).

### Step 4 — Recommended Multi-Subagent Architecture (`Gemini Helium (Medium)`)
For batches of 2+ lectures, orchestrate read-only **`Gemini Helium (Medium)`** subagents in two phases:
1. **Parallel Extraction Phase:** 1 subagent per lecture reading every slide page visually + 100% of its transcript, returning a structured slide-by-slide map, full math/proofs, ASR fixes, omitted proofs, exercises, and exam traps.
2. **Independent Audit Phase (after drafting):** 1–2 auditor subagents cross-checking the edited sections of `crittografia unico.md` directly against the slide PDFs, transcripts, and the provisional tail to catch math/sign/bound bugs, stale internal cross-references (`Part VI` vs. `Part VII`, `§3.3` vs. `§3.4`), duplication across verified vs. provisional sections, or missed exam remarks.

### Step 5 — Update `crittografia unico.md` (Two Cases)

#### Case A — Retroactive transcript/slides for an already-verified lecture (e.g., `L10` slides or `L11` transcript if ever found)
1. Read the existing verified section and the new source.
2. **Integrate only genuine missing value:** verbal clarifications, spoken sketches, classroom Q&A, and any omitted-proof/exercise/exam remarks.
3. Update the top provenance line and Tables A/B/C without breaking existing notation or compact prose.

#### Case B — New current-year lectures beyond the latest verified boundary (e.g., `L21+`)
1. Read lines `1–100` of `crittografia unico.md`, the end of the latest verified section (currently end of Part VI / L20), and the matching topics inside the final `[Provisional — Bianco 2025/26]` part (currently Part VII).
2. **Write the verified 2026/27 lecture(s)** right after the latest verified lecture (extending Part VI or adding a new numbered Part, and shifting the provisional remainder to the final Part if needed—updating ALL internal cross-references to that Part!).
3. **Promote & de-duplicate the provisional tail:** Remove every now-verified theorem/definition from the `[Provisional — Bianco 2025/26]` tail so nothing is duplicated, while **preserving** any still-unreached sub-proofs (e.g., Bianco exercises, ICM/HMAC, RSA-OAEP, Ch. 8–9) until covered in 2026/27.
   - Keep all mathematical repairs already made in the provisional tail and adapt notation to match Venturi's 2026/27 slides.
   - If the transcript is garbled on a detail absent from slides, flag the uncertainty explicitly instead of guessing.
4. **Update top-of-file metadata & Exam Guide (`lines 1–100`):** verified lecture range, Tables A/B/C, Table of Contents, and Notation Quick Reference.

---

## 4. Style, Formatting & Highlighting Rules (Strict)

Maintain the cleaned, high-signal style of `crittografia unico.md` (compact & dense for ChatGPT):
1. **Connected, dense, crystal-clear prose:** Explain definitions, assumptions, game steps, and reductions cleanly with zero filler transitions, zero ceremonial recaps, and zero meta-commentary comparing against old Bianco/Laurenti typos.
2. **Consistent 2026/27 notation:** Use Venturi's conventions (`\lambda`, `1^\lambda`, `U_n`, `\operatorname{negl}(\lambda)`, `\approx_c`, `\approx_s`, `\equiv`, `AUTH`, `Strong` vs. `Weak UF-CMA`, `HPS`, `ROM`, `FDH`, `\Sigma`-protocols, `HVZK`, `SS`, `\Pi_{\mathrm{FS}}`).
3. **Highlight omitted proofs, homework, & exam cues prominently:** Use standard Markdown/GitHub blockquote headers (no Obsidian `[!...]` callouts):
   - `> ### ⚠️ [PROOF OMITTED / SCOPE — Lecture N]`
   - `> ### 🎯 [EXAM CALIBRATION / PROOF ADVICE — Lecture N]`
   - `> ### 📝 [ASSIGNED EXERCISE / HOMEWORK — Lecture N]` (or `[OPTIONAL EXERCISE — Lecture N]` when flagged optional)
4. **LaTeX & Markdown hygiene (must pass validator with 0 errors):**
   - Math delimiters: **ONLY** single-line `$...$` (never span a newline inside `$...$`) and `$$...$$`.
   - **Forbidden syntax:** `\(`, `\)`, `\[`, `\]`, `![[`, `[[`, `[!`, `\cmd` inside backticks, consecutive triple newlines `\n\n\n`, placeholder markers (`TODO`, `FIXME`), unbalanced `{}` / `\begin...\end` / `\left...\right`.

---

## 5. Post-Edit Sync, Validation & Records

1. **Sync the split files for ChatGPT directly from `crittografia unico.md`** (via a one-off Python script so master and splits never drift):
   - Regenerate `crittografia_L1_L13.md` (with the updated top `L1–<K>` Exam Scope Guide + Parts I–IV §§1–3).
   - Regenerate `crittografia_L14_L<K>.md` (Parts IV §4 through the latest verified Part; split further if it approaches ~220k chars).
   - Regenerate `crittografia_post_L<K>.md` containing strictly the remaining `[Provisional — Bianco 2025/26]` part.
   - Keep older historical splits untouched unless the user explicitly authorizes deleting them.
2. **Validate EVERY generated file (`crittografia unico.md` + all synced splits):** Run a Python validator checking:
   - Zero forbidden delimiters (`\(`, `\)`, `\[`, `\]`, `![[`, `[[`, `[!`), zero `\cmd` inside backticks, zero `\n\n\n`, zero `TODO`/`FIXME`;
   - Even `$$` total count and even single-line `$` count on every non-code/non-display-math line;
   - Balanced `{}` inside inline and display math, balanced `\begin{...}`/`\end{...}`, and balanced `\left`/`\right`.
   - Confirm `ALL CHECKS PASSED.` on every file.
3. **Update `CR INDICE.md` within authorized scope:**
   - Update top compendium/split links and append factual `## Materiale per lo studio — lezione <N>` blocks listing slide page count, transcript link, effective topics, and the reminder that importing/integrating material does not attest study mastery.
   - In the final handoff, report clickable `file:///` links, lines/chars before & after, promoted provisional topics, omitted proofs/exam cues added, audit findings fixed, and any remaining audio/slide gaps.

---

## 6. Copy-Paste Prompts for Future Chats

### Option 1 — New chat **with** workspace access (Antigravity / Codex)
> Read `C:\Users\samu1\Downloads\CRYPTOGRAPHY\CR_UPDATE_CONTEXT.md`.
> Integrate Lecture(s) `<N>` (e.g. `21, 22`) into `C:\Users\samu1\Downloads\CRYPTOGRAPHY\crittografia unico.md` using the local transcripts and official 2026/27 slide PDFs (inspecting every slide page visually and reading 100% of each transcript). Use parallel `Gemini Helium (Medium)` subagents for extraction and for a final independent audit against slides, transcripts, exam/exercise advice, and provisional de-duplication. Promote newly covered topics out of the provisional tail, keep the split files and `CR INDICE.md` in sync, run full LaTeX/Markdown validation across all files, and report all updates and remaining gaps.

### Option 2 — New external chat **without** workspace access (e.g. ChatGPT web)
> Attach `CR_UPDATE_CONTEXT.md`, the slide PDF(s) for Lecture `<N>`, `Assets/TRANSCRIPTION/CR LESSON <N> Transcripted.md`, the top 100 lines of `crittografia unico.md`, and the matching `[Provisional]` section from `crittografia_post_L20.md`, then prompt:
> *"Following `CR_UPDATE_CONTEXT.md`, reconcile the attached 2026/27 slides and ASR transcript for Lecture `<N>`. Produce: (1) a ready-to-paste Markdown + LaTeX section matching the style, notation, and `> ### ⚠️/🎯/📝` exam-cue callouts of `crittografia unico.md`; (2) the updated rows for the top Exam Guide (Tables A/B/C, TOC, Notation); and (3) the exact subsection to delete/replace inside the provisional tail so nothing is duplicated."*

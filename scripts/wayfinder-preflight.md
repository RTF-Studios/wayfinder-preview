# Wayfinder build gate — one submission contract

## Blocking teaching-before-testing curriculum checklist (Captain GO 2026-11-30)

This gate applies to **every new or rebuilt regular Tech, CS, and AAVTC Learning Guide** BEFORE assembling or approving the HTML, regardless of whether existing automated submission tests pass. It is a substantive **manual curriculum/content verification**, not a keyword test. Preserve existing published guides, student responses and identities unless separately authorized.

- [ ] **Group Read:** A distinct brief, student-leader-accessible read-aloud introduces today's topic, supported by accessible discussion prompts. The Group Read does **not** replace the independent LEARN section.
- [ ] **Independent LEARN / Textbook:** A separate clearly titled, substantive, independently usable study section teaches today's vocabulary, concepts, mechanisms, assessed tool skills and WHY, without requiring a live teacher, earlier lessons, or external links. Include concrete explained examples, authentic real-world contexts, and relevant historical development, varied applications and future implications. Depth must serve the day's objective, not become filler or the answer key.
- [ ] **Question-after-instruction:** The LEARN/Textbook instruction for each assessed concept or tool skill appears **before the question**. Nothing introduced only in later PERFORM steps can be assessed by an earlier question. For Q2 after PERFORM, the operation must be introduced in the prior LEARN and demonstrated/practiced before Q2.
- [ ] **Today's taught content is sufficient:** For every answer part, a student relying only on preceding content **in this day's guide** (not past lessons, an instructor or outside knowledge) can reason to an accurate answer. Other days may add context; no scored prerequisite may depend on them. Questions require application/reasoning rather than copying a provided answer. Visuals must unambiguously show the claimed relationships.
- [ ] **One-to-one evidence map:** In the Day Master Outline, map each registered question key and part (A/B/C etc.) to (1) exact assessed concept/operation, (2) relevant preceding independent LEARN explanation, (3) preceding illustrated example and tool practice where applicable, and (4) student-visible question location. Inspect the actual rendered HTML to prove sequence and adequate content. Missing or backwards coverage is **FAIL / HOLD**, even if HTML/JS/submission QA succeeds.

If the map fails, independently repair future teaching or UNUSED question drafts within approved scope before generating, publishing or releasing HTML. Do not silently revise previously used rubrics, student responses or grades. WF-01 owns the curriculum and mapping; WF-02 implements the two resources and order; WF-03 verifies teaching alignment before READY.

**Canonical reference:** `templates/wayfinder-master.html`; working test example `CS/2090106.html`.

Every submission (mastery, assessment section, Warm-Up, TEKS Temperature, Creative Studio) uses **exactly two buttons and one read-only purple preview**.

1. **Create My Response** assembles the current answer in that preview without copying.
2. **Copy & Submit My Answer** synchronously copies the reviewed answer with `document.execCommand('copy')` **before** opening the correctly keyed school Form.

No browser clipboard permission API, about:blank popup before copy, standalone Copy control, third Submit control, second preview, or manual-copy interface. Editing the answer disables Copy & Submit until Create My Response runs again. Copying is not submission: students paste and submit in the Form.


## Capture-first evidence (Captain GO 2026-11-11)

The canonical shared engine is `templates/wayfinder-master.html`, and all self-contained course HTML copies must embed the exact engine generated from it. Lesson code may vary ONLY by content/configuration (question markup, DayID/key, rubric and verified Form URL); never fork `assemble`, `copyText`, preview/edit/reset or submit logic.

Creating the response must succeed even with no selected radio, no selected checkbox, unchosen dropdown, empty explanation or unfilled blank. Serialize each such gap as a conspicuous `[Not answered: ...]` marker in the same read-only preview, preserving every completed part verbatim. Students may copy/submit any degree of completion. Editing requires Create again to ensure clipboard and preview match; only copy failure or missing/broken verified Form URL blocks navigation, never academic incompleteness. Submitted partial evidence is graded by its actual content and supports targeted recovery.

Regression testing MUST exercise entirely empty, partially completed and complete answer pieces (including blanks, selection + explanation combinations), inspect one preview, detect a stale edit, verify synchronous real clipboard paste and correct Form destination, and verify source/master engine parity in EVERY upcoming course HTML and corresponding JISD offline copy before READY. An unchanged legacy guide is not safe simply because the master was repaired. Preserve all student Show/Hide settings and prior evidence. Source syntax alone does not prove browser, clipboard or Collector behavior.

## Required automated verification

`node .github/submission-contract-qa.cjs --changed` (after installing Playwright/Chromium as the CI workflow does).

The fail-hard GitHub Action at `.github/workflows/wayfinder-qa.yml` runs on relevant changes in **Tech, CS, AAVTC, and the master**. It compares actual copied clipboard text (pasted into a separate field) to the purple preview in all four CS assessment sections and the two Xtra submissions, checks that copy precedes opening the Form, validates buttons and destinations, and checks future changed guides for regressions. The master QA workflow uses the same code. Older script entry points delegate to this one test; they must not be revived independently.

**Any failed/untested gate prevents the lesson being marked READY.** The green GitHub check is necessary but not proof of real school Form/Collector receipt, Chromebook offline compatibility or Skyward integration; those require their separate WF-03/WF-04 release checks. Never release through Show until all requirements pass and Captain authorizes release.

For each actual classroom guide, also check learning target and TEKS, rubric registration, complete answer assembly and keys, real Form/Collector receipts, imagery, responsive layout, and mode-appropriate activities. Do not treat the source-text scan alone as evidence of working submission.

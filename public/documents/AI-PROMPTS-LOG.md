# Actual AI prompts and assistance log

## Student prompt 1 — original assignment, 29 November 2026
The complete original request is preserved verbatim in AI-MASTER-PROMPT.md. It requested IndexLab, DB102 Topic #11, a working educational tool, source checks, tests, PDFs and a submission ZIP. Codex produced the V1 implementation and evidence. Baseline: 51 unit/integration tests and 10 browser tests passed.

## Student follow-up — continuation
Actual text: “continue”. This authorized continued work on the supplied assignment; it introduced no new technical claims.

## Student prompt 2 — V2 refinement, 29 November 2026
The complete request is preserved verbatim in AI-V2-REFINEMENT-PROMPT.md. It requested preservation of the validated engine and refinement of every educational surface: seven focused lesson activities, staged visualization, live comparison, diverse challenges, independent quiz, visual revision aids, academic transparency, updated PDFs, regression tests, and a freshly extracted and tested submission package. The request explicitly prohibited commits, pushes, public deployment and shared database changes.

## AI implementation decisions — not student-written prompts
- Preserved src/engine.ts byte-for-byte and the deterministic 30-product dataset. Presentation explanations were separated from engine logic.
- Replaced the shared full-Lab lesson pattern with seven small activities. Extracted reusable ordered groups, SQL, key parts and comparison chart components.
- Implemented separate lesson-check, hands-on challenge and quiz banks; challenge validation accepts all valid arrangements allowed by each task.
- Gated Visualizer results in the DOM, including status announcements, rather than only hiding them with CSS.
- Added exact configuration transfer, live comparison, submission confirmation, review flags, downloads and honest source-check cards.
- Used local Chromium printing, pdf-lib geometry/page checks and PDF.js/canvas rendering for document verification. These are tooling choices, not fabricated user prompts.
- Preserved source-based verification because no isolated MySQL 8.4 server was available; no shared database was accessed.

## What verification means here
Codex retrieved official MySQL sources and inspected the supplied course PDF during V1. The genuine checks and confirmations remain in verification/AI-verification-log.md. V2 retained those academic assumptions, reviewed wording, and added behavioral regression checks. Automated checks are listed in verification/TEST-RESULTS.md; source checking is not a database experiment.

No independent student review is claimed. STUDENT-VERIFICATION-CHECKLIST.md contains explicit unchecked actions for the student to perform. Test code, generated explanations and this log are AI-assisted output, not proof of independent authorship or real database execution. Student name and ID were not supplied.

## Student follow-up during V2 completion
Actual text: “continue”. The student asked Codex to resume the final validation and packaging workflow. No new academic claim or independent verification was supplied.

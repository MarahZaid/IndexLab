# IndexLab V2

**See how databases think.** DB102 Advanced Database, **Topic #11: Composite indexes and the leftmost-prefix rule**.

IndexLab is a frontend-only educational laboratory for students encountering composite indexes for the first time. It is suitable for a classroom demonstration and exam revision. It uses synthetic products and explicitly separates conventional lookup eligibility from actual MySQL optimizer decisions.

## Run the ready-built tool

Prerequisite: Node.js 22.20 or a compatible newer release. From this folder:

    npm run serve

Open http://127.0.0.1:4173. No npm installation is required for the included dist build and standard-library server. Keep the terminal open; Ctrl+C stops the server. The submission folder also includes Start-IndexLab.cmd for Windows. Do not double-click dist/index.html: file-URL execution is not the supported launch method.

## Develop and test

    npm ci
    npm run dev
    npm run typecheck
    npm run lint
    npm test
    npm run build
    npm run preview
    npm run test:e2e

Development uses http://127.0.0.1:5173; production preview/server uses http://127.0.0.1:4173. Browser tests use installed Google Chrome via Playwright (channel chrome). Install Chrome, or change the channel to your supported Playwright browser before running on another machine. No API keys or database are required. After dependency installation, app development/runtime and tests use local resources.

Exact package versions are in package-lock.json. Stack: React, strict TypeScript, Vite, Motion, Lucide, local Inter/JetBrains Mono fonts, semantic CSS tokens, SVG, Vitest, Testing Library, Playwright and axe-core.

## Learning objectives and features

- Read lexicographic composite-key order and identify conventional leftmost prefixes.
- Distinguish equality/range search bounds from filtering after gaps or ranges.
- Explain ordering eligibility, coverage, ICP and eligible skip-scan alternatives without predicting an optimizer choice.
- Compare index definitions for the same workload and explain maintenance trade-offs.
- Home interactive preview; seven lessons with experiments and checks; eight-step visualizer; live index/query builders; 13 presets; side-by-side comparison; 11 hands-on challenges with valid alternative arrangements; independent 15-question quiz with flags, submission confirmation, unanswered accounting and concept scores; visual printable/downloadable cheat sheet; source-check cards and document downloads.
- Keyboard reorder buttons alongside drag/drop; dark/light themes; reduced motion; live result announcements; saved progress and confirmed reset. Storage is browser-local and optional.

Estimated study time: 25–35 minutes for lessons and 15–20 minutes for practice/quiz; this is a planning estimate, not a measured completion statistic.

## Screenshots

![Home](verification/v2/screenshots/home-1440-dark.png)
![Playground](verification/v2/screenshots/playground-1440-dark.png)

More desktop/mobile, both-theme, results and comparison evidence is in verification/v2/screenshots/.

## Academic correctness and verification

Primary authority: [MySQL 8.4 Multiple-Column Indexes](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html), [Range Optimization](https://dev.mysql.com/doc/refman/8.4/en/range-optimization.html), and [ORDER BY Optimization](https://dev.mysql.com/doc/refman/8.4/en/order-by-optimization.html), plus four further official sections in docs/REFERENCES.md. The supplied Firas Shakaa Database Indexing course PDF was inspected; exact PDF-page/printed-slide distinctions are recorded.

verification/ contains setup.sql, test-cases.sql, expected-behavior.md, actual-results.md, AI-verification-log.md and reproducibility instructions. The separate SQL dataset has 100,000 synthetic records and six required cases. **Real MySQL 8.4 execution is pending**: only 8.0.43 was installed, no disposable 8.4 server was available, and no existing database was accessed. Source checks are completed. No experimental plans or timings are fabricated.

## Educational model boundaries

The pure src/engine.ts supports three selectable index columns; non-null, case-sensitive strings; ISO dates; numeric prices; AND comparisons (=, >, >=, <, <=); distinct ORDER BY parts; and a positive LIMIT. Index parts are ascending. A conventional single region extends through equalities and at most the first range-only part. Remaining conditions filter candidates. It does not simulate page traversal, I/O, real collations, NULL, joins, OR/IN, a SQL parser, skip-scan execution or the cost-based optimizer. SELECT * is not covered by the shown indexes because product_name is absent. IDs stabilize display ties, not a SQL ordering promise. LIMIT does not model early termination. Invalid inputs show an explanation instead of results.

## Static deployment / Vercel

The project is prepared but **not published**. When you authorize deployment, import this Source directory into Vercel with framework Vite, install npm ci, build npm run build and output dist. The included vercel.json declares those settings. Hash routes require no rewrite. All fonts/assets are local; the build has no service/API dependency. Do not upload the submission ZIP as a website; deploy dist or the source build.

## Project structure

- src/engine.ts — types, deterministic data, validation, predicates, ordering, prefix analysis, candidate selection, SQL generation.
- src/Lab.tsx, visuals.tsx, ui.tsx — separate Visualizer/Playground, ordered key groups, controls and model caveats.
- src/Lessons.tsx, lessonContent.ts, Challenges.tsx, practice.ts, Quiz.tsx, quizQuestions.ts — seven focused activities and three independent assessment formats.
- src/Pages.tsx, App.tsx, styles.css, v2.css — shell, identity, content and responsive themes.
- src/*.test.* and tests/ — unit/integration and end-to-end tests.
- verification/ — academic SQL, AI checks, source notes, test results, screenshots and PDF renders.
- docs/ — both full user prompts, actual follow-up log, independent student checklist, references, updated demo and 31 viva answers.
- scripts/serve.mjs — dependency-free local production server.
- scripts/make-pdfs.mjs — local Chromium PDF generation, page/dimension checks and raster rendering.
- dist/ — runnable production build.
- output/pdf/ — final PDF documents and editable generated HTML.

## Required academic deliverables

1. Working learning tool: this source, dist build, launcher and instructions.
2. output/pdf/One-Page-Guide.pdf: exactly one A4 page, seven concept sentences, instructions and outcomes.
3. output/pdf/References-and-Verification.pdf: three pages with actual sources, AI use and genuine verification cases.

The clean package is IndexLab-DB102-Topic11-Submission.zip. See STATUS.md and verification/TEST-RESULTS.md for the final executed audit. Student name and ID were not supplied; add them if your instructor requires identification. No public URL is invented. The course PDF itself is not redistributed in the ZIP; citation and verification notes are included.

PDF reproduction after npm ci:

    node scripts/make-pdfs.mjs

The local environment lacked Python/ReportLab/Poppler, so the PDFs use installed Chromium and are independently inspected with pdf-lib and PDF.js/canvas. All six output pages are rendered for visual inspection. No real-device or manual screen-reader audit is claimed.

## V2 workflow

Learn isolates one concept per activity. Visualizer reveals the prefix at step 3, region at 4, candidates at 5, filtering at 6, matches at 7 and the full explanation at 8. Playground updates immediately; Watch in Visualizer transfers the actual index, predicates, ORDER BY and LIMIT. Compare the Missing middle column scenario: A category/date/price has 6 candidates, B category/price/date has 3, and both have 3 matches. Counts are not execution times.

The extra output/pdf/Cheat-Sheet.pdf is a two-page revision aid. Downloadable documents are bundled under public/documents and copied into dist during build. After PDF or evidence edits, run node scripts/sync-documents.mjs and npm run build. Source checking does not claim independent student verification; use docs/STUDENT-VERIFICATION-CHECKLIST.md.


# IndexLab — Complete DB102 Educational Tool

## 1. Your Role and Mission

Act as a senior full-stack engineer, database specialist, educational experience designer, UI/UX designer, and quality assurance engineer.

Build a complete, production-quality interactive educational web application called **IndexLab**.

**Tagline:** See how databases think.

**Course:** DB102 — Advanced Database

**Assigned topic:** #11 — Composite indexes and the leftmost-prefix rule.

This is an individual university assignment. The application will be shared with other students as study material for their final exam.

The primary audience is university students learning composite indexes for the first time.

The application must make the concept significantly easier to understand than reading traditional lecture slides.

Do not build a generic dashboard, a collection of static explanation pages, or a superficial demonstration. Build a polished, genuinely interactive educational experience with technically accurate visual simulations.

Complete the entire assignment, including the application, documentation, verification evidence, PDF guide, and submission package.

---

## 2. Official Instructor Requirements — Mandatory

The instructor provided the following assignment requirements:

> Each student picks one concept from the topic list below and builds a learning tool that can be used to teach the topic to the students who know the topic for the first time.
>
> The tool can be a simulator, an interactive visualization, an animated walkthrough, a mind map, an infographic, a game, or any format that makes the concept easier to understand than reading the slides.
>
> This is an individual assignment. Consider your submissions will be shared with the class as study material for the final exam.
>
> Submit all three items here as one ZIP or as a link to a shared folder.
>
> 1. The learning tool. A file, a working link, or a recorded video if it cannot run in a browser.
> 2. A one-page guide (PDF). The topic and its number from the list, the concept in 5–8 sentences, how to use your tool, and what a learner should understand after using it.
> 3. A references and verification note. Sources you used (textbook chapter, MySQL manual, course slides, etc.), and, if you used AI, the prompts that mattered plus at least two places where you checked or corrected the AI's output.
>
> You may be asked to demo your tool for 3–5 minutes in the class and answer questions on the concept.

Treat these requirements as non-negotiable acceptance criteria.

Create an assignment requirements checklist at the beginning of development and verify every item before completion.

Do not change the assigned topic or broaden the application into an unrelated general database learning platform.

---

## 3. Technical Stack

Use:

- React.
- TypeScript with strict mode.
- Vite.
- Tailwind CSS or a well-organized CSS design system.
- Motion / Framer Motion for meaningful animations.
- Lucide React for consistent icons.
- SVG for interactive database visualizations.
- Vitest for unit and integration tests.
- Playwright for end-to-end and responsive browser testing.

Use current compatible package versions.

The application must be:

- Frontend-only.
- Fully functional without a backend.
- Deployable as a static website.
- Compatible with Vercel.
- Responsive across desktop, tablet, and mobile.
- Accessible using keyboard navigation.
- Functional without API keys.
- Functional without authentication.
- Capable of running locally without external services after dependencies are installed.

Use localStorage only where useful, such as theme preferences, learning progress, and quiz results.

Do not use Firebase, Supabase, authentication services, or paid APIs.

MySQL may be used separately for academic verification, but it must not be a runtime dependency of the application.

---

## 4. Development Workflow

Work through the following phases autonomously:

- Phase 0: Inspect environment and establish requirements.
- Phase 1: Research and establish academic correctness.
- Phase 2: Design architecture and visual design system.
- Phase 3: Build the learning and visualization experience.
- Phase 4: Build the interactive index playground.
- Phase 5: Build the challenges and assessment system.
- Phase 6: Complete responsive design, accessibility, and polish.
- Phase 7: Verify technical accuracy and execute tests.
- Phase 8: Generate academic documentation and PDFs.
- Phase 9: Prepare deployment and submission ZIP.
- Phase 10: Perform final acceptance audit.

Maintain a STATUS.md file containing completed phases, pending work, decisions, verification findings, and test results.

Do not stop for approval after each phase. Continue until all feasible requirements are completed.

Ask for human intervention only when genuinely blocked by missing permissions, unavailable source materials, credentials, or an irreversible operation.

Never create commits, push to GitHub, deploy publicly, or modify an existing shared database without explicit user approval.

---

## 5. Academic Research and Accuracy

Before implementing the simulation, establish a technically accurate model of composite B-tree indexes in MySQL/InnoDB.

Use the official MySQL 8.4 Reference Manual as a primary reference.

Start with:

- Multiple-Column Indexes:
  https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html

- How MySQL Uses Indexes:
  https://dev.mysql.com/doc/refman/8.4/en/mysql-indexes.html

- Range Optimization:
  https://dev.mysql.com/doc/refman/8.4/en/range-optimization.html

- ORDER BY Optimization:
  https://dev.mysql.com/doc/refman/8.4/en/order-by-optimization.html

- EXPLAIN Statement:
  https://dev.mysql.com/doc/refman/8.4/en/explain.html

- CREATE INDEX Statement:
  https://dev.mysql.com/doc/refman/8.4/en/create-index.html

Inspect any DB102 course slides provided in the project directory, particularly the Database Indexing chapter.

If the lecture slides are unavailable, explicitly document this limitation and use authoritative sources instead. Never invent slide numbers, textbook chapters, quotations, or citations.

Explain the following concepts:

1. What a database index is.
2. What a composite index is.
3. Why the column order matters.
4. Lexicographic ordering of composite keys.
5. Valid leftmost prefixes.
6. Using only the first indexed column.
7. Using the first two indexed columns.
8. Using all indexed columns.
9. Skipping the first indexed column.
10. Skipping a middle indexed column.
11. Equality predicates and range predicates.
12. Conditions after a range predicate.
13. Reordering index columns.
14. The difference between index column order and WHERE clause condition order.
15. Using a composite index to satisfy ORDER BY.
16. When a separate sorting operation may be required.
17. Choosing an appropriate composite index for a workload.
18. Basic storage and write-maintenance trade-offs of composite indexes.

### Mandatory Accuracy Rules

Never teach the misleading statement that an index becomes completely unusable whenever its first column is missing.

Distinguish between:

- Conventional leftmost-prefix lookup.
- Full index scan.
- Table scan.
- Residual filtering.
- Index Condition Pushdown.
- Eligible skip-scan optimization.
- Index ordering.
- Covering index access.

For an index defined as INDEX(A, B, C):

- A is a valid leftmost prefix.
- A, B is a valid leftmost prefix.
- A, B, C is a valid leftmost prefix.
- B alone is not a conventional leftmost prefix.
- B, C is not a conventional leftmost prefix.
- A and C can use A for conventional prefix lookup, while C may still be evaluated as an additional condition.
- The textual order of AND-connected predicates in the WHERE clause does not determine the index prefix.
- In the basic single-interval model, a range predicate generally ends further extension of that interval by subsequent key parts, but subsequent key parts can still have other uses.

Explain advanced exceptions separately rather than confusing beginners.

For ORDER BY, distinguish between whether an index can supply the requested order and whether the optimizer actually chooses that access path.

Do not imply that using an index is always faster.

Do not imply that MySQL filesort always writes to disk.

Never present simulated row counts, execution times, or I/O costs as real MySQL measurements.

Clearly label all educational models, assumptions, and simplifications.

---

## 6. Product Identity and Premium Visual Design

Create a unique, premium visual identity for IndexLab.

The design quality should be comparable to modern developer-focused products such as Linear, Vercel, and Stripe, without directly copying their interfaces.

### Brand

- Product name: IndexLab.
- Tagline: See how databases think.
- Topic badge: DB102 · Topic #11.
- Create an original SVG logo inspired by ordered database keys, index structures, and branching search paths.
- Create a matching favicon.

### Color System

Use a sophisticated technical visual palette.

Dark mode:

- Main background: #0B1020.
- Secondary background: #111827.
- Surface: #161E30.
- Primary accent: #818CF8.
- Secondary accent: #38BDF8.
- Success: #34D399.
- Warning: #FBBF24.
- Error: #FB7185.
- Primary text: #F1F5F9.
- Secondary text: #94A3B8.

Light mode:

- Main background: #F8FAFC.
- Surface: #FFFFFF.
- Primary accent: #4F46E5.
- Secondary accent: #0284C7.
- Primary text: #0F172A.
- Secondary text: #64748B.
- Border: #E2E8F0.

Adjust color combinations as necessary to satisfy accessible contrast requirements.

Use semantic CSS design tokens rather than scattering hardcoded colors throughout components.

### Typography

- Use a modern sans-serif font such as Inter or Manrope.
- Use a monospace font such as JetBrains Mono for SQL and index keys.
- Establish a clear typographic hierarchy.
- Use readable body text sizes.
- Avoid extremely small text.

### Visual Style

- Carefully designed layouts.
- Generous but purposeful spacing.
- Consistent border radii.
- Subtle shadows.
- High-quality cards and panels.
- Elegant interactive states.
- Tasteful gradients used sparingly.
- Clear data visualizations.
- Smooth transitions.
- Consistent iconography.
- Excellent dark and light themes.
- Carefully styled SQL code blocks.
- Meaningful empty states.
- Custom visual diagrams.

Do not create a generic purple gradient template.

Do not overuse glassmorphism, glowing borders, excessive gradients, or decorative animations.

Prioritize clarity and visual hierarchy.

The interactive educational content must be the visual centerpiece.

---

## 7. Application Structure

Build the following sections:

1. Home.
2. Learn.
3. Visualizer.
4. Playground.
5. Challenges.
6. Quiz.
7. Cheat Sheet.
8. References.

Use a consistent application shell with:

- Brand logo.
- Navigation.
- Learning progress indicator.
- Theme switcher.
- Mobile navigation.
- Reset progress option with confirmation.
- Accessible keyboard interactions.

The application must feel like one coherent learning product rather than unrelated pages.

All educational content should be written in clear, accessible English suitable for university students learning the concept for the first time.

Keep explanations concise, technically accurate, and beginner-friendly.

---

## 8. Home Page

Create a premium educational landing page.

The hero section must contain:

- IndexLab branding.
- Assigned topic number.
- Main title: Master Composite Indexes.
- A short explanation of the learning experience.
- A primary Start Learning button.
- A secondary Open Playground button.
- An animated interactive preview of composite index ordering.

Suggested hero explanation:

"Discover how databases organize multiple columns into a single index, why their order matters, and how the leftmost-prefix rule affects query performance."

Include:

- Learning objectives.
- A visual overview of the learning journey.
- Estimated learning duration, based on the actual implemented content.
- Progress indicators.
- Feature previews.
- A continue-learning action.

Avoid fabricated testimonials, user counts, performance benchmarks, or social proof.

---

## 9. Guided Learning Experience

Create a structured learning journey with the following lessons.

### Lesson 1 — Why Indexes Exist

Explain the difference between scanning records and accessing them through an ordered index.

Provide a small interactive comparison using the same dataset.

### Lesson 2 — From Single to Composite Indexes

Explain how multiple column values form one composite key.

Show examples:

- INDEX(category)
- INDEX(category, added_date)
- INDEX(category, added_date, price)

Allow the learner to switch between these indexes and observe the ordering.

### Lesson 3 — Order Matters

Show how lexicographic ordering works.

Allow the learner to reorder:

- category
- added_date
- price

Animate the dataset being reorganized according to the selected index order.

### Lesson 4 — The Leftmost-Prefix Rule

Use an interactive three-column index.

Let students select predicate combinations and observe which consecutive key parts can be used for conventional index lookup.

Highlight valid and invalid prefix combinations.

### Lesson 5 — Equality, Gaps, and Ranges

Demonstrate:

- Equality on the first key part.
- Equality on consecutive key parts.
- A missing middle key part.
- A range on the first key part.
- Equality followed by a range.
- Additional predicates after a range.

Distinguish search bounds from additional filtering.

### Lesson 6 — Composite Indexes and ORDER BY

Demonstrate:

- WHERE category = 'Books' ORDER BY added_date.
- ORDER BY category, added_date.
- ORDER BY added_date across multiple categories.
- Cases where filtering and sorting requirements differ.

Explain whether index ordering can satisfy the requested order, without guaranteeing an optimizer decision.

### Lesson 7 — Designing the Right Index

Give students workload-based examples and let them choose the most appropriate index.

Explain why adding more indexed columns is not always beneficial.

### Lesson Requirements

Each lesson must contain:

- A short learning objective.
- A simple explanation.
- A visual example.
- At least one meaningful interaction.
- A quick understanding check.
- Previous and Next navigation.
- Progress tracking.

Avoid long walls of text.

---

## 10. Interactive Visualizer — Core Feature

This is one of the most important parts of the project.

Create an animated composite index visualization using a deterministic, realistic marketplace products dataset.

### Dataset

Use synthetic product records with fields such as:

- id.
- product_name.
- category.
- added_date.
- price.

Include categories such as:

- Books.
- Electronics.
- Clothing.
- Home.
- Sports.

Ensure multiple products share categories, dates, and prices so that the effects of index ordering are meaningful.

Use approximately 24–36 records in the default interactive dataset.

Provide a smaller beginner dataset if useful.

Never use private or production data.

### Visualization Panels

Display:

1. Original table records.
2. Composite index key ordering.
3. The generated SQL query.
4. Highlighted usable prefix.
5. Candidate index entries.
6. Additional predicate filtering.
7. Final matching records.
8. Educational explanation.

Use a consistent legend.

For example:

- Indigo: key parts used to define the search.
- Cyan: examined candidate entries.
- Amber: additional filtering.
- Green: matching records.
- Muted gray: skipped entries.

Do not rely only on colors. Use labels, icons, outlines, or patterns.

### Animation Controls

Include:

- Run.
- Pause.
- Next Step.
- Previous Step.
- Replay.
- Reset.
- Adjustable animation speed.

A search walkthrough should demonstrate:

1. Read the selected index definition.
2. Analyze the query predicates.
3. Identify the usable conventional prefix.
4. Locate the relevant region of ordered keys.
5. Examine candidate entries.
6. Apply additional conditions.
7. Return matching records.
8. Explain the result.

Clearly describe the visualization as a simplified educational model rather than an exact reproduction of internal MySQL execution.

---

## 11. Index Playground — Main Interactive Laboratory

Build a functional index experimentation environment.

### Index Builder

Allow learners to:

- Select indexed columns.
- Reorder columns using drag and drop.
- Reorder columns using keyboard-accessible buttons.
- Remove columns.
- Restore the default index.
- Switch between predefined index configurations.

Generate the corresponding CREATE INDEX statement automatically.

Example:

CREATE INDEX idx_products ON products(category, added_date, price);

### Query Builder

Provide structured controls to select:

- Column.
- Comparison operator.
- Value.
- Multiple AND-connected conditions.
- ORDER BY columns.
- Ascending or descending direction.
- Optional LIMIT.

Support a carefully defined subset of SQL rather than pretending to support arbitrary SQL syntax.

Display the generated SQL live.

Do not provide an unrestricted SQL editor unless it can be implemented and validated safely and correctly.

### Analysis Panel

Display:

- Selected composite index.
- Conventional lookup prefix.
- Prefix length.
- Equality key parts.
- Range key part, if applicable.
- Additional filtering conditions.
- Whether the index order can satisfy the requested ordering under the model assumptions.
- Candidate entries.
- Matching rows.
- An accessible educational explanation.

Distinguish simulated access eligibility from actual MySQL optimizer choices.

### Required Presets

Using INDEX(category, added_date, price), provide at least the following examples:

1. WHERE category = 'Books'.
2. WHERE category = 'Books' AND added_date = a selected date.
3. WHERE category = 'Books' AND added_date = a selected date AND price = a selected value.
4. WHERE added_date = a selected date.
5. WHERE price = a selected value.
6. WHERE category = 'Books' AND price = a selected value.
7. WHERE category = 'Books' AND added_date >= a selected date.
8. WHERE category = 'Books' AND added_date >= a selected date AND price = a selected value.
9. WHERE price = a selected value AND category = 'Books'.
10. WHERE category = 'Books' ORDER BY added_date.
11. ORDER BY category, added_date.
12. ORDER BY added_date.
13. A comparison using INDEX(added_date, category, price).

Ensure all preset values actually exist in the demonstration dataset.

### Side-by-Side Comparison

Allow users to compare two index configurations against the same query.

Show:

- Index A.
- Index B.
- Usable conventional prefix.
- Simulated candidate entries.
- Additional filtering.
- Ordering compatibility.
- Matching records.
- Explanation of the trade-offs.

This comparison should update dynamically when the query or index order changes.

---

## 12. Simulation Engine

Implement the educational analysis in a separate, pure, testable TypeScript module.

Do not hardcode different textual outputs for every preset.

The engine should derive results from:

- Selected indexed columns.
- Actual dataset records.
- Query predicates.
- Sort specification.
- Limit.
- Explicit model assumptions.

Suggested internal modules:

- types.ts
- dataset.ts
- indexOrdering.ts
- predicateEvaluator.ts
- prefixAnalyzer.ts
- candidateSelection.ts
- orderingAnalyzer.ts
- queryBuilder.ts
- simulationEngine.ts
- explanationGenerator.ts

Use deterministic sorting and well-defined comparison behavior.

Make collation and data assumptions explicit.

For unsupported or more complex cases, return a clear unsupported or advanced-case explanation rather than an incorrect result.

The application must not claim to implement the entire MySQL optimizer.

Keep the engine independent of React components.

---

## 13. Challenges

Build a gamified practice section.

Include approximately 10–12 meaningful challenges with increasing difficulty.

Challenge types should include:

- Identify the valid prefix.
- Predict whether the first index column is missing.
- Choose the correct column ordering.
- Identify missing middle columns.
- Distinguish equality from range conditions.
- Predict additional filtering.
- Determine whether index ordering can satisfy ORDER BY.
- Compare two composite indexes.
- Design an index for a marketplace workload.

Students must be able to submit answers and receive immediate explanations.

Include:

- Difficulty levels.
- Progress tracking.
- Score.
- Optional hints.
- Retry functionality.
- Clear success and error feedback.
- Explanation of why the incorrect options are incorrect.

Do not introduce unnecessary competitive features or complex game mechanics.

The learning objectives must remain the priority.

---

## 14. Final Quiz

Create a final assessment with at least 15 high-quality multiple-choice questions.

Use English questions suitable for an Advanced Database final examination.

Include conceptual and scenario-based questions.

Questions should test understanding rather than memorization.

Cover:

- Leftmost prefixes.
- Composite key ordering.
- Missing first columns.
- Missing middle columns.
- Reordered WHERE conditions.
- Equality and range.
- Additional filtering.
- ORDER BY compatibility.
- Index design.
- Optimizer limitations.

Each question must have:

- One clearly correct answer under its stated assumptions.
- Plausible distractors.
- A detailed explanation.
- A corresponding learning objective.

Do not reveal the correct answer before the student submits it.

The results screen should show:

- Total score.
- Percentage.
- Correct and incorrect answers.
- Performance by concept.
- Recommended lessons for improvement.
- Review answers option.
- Retake quiz option.

Avoid ambiguous questions that depend on unspecified optimizer decisions.

---

## 15. Cheat Sheet

Build a visually polished, printable study summary.

Include:

- Composite index definition.
- Leftmost-prefix rule.
- Lexicographic ordering.
- Valid prefix examples.
- Equality and range behavior.
- Missing-column cases.
- ORDER BY examples.
- Common misconceptions.
- Index design guidance.
- MySQL optimizer caveats.

Include a compact example matrix for INDEX(A, B, C).

Explicitly distinguish:

- Conventional lookup prefix.
- Additional filtering.
- Possible alternative optimizer strategies.

Make the page useful as final exam revision material.

Provide a printer-friendly layout.

---

## 16. References Page

Create an academic references page.

Include only sources actually consulted.

For every source, include:

- Title.
- Organization or author.
- Relevant section.
- URL, if available.
- Access date.
- What the source was used to verify.

Link relevant explanations to references where appropriate.

If course materials are supplied, identify them accurately.

Do not claim to have accessed sources that could not be retrieved.

Separate authoritative references from AI assistance.

---

## 17. Accessibility and User Experience

Implement:

- Semantic HTML.
- Accessible forms.
- Descriptive button labels.
- Keyboard navigation.
- Visible focus indicators.
- Accessible drag-and-drop alternatives.
- Appropriate ARIA attributes.
- Screen-reader-friendly result announcements.
- Reduced-motion support.
- Responsive typography.
- Adequate contrast.
- Non-color-based visualization cues.

Test the application at approximately:

- 360px mobile.
- 390px mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.
- 1920px desktop.

Ensure:

- No broken layouts.
- No accidental horizontal page scrolling.
- No clipped SQL blocks.
- No inaccessible buttons.
- No overlapping navigation.
- No unusable visualization controls.

On mobile, transform complex desktop layouts into readable stacked panels.

---

## 18. Real MySQL Verification

Academic correctness is a mandatory requirement.

Create a separate verification workspace:

verification/

Include:

- setup.sql.
- test-cases.sql.
- expected-behavior.md.
- actual-results.md.
- AI-verification-log.md.
- README.md.

Use an isolated synthetic database or temporary test environment.

Do not modify any existing Matjari, course, shared, or production database.

If MySQL 8.4 is available and an isolated test environment is authorized, execute real verification experiments.

Otherwise:

- Provide reproducible SQL scripts.
- Perform source-based verification against the official documentation.
- Clearly mark database execution as pending.
- Never fabricate EXPLAIN output.

The verification dataset should be sufficiently large and varied for meaningful optimizer experiments.

Use:

- SELECT VERSION().
- SHOW INDEX.
- ANALYZE TABLE.
- EXPLAIN FORMAT=JSON.
- EXPLAIN FORMAT=TREE where supported.
- EXPLAIN ANALYZE where safe and appropriate.

Record actual results and commands.

### Verification Cases

At minimum, verify the following:

**Case 1: Missing first indexed column**

Check whether a query filtering only added_date can perform a conventional leftmost-prefix lookup using INDEX(category, added_date, price).

Investigate the difference between a conventional lookup, full index scan, table scan, and eligible skip scan.

**Case 2: Missing middle indexed column**

Check a query filtering category and price while skipping added_date.

Verify the usable conventional search prefix and treatment of the additional price condition.

**Case 3: WHERE predicate order**

Compare equivalent queries with AND-connected predicates written in different textual orders.

Verify that predicate writing order does not redefine composite index order.

**Case 4: ORDER BY behavior**

Check WHERE category = 'Books' ORDER BY added_date.

Compare against ORDER BY added_date across multiple categories.

Explain index ordering eligibility and actual optimizer selection.

**Case 5: Equality followed by range**

Check category equality, added_date range, and an additional price predicate.

Distinguish range bounds from other filtering opportunities.

**Case 6: Reordered index columns**

Compare indexes with category first and added_date first.

Explain how the supported lookup prefixes change.

If actual results differ from initial expectations, investigate the reason and update the educational application where necessary.

Never modify the recorded evidence to make it match a preconceived explanation.

---

## 19. AI Transparency and Verification Note

The instructor explicitly requires documentation of AI usage.

Create a real AI usage and verification record throughout development.

Save this master prompt in:

docs/AI-MASTER-PROMPT.md

Record consequential follow-up prompts actually supplied during development in:

docs/AI-PROMPTS-LOG.md

Include:

- What each prompt requested.
- What output was produced.
- Which parts required verification.
- Sources used to check the output.
- Any actual corrections made.

The final References and Verification Note must include at least two genuine verification events.

For each event, document:

1. Original AI-generated claim or implementation.
2. Why the claim needed verification.
3. Exact authoritative source or executed experiment.
4. Actual verification result.
5. Whether the output was confirmed or corrected.
6. Final wording or code behavior.
7. Evidence location.

Do not invent mistakes simply to satisfy the instructor's requirement.

A genuine documented check that confirms an AI-generated claim is acceptable.

Do not invent prompts that the student never supplied.

Clearly distinguish this master prompt, subsequent student prompts, and automated implementation decisions.

---

## 20. Mandatory One-Page PDF Guide

Create a professional PDF named:

One-Page-Guide.pdf

This document must contain exactly one A4 page.

It must include:

### Title

IndexLab — Composite indexes and the leftmost-prefix rule

DB102 · Topic #11

### Concept Explanation

Explain the assigned concept in exactly 5–8 complete sentences.

Aim for seven clear sentences.

Explain:

- Composite indexes.
- Column ordering.
- Leftmost prefixes.
- Missing columns.
- Equality and range behavior.
- Ordering opportunities.
- Important optimizer limitations.

### How to Use the Tool

Provide short numbered instructions explaining how a learner should:

1. Open the application.
2. Follow the guided lessons.
3. Select an index in the playground.
4. Configure and run a query.
5. Observe the visualization.
6. Complete practice and the quiz.

### Learning Outcomes

Explain what learners should understand after using the tool.

### Tool Access

Include local usage information and the actual public link only if a verified deployment exists.

Do not insert a fake URL.

Include the student's actual name and ID only if provided. Otherwise, keep these fields optional or clearly marked for the student to complete.

### PDF Quality Requirements

- Professional academic appearance.
- Clear headings.
- Consistent typography.
- Readable font sizes.
- Appropriate margins.
- No clipped text.
- No unnecessary decorative elements.
- Visually consistent with IndexLab.
- Exactly one page.

Generate the PDF using a reliable local document generation workflow.

Verify the page count programmatically and visually inspect the output.

---

## 21. References and Verification PDF

Create:

References-and-Verification.pdf

This is separate from the mandatory one-page guide.

Include:

1. Project identification.
2. Authoritative academic sources used.
3. Course materials used, if available.
4. AI usage disclosure.
5. Important prompts actually used, including the master prompt.
6. At least two genuine documented verification cases.
7. MySQL experimental evidence, if executed.
8. Source-based verification evidence.
9. Corrections or confirmed claims.
10. Known limitations.
11. Reproducibility instructions.

The document may reference supporting files containing the full prompts and raw experimental output.

Do not impose the one-page limit on this document.

Make it professional and suitable for academic submission.

---

## 22. Demo Preparation

Create:

docs/DEMO-GUIDE.md

Prepare a concise demonstration lasting 3–5 minutes.

Suggested sequence:

**0:00–0:30 — Introduction**

Introduce the assigned topic and educational problem.

**0:30–1:15 — Composite index ordering**

Demonstrate why column order matters.

**1:15–2:15 — Leftmost-prefix rule**

Compare a valid prefix with a missing first or middle column.

**2:15–3:00 — Playground**

Compare two index configurations using the same query.

**3:00–3:40 — ORDER BY**

Show how equality on the leading column can enable index ordering.

**3:40–4:15 — Challenges**

Demonstrate an interactive learning check.

**4:15–4:45 — Verification and conclusion**

Explain how academic claims were checked.

Adjust timing based on the actual application.

Also create:

docs/VIVA-QUESTIONS.md

Include at least 20 likely instructor questions and technically accurate concise answers.

Focus on conceptual understanding, implementation decisions, limitations, and verification.

Provide a simple English speaking script and optional Arabic study explanations for the student.

---

## 23. Testing Requirements

Create comprehensive automated tests.

### Unit Tests

Test:

- Lexicographic index ordering.
- Single-column prefix.
- Two-column prefix.
- Full composite prefix.
- Missing first column.
- Missing middle column.
- Reordered WHERE predicates.
- Equality conditions.
- Range conditions.
- Additional filtering after a range.
- Duplicate values.
- Empty result sets.
- Multiple conditions.
- Sorting compatibility.
- Ascending and descending ordering.
- LIMIT behavior.
- Index comparison.
- Invalid inputs.
- Unsupported query cases.

### Integration Tests

Test:

- Index builder and query builder interaction.
- Visualizer state transitions.
- Simulation results.
- Preset scenarios.
- Quiz scoring.
- Challenge feedback.
- Progress persistence.
- Theme persistence.
- Reset functionality.

### Browser Tests

Test all important user journeys.

Verify:

- Landing page.
- Navigation.
- Learning flow.
- Playground.
- Visualization controls.
- Challenge submission.
- Quiz completion.
- Cheat sheet.
- References.
- Mobile navigation.
- Dark mode.
- Light mode.
- Keyboard interactions.
- Reduced-motion behavior.

Run:

- TypeScript checks.
- ESLint.
- Unit tests.
- Integration tests.
- Production build.
- Playwright tests.

Do not report a test as passed unless it was actually executed successfully.

Document skipped or blocked tests.

---

## 24. Final Visual Quality Audit

Before declaring completion, inspect the running application using browser screenshots.

Capture representative screenshots of:

- Home page.
- Learn page.
- Visualizer.
- Playground.
- Index comparison.
- Challenge page.
- Quiz.
- Results.
- Cheat Sheet.

Inspect both themes and representative mobile layouts.

Fix:

- Alignment issues.
- Inconsistent spacing.
- Poor visual hierarchy.
- Excessive empty space.
- Low contrast.
- Overlapping labels.
- Broken animations.
- Generic placeholder components.
- Unstyled controls.
- Inconsistent iconography.
- Responsive issues.

Do not settle for the first functional implementation.

Perform a final refinement pass focused on professional visual quality and educational usability.

---

## 25. Documentation

Create a complete root README.md containing:

- Project overview.
- Assigned topic and number.
- Learning objectives.
- Features.
- Screenshots.
- Technology stack.
- Installation instructions.
- Local development instructions.
- Production build instructions.
- Deployment instructions.
- Testing instructions.
- Verification instructions.
- Educational simulation limitations.
- Project structure.
- References.
- Academic assignment deliverables.

Provide commands appropriate to the actual environment.

Typical commands:

npm install

npm run dev

npm run build

npm run preview

npm run test

npm run lint

Ensure every documented command is supported by the implemented project.

Do not expose passwords, personal credentials, database connection strings, or secrets.

---

## 26. Submission Package

Prepare a clean submission folder.

Suggested structure:

IndexLab-Submission/
  01-Learning-Tool/
    Source code
    Runnable production build
    README.md
  02-One-Page-Guide.pdf
  03-References-and-Verification.pdf
  Supporting-Evidence/
    Verification SQL
    Actual verification results
    AI-MASTER-PROMPT.md
    AI-PROMPTS-LOG.md
    AI-verification-log.md
  START-HERE.md

Provide an easy way to run the learning tool locally without exposing a student to unnecessary development setup.

For example, supply a self-contained production HTML artifact if technically reliable, or provide a bundled static build with a simple local server launcher.

Validate whichever option is implemented.

Do not claim that double-clicking index.html works unless it has been tested.

Do not include:

- node_modules.
- .git.
- Secrets.
- Temporary development files.
- Large unnecessary caches.
- Personal data.
- Broken links.
- Unnecessary debug logs.

Generate:

IndexLab-DB102-Topic11-Submission.zip

Extract the generated ZIP into a clean temporary directory and verify that all three mandatory deliverables are present and usable.

Prepare Vercel configuration if needed, but do not publish without authorization.

---

## 27. Definition of Done

The assignment is complete only when:

- The assigned topic is correctly identified as #11.
- Beginners can understand the concept through the guided learning experience.
- The interactive visualization actually works.
- The index builder actually changes index ordering.
- Query controls actually affect simulation results.
- Prefix analysis is technically accurate.
- Advanced exceptions are handled or clearly disclosed.
- Comparison mode is functional.
- Challenges provide meaningful feedback.
- Quiz results and explanations are correct.
- Both themes are polished.
- Desktop and mobile layouts are usable.
- Accessibility checks are completed.
- Production build succeeds.
- Automated test results are documented.
- The one-page PDF contains all required information.
- The PDF is exactly one page.
- The references and verification document includes real sources.
- At least two genuine AI-output verification events are documented.
- Relevant prompts are preserved.
- The demo guide is ready.
- Instructor questions are prepared.
- Submission ZIP is generated and validated.
- Remaining limitations are clearly disclosed.

No placeholder pages, fake metrics, fake verification evidence, invented citations, fake deployment links, or incomplete buttons.

---

## 28. Final Response Format

After implementation, provide a comprehensive completion report containing:

1. Overall project status.
2. Completed phases.
3. Implemented features.
4. Academic concepts covered.
5. Technical verification results.
6. AI verification cases.
7. Automated test results.
8. Build results.
9. Responsive and visual audit results.
10. Exact PDF file paths.
11. Submission ZIP file path.
12. Commands to run the application.
13. Deployment instructions.
14. Known limitations and unresolved blockers.
15. Any remaining student-specific fields that must be completed.
16. Instructor requirements compliance checklist.

Do not declare the assignment fully complete if a mandatory deliverable remains missing.

Be transparent about any operation you could not execute.

---

## Final Instruction

Start now.

Inspect the current workspace, establish the implementation plan, research the academic concept, and proceed through every phase.

Build the complete IndexLab educational experience with exceptional visual quality, technically accurate explanations, meaningful interactivity, comprehensive verification, and all required academic deliverables.

Work autonomously until the project is finished or a genuine blocker requires student intervention.

Do not stop after generating a plan or a basic scaffold.

The final result must be suitable for university submission, classroom demonstration, and final exam revision.

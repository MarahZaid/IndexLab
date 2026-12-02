# IndexLab V2 — Complete Educational Experience and Premium UI/UX Refinement

## 1. Mission

Continue working on the existing IndexLab project in D:\IndexLab.

The first version has been implemented, tested, and packaged. The student and ChatGPT have conducted a page-by-page review of the existing application and both academic PDF documents.

Your mission is to transform the existing implementation into an exceptional, polished, beginner-friendly interactive educational product.

Do NOT rebuild the project from scratch.

Preserve the existing working simulation engine, academic correctness, dataset, useful components, visual identity, functionality, verification evidence, and regression tests.

Implement all improvements below in one continuous development workflow.

## 2. Assignment Requirements

This remains an individual DB102 assignment.

Assigned topic:

**Topic #11 — Composite indexes and the leftmost-prefix rule**

The instructor requires:

- A learning tool suitable for students encountering the concept for the first time.
- A tool that makes the concept easier to understand than reading lecture slides.
- A working learning tool.
- Exactly one PDF page containing the topic number, topic name, a 5–8 sentence concept explanation, usage instructions, and learning outcomes.
- A references and verification note containing actual sources, consequential AI prompts, and at least two genuine checks or corrections of AI output.
- One ZIP or shared folder containing the three mandatory deliverables.
- Readiness for a 3–5 minute classroom demonstration.

All improvements must support these requirements.

Do not expand into unrelated database topics.

## 3. Existing Baseline

The previous completion report states:

- Eight application sections.
- Seven interactive lessons.
- Eight-step visualizer.
- Thirteen presets.
- Index comparison.
- Eleven challenges.
- Fifteen quiz questions.
- Dark and light themes.
- Progress persistence.
- Fifty-one passing unit/integration tests.
- Ten passing Playwright tests.
- One-page A4 guide with seven concept sentences.
- Three-page references and verification PDF.
- Three documented AI-output verification cases.

Inspect and reproduce the existing baseline before modifying the application.

Treat previously reported test results as historical, not as proof that the current workspace passes.

## 4. Main Problems Identified During Review

P0 — Educational experience:

1. Learn, Visualizer, and Playground reuse nearly identical interfaces.
2. The first lesson introduces too many controls and technical concepts before the learner understands indexing.
3. The Visualizer places configuration before the visualization.
4. Simulation results are visible before the corresponding animation steps.
5. Challenges are mostly traditional multiple-choice questions.
6. Challenges and Quiz contain duplicated questions.
7. The experience feels more like a database dashboard than an interactive learning product.

P1 — Visual and usability issues:

1. Excessive vertical scrolling.
2. Overly large hero sections.
3. Dense index-entry tables.
4. Insufficient spacing between table headers and rows.
5. Important legends appear below long tables.
6. Too much unused space around configuration panels.
7. Weak differentiation between interactive learning sections.
8. Insufficient visual explanation of ordered key groups.

P2 — Documentation and finishing:

1. Improve Cheat Sheet visuals.
2. Improve References presentation.
3. Provide access to academic documents.
4. Update both PDFs.
5. Update AI prompt and verification records.
6. Regenerate and validate the submission package.

## 5. Non-Negotiable Product Direction

Give each section a distinct purpose:

- Home: Introduce me.
- Learn: Teach me.
- Visualizer: Show me.
- Playground: Let me experiment.
- Challenges: Let me practice.
- Quiz: Test my knowledge.
- Cheat Sheet: Help me revise.
- References: Show me the evidence.

Sharing the same engine and low-level components is encouraged.

Sharing the same entire page layout and interaction experience across these sections is not acceptable.

Prioritize educational clarity over unnecessary feature count.

## 6. Preserve and Refine the Visual Identity

Preserve:

- IndexLab branding.
- Existing original logo.
- Indigo accent.
- Navy dark theme.
- Clean light theme.
- Existing typography direction.
- Consistent iconography.

The current dark mode is particularly successful. Preserve its overall appearance.

Improve:

- Information hierarchy.
- Spacing.
- Semantic colors.
- Component states.
- Table readability.
- SQL syntax highlighting.
- Interactive motion.
- Responsive layouts.

Use restrained, premium visual effects.

Avoid excessive gradients, generic dashboard templates, unnecessary glass effects, and decorative animations without educational purpose.

Use semantic design tokens in both themes.

Check text and non-text contrast, including visualization states.

Use meaningful labels and icons in addition to colors.

## 7. Home Page Refinement

Preserve the existing hero concept but improve its proportions.

### Hero

- Reduce oversized heading and vertical spacing moderately.
- Keep the main title visually strong.
- Allow some of the learning journey to become visible earlier on typical laptop screens.
- Preserve Start Learning / Continue Learning and Open Playground.
- Verify that Continue Learning resumes the appropriate lesson.

### Live Index Explorer

Improve the existing interactive preview.

Display the actual query driving the highlighting.

For the current example, verify whether it is:

SELECT * FROM products
WHERE category = 'Books'
AND price = 20;

Do not hardcode this text if the actual preview uses a different query.

Display the active index definition:

- INDEX(category, added_date, price)
- INDEX(added_date, category, price)

Update it when the learner switches ordering.

Add a visible legend above the visualization:

- Search region.
- Candidate.
- Additional filter / rejected candidate.
- Matching record.
- Skipped entry.

Clearly distinguish these states using color and non-color cues.

Improve table header spacing and row readability.

Show fewer entries by default if appropriate, with an accurate indication of hidden entries.

Never reorder or omit entries in a misleading way.

Add a compact animated grouping representation if it improves comprehension.

Display dynamically calculated candidate and matching counts for both index orders.

Explain why changing the index order affects the conventional search region.

Clearly label the counts as educational simulation results.

### Learning Journey

Make the Learn, Experiment, and Apply cards genuinely clickable.

Add appropriate hover, focus, and navigation states.

Review the estimated learning duration based on the revised lesson content.

## 8. Learn Page — Major Redesign

This is the highest-priority educational improvement.

The instructor's primary requirement is that the tool teach students encountering the concept for the first time.

Remove the full generic Playground interface from the default lesson experience.

Do not delete the engine or its reusable components.

Build seven focused, purpose-designed mini learning experiences.

Each lesson must follow a consistent educational structure:

1. Learning objective.
2. Beginner-friendly explanation.
3. Concrete example.
4. Focused interactive demonstration.
5. Guided observation or question.
6. Key Takeaway.
7. Knowledge check.
8. Previous / Next lesson navigation.

Use progressive disclosure.

Avoid introducing ORDER BY, LIMIT, residual filtering, and advanced optimizer terminology before those concepts are taught.

Provide optional deeper explanations without overwhelming beginners.

### Lesson 1 — Why Indexes Exist

Introduce the concept using an intuitive analogy, such as finding a topic through a book index.

Then demonstrate Table Scan versus Index Lookup.

Create a dedicated animated comparison:

- Same 30-record synthetic dataset.
- Same Books query.
- Table scan visits the records.
- Conventional lookup narrows the candidate region to the six Books entries.
- Both produce six matching records.

Allow learners to switch between approaches or compare them side by side.

Explain that fewer candidates do not guarantee an exact real-world speedup.

Do not display the full composite query builder in the default lesson.

### Lesson 2 — From Single to Composite

Explain the difference between one indexed column and multiple indexed columns.

Allow switching between:

- INDEX(category)
- INDEX(category, added_date)
- INDEX(category, added_date, price)

Animate the ordered entries and groups.

Explain how additional key parts organize entries within equal preceding key values.

### Lesson 3 — Order Matters

Create an interactive column-ordering activity.

Allow learners to reorder category, added_date, and price.

Animate regrouping of the actual dataset.

Highlight the first, second, and third ordering levels.

Explain lexicographic ordering in accessible language.

### Lesson 4 — The Leftmost-Prefix Rule

Create a visual prefix builder.

Allow learners to select equality predicates for indexed columns.

Show the consecutive leading prefix.

Clearly distinguish:

- Search-bound key parts.
- Missing predicates.
- Additional filtering conditions.

Cover valid prefixes, missing first columns, and missing middle columns.

Teach the conventional rule first, then provide an optional advanced note.

### Lesson 5 — Equality, Gaps, and Ranges

Create a focused interactive demonstration of:

- Consecutive equality predicates.
- A missing middle key.
- Equality followed by a range.
- Additional predicates after a range.

Visualize the selected candidate region and additional filtering.

Use the explicitly stated basic single-interval model.

Do not imply that later conditions become useless.

### Lesson 6 — Indexes and ORDER BY

Create a visual sorting demonstration.

Show:

- Records grouped by category and ordered by date within each group.
- Global date order across categories.
- Category equality followed by ORDER BY added_date.
- Cases where separate sorting may be necessary.

Allow learners to toggle the leading category filter and observe the difference.

Distinguish ordering eligibility from actual optimizer choice.

### Lesson 7 — Designing the Right Index

Present realistic marketplace workloads.

Allow learners to choose or arrange an index for a stated workload.

Compare the consequences of different choices.

Teach trade-offs involving lookup prefixes, ordering, storage, and maintenance.

Avoid presenting one index as universally optimal.

### Lesson Navigation

Replace the existing wrapping seven-button arrangement with a balanced, responsive learning stepper or another clearly organized lesson navigator.

Display:

- Lesson number.
- Short lesson title.
- Current lesson.
- Completed lessons.
- Overall progress.

Avoid the current layout where six buttons fit on the first row and the seventh appears alone.

### Lesson Layout

Reduce unnecessary scrolling.

Use compact diagrams, small focused datasets or grouped views where appropriate, and expandable details.

Always preserve the ability to inspect the full dataset when relevant.

Add a clear Key Takeaway before each knowledge check.

Provide an optional Open in Playground action for students wanting advanced experimentation.

Ensure every knowledge check tests the corresponding lesson objective.

## 9. Visualizer — Major Redesign

The visualizer should primarily be a guided animated walkthrough, not another query-builder page.

### Layout

Place the following near the top:

1. Scenario selector.
2. Current index and SQL query.
3. Walkthrough controls.
4. Main animated visualization.
5. Step-specific explanation and live analysis.

Move advanced index/query configuration into an expandable panel or secondary workspace.

Provide a link to the Playground for unrestricted experimentation.

### Visualization

Improve the existing ordered-entry representation.

Use:

- Clearly grouped composite key entries.
- Leading-key group boundaries.
- Visual search-region indicators.
- Candidate highlighting.
- Additional filtering states.
- Matching record indicators.
- Optional compact/full dataset views.

Group entries according to their actual index order.

Do not represent logical groups as physical InnoDB pages.

Do not build or claim to reproduce a physical B+ tree unless explicitly implementing a correct educational model.

The existing application is a logical simulation of composite index lookup behavior.

### Eight-Step Walkthrough

Inspect the actual current eight steps and improve them to provide this educational progression:

1. Read the index.
2. Analyze the query.
3. Identify the usable prefix.
4. Locate the search region.
5. Examine candidates.
6. Apply additional filters.
7. Return matching records.
8. Explain the result.

Use meaningful step names instead of numbers alone.

Keep Run, Pause, Previous, Next, Replay, Reset, and Speed controls.

Keep playback controls accessible while viewing the animation.

### Progressive Result Disclosure

Fix the issue where Prefix length, Candidates, Matches, and final explanations appear during Step 1.

Only reveal information when the relevant step has been reached.

For example:

- Step 1: index definition.
- Step 2: query predicates.
- Step 3: usable prefix.
- Step 4: search region.
- Step 5: candidate count.
- Step 6: additional filtering.
- Step 7: matching records.
- Step 8: final explanation.

Apply the same disclosure behavior to badges, counters, result panels, and expandable result tables.

Going backwards or resetting must restore the appropriate visual state.

Ensure changing the scenario or configuration resets or updates the animation consistently.

### Motion

Use meaningful animation to show the search process.

Highlight the relevant ordered groups.

Distinguish locating the region from evaluating additional conditions.

Animate transitions smoothly without sacrificing correctness or readability.

Respect reduced-motion preferences.

Do not invent physical search operations, page reads, or measured I/O.

### Explanation

Generate explanations specific to the actual query.

Avoid generic text that is technically irrelevant to the current scenario.

For example, do not discuss several consecutive equality conditions when there is only one condition.

When there is no ORDER BY clause, display:

Not requested — No ORDER BY clause.

Do not display ordering eligibility as if a sort were requested.

## 10. Playground — Major Refinement

The Playground is the correct location for the full experimental query and index builders.

Preserve and improve them.

### Workspace

Create a distinct experimental workspace.

Organize:

- Scenario presets.
- Index Builder.
- Query Builder.
- Generated SQL.
- Live analysis.
- Index comparison.

Make the interface compact enough for common experiments without excessive scrolling.

Use up/down controls for vertically arranged index columns.

Preserve accessible drag-and-drop alternatives.

Add:

- Copy SQL.
- Reset Experiment.
- Restore Default.
- Clearly organized scenario categories.
- Beginner-friendly descriptions for controls.

Support custom configurations already supported by the engine.

Do not silently expand the SQL grammar.

### Immediate Feedback

Update the analysis whenever the learner changes the index or query.

Clearly distinguish results from animated walkthrough state.

The Playground should not require completing an eight-step animation to understand the analysis.

Provide a Watch in Visualizer action that transfers the actual experiment configuration.

Verify that the receiving page correctly restores the query and index.

### Index Comparison

Make comparison a prominent feature.

Support comparing two index configurations using exactly the same query and dataset.

Display side by side:

- Index definition.
- Usable conventional prefix.
- Search-bound key parts.
- Additional filters.
- Candidate entries.
- Matching records.
- Ordering eligibility.
- Explanation of trade-offs.

Add a simple comparative chart for simulated candidate counts.

Example:

Query:

WHERE category = 'Books' AND price = 20

Index A:

INDEX(category, added_date, price)

Index B:

INDEX(category, price, added_date)

For the current synthetic dataset, verify the expected six versus three candidates and three matching records for both.

Derive all values from the existing engine.

Do not hardcode metrics.

Handle cases where:

- Both indexes produce the same candidate count.
- Neither offers a conventional prefix.
- One supplies ordering while another narrows filtering.
- Different trade-offs make the best choice workload-dependent.

Never label an index as globally faster based only on simulated candidates.

## 11. Challenges — Major Redesign

The current Challenges experience resembles a quiz.

Transform it into a genuine hands-on practice environment.

Preserve approximately eleven meaningful challenges, but diversify their interaction types.

Suggested challenge types:

1. Build the Prefix — select usable key parts.
2. Find the Gap — identify the missing indexed column.
3. Arrange the Index — reorder columns.
4. Predict the Candidates — predict the candidate count from visible data.
5. Find the Matches — select matching records.
6. Equality versus Range — classify conditions.
7. Fix the Index — repair an inappropriate index configuration.
8. Avoid Filesort — identify an ordering-compatible design.
9. Compare Two Indexes — analyze competing designs.
10. Design for a Workload — build an appropriate index.
11. Final Challenge — combine several concepts.

Implement actual interactive controls appropriate to each task.

Use selection, ordering, structured inputs, visual record selection, or other meaningful interactions.

Do not implement every challenge as an MCQ.

Traditional multiple-choice questions may remain where pedagogically appropriate.

### Validation

Validate challenge answers using the simulation engine or clearly defined correct-answer logic.

Accept multiple valid solutions when the problem permits them.

For example, both INDEX(category, price, added_date) and INDEX(price, category, added_date) may maximize the equality prefix for a query with equality on category and price.

Do not reject valid alternatives without a stated workload-specific reason.

### Progress and Feedback

Add:

- Beginner, Intermediate, and Advanced levels.
- Challenge completion indicators.
- Solved and remaining counts.
- Optional hints.
- Retry.
- Immediate feedback.
- Clear explanations.
- Meaningful success animations.
- Completion screen.

Keep progression encouraging and educational.

Do not introduce unnecessary competitive mechanics.

## 12. Quiz — Independent Assessment

Preserve the traditional exam interface.

The Quiz must have a separate question bank from Challenges and lesson knowledge checks.

The previous screenshots revealed an identical question in Challenges and Quiz.

Remove exact duplicates and trivially paraphrased duplicates.

Test the same learning objectives using different examples and contexts.

Maintain at least fifteen high-quality English MCQs.

Include:

- Conceptual questions.
- Applied SQL scenarios.
- Missing-key cases.
- Equality/range cases.
- Sorting cases.
- Workload design.
- Optimizer limitations.

Use clear assumptions.

Ensure every question has one defensible correct answer under those assumptions.

### Quiz Experience

Improve:

- Answered/unanswered indicators.
- Question navigation.
- Mark for Review.
- Submission confirmation.
- Warning about unanswered questions.
- Review Answers.
- Retake.

Keep answers hidden until final submission.

If answer choices are shuffled, preserve correct-answer mappings and review consistency.

### Results Screen

Create a polished assessment results experience containing:

- Percentage.
- Score.
- Correct answers.
- Incorrect answers.
- Unanswered questions.
- Performance by concept.
- Recommended lessons.
- Detailed answer explanations.
- Review and retake actions.

All statistics must be calculated from actual quiz answers.

Do not invent result values or display decorative fake metrics.

## 13. Cheat Sheet

Preserve the existing accurate reference material.

Add:

1. A visual leftmost-prefix diagram for INDEX(A, B, C).
2. Visual examples for valid leading prefixes.
3. Missing first-column examples.
4. Missing middle-column examples.
5. Search-bound versus additional-filter illustrations.
6. A compact decision flowchart for the basic single-interval model.

The decision flowchart must correctly iterate through consecutive supported key parts, stop at a gap or appropriate range condition, and distinguish remaining filters.

Review the flowchart for logical correctness.

Improve scanability and visual hierarchy.

Keep advanced optimizer caveats available.

### Printing

Verify the print stylesheet.

The printable version must:

- Hide navigation.
- Hide irrelevant controls.
- Preserve topic identification.
- Preserve sources.
- Use readable typography.
- Avoid clipped tables and awkward page breaks.
- Remain readable in grayscale.

Optionally generate a downloadable Cheat Sheet PDF.

This is an additional study resource, not a substitute for the mandatory One-Page Guide.

## 14. References

Preserve all existing actual academic references.

Organize the page into:

- Course Materials.
- Official Documentation.
- AI Assistance.
- Verification Evidence.
- Academic Documents.
- Known Limitations.

Keep actual source names, URLs, sections, and access dates accurate.

Do not claim new source retrieval unless performed.

### Verification Cards

Display the three genuine verification cases from the existing verification records.

For each case, include:

- Original claim or implementation.
- Reason for checking.
- Source.
- Actual outcome.
- Confirmed or corrected behavior.
- Evidence reference.

Use the actual verification log as the source of truth.

Do not fabricate corrections, experiments, or evidence.

### Document Access

Provide functional access to:

- One-Page Guide PDF.
- References and Verification PDF.
- Reproducible verification SQL, where appropriate.
- Optional Cheat Sheet PDF.

Ensure downloads work in the production build and extracted submission.

Do not expose private files, credentials, local machine paths, or unrelated material.

### Limitations

Clearly distinguish:

- Educational simulation.
- Actual database execution.
- Source-based verification.
- Pending MySQL experiments.

Preserve the honest status of experiments.

## 15. Dark and Light Theme Refinement

Preserve the successful existing dark theme.

Improve both themes consistently.

Inspect:

- Table states.
- SQL highlighting.
- Muted text.
- Candidate and rejected states.
- Correct and incorrect states.
- Focus indicators.
- Borders.
- Disabled controls.
- Charts and diagrams.

Ensure semantic meaning does not change between themes.

Avoid inaccessible low-contrast text.

Test all revised pages in both themes.

## 16. Academic Correctness

Preserve the existing verified educational model.

Before changing any engine behavior, inspect the current engine, tests, assumptions, and verification records.

Mandatory distinctions:

- Conventional leftmost-prefix lookup versus other index access methods.
- Search bounds versus additional filtering.
- Ordering eligibility versus optimizer choice.
- Simulated candidate counts versus real execution costs.

Do not imply that:

- A missing first key makes every form of index usage impossible.
- Every predicate extends the search bounds.
- A range makes all later predicates useless.
- Fewer candidates guarantee proportional speedup.
- Filesort always uses disk.
- An index guarantees output order without ORDER BY.
- Every index is better than a table scan.

When the query has no ORDER BY clause, the UI must report that ordering was not requested.

Consider using Not requested for an absent LIMIT as well, while still reporting returned-record counts.

Keep simplified-model assumptions visible but unobtrusive.

Do not silently add support for NULL, arbitrary SQL, complex collation, joins, OR, or unsupported optimizer behavior.

## 17. MySQL Verification

Inspect the existing verification workspace and six experiment scripts.

The previous report states MySQL 8.4 execution was unavailable.

Do not claim that this has changed unless you actually verify it.

If an authorized isolated MySQL 8.4 environment is available, execute and preserve real evidence.

Do not connect to or modify Matjari, shared, course, or production databases.

If real execution remains unavailable:

- Preserve the existing source-verification evidence.
- Preserve reproducible SQL.
- Record the honest pending status.
- Do not fabricate EXPLAIN output or timings.

Real MySQL execution is desirable but must not be invented or treated as an instructor requirement when it was not explicitly required.

## 18. AI Transparency

Preserve the original master prompt.

Add this actual student-supplied refinement prompt to the AI prompts log.

Update the previous statement that no follow-up prompts were supplied.

Record the consequential changes requested by this prompt.

Distinguish:

- Student requests.
- ChatGPT-assisted review and prompt preparation.
- Codex implementation decisions.
- Actual human verification.
- Automated tests.
- Source-based checks.

Do not attribute AI-performed verification to the student personally unless the student actually performed it.

Preserve the three existing verification cases and update them if the implementation changes.

Add new genuine verification records where relevant.

Prepare a short student verification checklist containing at least two concrete claims to independently review against the cited authoritative sources.

Never fabricate student confirmation.

## 19. Update One-Page Guide PDF

Inspect and preserve the existing professional A4 guide design.

The current guide already satisfies the basic instructor requirements.

Update it after the application changes.

Requirements:

- Exactly one A4 page.
- Topic #11.
- Correct topic title.
- Exactly seven complete concept-explanation sentences.
- Current usage instructions.
- Learning outcomes.
- Accurate tool access instructions.
- Readable typography.
- No clipping.

Improve the existing example callout with a compact visual diagram if possible.

Ensure the explanation does not imply that later indexed columns always extend the search bounds.

Add student name and ID only when supplied.

Do not invent them.

If identity details remain missing, report this as a final student action.

Include a public URL only after deployment has actually been authorized, completed, and verified.

Do not insert fake deployment links.

Verify the PDF page count programmatically.

Render and visually inspect the final PDF.

## 20. Update References and Verification PDF

Preserve the existing professional academic design.

Update:

- Actual project features.
- AI follow-up prompt disclosure.
- Verification cases affected by changes.
- Evidence paths.
- Reproduction commands.
- Current limitations.
- Actual test results.
- MySQL experimental status.

Include a concise summary of consequential prompts and point to their full preserved text.

Maintain at least two genuine verification cases.

The references document is not limited to one page.

Do not invent sources, tests, mistakes, student actions, or database output.

Ensure the document accurately distinguishes source consultation from experimental measurement.

Render and visually inspect every page.

## 21. Demo and Viva Preparation

Update docs/DEMO-GUIDE.md to reflect the revised application.

Prepare a real 3–5 minute walkthrough.

Suggested demonstration:

- Introduce the topic.
- Demonstrate Table Scan versus Index Lookup in Lesson 1.
- Demonstrate a missing middle key in the Visualizer.
- Compare two indexes in the Playground.
- Complete a hands-on challenge.
- Explain verification and limitations.

Update the viva questions if new interactions or design decisions require them.

Keep the English speaking script simple and easy for the student to present.

Provide optional Arabic study explanations.

## 22. Testing and Regression Protection

Run the existing baseline tests before making changes.

Do not remove meaningful tests simply to obtain a passing test report.

Add tests for:

- All seven dedicated lesson interactions.
- Correct learning progress.
- Visualizer progressive result disclosure.
- Animation reset and scenario changes.
- Backwards animation navigation.
- No ORDER BY display.
- Playground live analysis.
- Index comparison.
- Transfer to Visualizer.
- Challenge answer validation.
- Multiple valid challenge solutions.
- Independent quiz question bank.
- Quiz unanswered and review states.
- Quiz scoring.
- Document downloads.
- Theme persistence.
- Responsive behavior.
- Accessibility.
- Print layout.

Verify that no simulation-engine regression has been introduced.

Execute:

- TypeScript checks.
- ESLint.
- Unit tests.
- Integration tests.
- Production build.
- Playwright end-to-end tests.

Use the actual project commands.

Record actual results.

Do not fabricate or extrapolate passing counts.

## 23. Premium Visual Quality Audit

Inspect the final running application using browser screenshots.

Review every section in both themes.

Test representative viewport widths:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Inspect especially:

- Hero proportions.
- Lesson readability.
- Lesson stepper.
- Visualizer animation controls.
- Grouped visualizations.
- Candidate highlights.
- Comparison layout.
- Challenge interactions.
- Quiz results.
- Tables.
- Mobile navigation.
- Focus and accessibility states.

Capture before/after screenshots for important redesigns where feasible.

Fix visual defects before declaring completion.

Do not settle for a technically functional but visually mediocre result.

## 24. Submission Package

Update the README and all relevant documentation.

Regenerate the submission ZIP:

IndexLab-DB102-Topic11-Submission.zip

Ensure it contains:

1. The current runnable learning tool.
2. The updated one-page guide.
3. The updated references and verification PDF.
4. Supporting evidence.
5. Reproducible verification scripts.
6. Actual AI prompts.
7. Correct startup instructions.

Ensure the bundled production build is current.

Extract the final ZIP into a clean temporary directory.

Verify the launcher works and the application loads.

Test representative learning, visualization, comparison, challenge, and quiz interactions.

Verify document downloads.

Remove node_modules, temporary caches, credentials, and unnecessary development artifacts from the submission.

Do not claim the package is validated until the extracted copy has actually been tested.

## 25. Safety and Workflow

Work autonomously through the complete refinement process.

Maintain STATUS.md and a refinement checklist.

Do not stop after planning or after redesigning only one page.

Do not ask for approval after every phase.

Ask only when genuinely blocked.

Do not:

- Commit.
- Push.
- Publish.
- Deploy publicly.
- Modify an existing shared database.
- Invent student identity details.

These operations require explicit student authorization.

## 26. Final Acceptance Criteria

The V2 refinement is complete only when:

- Learn has seven genuinely distinct focused educational experiences.
- Visualizer prioritizes step-by-step animation.
- Results are revealed at appropriate walkthrough steps.
- Playground supports meaningful free experimentation and comparison.
- Challenges contain diverse hands-on interactions.
- Quiz uses an independent question bank.
- Cheat Sheet includes meaningful visual summaries.
- References provide transparent academic evidence.
- Dark and light themes are polished.
- Scientific accuracy is preserved.
- All mandatory instructor requirements remain satisfied.
- Automated tests have been executed.
- Both PDFs have been updated and visually inspected.
- The guide remains exactly one page.
- The submission ZIP has been regenerated and tested.

## 27. Final Completion Report

Provide:

1. Baseline assessment.
2. Problems identified in the actual code.
3. Improvements completed per page.
4. Educational interaction improvements.
5. Scientific correctness checks.
6. Engine changes and regression protection.
7. Actual test results.
8. Accessibility results.
9. Responsive and visual audit results.
10. PDF validation results.
11. Updated submission ZIP path.
12. MySQL verification status.
13. Remaining student verification actions.
14. Remaining identity fields.
15. Deployment readiness.
16. Known limitations.
17. Instructor requirements compliance checklist.

Be honest about incomplete or blocked work.

## Final Instruction

Start implementing now.

Do not merely produce another plan.

Deliver the complete IndexLab V2 refinement in one continuous implementation workflow.

Preserve everything that already works while substantially improving the educational experience, interactivity, scientific clarity, and premium visual quality.

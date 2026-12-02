# Genuine AI-output verification events

Date: 2026-11-29. Authoritative source: Oracle MySQL 8.4 Reference Manual, retrieved through web browsing; links below. These are confirmations and real implementation refinements, not fabricated AI mistakes.

## Event 1 — Confirm gap and range behavior
1. Original AI implementation: src/engine.ts walks consecutive index columns, ends at a missing column or the first range-only part, and keeps later conditions as residual predicates.
2. Why check: a common oversimplification treats later conditions as irrelevant or claims all columns remain equality bounds.
3. Source: https://dev.mysql.com/doc/refman/8.4/en/range-optimization.html §10.2.1.2, “Range Access Method for Multiple-Part Indexes”; and https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html §10.3.6.
4. Actual result: the manual distinguishes tuple bounds from extra checking and ends further bound extension after a range comparison in the described construction. Conventional prefixes require a leading consecutive sequence.
5. Outcome: CONFIRMED under explicitly stated basic single-interval, non-null, AND-comparison assumptions.
6. Final behavior: Books/date-range/price returns category/date as prefix, price as additional filtering. Missing date with category/price uses category only.
7. Evidence: src/engine.ts; src/engine.test.ts cases “range stops extension” and preset cases 5 and 7; verification/expected-behavior.md. Unit tests actually executed successfully.

## Event 2 — Confirm ordering eligibility is not plan selection
1. Original AI claim: fixing category allows INDEX(category, added_date) to supply date order, but an unrestricted global date order is not generally available from it.
2. Why check: filtering and ordering are distinct index uses; eligibility must not promise the optimizer's selected plan.
3. Source: https://dev.mysql.com/doc/refman/8.4/en/order-by-optimization.html §10.2.1.16, “Use of Indexes to Satisfy ORDER BY” and “Use of filesort to Satisfy ORDER BY”.
4. Actual result: constant leading parts can permit subsequent ordering; the optimizer considers access costs. The documentation also states that filesort can remain in memory.
5. Outcome: CONFIRMED. UI consistently says eligible under the model and keeps optimizer selection separate.
6. Final behavior: orderingCompatible removes equality-fixed parts and compares remaining sort parts with consecutive index parts, allowing uniformly ASC or DESC. Mixed unrestricted directions need a sort for these all-ascending indexes.
7. Evidence: src/engine.ts orderingCompatible, ORDER BY unit tests, lesson 6, cheat sheet, expected-behavior case 4.

## Event 3 — Check missing-first-column alternatives and coverage
1. Original AI claim: missing a leading column prevents a conventional lookup, but full scans and eligible skip scans are possible alternatives.
2. Why check: saying “skip scan possible” without its conditions could mislead learners about the app's SELECT *.
3. Source: https://dev.mysql.com/doc/refman/8.4/en/range-optimization.html “Skip Scan Range Access Method”; https://dev.mysql.com/doc/refman/8.4/en/index-condition-pushdown-optimization.html §10.2.1.6.
4. Actual result: skip scan has eligibility restrictions, including referencing only index columns and a later range. ICP can filter index conditions before full-row reads for eligible secondary-index access.
5. Outcome: CONFIRMED with explicit scope. The app never claims SELECT * on the displayed secondary indexes qualifies for skip scan, because product_name is absent.
6. Final wording: alternatives are explained separately in Model assumptions; candidates model a full index scan when no conventional prefix exists, not a chosen MySQL plan.
7. Evidence: src/ui.tsx Caveat, verification/test-cases.sql covering versus SELECT * comparison, Quiz questions 3 and 13.

## Event 4 — Course cross-check
The supplied Database-Indexing.pdf was extracted in full (32 PDF pages). Instructor: Firas Shakaa; DB-102 Advanced Database Systems (10636415), Fall 2026; cover date 08-10-2026. PDF page 22 (printed slide 24) covers composite ordering; page 24 (slide 26) separates coverage from seeking; page 30 (slide 32) covers write maintenance. These support the learning path.

The app avoids interpreting the slide's equality-first heuristic as an absolute prohibition: a date-first index can still bound dates and filter category. PDF page 17 (printed slide 19) has compact wording around a missing middle key; the app explicitly separates the category bound from later date filtering under the conventional model. No lecture timings are reused as app benchmarks. We did not independently consult the cited textbook; its chapter appears only as the slides' attribution.

Evidence: verification/course-slides-extracted.txt; original course-materials/Database-Indexing.pdf; docs/REFERENCES.md. Source checking does not constitute real MySQL execution; that remains pending in actual-results.md.

## V2 presentation verification — 29 November 2026
The underlying engine was preserved byte-for-byte (SHA-256 D9B95B5AC901EA4EA06611055F5BFB6E925269FB5D6793321EB0FC4306BBBF4C). V2 fixes presentation-level claims: no ORDER BY now reports “Not requested”; equality wording reflects one versus multiple consecutive equalities; Home counts cover the full dataset while its preview declares the actual displayed subset. The Books-and-price comparison is generated by the engine: category/date/price has 6 candidates, category/price/date has 3, both have 3 matches. These are simulation outputs, not MySQL measurements.

New tests check independent question banks, all eleven hands-on tasks, alternate equality-key permutations, progressive result disclosure including backwards/reset, and exact query/index transfer. UI regression evidence is separate from independent human verification and database execution. The source confirmations above retain their original access date and provenance.

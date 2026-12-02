# Independent student verification checklist

These actions remain for the student. Do not mark them complete merely because Codex checked the sources or tests.

- [ ] Read Oracle MySQL 8.4 §10.3.6 (https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html) and §10.2.1.2 (https://dev.mysql.com/doc/refman/8.4/en/range-optimization.html). Explain, in your own words, why INDEX(category, added_date, price) with category and price equality has a category bound and a price filter. Confirm the range case separately.
- [ ] Read §10.2.1.16 (https://dev.mysql.com/doc/refman/8.4/en/order-by-optimization.html). Explain why fixing category can allow date order, and why eligibility does not promise the optimizer's chosen plan. Verify that filesort can remain in memory.
- [ ] Run the lesson activities and the 6-versus-3 comparison; explain why both indexes return three matching records without claiming a measured speedup.
- [ ] Review the AI prompts and assistance disclosure, course citations, and the three documented verification events. Correct any wording you cannot explain.
- [ ] If real experimental evidence is required, use only a disposable MySQL 8.4 environment; follow verification/README.md, retain the version and raw plans, and update actual-results.md honestly. This step is currently pending.
- [ ] Add your real name/student ID if required, rehearse docs/DEMO-GUIDE.md, and answer the viva questions in your own words.

Review date: __________  Student notes / source passages checked: __________

# Reproduce academic verification

Use a disposable MySQL **8.4** instance and an account allowed to create a new schema. Do not use a course, Matjari, production or shared database. The scripts do not DROP existing databases. setup.sql must stop if its schema already exists; use batch mode without --force, which stops on SQL errors.

From the project root in PowerShell, run these separately, replacing only your connection details. Password entry is interactive; never save a password in a command file:

    Get-Content -Raw verification/setup.sql | mysql --host=127.0.0.1 --port=3306 --user=YOUR_TEST_USER -p --batch 2>&1 | Tee-Object verification/setup-output.txt

Check that setup completed successfully before continuing. If there is any SQL error, stop and use a fresh disposable instance; do not use --force to continue through errors.

    Get-Content -Raw verification/test-cases.sql | mysql --host=127.0.0.1 --port=3306 --user=YOUR_TEST_USER -p --batch 2>&1 | Tee-Object verification/mysql-raw-output.txt

Inspect expected-behavior.md before interpreting plans. test-cases.sql adds a second index and is intended for one run after setup, not silent re-execution. Preserve raw output and update actual-results.md with observed facts. EXPLAIN ANALYZE executes a SELECT on the isolated synthetic table; it does not modify rows.

The SQL creates 100,000 rows using a digit cross join, with varied dates/prices and five categories. The UI dataset emphasizes repeated values instead of optimizer realism. Current status: database execution pending; source checks completed in AI-verification-log.md.

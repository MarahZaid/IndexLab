# Expected behavior (hypotheses, not measured plans)

All six cases use a disposable 100,000-row synthetic InnoDB table. Outcomes below concern structural eligibility; cost-based plan selection can differ.

1. Missing category: no conventional prefix for category/date/price. SELECT * needs product_name, so it does not meet skip-scan index-only-reference requirements. The index-only later-range query may qualify for skip scan; compare with skip_scan=off and inspect the actual plan. An index scan visits index entries; a table scan visits clustered records. Neither is a conventional prefix lookup.
2. Category plus price, missing date: category bounds the conventional region. Price is a filter; eligible ICP can reduce full-row fetches without extending the prefix. Check access_type, used_key_parts, index_condition and attached_condition rather than assuming key_len alone proves bounds.
3. Reversed AND predicates: equivalent eligibility; neither defines a new key order. Do not demand byte-identical plan JSON.
4. Category equality plus ORDER BY date: index-order eligible. Global date order is generally incompatible with category-first ordering. Actual chosen access and sorting depend on cost; filesort can be memory-only.
5. Category equality then date range: category/date bound the modeled interval; price remains filtering. Check range description separately from filters. EXPLAIN ANALYZE runs SELECT and provides actual execution evidence only when actually run.
6. Date-first index supports date prefix. Category-first index does not conventionally seek by date alone. Compare unhinted choice with explicitly hinted diagnostics and report their different roles.

Primary sources: MySQL 8.4 §§10.3.6, 10.2.1.2, 10.2.1.16, 10.2.1.6 and 15.8.2; full URLs in docs/REFERENCES.md.

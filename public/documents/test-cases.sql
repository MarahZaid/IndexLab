USE indexlab_verify_20261129;
SELECT VERSION();
SHOW INDEX FROM products;
ANALYZE TABLE products;
-- Case 1: missing first key. SELECT * is noncovering; compare index-only projection.
EXPLAIN FORMAT=JSON SELECT * FROM products WHERE added_date = '2025-03-08';
EXPLAIN FORMAT=TREE SELECT * FROM products WHERE added_date = '2025-03-08';
EXPLAIN FORMAT=TREE SELECT category,added_date,price FROM products WHERE added_date >= '2025-12-20';
-- Compare skip-scan enabled/disabled without permanently changing session settings.
SET @saved_optimizer_switch = @@SESSION.optimizer_switch;
SET SESSION optimizer_switch='skip_scan=off';
EXPLAIN FORMAT=TREE SELECT category,added_date,price FROM products WHERE added_date >= '2025-12-20';
SET SESSION optimizer_switch=@saved_optimizer_switch;
-- Case 2: gap. Only category is the conventional prefix; price can filter.
EXPLAIN FORMAT=JSON SELECT * FROM products WHERE category='Books' AND price=20;
EXPLAIN FORMAT=TREE SELECT * FROM products WHERE category='Books' AND price=20;
-- Case 3: logical AND reordering does not change key definition.
EXPLAIN FORMAT=JSON SELECT * FROM products WHERE category='Books' AND added_date='2025-03-08';
EXPLAIN FORMAT=JSON SELECT * FROM products WHERE added_date='2025-03-08' AND category='Books';
-- Case 4: ordering eligibility versus actual plan.
EXPLAIN FORMAT=TREE SELECT * FROM products WHERE category='Books' ORDER BY added_date;
EXPLAIN FORMAT=TREE SELECT * FROM products ORDER BY added_date;
EXPLAIN FORMAT=TREE SELECT category,added_date,price FROM products WHERE category='Books' ORDER BY added_date;
-- Case 5: range then filter. ANALYZE executes this read-only query on synthetic data.
EXPLAIN FORMAT=JSON SELECT * FROM products WHERE category='Books' AND added_date >= '2025-12-20' AND price=20;
EXPLAIN ANALYZE FORMAT=TREE SELECT * FROM products WHERE category='Books' AND added_date >= '2025-12-20' AND price=20;
-- Case 6: create a second index only in this disposable schema.
CREATE INDEX idx_date_category_price ON products(added_date,category,price);
ANALYZE TABLE products;
SHOW INDEX FROM products;
EXPLAIN FORMAT=TREE SELECT * FROM products WHERE added_date='2025-03-08';
-- Hinted comparisons diagnose the structures, not what the unhinted optimizer would select.
EXPLAIN FORMAT=TREE SELECT * FROM products FORCE INDEX(idx_category_date_price) WHERE added_date='2025-03-08';
EXPLAIN FORMAT=TREE SELECT * FROM products FORCE INDEX(idx_date_category_price) WHERE added_date='2025-03-08';

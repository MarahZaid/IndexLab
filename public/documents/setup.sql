-- IndexLab isolated synthetic verification. MySQL 8.4.
-- Run only on a disposable server. CREATE DATABASE intentionally fails if this name exists.
CREATE DATABASE indexlab_verify_20261129 CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
USE indexlab_verify_20261129;
SELECT VERSION();
CREATE TABLE products (
 id INT NOT NULL PRIMARY KEY,
 product_name VARCHAR(80) NOT NULL,
 category VARCHAR(30) NOT NULL,
 added_date DATE NOT NULL,
 price DECIMAL(10,2) NOT NULL,
 INDEX idx_category_date_price(category, added_date, price)
) ENGINE=InnoDB;
CREATE TABLE digits (n INT NOT NULL PRIMARY KEY);
INSERT INTO digits VALUES (0),(1),(2),(3),(4),(5),(6),(7),(8),(9);
INSERT INTO products (id, product_name, category, added_date, price)
SELECT n+1, CONCAT('Synthetic product ',n+1),
 ELT(1+MOD(n,5),'Books','Clothing','Electronics','Home','Sports'),
 DATE_ADD('2025-01-01',INTERVAL MOD(FLOOR(n/5),365) DAY),
 10+MOD(FLOOR(n/17),200)*0.5
FROM (SELECT a.n+10*b.n+100*c.n+1000*d.n+10000*e.n AS n
 FROM digits a CROSS JOIN digits b CROSS JOIN digits c CROSS JOIN digits d CROSS JOIN digits e) numbers;
ANALYZE TABLE products;
SHOW INDEX FROM products;
SELECT COUNT(*) AS synthetic_rows FROM products;
-- No existing data is used; no cleanup of other schemas is included.

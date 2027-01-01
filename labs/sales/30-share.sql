-- Tính tỷ trọng của từng đơn theo khách
-- Kết quả mong đợi: 1,62;2,37;3,100;4,75;5,25;6,100
WITH customers(id) AS (
    SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4
), orders(id,customer,day_key,total,paid) AS (
    SELECT 1,1,'2026-01-01',100,100 UNION ALL
    SELECT 2,1,'2026-01-01',60,20 UNION ALL
    SELECT 3,3,'2026-01-31',80,80 UNION ALL
    SELECT 4,2,'2026-02-01',90,NULL UNION ALL
    SELECT 5,2,'2026-02-01',30,0 UNION ALL
    SELECT 6,NULL,'2026-02-28',40,40
)
-- SUM dạng cửa sổ giữ nguyên số dòng của kết quả.
SELECT id,CAST(total*100.0/SUM(total) OVER(PARTITION BY customer) AS INT)
FROM orders ORDER BY id;

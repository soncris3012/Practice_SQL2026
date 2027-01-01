-- Gắn giá trị đơn đầu cho từng giao dịch
-- Kết quả mong đợi: 1,100;2,100;3,80;4,90;5,90;6,40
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
-- FIRST_VALUE trả về cùng một mốc trong mỗi phân vùng.
SELECT id,FIRST_VALUE(total) OVER(PARTITION BY customer ORDER BY day_key,id)
FROM orders ORDER BY id;

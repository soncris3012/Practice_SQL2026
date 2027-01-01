-- Tính dư nợ từng đơn còn thiếu
-- Kết quả mong đợi: 4,90;2,40;5,30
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
-- Lọc theo số tiền còn thiếu trước khi sắp xếp giảm dần.
SELECT id,total-COALESCE(paid,0) AS debt
FROM orders
WHERE total>COALESCE(paid,0) ORDER BY debt DESC,id;

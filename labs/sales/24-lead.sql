-- Ghép từng đơn với mã đơn tiếp theo
-- Kết quả mong đợi: 1,2;2,3;3,4;4,5;5,6;6,0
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
-- LEAD dùng giá trị mặc định 0 ở cuối dãy.
SELECT id,LEAD(id,1,0) OVER(ORDER BY day_key,id)
FROM orders ORDER BY id;

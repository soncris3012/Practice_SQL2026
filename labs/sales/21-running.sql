-- Lũy kế số tiền đã thu
-- Kết quả mong đợi: 1,100;2,120;3,200;4,200;5,200;6,240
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
-- Thêm id để xác định thứ tự khi ngày trùng nhau.
SELECT id,SUM(paid) OVER(ORDER BY day_key,id ROWS UNBOUNDED PRECEDING)
FROM orders ORDER BY day_key,id;

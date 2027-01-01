-- Tổng trượt ba đơn gần nhất
-- Kết quả mong đợi: 1,100;2,160;3,240;4,230;5,200;6,160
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
-- Khung gồm dòng hiện tại và hai dòng trước, kể cả khi trùng ngày.
SELECT id,SUM(total) OVER(ORDER BY day_key,id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)
FROM orders ORDER BY id;

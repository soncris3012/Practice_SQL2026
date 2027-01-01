-- So sánh với đơn liền trước của khách
-- Kết quả mong đợi: 1,None;2,-40;3,None;4,None;5,-60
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
-- LAG chạy lại từ đầu trong mỗi nhóm khách.
SELECT id,total-LAG(total) OVER(PARTITION BY customer ORDER BY day_key,id)
FROM orders
WHERE customer IS NOT NULL ORDER BY id;

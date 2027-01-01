-- Giữ khách không mua trong tháng hai
-- Kết quả mong đợi: 1,0;2,120;3,0;4,0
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
-- Đặt điều kiện thời gian trong ON để giữ dòng ngoài.
SELECT c.id,COALESCE(SUM(o.total),0)
FROM customers c LEFT JOIN orders o ON o.customer=c.id AND o.day_key>='2026-02-01'
GROUP BY c.id ORDER BY c.id;

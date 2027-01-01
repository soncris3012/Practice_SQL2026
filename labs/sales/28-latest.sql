-- Giữ đúng một đơn mới nhất mỗi khách
-- Kết quả mong đợi: 2;3;5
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
-- ROW_NUMBER dùng mã giảm dần làm tiêu chí phụ khi ngày trùng.
SELECT id
FROM (SELECT id,ROW_NUMBER() OVER(PARTITION BY customer ORDER BY day_key DESC,id DESC) AS rn FROM orders
WHERE customer IS NOT NULL) q WHERE rn=1 ORDER BY id;

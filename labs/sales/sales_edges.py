"""Run the existing SELECTs on a small alternate fixture with ties and NULLs."""
import sqlite3
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
FIXTURE = """
WITH customers(id) AS (SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3),
orders(id,customer,day_key,total,paid) AS (
 SELECT 1,1,'2026-01-31',10,10 UNION ALL
 SELECT 2,1,'2026-01-31',10,0 UNION ALL
 SELECT 3,2,'2026-02-01',30,30 UNION ALL
 SELECT 4,NULL,'2026-02-01',40,NULL UNION ALL
 SELECT 5,2,'2026-02-03',80,80
)
"""


class SalesEdges(unittest.TestCase):
    def query(self, name):
        text = (HERE / (name + '.sql')).read_text(encoding='utf8')
        _, marker, query = text.partition('\nSELECT ')
        self.assertTrue(marker, 'Cannot locate the final SELECT in ' + name)
        db = sqlite3.connect(':memory:')
        self.addCleanup(db.close)
        db.execute('PRAGMA query_only=ON')
        return db.execute(FIXTURE + marker + query).fetchall()

    def test_duplicate_maximum(self):
        self.assertEqual(self.query('17-max'), [(1,), (2,), (5,)])

    def test_latest_prefers_larger_id(self):
        self.assertEqual(self.query('28-latest'), [(2,), (5,)])

    def test_customer_with_no_orders(self):
        self.assertEqual(self.query('10-anti'), [(3,)])
        self.assertEqual(self.query('11-left'), [(1, 2), (2, 2), (3, 0)])
        self.assertEqual(self.query('18-all'), [(2,)])

    def test_first_day_of_february(self):
        self.assertEqual(self.query('04-half-open'), [(1,), (2,)])

    def test_odd_count_median(self):
        self.assertEqual(self.query('32-median'), [(30.0,)])


if __name__ == '__main__':
    unittest.main()

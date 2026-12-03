import { DatabaseId, SampleDatabase } from '@/types';
import { qlSinhVienDb } from './qlSinhVien';
import { qlBanHangDb } from './qlBanHang';
import { qlNhanSuDb } from './qlNhanSu';
import { qlThuVienDb } from './qlThuVien';

export const databasesMap: Record<DatabaseId, SampleDatabase> = {
  QL_SinhVien: qlSinhVienDb,
  QL_BanHang: qlBanHangDb,
  QL_NhanSu: qlNhanSuDb,
  QL_ThuVien: qlThuVienDb,
};

export const databaseList: SampleDatabase[] = [
  qlSinhVienDb,
  qlBanHangDb,
  qlNhanSuDb,
  qlThuVienDb,
];

export function normalizeDatabaseId(rawId?: string): DatabaseId {
  if (!rawId) return 'QL_SinhVien';
  const lower = rawId.trim().toLowerCase();
  if (lower === 'ql_sinhvien' || lower === 'qlsv') return 'QL_SinhVien';
  if (lower === 'ql_banhang' || lower === 'qlbh') return 'QL_BanHang';
  if (lower === 'ql_nhansu' || lower === 'qlda') return 'QL_NhanSu';
  if (lower === 'ql_thuvien' || lower === 'qltv') return 'QL_ThuVien';
  return 'QL_SinhVien';
}

export function getTextColumnsForDb(dbId: DatabaseId): Set<string> {
  const db = databasesMap[dbId];
  const cols = new Set<string>();
  if (!db) return cols;
  for (const tbl of db.tables) {
    for (const c of tbl.columns) {
      const t = c.type.toUpperCase();
      if (t.includes('CHAR') || t.includes('TEXT') || t.includes('DATE')) {
        cols.add(c.name.toLowerCase());
      }
    }
  }
  return cols;
}

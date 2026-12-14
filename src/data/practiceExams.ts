import { DatabaseId, Exercise } from '@/types';
import { practiceExercises } from './exercises';

export interface PracticeExamQuestion {
  number: 1 | 2 | 3 | 4 | 5;
  points: 2;
  kindLabel: string;
  exercise: Exercise;
}

export interface PracticeExamSet {
  id: string;
  title: string;
  database: DatabaseId;
  durationMinutes: 30;
  questions: PracticeExamQuestion[];
}

function findEx(id: string): Exercise {
  const found = practiceExercises.find((e) => e.id === id);
  if (!found) {
    throw new Error(`Missing exercise ${id} for practice exam.`);
  }
  return found;
}

export const practiceExamSets: PracticeExamSet[] = [
  {
    id: 'exam-qlsv-01',
    title: 'Đề thi số 1 · Quản lý Sinh viên (30 phút)',
    database: 'QL_SinhVien',
    durationMinutes: 30,
    questions: [
      {
        number: 1,
        points: 2,
        kindLabel: 'Câu 1 · Truy vấn cơ bản (SELECT / WHERE)',
        exercise: findEx('EX-03'),
      },
      {
        number: 2,
        points: 2,
        kindLabel: 'Câu 2 · Truy vấn kết nối bảng (JOIN)',
        exercise: findEx('EX-13'),
      },
      {
        number: 3,
        points: 2,
        kindLabel: 'Câu 3 · Thống kê gom nhóm (GROUP BY)',
        exercise: findEx('EX-66'),
      },
      {
        number: 4,
        points: 2,
        kindLabel: 'Câu 4 · Thủ tục lưu trữ (Stored Procedure)',
        exercise: findEx('EX-69'),
      },
      {
        number: 5,
        points: 2,
        kindLabel: 'Câu 5 · Trigger kiểm soát dữ liệu',
        exercise: findEx('EX-79'),
      },
    ],
  },
  {
    id: 'exam-qlbh-02',
    title: 'Đề thi số 2 · Quản lý Bán hàng (30 phút)',
    database: 'QL_BanHang',
    durationMinutes: 30,
    questions: [
      {
        number: 1,
        points: 2,
        kindLabel: 'Câu 1 · Truy vấn cơ bản (TOP / ORDER BY)',
        exercise: findEx('EX-59'),
      },
      {
        number: 2,
        points: 2,
        kindLabel: 'Câu 2 · Truy vấn kết nối ngoài (LEFT JOIN)',
        exercise: findEx('EX-57'),
      },
      {
        number: 3,
        points: 2,
        kindLabel: 'Câu 3 · Thống kê & Lọc nhóm (GROUP BY / HAVING)',
        exercise: findEx('EX-58'),
      },
      {
        number: 4,
        points: 2,
        kindLabel: 'Câu 4 · Hàm tính toán (Scalar Function)',
        exercise: findEx('EX-74'),
      },
      {
        number: 5,
        points: 2,
        kindLabel: 'Câu 5 · Trigger cập nhật tồn kho (inserted)',
        exercise: findEx('EX-77'),
      },
    ],
  },
  {
    id: 'exam-qltv-03',
    title: 'Đề thi số 3 · Quản lý Thư viện (30 phút)',
    database: 'QL_ThuVien',
    durationMinutes: 30,
    questions: [
      {
        number: 1,
        points: 2,
        kindLabel: 'Câu 1 · Truy vấn phủ định (NOT EXISTS)',
        exercise: findEx('EX-63'),
      },
      {
        number: 2,
        points: 2,
        kindLabel: 'Câu 2 · Truy vấn nhiều bảng & NULL',
        exercise: findEx('EX-64'),
      },
      {
        number: 3,
        points: 2,
        kindLabel: 'Câu 3 · Thống kê sách theo chủ đề',
        exercise: {
          id: 'EXAM-TV-03',
          chapterId: 'chuong-9',
          chapterLabel: 'Đề 3',
          category: 'Đề nghiệp vụ (Blind-Schema)',
          title: 'Thống kê số đầu sách và tổng tồn kho theo chủ đề',
          level: 'Cơ bản',
          topic: 'JOIN / GROUP BY',
          database: 'QL_ThuVien',
          description:
            'Thống kê MaCD, TenCD, SoDauSach và TongTonKho của từng chủ đề sách, sắp xếp giảm dần theo TongTonKho.',
          businessPrompt:
            'Thống kê mã chủ đề, tên chủ đề, số lượng đầu sách và tổng số lượng tồn kho của từng chủ đề sách trong thư viện (sắp xếp giảm dần theo tổng tồn kho).',
          relatedTables: ['ChuDe', 'Sach'],
          requirements: ['Hiển thị: MaCD, TenCD, SoDauSach, TongTonKho'],
          syntaxSummary: ['SELECT cd.MaCD, cd.TenCD, COUNT(s.MaSach) AS SoDauSach, SUM(s.SoLuongTon) AS TongTonKho ...'],
          validationQuery:
            'SELECT cd.MaCD, cd.TenCD, COUNT(s.MaSach) AS SoDauSach, SUM(s.SoLuongTon) AS TongTonKho FROM ChuDe cd JOIN Sach s ON cd.MaCD = s.MaCD GROUP BY cd.MaCD, cd.TenCD ORDER BY TongTonKho DESC;',
          checkOrder: true,
          hints: ['Nối ChuDe với Sach theo MaCD rồi GROUP BY cd.MaCD, cd.TenCD.'],
          solution:
            'SELECT cd.MaCD, cd.TenCD, COUNT(s.MaSach) AS SoDauSach, SUM(s.SoLuongTon) AS TongTonKho FROM ChuDe cd JOIN Sach s ON cd.MaCD = s.MaCD GROUP BY cd.MaCD, cd.TenCD ORDER BY TongTonKho DESC;',
          explanation: 'Dùng COUNT và SUM kết hợp GROUP BY theo chủ đề.',
        },
      },
      {
        number: 4,
        points: 2,
        kindLabel: 'Câu 4 · Hàm đếm sách đang mượn (Scalar Function)',
        exercise: findEx('EX-72'),
      },
      {
        number: 5,
        points: 2,
        kindLabel: 'Câu 5 · Trigger trừ tồn kho khi mượn sách',
        exercise: findEx('EX-80'),
      },
    ],
  },
];

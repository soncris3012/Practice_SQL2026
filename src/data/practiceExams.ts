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
        kindLabel: 'Câu 5 · Trigger trừ tồn kho có kiểm tra (inserted)',
        exercise: findEx('EX-85'),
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
  {
    id: 'exam-qlns-04',
    title: 'Đề thi số 4 · Quản lý Nhân sự & Đề án (30 phút)',
    database: 'QL_NhanSu',
    durationMinutes: 30,
    questions: [
      {
        number: 1,
        points: 2,
        kindLabel: 'Câu 1 · Truy vấn tự kết nối (SELF JOIN)',
        exercise: findEx('EX-60'),
      },
      {
        number: 2,
        points: 2,
        kindLabel: 'Câu 2 · Thống kê & Lọc nhóm phòng ban',
        exercise: findEx('EX-62'),
      },
      {
        number: 3,
        points: 2,
        kindLabel: 'Câu 3 · Truy vấn lồng tương quan (Đề án)',
        exercise: findEx('EX-61'),
      },
      {
        number: 4,
        points: 2,
        kindLabel: 'Câu 4 · Hàm đếm số đề án (Scalar Function)',
        exercise: findEx('EX-75'),
      },
      {
        number: 5,
        points: 2,
        kindLabel: 'Câu 5 · Thủ tục tăng lương phòng ban có kiểm tra',
        exercise: {
          id: 'EXAM-NS-05',
          chapterId: 'chuong-12',
          chapterLabel: 'Đề 4',
          category: 'Thủ tục, Hàm & Trigger (T-SQL)',
          title: 'Thủ tục tăng lương theo phòng ban',
          level: 'Nâng cao',
          topic: 'CREATE PROCEDURE / UPDATE / RAISERROR',
          database: 'QL_NhanSu',
          gradingMode: 'procedural',
          description:
            'Viết thủ tục sp_TangLuongPhong(@MaPB VARCHAR(10), @PhanTram DECIMAL(5,2)): nếu @PhanTram <= 0 hoặc @MaPB không tồn tại thì RAISERROR; ngược lại tăng lương cho tất cả nhân viên phòng @MaPB thêm @PhanTram%.',
          businessPrompt:
            'Viết thủ tục sp_TangLuongPhong nhận mã phòng ban và tỷ lệ phần trăm tăng lương. Nếu phần trăm <= 0 hoặc phòng ban không tồn tại thì báo lỗi; ngược lại cập nhật tăng lương tương ứng cho toàn bộ nhân viên thuộc phòng đó.',
          relatedTables: ['PhongBan', 'NhanVien'],
          requirements: ['Kiểm tra @PhanTram <= 0 và NOT EXISTS trong PhongBan', 'Luong = Luong * (1 + @PhanTram / 100.0)'],
          syntaxSummary: ['UPDATE NhanVien SET Luong = Luong * (1 + @PhanTram / 100.0) WHERE MaPB = @MaPB;'],
          testCalls: [
            "EXEC sp_TangLuongPhong 'PB01', -5;",
            "EXEC sp_TangLuongPhong 'PB_AO', 10;",
            "EXEC sp_TangLuongPhong 'PB01', 10;",
          ],
          validationQuery: "SELECT MaNV, Luong FROM NhanVien WHERE MaPB = 'PB01' ORDER BY MaNV;",
          checkOrder: true,
          requireExactColumnNames: true,
          hints: ['Kiểm tra điều kiện đầu vào bằng IF và RAISERROR trước khi UPDATE NhanVien.'],
          solution:
            "CREATE PROCEDURE sp_TangLuongPhong(@MaPB VARCHAR(10), @PhanTram DECIMAL(5,2))\nAS\nBEGIN\n  IF @PhanTram <= 0\n  BEGIN\n    RAISERROR(N'Tỷ lệ tăng lương phải lớn hơn 0!', 16, 1);\n    RETURN;\n  END;\n  IF NOT EXISTS (SELECT 1 FROM PhongBan WHERE MaPB = @MaPB)\n  BEGIN\n    RAISERROR(N'Phòng ban không tồn tại!', 16, 1);\n    RETURN;\n  END;\n  UPDATE NhanVien SET Luong = Luong * (1 + @PhanTram / 100.0) WHERE MaPB = @MaPB;\nEND;",
          explanation: 'Kiểm tra tham số & khóa ngoại phòng ban trước khi cập nhật lương hàng loạt.',
        },
      },
    ],
  },
];

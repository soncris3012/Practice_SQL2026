import { DatabaseId } from '@/types';

export interface CheatSheetItem {
  id: string;
  chapterRange: string;
  sourceRef: string;
  title: string;
  syntaxLines: string[];
  codeExample: string;
  targetDb?: DatabaseId;
  notes: string[];
}

export const tsqlCheatSheets: CheatSheetItem[] = [
  {
    id: 'cs-1',
    chapterRange: 'Chương 1 - 2',
    sourceRef: 'BaiGiang1.pdf, BaiGiang2.pdf',
    title: 'Mô hình ER -> Mô hình Quan hệ & Toàn vẹn khóa',
    syntaxLines: [
      'Thực thể mạnh E(K, A1, A2) -> Bảng E với PRIMARY KEY (K)',
      'Liên kết 1:N -> Đặt PK của bên (1) làm FOREIGN KEY ở bên (N)',
      'Liên kết M:N -> Tạo bảng trung gian PK = (PK_A, PK_B) + thuộc tính liên kết',
      'Toàn vẹn thực thể: PK NOT NULL & duy nhất; Toàn vẹn tham chiếu: FK khớp PK hoặc NULL',
    ],
    codeExample: `CREATE TABLE Lop (
  MaLop VARCHAR(10) PRIMARY KEY,
  TenLop NVARCHAR(100) NOT NULL,
  MaKhoa VARCHAR(10) NOT NULL,
  FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa)
);`,
    targetDb: 'QL_SinhVien',
    notes: [
      'Thực thể yếu luôn mượn khóa chính của thực thể chủ ghép với khóa bộ phận.',
      'Thuộc tính đa trị tách thành bảng riêng chứa PK của thực thể gốc.',
    ],
  },
  {
    id: 'cs-2',
    chapterRange: 'Chương 3',
    sourceRef: 'BaiGiang3.pdf (Slide 2 - 75)',
    title: 'Đại số Quan hệ ánh xạ sang SQL',
    syntaxLines: [
      'Chọn σ_P(R) -> SELECT * FROM R WHERE P',
      'Chiếu π_A(R) -> SELECT DISTINCT A FROM R',
      'Hợp (R ∪ S) -> UNION | Giao (R ∩ S) -> INTERSECT | Hiệu (R - S) -> EXCEPT',
      'Kết ngoài (R ⟕ S) -> LEFT JOIN | Phép chia (R ÷ S) -> GROUP BY + HAVING COUNT = ...',
    ],
    codeExample: `-- Phép hiệu ĐSQH: Nhân viên chưa có thân nhân
SELECT MaNV FROM NhanVien
EXCEPT
SELECT MaNV FROM ThanNhan;`,
    targetDb: 'QL_NhanSu',
    notes: [
      'Hai quan hệ thực hiện UNION, INTERSECT, EXCEPT bắt buộc phải khả hợp (cùng số cột, tương thích kiểu).',
    ],
  },
  {
    id: 'cs-3',
    chapterRange: 'Chương 4 - 6',
    sourceRef: 'BaiGiang4.pdf - BaiGiang6.pdf',
    title: 'Phụ thuộc hàm, Khóa & Các Dạng Chuẩn (1NF -> BCNF)',
    syntaxLines: [
      '1NF: Mọi thuộc tính chỉ chứa giá trị đơn, nguyên tố (Atomic)',
      '2NF: Đạt 1NF + mọi thuộc tính không khóa phụ thuộc đầy đủ vào toàn bộ khóa',
      '3NF: Đạt 2NF + không có phụ thuộc bắc cầu (X -> A thì X là siêu khóa hoặc A là thuộc tính khóa)',
      'BCNF: Mọi PTH không hiển nhiên X -> A đều có vế trái X là siêu khóa',
    ],
    codeExample: `-- Kiểm chứng vi phạm định danh duy nhất trên dữ liệu thật
SELECT MaSV, MaMH, COUNT(*) AS SoLanThi
FROM KetQua
GROUP BY MaSV, MaMH
HAVING COUNT(*) > 1;`,
    targetDb: 'QL_SinhVien',
    notes: [
      'Phân rã chuẩn hóa về 3NF luôn bảo đảm đồng thời: Nối không mất thông tin (Lossless) và Bảo toàn PTH.',
    ],
  },
  {
    id: 'cs-4',
    chapterRange: 'Chương 7 - 8',
    sourceRef: 'BaiGiang7.pdf - BaiGiang8.pdf',
    title: 'SQL Server Storage, Phân quyền & Backup',
    syntaxLines: [
      'Cấu trúc vật lý SQL Server: Page (8KB, max row 8060B), Extent (8 Pages = 64KB)',
      'Tệp dữ liệu: .mdf (Primary), .ndf (Secondary Filegroup), .ldf (Transaction Log)',
      'Phân quyền: DENY > GRANT > Implicit Deny (chặn mặc định)',
      'Phục hồi: Last Full Backup + Last Differential Backup + All Subsequent Transaction Logs',
    ],
    codeExample: `-- Ví dụ kiểm tra các bảng hiện có trong hệ thống
SELECT name, type FROM sqlite_master
WHERE type IN ('table', 'view');`,
    targetDb: 'QL_SinhVien',
    notes: [
      'Trong quản trị thực tế, luôn đặt FILEGROWTH theo kích thước MB cố định thay vì tỷ lệ %.',
    ],
  },
  {
    id: 'cs-5',
    chapterRange: 'Chương 9',
    sourceRef: 'BaiGiang9.pdf (Slide 2 - 30)',
    title: 'Ngôn ngữ DDL & DML chuẩn T-SQL',
    syntaxLines: [
      'CREATE TABLE T (Id INT IDENTITY(1,1) PRIMARY KEY, Ten NVARCHAR(100) NOT NULL)',
      'ALTER TABLE T ADD Cot NVARCHAR(100) | DROP TABLE T',
      'INSERT INTO T (Cot1, Cot2) VALUES (gt1, N\'gt2\')',
      'UPDATE T SET Cot = gt WHERE dk | DELETE FROM T WHERE dk',
    ],
    codeExample: `UPDATE SinhVien
SET HocBong = HocBong * 1.1
WHERE MaLop = 'CNTT01' AND HocBong > 0;`,
    targetDb: 'QL_SinhVien',
    notes: [
      'Luôn chạy SELECT kiểm tra tập dòng khớp điều kiện WHERE trước khi thực thi UPDATE hoặc DELETE.',
    ],
  },
  {
    id: 'cs-6',
    chapterRange: 'Chương 10',
    sourceRef: 'BaiGiang10.pdf (Slide 2 - 58)',
    title: 'Thứ tự logic SELECT, JOIN, GROUP BY, HAVING & VIEW',
    syntaxLines: [
      'Thứ tự xử lý: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> TOP',
      'Chú ý: Bí danh ở SELECT không dùng được trong WHERE hoặc HAVING',
      'Anti-Join: SELECT A.* FROM A LEFT JOIN B ON A.k = B.k WHERE B.k IS NULL',
      'NOT IN gặp NULL trong subquery sẽ trả về rỗng -> ưu tiên NOT EXISTS hoặc lọc IS NOT NULL',
    ],
    codeExample: `SELECT TOP 5 sv.MaSV, sv.HoTen, l.TenLop, sv.HocBong
FROM SinhVien sv
JOIN Lop l ON sv.MaLop = l.MaLop
ORDER BY sv.HocBong DESC;`,
    targetDb: 'QL_SinhVien',
    notes: [
      'COUNT(*) đếm cả dòng NULL; COUNT(TenCot) và AVG(TenCot) bỏ qua NULL.',
    ],
  },
  {
    id: 'cs-7',
    chapterRange: 'Chương 11',
    sourceRef: 'BaiGiang11.pdf (Slide 2 - 43)',
    title: 'Lập trình T-SQL, Hàm thời gian/chuỗi, CTE & Window',
    syntaxLines: [
      'Biến: DECLARE @x INT = 10; | PRINT @x; | GO (ngắt batch)',
      'Hàm: GETDATE(), ISNULL(a, b), LEN(s), YEAR(d), MONTH(d), DATEDIFF(day, d1, d2)',
      'CTE: WITH CTE AS (SELECT ...) SELECT ... FROM CTE;',
      'Window: ROW_NUMBER() / RANK() / SUM(x) OVER (PARTITION BY p ORDER BY o)',
    ],
    codeExample: `WITH XepHang AS (
  SELECT MaPB, MaNV, HoTen, Luong,
         RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC) AS Hang
  FROM NhanVien WHERE Luong IS NOT NULL
)
SELECT * FROM XepHang WHERE Hang <= 2;`,
    targetDb: 'QL_NhanSu',
    notes: [
      'Ưu tiên xử lý theo tập hợp (Set-based / CASE WHEN) thay vì Con trỏ (Cursor) để đạt hiệu năng cao.',
    ],
  },
  {
    id: 'cs-8',
    chapterRange: 'Chương 12 - 13',
    sourceRef: 'BaiGiang12.pdf - BaiGiang13.pdf',
    title: 'Thủ tục, Hàm UDF, Triggers & Giao dịch ACID',
    syntaxLines: [
      'Transaction: BEGIN TRANSACTION; ... COMMIT; (hoặc ROLLBACK;)',
      '4 tính chất ACID: Atomicity (Nguyên tử), Consistency (Nhất quán), Isolation (Cô lập), Durability (Bền vững)',
      'Trigger SQL Server: bảng tạm INSERTED (dòng mới) và DELETED (dòng cũ)',
      'Stored Proc gọi bằng EXEC; User-Defined Function (dbo.fn_...) nhúng trực tiếp trong SELECT',
    ],
    codeExample: `BEGIN TRANSACTION;
UPDATE SanPham SET GiaBan = GiaBan * 0.95 WHERE MaNCC = 'NCC01';
SELECT MaSP, TenSP, GiaBan FROM SanPham WHERE MaNCC = 'NCC01';
ROLLBACK; -- Thử hoàn nguyên không làm hỏng dữ liệu`,
    targetDb: 'QL_BanHang',
    notes: [
      'Mọi thao tác sửa/xóa hàng loạt nên bọc trong BEGIN TRAN ... ROLLBACK để kiểm tra trước khi COMMIT.',
    ],
  },
];

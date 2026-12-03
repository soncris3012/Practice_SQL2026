import { SampleDatabase } from '@/types';

export const qlSinhVienDb: SampleDatabase = {
  id: 'QL_SinhVien',
  legacyId: 'qlsv',
  name: 'QL_SinhVien',
  displayName: 'QL_SinhVien (Quản lý Sinh viên)',
  description: 'CSDL Quản lý đào tạo đại học gồm Khoa, Lớp, Sinh viên, Môn học và Kết quả thi.',
  initSql: `
PRAGMA foreign_keys = OFF;
DROP TABLE IF EXISTS KetQua;
DROP TABLE IF EXISTS SinhVien;
DROP TABLE IF EXISTS Lop;
DROP TABLE IF EXISTS Khoa;
DROP TABLE IF EXISTS MonHoc;

CREATE TABLE Khoa (
  MaKhoa VARCHAR(10) PRIMARY KEY,
  TenKhoa VARCHAR(100) NOT NULL,
  NamThanhLap INT
);

CREATE TABLE Lop (
  MaLop VARCHAR(10) PRIMARY KEY,
  TenLop VARCHAR(100) NOT NULL,
  MaKhoa VARCHAR(10) NOT NULL,
  FOREIGN KEY (MaKhoa) REFERENCES Khoa(MaKhoa)
);

CREATE TABLE SinhVien (
  MaSV VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  GioiTinh VARCHAR(10) CHECK (GioiTinh IN ('Nam', 'Nữ')),
  NgaySinh DATE,
  QueQuan VARCHAR(100),
  HocBong DECIMAL(18,2) DEFAULT 0,
  MaLop VARCHAR(10) NOT NULL,
  FOREIGN KEY (MaLop) REFERENCES Lop(MaLop)
);

CREATE TABLE MonHoc (
  MaMH VARCHAR(10) PRIMARY KEY,
  TenMH VARCHAR(100) NOT NULL,
  SoTinChi INT NOT NULL CHECK (SoTinChi > 0)
);

CREATE TABLE KetQua (
  MaSV VARCHAR(10) NOT NULL,
  MaMH VARCHAR(10) NOT NULL,
  DiemThi DECIMAL(4,2) CHECK (DiemThi >= 0 AND DiemThi <= 10),
  LanThi INT DEFAULT 1,
  PRIMARY KEY (MaSV, MaMH, LanThi),
  FOREIGN KEY (MaSV) REFERENCES SinhVien(MaSV),
  FOREIGN KEY (MaMH) REFERENCES MonHoc(MaMH)
);

INSERT INTO Khoa (MaKhoa, TenKhoa, NamThanhLap) VALUES
('CNTT', 'Công nghệ Thông tin', 1995),
('HTTT', 'Hệ thống Thông tin', 2002),
('KHMT', 'Khoa học Máy tính', 2008),
('DTVT', 'Điện tử Viễn thông', 1992),
('QTKD', 'Quản trị Kinh doanh', 2015);

INSERT INTO Lop (MaLop, TenLop, MaKhoa) VALUES
('CNTT01', 'Kỹ thuật Phần mềm K18', 'CNTT'),
('CNTT02', 'An toàn Thông tin K18', 'CNTT'),
('HTTT01', 'Hệ thống Quản lý K19', 'HTTT'),
('HTTT02', 'Phân tích Dữ liệu K19', 'HTTT'),
('DTVT01', 'Mạng và Viễn thông K19', 'DTVT'),
('KHMT01', 'Trí tuệ Nhân tạo K20', 'KHMT');

INSERT INTO SinhVien (MaSV, HoTen, GioiTinh, NgaySinh, QueQuan, HocBong, MaLop) VALUES
('SV001', 'Nguyễn Văn An', 'Nam', '2003-05-15', 'Hà Nội', 1200000, 'CNTT01'),
('SV002', 'Trần Thị Bình', 'Nữ', '2003-08-20', 'Nam Định', 1500000, 'CNTT01'),
('SV003', 'Lê Hoàng Cường', 'Nam', '2002-12-01', 'Hải Phòng', 0, 'CNTT02'),
('SV004', 'Phạm Minh Đức', 'Nam', '2003-03-10', 'Đà Nẵng', 800000, 'HTTT01'),
('SV005', 'Vũ Thị Hoa', 'Nữ', '2004-01-25', 'Hà Nội', 2000000, 'CNTT01'),
('SV006', 'Đặng Quốc Huy', 'Nam', '2003-11-18', 'Nghệ An', 0, 'CNTT02'),
('SV007', 'Bùi Lan Hương', 'Nữ', '2002-09-30', 'Thái Bình', 1200000, 'HTTT01'),
('SV008', 'Hoàng Gia Khánh', 'Nam', '2003-07-07', 'Hà Tĩnh', 0, 'DTVT01'),
('SV009', 'Ngô Thu Linh', 'Nữ', '2004-02-14', 'Hà Nội', 1800000, 'CNTT01'),
('SV010', 'Dương Tuấn Nam', 'Nam', '2003-06-22', 'Bắc Ninh', 0, 'DTVT01'),
('SV011', 'Nguyễn Thị Ngọc', 'Nữ', '2004-04-09', 'Hà Nội', 1500000, 'HTTT02'),
('SV012', 'Trịnh Công Sơn', 'Nam', '2003-10-12', 'Thanh Hóa', 600000, 'CNTT02'),
('SV013', 'Lý Hải Yến', 'Nữ', '2004-07-28', 'Hải Phòng', 1800000, 'HTTT02'),
('SV014', 'Võ Minh Quân', 'Nam', '2002-11-05', 'TP. Hồ Chí Minh', 0, 'DTVT01'),
('SV015', 'Nguyễn Hữu Thắng', 'Nam', '2003-01-19', 'Nam Định', 1000000, 'CNTT01'),
('SV016', 'Phan Thảo Vy', 'Nữ', '2004-09-03', 'Nghệ An', 900000, 'HTTT01'),
('SV017', 'Đỗ Gia Bảo', 'Nam', '2003-03-27', 'Hà Nội', 0, 'CNTT02'),
('SV018', 'Tạ Phương Anh', 'Nữ', '2004-12-11', NULL, 500000, 'HTTT02'),
('SV019', 'Lương Đình Khải', 'Nam', '2005-02-20', 'Bắc Giang', NULL, 'DTVT01'),
('SV020', 'Mai Thanh Trúc', 'Nữ', '2005-06-14', 'Quảng Ninh', NULL, 'HTTT01');

INSERT INTO MonHoc (MaMH, TenMH, SoTinChi) VALUES
('CSDL', 'Cơ sở dữ liệu', 3),
('TRR', 'Toán rời rạc', 3),
('CTDL', 'Cấu trúc dữ liệu và giải thuật', 4),
('OOP', 'Lập trình hướng đối tượng', 3),
('MANG', 'Mạng máy tính', 3),
('AI', 'Trí tuệ nhân tạo cơ bản', 3),
('WEB', 'Phát triển ứng dụng Web', 3),
('ATBM', 'An toàn và Bảo mật dữ liệu', 2);

INSERT INTO KetQua (MaSV, MaMH, DiemThi, LanThi) VALUES
('SV001', 'CSDL', 8.5, 1),
('SV001', 'TRR', 7.0, 1),
('SV001', 'CTDL', 9.0, 1),
('SV002', 'CSDL', 9.5, 1),
('SV002', 'TRR', 8.0, 1),
('SV002', 'CTDL', 8.5, 1),
('SV003', 'CSDL', 4.0, 1),
('SV003', 'CSDL', 6.5, 2),
('SV003', 'TRR', 5.5, 1),
('SV004', 'CSDL', 7.5, 1),
('SV004', 'OOP', 8.0, 1),
('SV005', 'CSDL', 9.8, 1),
('SV005', 'CTDL', 9.2, 1),
('SV005', 'TRR', 9.0, 1),
('SV005', 'AI', 9.4, 1),
('SV006', 'CSDL', 4.5, 1),
('SV006', 'CSDL', 5.5, 2),
('SV006', 'MANG', 6.0, 1),
('SV007', 'CSDL', 8.0, 1),
('SV007', 'OOP', 7.5, 1),
('SV008', 'MANG', 7.0, 1),
('SV009', 'CSDL', 9.0, 1),
('SV009', 'AI', 8.8, 1),
('SV010', 'MANG', 4.5, 1),
('SV010', 'MANG', 7.0, 2),
('SV011', 'CSDL', 8.2, 1),
('SV011', 'WEB', 8.7, 1),
('SV012', 'TRR', 3.5, 1),
('SV012', 'TRR', 6.0, 2),
('SV013', 'CSDL', 9.1, 1),
('SV013', 'AI', 8.5, 1),
('SV014', 'MANG', 6.5, 1),
('SV015', 'CSDL', 7.8, 1),
('SV015', 'OOP', 8.4, 1),
('SV016', 'WEB', 7.9, 1),
('SV017', 'CTDL', 4.0, 1),
('SV018', 'CSDL', 7.2, 1);

PRAGMA foreign_keys = ON;
  `,
  tables: [
    {
      name: 'Khoa',
      description: 'Danh mục khoa quản lý đào tạo',
      columns: [
        { name: 'MaKhoa', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenKhoa', type: 'NVARCHAR(100)', nullable: false },
        { name: 'NamThanhLap', type: 'INT', nullable: true },
      ],
    },
    {
      name: 'Lop',
      description: 'Lớp sinh hoạt theo chuyên ngành',
      columns: [
        { name: 'MaLop', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenLop', type: 'NVARCHAR(100)', nullable: false },
        { name: 'MaKhoa', type: 'VARCHAR(10)', fk: { table: 'Khoa', column: 'MaKhoa' }, nullable: false },
      ],
    },
    {
      name: 'SinhVien',
      description: 'Hồ sơ sinh viên toàn trường',
      columns: [
        { name: 'MaSV', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'HoTen', type: 'NVARCHAR(100)', nullable: false },
        { name: 'GioiTinh', type: 'NVARCHAR(10)', nullable: true },
        { name: 'NgaySinh', type: 'DATE', nullable: true },
        { name: 'QueQuan', type: 'NVARCHAR(100)', nullable: true },
        { name: 'HocBong', type: 'DECIMAL(18,2)', nullable: true },
        { name: 'MaLop', type: 'VARCHAR(10)', fk: { table: 'Lop', column: 'MaLop' }, nullable: false },
      ],
    },
    {
      name: 'MonHoc',
      description: 'Học phần trong chương trình đào tạo',
      columns: [
        { name: 'MaMH', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenMH', type: 'NVARCHAR(100)', nullable: false },
        { name: 'SoTinChi', type: 'INT', nullable: false },
      ],
    },
    {
      name: 'KetQua',
      description: 'Bảng điểm thi kết thúc học phần',
      columns: [
        { name: 'MaSV', type: 'VARCHAR(10)', pk: true, fk: { table: 'SinhVien', column: 'MaSV' }, nullable: false },
        { name: 'MaMH', type: 'VARCHAR(10)', pk: true, fk: { table: 'MonHoc', column: 'MaMH' }, nullable: false },
        { name: 'LanThi', type: 'INT', pk: true, nullable: false },
        { name: 'DiemThi', type: 'DECIMAL(4,2)', nullable: true },
      ],
    },
  ],
};

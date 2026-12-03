import { SampleDatabase } from '@/types';

export const qlThuVienDb: SampleDatabase = {
  id: 'QL_ThuVien',
  legacyId: 'qltv',
  name: 'QL_ThuVien',
  displayName: 'QL_ThuVien (Quản lý Thư viện)',
  description: 'CSDL Thư viện gồm Tác giả, Chủ đề, NXB, Đầu sách, Độc giả và Phiếu mượn trả.',
  initSql: `
PRAGMA foreign_keys = OFF;
DROP TABLE IF EXISTS PhieuMuon;
DROP TABLE IF EXISTS Sach;
DROP TABLE IF EXISTS DocGia;
DROP TABLE IF EXISTS ChuDe;
DROP TABLE IF EXISTS NhaXuatBan;
DROP TABLE IF EXISTS TacGia;

CREATE TABLE TacGia (
  MaTG VARCHAR(10) PRIMARY KEY,
  TenTG VARCHAR(100) NOT NULL,
  QueQuan VARCHAR(100)
);

CREATE TABLE ChuDe (
  MaCD VARCHAR(10) PRIMARY KEY,
  TenCD VARCHAR(100) NOT NULL
);

CREATE TABLE NhaXuatBan (
  MaNXB VARCHAR(10) PRIMARY KEY,
  TenNXB VARCHAR(100) NOT NULL,
  DiaChi VARCHAR(150)
);

CREATE TABLE Sach (
  MaSach VARCHAR(10) PRIMARY KEY,
  TenSach VARCHAR(150) NOT NULL,
  GiaBan DECIMAL(18,2) CHECK (GiaBan > 0),
  SoLuongTon INT DEFAULT 0,
  MaCD VARCHAR(10),
  MaNXB VARCHAR(10),
  MaTG VARCHAR(10),
  FOREIGN KEY (MaCD) REFERENCES ChuDe(MaCD),
  FOREIGN KEY (MaNXB) REFERENCES NhaXuatBan(MaNXB),
  FOREIGN KEY (MaTG) REFERENCES TacGia(MaTG)
);

CREATE TABLE DocGia (
  MaDG VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  NgaySinh DATE,
  DiaChi VARCHAR(150)
);

CREATE TABLE PhieuMuon (
  MaPM VARCHAR(10) PRIMARY KEY,
  MaDG VARCHAR(10) NOT NULL,
  MaSach VARCHAR(10) NOT NULL,
  NgayMuon DATE DEFAULT CURRENT_DATE,
  NgayTra DATE,
  TrangThai VARCHAR(30) DEFAULT 'Đang mượn',
  FOREIGN KEY (MaDG) REFERENCES DocGia(MaDG),
  FOREIGN KEY (MaSach) REFERENCES Sach(MaSach)
);

INSERT INTO TacGia (MaTG, TenTG, QueQuan) VALUES
('TG01', 'Chu Thị Hường', 'Hà Nội'),
('TG02', 'Nguyễn Kim Anh', 'Hà Nội'),
('TG03', 'Đặng Văn Đức', 'Nam Định'),
('TG04', 'Abraham Silberschatz', 'Mỹ'),
('TG05', 'Martin Kleppmann', 'Anh'),
('TG06', 'Ramez Elmasri', 'Mỹ');

INSERT INTO ChuDe (MaCD, TenCD) VALUES
('CD01', 'Cơ sở dữ liệu'),
('CD02', 'Khoa học Dữ liệu & AI'),
('CD03', 'Lập trình ứng dụng'),
('CD04', 'Mạng máy tính & Bảo mật'),
('CD05', 'Hệ thống phân tán');

INSERT INTO NhaXuatBan (MaNXB, TenNXB, DiaChi) VALUES
('NXB01', 'NXB Quân đội Nhân dân', 'Hà Nội'),
('NXB02', 'NXB Bách Khoa Hà Nội', 'Hà Nội'),
('NXB03', 'NXB Giáo Dục', 'Hà Nội'),
('NXB04', 'McGraw-Hill Education', 'New York, USA');

INSERT INTO Sach (MaSach, TenSach, GiaBan, SoLuongTon, MaCD, MaNXB, MaTG) VALUES
('S001', 'Giáo trình Cơ sở dữ liệu và SQL Server', 85000, 45, 'CD01', 'NXB01', 'TG01'),
('S002', 'Nguyên lý các hệ cơ sở dữ liệu', 120000, 30, 'CD01', 'NXB02', 'TG02'),
('S003', 'Thiết kế CSDL quan hệ và chuẩn hóa', 95000, 20, 'CD01', 'NXB03', 'TG03'),
('S004', 'Database System Concepts 7th Edition', 450000, 15, 'CD01', 'NXB04', 'TG04'),
('S005', 'Học sâu và Trí tuệ nhân tạo hiện đại', 180000, 25, 'CD02', 'NXB02', 'TG02'),
('S006', 'Lập trình T-SQL nâng cao trong SQL Server', 110000, 50, 'CD03', 'NXB01', 'TG01'),
('S007', 'Designing Data-Intensive Applications', 520000, 12, 'CD05', 'NXB04', 'TG05'),
('S008', 'Fundamentals of Database Systems', 480000, 18, 'CD01', 'NXB04', 'TG06'),
('S009', 'Kiến trúc mạng doanh nghiệp', 135000, 22, 'CD04', 'NXB02', 'TG03'),
('S010', 'Phân tích dữ liệu với SQL và Python', 165000, 35, 'CD02', 'NXB03', 'TG01'),
('S011', 'Bảo mật hệ quản trị CSDL', 140000, 0, 'CD04', 'NXB01', 'TG03'),
('S012', 'Cấu trúc lưu trữ và chỉ mục B-Tree', 125000, 16, 'CD01', 'NXB02', 'TG02'),
('S013', 'Giao dịch phân tán và ACID', 210000, 9, 'CD05', 'NXB01', 'TG05'),
('S014', 'Thực hành SQL qua bài tập lớn', 90000, 40, 'CD01', 'NXB03', 'TG01'),
('S015', 'Nhập môn học máy thống kê', 195000, 14, 'CD02', 'NXB02', 'TG02');

INSERT INTO DocGia (MaDG, HoTen, NgaySinh, DiaChi) VALUES
('DG01', 'Phạm Minh Tuấn', '2003-02-10', 'Cầu Giấy, Hà Nội'),
('DG02', 'Vũ Khánh Linh', '2004-05-18', 'Đống Đa, Hà Nội'),
('DG03', 'Nguyễn Gia Bảo', '2003-09-22', 'Hai Bà Trưng, Hà Nội'),
('DG04', 'Trần Ngọc Minh', '2002-11-12', 'Ba Đình, Hà Nội'),
('DG05', 'Lê Thị Thu Hà', '2004-01-08', 'Thanh Xuân, Hà Nội'),
('DG06', 'Hoàng Anh Đức', '2003-07-19', 'Long Biên, Hà Nội'),
('DG07', 'Đỗ Thu Thảo', '2004-08-25', 'Nam Từ Liêm, Hà Nội'),
('DG08', 'Bùi Quốc Hưng', '2003-03-14', 'Hoàn Kiếm, Hà Nội'),
('DG09', 'Ngô Phương Nhi', '2005-04-02', NULL),
('DG10', 'Võ Hoàng Long', '2003-12-29', 'Tây Hồ, Hà Nội');

INSERT INTO PhieuMuon (MaPM, MaDG, MaSach, NgayMuon, NgayTra, TrangThai) VALUES
('PM01', 'DG01', 'S001', '2025-01-05', '2025-01-19', 'Đã trả'),
('PM02', 'DG01', 'S006', '2025-02-10', NULL, 'Đang mượn'),
('PM03', 'DG02', 'S002', '2025-02-15', NULL, 'Đang mượn'),
('PM04', 'DG03', 'S004', '2025-01-20', '2025-01-28', 'Đã trả'),
('PM05', 'DG04', 'S007', '2025-01-25', '2025-02-14', 'Đã trả'),
('PM06', 'DG05', 'S001', '2025-02-01', '2025-02-09', 'Đã trả'),
('PM07', 'DG05', 'S003', '2025-02-18', NULL, 'Đang mượn'),
('PM08', 'DG06', 'S008', '2025-01-12', NULL, 'Quá hạn'),
('PM09', 'DG07', 'S010', '2025-02-22', '2025-03-01', 'Đã trả'),
('PM10', 'DG08', 'S014', '2025-02-25', NULL, 'Đang mượn'),
('PM11', 'DG01', 'S014', '2025-03-02', '2025-03-10', 'Đã trả'),
('PM12', 'DG02', 'S005', '2025-03-04', NULL, 'Đang mượn'),
('PM13', 'DG03', 'S009', '2025-01-15', NULL, 'Quá hạn'),
('PM14', 'DG04', 'S012', '2025-03-06', '2025-03-14', 'Đã trả'),
('PM15', 'DG06', 'S001', '2025-03-08', NULL, 'Đang mượn');

PRAGMA foreign_keys = ON;
  `,
  tables: [
    {
      name: 'TacGia',
      description: 'Tác giả biên soạn tài liệu',
      columns: [
        { name: 'MaTG', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenTG', type: 'NVARCHAR(100)', nullable: false },
        { name: 'QueQuan', type: 'NVARCHAR(100)', nullable: true },
      ],
    },
    {
      name: 'ChuDe',
      description: 'Phân loại chủ đề sách',
      columns: [
        { name: 'MaCD', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenCD', type: 'NVARCHAR(100)', nullable: false },
      ],
    },
    {
      name: 'NhaXuatBan',
      description: 'Đơn vị xuất bản ấn phẩm',
      columns: [
        { name: 'MaNXB', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenNXB', type: 'NVARCHAR(100)', nullable: false },
        { name: 'DiaChi', type: 'NVARCHAR(150)', nullable: true },
      ],
    },
    {
      name: 'Sach',
      description: 'Kho đầu sách lưu trữ',
      columns: [
        { name: 'MaSach', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenSach', type: 'NVARCHAR(150)', nullable: false },
        { name: 'GiaBan', type: 'DECIMAL(18,2)', nullable: true },
        { name: 'SoLuongTon', type: 'INT', nullable: true },
        { name: 'MaCD', type: 'VARCHAR(10)', fk: { table: 'ChuDe', column: 'MaCD' }, nullable: true },
        { name: 'MaNXB', type: 'VARCHAR(10)', fk: { table: 'NhaXuatBan', column: 'MaNXB' }, nullable: true },
        { name: 'MaTG', type: 'VARCHAR(10)', fk: { table: 'TacGia', column: 'MaTG' }, nullable: true },
      ],
    },
    {
      name: 'DocGia',
      description: 'Danh sách thẻ độc giả',
      columns: [
        { name: 'MaDG', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'HoTen', type: 'NVARCHAR(100)', nullable: false },
        { name: 'NgaySinh', type: 'DATE', nullable: true },
        { name: 'DiaChi', type: 'NVARCHAR(150)', nullable: true },
      ],
    },
    {
      name: 'PhieuMuon',
      description: 'Phiếu mượn trả sách',
      columns: [
        { name: 'MaPM', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'MaDG', type: 'VARCHAR(10)', fk: { table: 'DocGia', column: 'MaDG' }, nullable: false },
        { name: 'MaSach', type: 'VARCHAR(10)', fk: { table: 'Sach', column: 'MaSach' }, nullable: false },
        { name: 'NgayMuon', type: 'DATE', nullable: true },
        { name: 'NgayTra', type: 'DATE', nullable: true },
        { name: 'TrangThai', type: 'NVARCHAR(30)', nullable: true },
      ],
    },
  ],
};

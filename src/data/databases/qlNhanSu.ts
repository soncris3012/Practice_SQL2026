import { SampleDatabase } from '@/types';

export const qlNhanSuDb: SampleDatabase = {
  id: 'QL_NhanSu',
  legacyId: 'qlda',
  name: 'QL_NhanSu',
  displayName: 'QL_NhanSu (Quản lý Nhân sự & Đề án)',
  description: 'CSDL Nhân viên, Phòng ban, Đề án, Phân công và Thân nhân chuẩn giáo trình Elmasri.',
  initSql: `
PRAGMA foreign_keys = OFF;
DROP TABLE IF EXISTS ThanNhan;
DROP TABLE IF EXISTS PhanCong;
DROP TABLE IF EXISTS DiaDiem_Phg;
DROP TABLE IF EXISTS DeAn;
DROP TABLE IF EXISTS NhanVien;
DROP TABLE IF EXISTS PhongBan;

CREATE TABLE PhongBan (
  MaPB VARCHAR(10) PRIMARY KEY,
  TenPB VARCHAR(100) NOT NULL,
  TrPhong VARCHAR(10),
  NgayNhanChuc DATE
);

CREATE TABLE DiaDiem_Phg (
  MaPB VARCHAR(10) NOT NULL,
  DiaDiem VARCHAR(100) NOT NULL,
  PRIMARY KEY (MaPB, DiaDiem),
  FOREIGN KEY (MaPB) REFERENCES PhongBan(MaPB)
);

CREATE TABLE NhanVien (
  MaNV VARCHAR(10) PRIMARY KEY,
  HoTen VARCHAR(100) NOT NULL,
  Phai VARCHAR(10) CHECK (Phai IN ('Nam', 'Nữ')),
  NgaySinh DATE,
  DiaChi VARCHAR(150),
  Luong DECIMAL(18,2),
  MaNQL VARCHAR(10),
  MaPB VARCHAR(10),
  FOREIGN KEY (MaNQL) REFERENCES NhanVien(MaNV),
  FOREIGN KEY (MaPB) REFERENCES PhongBan(MaPB)
);

CREATE TABLE DeAn (
  MaDA VARCHAR(10) PRIMARY KEY,
  TenDA VARCHAR(100) NOT NULL,
  DiaDiemDA VARCHAR(100),
  PhongChuTri VARCHAR(10) NOT NULL,
  FOREIGN KEY (PhongChuTri) REFERENCES PhongBan(MaPB)
);

CREATE TABLE PhanCong (
  MaNV VARCHAR(10) NOT NULL,
  MaDA VARCHAR(10) NOT NULL,
  SoGio DECIMAL(5,1) CHECK (SoGio >= 0),
  PRIMARY KEY (MaNV, MaDA),
  FOREIGN KEY (MaNV) REFERENCES NhanVien(MaNV),
  FOREIGN KEY (MaDA) REFERENCES DeAn(MaDA)
);

CREATE TABLE ThanNhan (
  MaNV VARCHAR(10) NOT NULL,
  TenTN VARCHAR(50) NOT NULL,
  Phai VARCHAR(10) CHECK (Phai IN ('Nam', 'Nữ')),
  NgaySinh DATE,
  QuanHe VARCHAR(30),
  PRIMARY KEY (MaNV, TenTN),
  FOREIGN KEY (MaNV) REFERENCES NhanVien(MaNV)
);

INSERT INTO PhongBan (MaPB, TenPB, TrPhong, NgayNhanChuc) VALUES
('PB01', 'Nghiên cứu & Phát triển', 'NV001', '2018-01-01'),
('PB02', 'Điều hành Kỹ thuật', 'NV003', '2019-06-15'),
('PB03', 'Tài chính Kế toán', 'NV005', '2020-03-01'),
('PB04', 'Nhân sự', 'NV007', '2021-08-01'),
('PB05', 'Pháp chế & Tuân thủ', NULL, NULL);

INSERT INTO DiaDiem_Phg (MaPB, DiaDiem) VALUES
('PB01', 'Hà Nội'),
('PB01', 'Hải Phòng'),
('PB02', 'Hà Nội'),
('PB02', 'Đà Nẵng'),
('PB03', 'TP. Hồ Chí Minh'),
('PB04', 'Hà Nội');

INSERT INTO NhanVien (MaNV, HoTen, Phai, NgaySinh, DiaChi, Luong, MaNQL, MaPB) VALUES
('NV001', 'Đinh Bá Tiến', 'Nam', '1975-01-09', '731 Trần Hưng Đạo, TPHCM', 38000000, NULL, 'PB01'),
('NV002', 'Nguyễn Thanh Tùng', 'Nam', '1980-08-20', '638 Nguyễn Văn Cừ, TPHCM', 24000000, 'NV001', 'PB01'),
('NV003', 'Trần Thị Nhàn', 'Nữ', '1978-07-19', '332 Nguyễn Thái Học, HN', 32000000, NULL, 'PB02'),
('NV004', 'Vương Ngọc Quyền', 'Nam', '1982-06-20', '450 Trưng Vương, HN', 19000000, 'NV003', 'PB02'),
('NV005', 'Lê Thị Hương', 'Nữ', '1985-11-10', '291 Hồ Văn Huê, TPHCM', 28000000, NULL, 'PB03'),
('NV006', 'Phạm Văn Vinh', 'Nam', '1990-12-12', '120 Hoàng Hoa Thám, HN', 16500000, 'NV003', 'PB02'),
('NV007', 'Bùi Ngọc Yến', 'Nữ', '1988-04-05', '45 Lê Duẩn, HN', 25000000, NULL, 'PB04'),
('NV008', 'Trần Hồng Quang', 'Nam', '1993-09-01', '80 Cầu Giấy, HN', 15000000, 'NV001', 'PB01'),
('NV009', 'Đoàn Minh Khôi', 'Nam', '1994-03-14', '15 Láng Hạ, HN', 17500000, 'NV002', 'PB01'),
('NV010', 'Nguyễn Thu Trang', 'Nữ', '1991-05-22', '92 Hai Bà Trưng, HN', 21000000, 'NV005', 'PB03'),
('NV011', 'Hoàng Anh Tuấn', 'Nam', '1989-10-30', '210 Giải Phóng, HN', 18000000, 'NV003', 'PB02'),
('NV012', 'Lê Ngọc Diệp', 'Nữ', '1996-02-18', '33 Kim Mã, HN', 14000000, 'NV007', 'PB04'),
('NV013', 'Phan Quốc Bảo', 'Nam', '1995-07-08', '18 Nguyễn Huệ, Đà Nẵng', 16000000, 'NV004', 'PB02'),
('NV014', 'Vũ Lan Phương', 'Nữ', '1992-12-04', '104 Lê Lợi, TPHCM', 19500000, 'NV005', 'PB03'),
('NV015', 'Ngô Gia Huy', 'Nam', '1997-08-19', NULL, 12500000, 'NV002', 'PB01'),
('NV016', 'Trương Mỹ Linh', 'Nữ', '1998-01-25', '66 Tôn Đức Thắng, HN', NULL, 'NV007', 'PB04');

INSERT INTO DeAn (MaDA, TenDA, DiaDiemDA, PhongChuTri) VALUES
('DA01', 'Sản phẩm X - AI Camera', 'Hà Nội', 'PB01'),
('DA02', 'Sản phẩm Y - ERP Cloud', 'TP. Hồ Chí Minh', 'PB01'),
('DA03', 'Hạ tầng mạng 5G', 'Hà Nội', 'PB02'),
('DA04', 'Số hóa hồ sơ nhân sự', 'Hà Nội', 'PB04'),
('DA05', 'Hệ thống thanh toán nội bộ', 'TP. Hồ Chí Minh', 'PB03'),
('DA06', 'Trung tâm dữ liệu Đà Nẵng', 'Đà Nẵng', 'PB02');

INSERT INTO PhanCong (MaNV, MaDA, SoGio) VALUES
('NV001', 'DA01', 15.0),
('NV001', 'DA02', 10.0),
('NV001', 'DA03', 8.0),
('NV001', 'DA04', 5.0),
('NV001', 'DA05', 4.0),
('NV001', 'DA06', 6.0),
('NV002', 'DA01', 30.0),
('NV002', 'DA02', 12.0),
('NV003', 'DA03', 25.0),
('NV003', 'DA06', 15.0),
('NV004', 'DA03', 35.0),
('NV004', 'DA06', 10.0),
('NV005', 'DA05', 22.0),
('NV006', 'DA03', 38.0),
('NV007', 'DA04', 30.0),
('NV008', 'DA01', 20.0),
('NV008', 'DA02', 15.0),
('NV009', 'DA01', 25.0),
('NV010', 'DA05', 28.0),
('NV011', 'DA03', 18.0),
('NV011', 'DA06', 22.0),
('NV013', 'DA06', 34.0),
('NV014', 'DA05', 16.0);

INSERT INTO ThanNhan (MaNV, TenTN, Phai, NgaySinh, QuanHe) VALUES
('NV001', 'Đinh Trọng An', 'Nam', '2005-04-05', 'Con trai'),
('NV001', 'Nguyễn Thị Mai', 'Nữ', '1977-05-03', 'Vợ'),
('NV002', 'Nguyễn Châu Khang', 'Nam', '2010-10-25', 'Con trai'),
('NV003', 'Trần Hữu Nam', 'Nam', '2008-01-15', 'Con trai'),
('NV005', 'Lê Hoàng Minh', 'Nam', '2012-09-09', 'Con trai'),
('NV004', 'Vương Thảo Chi', 'Nữ', '2014-06-11', 'Con gái'),
('NV007', 'Phạm Tuấn Anh', 'Nam', '1986-08-21', 'Chồng'),
('NV010', 'Nguyễn Bảo An', 'Nữ', '2018-03-30', 'Con gái'),
('NV011', 'Hoàng Minh Trí', 'Nam', '2016-11-12', 'Con trai'),
('NV014', 'Trần Thanh Bình', 'Nam', '1990-02-07', 'Chồng');

PRAGMA foreign_keys = ON;
  `,
  tables: [
    {
      name: 'PhongBan',
      description: 'Các phòng ban chức năng trong công ty',
      columns: [
        { name: 'MaPB', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenPB', type: 'NVARCHAR(100)', nullable: false },
        { name: 'TrPhong', type: 'VARCHAR(10)', fk: { table: 'NhanVien', column: 'MaNV' }, nullable: true },
        { name: 'NgayNhanChuc', type: 'DATE', nullable: true },
      ],
    },
    {
      name: 'DiaDiem_Phg',
      description: 'Trụ sở làm việc theo từng phòng ban',
      columns: [
        { name: 'MaPB', type: 'VARCHAR(10)', pk: true, fk: { table: 'PhongBan', column: 'MaPB' }, nullable: false },
        { name: 'DiaDiem', type: 'NVARCHAR(100)', pk: true, nullable: false },
      ],
    },
    {
      name: 'NhanVien',
      description: 'Hồ sơ cán bộ nhân viên',
      columns: [
        { name: 'MaNV', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'HoTen', type: 'NVARCHAR(100)', nullable: false },
        { name: 'Phai', type: 'NVARCHAR(10)', nullable: true },
        { name: 'NgaySinh', type: 'DATE', nullable: true },
        { name: 'DiaChi', type: 'NVARCHAR(150)', nullable: true },
        { name: 'Luong', type: 'DECIMAL(18,2)', nullable: true },
        { name: 'MaNQL', type: 'VARCHAR(10)', fk: { table: 'NhanVien', column: 'MaNV' }, nullable: true },
        { name: 'MaPB', type: 'VARCHAR(10)', fk: { table: 'PhongBan', column: 'MaPB' }, nullable: true },
      ],
    },
    {
      name: 'DeAn',
      description: 'Danh sách đề án triển khai',
      columns: [
        { name: 'MaDA', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenDA', type: 'NVARCHAR(100)', nullable: false },
        { name: 'DiaDiemDA', type: 'NVARCHAR(100)', nullable: true },
        { name: 'PhongChuTri', type: 'VARCHAR(10)', fk: { table: 'PhongBan', column: 'MaPB' }, nullable: false },
      ],
    },
    {
      name: 'PhanCong',
      description: 'Phân công nhân sự thực hiện đề án',
      columns: [
        { name: 'MaNV', type: 'VARCHAR(10)', pk: true, fk: { table: 'NhanVien', column: 'MaNV' }, nullable: false },
        { name: 'MaDA', type: 'VARCHAR(10)', pk: true, fk: { table: 'DeAn', column: 'MaDA' }, nullable: false },
        { name: 'SoGio', type: 'DECIMAL(5,1)', nullable: true },
      ],
    },
    {
      name: 'ThanNhan',
      description: 'Người thân phụ thuộc của nhân viên',
      columns: [
        { name: 'MaNV', type: 'VARCHAR(10)', pk: true, fk: { table: 'NhanVien', column: 'MaNV' }, nullable: false },
        { name: 'TenTN', type: 'NVARCHAR(50)', pk: true, nullable: false },
        { name: 'Phai', type: 'NVARCHAR(10)', nullable: true },
        { name: 'NgaySinh', type: 'DATE', nullable: true },
        { name: 'QuanHe', type: 'NVARCHAR(30)', nullable: true },
      ],
    },
  ],
};

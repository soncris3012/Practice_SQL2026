import { SampleDatabase } from '@/types';

export const sampleDatabases: Record<'qlsv' | 'qlda' | 'qlbh' | 'qltv', SampleDatabase> = {
  qlsv: {
    id: 'qlsv',
    name: 'Quản lý Sinh viên (QLSV)',
    tagline: 'Mô hình chuẩn đào tạo đại học tín chỉ',
    description: 'Bao gồm các bảng Khoa, Lop, SinhVien, MonHoc, KetQua phục vụ các bài thực hành truy vấn điểm, thống kê xếp loại và quản lý học vụ.',
    initSql: `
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
  GioiTinh VARCHAR(5) CHECK (GioiTinh IN ('Nam', 'Nữ')),
  NgaySinh DATE,
  QueQuan VARCHAR(100),
  HocBong DECIMAL(10,2) DEFAULT 0,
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

-- Dữ liệu mẫu Khoa
INSERT INTO Khoa (MaKhoa, TenKhoa, NamThanhLap) VALUES
('CNTT', 'Công nghệ Thông tin & Truyền thông', 1995),
('HTTT', 'Hệ thống Thông tin Quân sự', 2002),
('KHMT', 'Khoa học Máy tính', 2008),
('DTVT', 'Điện tử Viễn thông', 1992);

-- Dữ liệu mẫu Lớp
INSERT INTO Lop (MaLop, TenLop, MaKhoa) VALUES
('CNTT01', 'Kỹ thuật Phần mềm K18', 'CNTT'),
('CNTT02', 'An toàn Thông tin K18', 'CNTT'),
('HTTT01', 'Hệ thống Quản lý K19', 'HTTT'),
('DTVT01', 'Mạng và Viễn thông K19', 'DTVT');

-- Dữ liệu mẫu Sinh viên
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
('SV010', 'Dương Tuấn Nam', 'Nam', '2003-06-22', 'Bắc Ninh', 0, 'DTVT01');

-- Dữ liệu mẫu Môn học
INSERT INTO MonHoc (MaMH, TenMH, SoTinChi) VALUES
('CSDL', 'Cơ sở dữ liệu', 3),
('TRR', 'Toán rời rạc', 3),
('CTDL', 'Cấu trúc dữ liệu và giải thuật', 4),
('OOP', 'Lập trình hướng đối tượng', 3),
('MANG', 'Mạng máy tính', 3),
('AI', 'Trí tuệ nhân tạo cơ bản', 3);

-- Dữ liệu mẫu Kết quả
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
('SV006', 'CSDL', 5.0, 1),
('SV006', 'MANG', 6.0, 1),
('SV007', 'CSDL', 8.0, 1),
('SV007', 'OOP', 7.5, 1),
('SV008', 'MANG', 7.0, 1),
('SV009', 'CSDL', 9.0, 1),
('SV009', 'AI', 8.8, 1),
('SV010', 'MANG', 4.5, 1),
('SV010', 'MANG', 7.0, 2);
    `,
    tables: [
      {
        name: 'Khoa',
        description: 'Thông tin khoa quản lý đào tạo',
        columns: [
          { name: 'MaKhoa', type: 'VARCHAR(10)', pk: true, description: 'Mã định danh khoa' },
          { name: 'TenKhoa', type: 'VARCHAR(100)', nullable: false, description: 'Tên đầy đủ của khoa' },
          { name: 'NamThanhLap', type: 'INT', description: 'Năm thành lập' },
        ],
      },
      {
        name: 'Lop',
        description: 'Danh sách lớp sinh hoạt',
        columns: [
          { name: 'MaLop', type: 'VARCHAR(10)', pk: true, description: 'Mã lớp' },
          { name: 'TenLop', type: 'VARCHAR(100)', nullable: false, description: 'Tên lớp chuyên ngành' },
          { name: 'MaKhoa', type: 'VARCHAR(10)', fk: { table: 'Khoa', column: 'MaKhoa' }, description: 'Khoa trực thuộc' },
        ],
      },
      {
        name: 'SinhVien',
        description: 'Hồ sơ sinh viên',
        columns: [
          { name: 'MaSV', type: 'VARCHAR(10)', pk: true, description: 'Mã số sinh viên duy nhất' },
          { name: 'HoTen', type: 'VARCHAR(100)', nullable: false, description: 'Họ và tên sinh viên' },
          { name: 'GioiTinh', type: 'VARCHAR(5)', description: 'Giới tính (Nam/Nữ)' },
          { name: 'NgaySinh', type: 'DATE', description: 'Ngày tháng năm sinh' },
          { name: 'QueQuan', type: 'VARCHAR(100)', description: 'Tỉnh/thành quê quán' },
          { name: 'HocBong', type: 'DECIMAL(10,2)', description: 'Số tiền học bổng nhận được (VNĐ)' },
          { name: 'MaLop', type: 'VARCHAR(10)', fk: { table: 'Lop', column: 'MaLop' }, description: 'Mã lớp học' },
        ],
      },
      {
        name: 'MonHoc',
        description: 'Danh mục học phần trong chương trình',
        columns: [
          { name: 'MaMH', type: 'VARCHAR(10)', pk: true, description: 'Mã môn học' },
          { name: 'TenMH', type: 'VARCHAR(100)', nullable: false, description: 'Tên môn học' },
          { name: 'SoTinChi', type: 'INT', nullable: false, description: 'Số tín chỉ của học phần' },
        ],
      },
      {
        name: 'KetQua',
        description: 'Điểm thi kết thúc học phần',
        columns: [
          { name: 'MaSV', type: 'VARCHAR(10)', pk: true, fk: { table: 'SinhVien', column: 'MaSV' }, description: 'Mã sinh viên' },
          { name: 'MaMH', type: 'VARCHAR(10)', pk: true, fk: { table: 'MonHoc', column: 'MaMH' }, description: 'Mã môn học' },
          { name: 'LanThi', type: 'INT', pk: true, description: 'Lần thi (1, 2...)' },
          { name: 'DiemThi', type: 'DECIMAL(4,2)', description: 'Điểm số thang 10' },
        ],
      },
    ],
  },

  qlda: {
    id: 'qlda',
    name: 'Quản lý Công ty & Đề án (QLDA)',
    tagline: 'Mô hình kinh điển từ giáo trình Elmasri & Navathe',
    description: 'Bao gồm Nhân viên, Phòng ban, Đề án, Phân công và Thân nhân, dùng nhiều trong các bài tập ERD, đại số quan hệ và JOIN phức tạp.',
    initSql: `
DROP TABLE IF EXISTS PhanCong;
DROP TABLE IF EXISTS ThanNhan;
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
  Phai VARCHAR(5) CHECK (Phai IN ('Nam', 'Nữ')),
  NgaySinh DATE,
  DiaChi VARCHAR(150),
  Luong DECIMAL(12,2),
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
  Phai VARCHAR(5) CHECK (Phai IN ('Nam', 'Nữ')),
  NgaySinh DATE,
  QuanHe VARCHAR(30),
  PRIMARY KEY (MaNV, TenTN),
  FOREIGN KEY (MaNV) REFERENCES NhanVien(MaNV)
);

-- Seed Phòng ban
INSERT INTO PhongBan (MaPB, TenPB, TrPhong, NgayNhanChuc) VALUES
('PB01', 'Nghiên cứu & Phát triển', 'NV001', '2018-01-01'),
('PB02', 'Điều hành Kỹ thuật', 'NV003', '2019-06-15'),
('PB03', 'Tài chính Kế toán', 'NV005', '2020-03-01'),
('PB04', 'Nhân sự', 'NV007', '2021-08-01');

-- Seed Địa điểm phòng
INSERT INTO DiaDiem_Phg (MaPB, DiaDiem) VALUES
('PB01', 'Hà Nội'),
('PB01', 'Hải Phòng'),
('PB02', 'Hà Nội'),
('PB03', 'TP. Hồ Chí Minh'),
('PB04', 'Hà Nội');

-- Seed Nhân viên
INSERT INTO NhanVien (MaNV, HoTen, Phai, NgaySinh, DiaChi, Luong, MaNQL, MaPB) VALUES
('NV001', 'Đinh Bá Tiến', 'Nam', '1975-01-09', '731 Trần Hưng Đạo, Q5, TPHCM', 30000000, NULL, 'PB01'),
('NV002', 'Nguyễn Thanh Tùng', 'Nam', '1980-08-20', '638 Nguyễn Văn Cừ, Q5, TPHCM', 20000000, 'NV001', 'PB01'),
('NV003', 'Trần Thị Nhàn', 'Nữ', '1978-07-19', '332 Nguyễn Thái Học, Ba Đình, HN', 28000000, NULL, 'PB02'),
('NV004', 'Vương Ngọc Quyền', 'Nam', '1982-06-20', '450 Trưng Vương, Hà Đông, HN', 18000000, 'NV003', 'PB02'),
('NV005', 'Lê Thị Hương', 'Nữ', '1985-11-10', '291 Hồ Văn Huê, Q.PN, TPHCM', 25000000, NULL, 'PB03'),
('NV006', 'Phạm Văn Vinh', 'Nam', '1990-12-12', '120 Hoàng Hoa Thám, HN', 15000000, 'NV003', 'PB02'),
('NV007', 'Bùi Ngọc Yến', 'Nữ', '1988-04-05', '45 Lê Duẩn, Hoàn Kiếm, HN', 22000000, NULL, 'PB04'),
('NV008', 'Trần Hồng Quang', 'Nam', '1993-09-01', '80 Cầu Giấy, HN', 14000000, 'NV001', 'PB01');

-- Update Foreign Key TrPhong
ALTER TABLE PhongBan ADD CONSTRAINT FK_PB_NV FOREIGN KEY (TrPhong) REFERENCES NhanVien(MaNV);

-- Seed Đề án
INSERT INTO DeAn (MaDA, TenDA, DiaDiemDA, PhongChuTri) VALUES
('DA01', 'Sản phẩm X - AI Camera', 'Hà Nội', 'PB01'),
('DA02', 'Sản phẩm Y - ERP Cloud', 'TP. Hồ Chí Minh', 'PB01'),
('DA03', 'Hạ tầng mạng 5G', 'Hà Nội', 'PB02'),
('DA04', 'Số hóa hồ sơ nhân sự', 'Hà Nội', 'PB04');

-- Seed Phân công
INSERT INTO PhanCong (MaNV, MaDA, SoGio) VALUES
('NV001', 'DA01', 32.5),
('NV001', 'DA02', 7.5),
('NV002', 'DA01', 40.0),
('NV003', 'DA03', 25.0),
('NV004', 'DA03', 35.0),
('NV005', 'DA02', 20.0),
('NV006', 'DA03', 38.0),
('NV007', 'DA04', 30.0),
('NV008', 'DA01', 20.0),
('NV008', 'DA02', 15.0);

-- Seed Thân nhân
INSERT INTO ThanNhan (MaNV, TenTN, Phai, NgaySinh, QuanHe) VALUES
('NV001', 'Đinh Trọng An', 'Nam', '2005-04-05', 'Con trai'),
('NV001', 'Nguyễn Thị Mai', 'Nữ', '1977-05-03', 'Vợ'),
('NV002', 'Nguyễn Châu Khang', 'Nam', '2010-10-25', 'Con trai'),
('NV003', 'Trần Hữu Nam', 'Nam', '2008-01-15', 'Con trai'),
('NV005', 'Lê Hoàng Minh', 'Nam', '2012-09-09', 'Con trai');
    `,
    tables: [
      {
        name: 'PhongBan',
        description: 'Danh sách các phòng ban',
        columns: [
          { name: 'MaPB', type: 'VARCHAR(10)', pk: true, description: 'Mã phòng ban' },
          { name: 'TenPB', type: 'VARCHAR(100)', nullable: false, description: 'Tên phòng ban' },
          { name: 'TrPhong', type: 'VARCHAR(10)', fk: { table: 'NhanVien', column: 'MaNV' }, description: 'Mã nhân viên làm trưởng phòng' },
          { name: 'NgayNhanChuc', type: 'DATE', description: 'Ngày nhận chức trưởng phòng' },
        ],
      },
      {
        name: 'NhanVien',
        description: 'Hồ sơ nhân viên',
        columns: [
          { name: 'MaNV', type: 'VARCHAR(10)', pk: true, description: 'Mã nhân viên' },
          { name: 'HoTen', type: 'VARCHAR(100)', nullable: false, description: 'Họ tên nhân viên' },
          { name: 'Phai', type: 'VARCHAR(5)', description: 'Giới tính (Nam/Nữ)' },
          { name: 'NgaySinh', type: 'DATE', description: 'Ngày sinh' },
          { name: 'DiaChi', type: 'VARCHAR(150)', description: 'Địa chỉ cư trú' },
          { name: 'Luong', type: 'DECIMAL(12,2)', description: 'Mức lương hàng tháng (VNĐ)' },
          { name: 'MaNQL', type: 'VARCHAR(10)', fk: { table: 'NhanVien', column: 'MaNV' }, description: 'Mã người quản lý trực tiếp' },
          { name: 'MaPB', type: 'VARCHAR(10)', fk: { table: 'PhongBan', column: 'MaPB' }, description: 'Phòng ban công tác' },
        ],
      },
      {
        name: 'DeAn',
        description: 'Thông tin các đề án của công ty',
        columns: [
          { name: 'MaDA', type: 'VARCHAR(10)', pk: true, description: 'Mã đề án' },
          { name: 'TenDA', type: 'VARCHAR(100)', nullable: false, description: 'Tên đề án' },
          { name: 'DiaDiemDA', type: 'VARCHAR(100)', description: 'Địa điểm triển khai' },
          { name: 'PhongChuTri', type: 'VARCHAR(10)', fk: { table: 'PhongBan', column: 'MaPB' }, description: 'Phòng ban chủ trì' },
        ],
      },
      {
        name: 'PhanCong',
        description: 'Phân công giờ làm việc của nhân viên vào đề án',
        columns: [
          { name: 'MaNV', type: 'VARCHAR(10)', pk: true, fk: { table: 'NhanVien', column: 'MaNV' }, description: 'Mã nhân viên' },
          { name: 'MaDA', type: 'VARCHAR(10)', pk: true, fk: { table: 'DeAn', column: 'MaDA' }, description: 'Mã đề án' },
          { name: 'SoGio', type: 'DECIMAL(5,1)', description: 'Số giờ tham gia/tuần' },
        ],
      },
      {
        name: 'ThanNhan',
        description: 'Người thân phụ thuộc của nhân viên',
        columns: [
          { name: 'MaNV', type: 'VARCHAR(10)', pk: true, fk: { table: 'NhanVien', column: 'MaNV' }, description: 'Mã nhân viên' },
          { name: 'TenTN', type: 'VARCHAR(50)', pk: true, description: 'Tên thân nhân' },
          { name: 'Phai', type: 'VARCHAR(5)', description: 'Giới tính thân nhân' },
          { name: 'NgaySinh', type: 'DATE', description: 'Ngày sinh' },
          { name: 'QuanHe', type: 'VARCHAR(30)', description: 'Mối quan hệ (Vợ, Con trai, Con gái...)' },
        ],
      },
    ],
  },

  qlbh: {
    id: 'qlbh',
    name: 'Quản lý Bán hàng & Hóa đơn (QLBH)',
    tagline: 'Mô hình thương mại điện tử và bán lẻ',
    description: 'Bao gồm Khách hàng, Nhà cung cấp, Sản phẩm, Hóa đơn và Chi tiết hóa đơn, phù hợp với các truy vấn tính toán doanh thu, tồn kho, GROUP BY và ROLLUP.',
    initSql: `
DROP TABLE IF EXISTS CTHoaDon;
DROP TABLE IF EXISTS HoaDon;
DROP TABLE IF EXISTS SanPham;
DROP TABLE IF EXISTS NhaCungCap;
DROP TABLE IF EXISTS KhachHang;

CREATE TABLE KhachHang (
  MaKH VARCHAR(10) PRIMARY KEY,
  TenKH VARCHAR(100) NOT NULL,
  DiaChi VARCHAR(150),
  DienThoai VARCHAR(15),
  Email VARCHAR(100)
);

CREATE TABLE NhaCungCap (
  MaNCC VARCHAR(10) PRIMARY KEY,
  TenNCC VARCHAR(100) NOT NULL,
  DiaChi VARCHAR(150),
  DienThoai VARCHAR(15)
);

CREATE TABLE SanPham (
  MaSP VARCHAR(10) PRIMARY KEY,
  TenSP VARCHAR(100) NOT NULL,
  DonViTinh VARCHAR(20) DEFAULT 'Cái',
  GiaBan DECIMAL(12,2) CHECK (GiaBan > 0),
  SoLuongTon INT DEFAULT 0 CHECK (SoLuongTon >= 0),
  MaNCC VARCHAR(10),
  FOREIGN KEY (MaNCC) REFERENCES NhaCungCap(MaNCC)
);

CREATE TABLE HoaDon (
  MaHD VARCHAR(10) PRIMARY KEY,
  NgayLap DATE DEFAULT CURRENT_DATE,
  MaKH VARCHAR(10) NOT NULL,
  TongTien DECIMAL(14,2) DEFAULT 0,
  TrangThai VARCHAR(30) DEFAULT 'Đã thanh toán',
  FOREIGN KEY (MaKH) REFERENCES KhachHang(MaKH)
);

CREATE TABLE CTHoaDon (
  MaHD VARCHAR(10) NOT NULL,
  MaSP VARCHAR(10) NOT NULL,
  SoLuong INT CHECK (SoLuong > 0),
  DonGia DECIMAL(12,2) CHECK (DonGia > 0),
  PRIMARY KEY (MaHD, MaSP),
  FOREIGN KEY (MaHD) REFERENCES HoaDon(MaHD),
  FOREIGN KEY (MaSP) REFERENCES SanPham(MaSP)
);

-- Seed Khách hàng
INSERT INTO KhachHang (MaKH, TenKH, DiaChi, DienThoai, Email) VALUES
('KH01', 'Công ty TNHH Ánh Dương', 'Hà Nội', '0912345678', 'anhduong@gmail.com'),
('KH02', 'Cửa hàng Bách Hóa Mai Linh', 'Hải Phòng', '0987654321', 'mailinh@gmail.com'),
('KH03', 'Tập đoàn Công nghệ Sao Nam', 'Đà Nẵng', '0905123456', 'saonam@tech.vn'),
('KH04', 'Siêu thị Điện máy Toàn Cầu', 'TPHCM', '0938112233', 'toancau@dienmay.vn'),
('KH05', 'Nguyễn Tuấn Kiệt (Cá nhân)', 'Cần Thơ', '0945998877', 'tuankiet@yahoo.com');

-- Seed Nhà cung cấp
INSERT INTO NhaCungCap (MaNCC, TenNCC, DiaChi, DienThoai) VALUES
('NCC01', 'Tập đoàn Dell Technologies', 'Mỹ Đình, Hà Nội', '0243888999'),
('NCC02', 'Công ty Asus Việt Nam', 'Quận 1, TPHCM', '0283999888'),
('NCC03', 'Logitech Distribution', 'Hải Châu, Đà Nẵng', '02363555666');

-- Seed Sản phẩm
INSERT INTO SanPham (MaSP, TenSP, DonViTinh, GiaBan, SoLuongTon, MaNCC) VALUES
('SP01', 'Laptop Dell XPS 15', 'Chiếc', 38000000, 15, 'NCC01'),
('SP02', 'Màn hình Dell UltraSharp 27', 'Chiếc', 11500000, 28, 'NCC01'),
('SP03', 'Laptop Asus ROG Strix G16', 'Chiếc', 32000000, 10, 'NCC02'),
('SP04', 'Chuột không dây Logitech MX Master 3S', 'Cái', 2400000, 65, 'NCC03'),
('SP05', 'Bàn phím cơ Logitech MX Mechanical', 'Cái', 3600000, 40, 'NCC03'),
('SP06', 'Tai nghe Gaming Asus ROG Cetra', 'Cái', 1850000, 0, 'NCC02');

-- Seed Hóa đơn
INSERT INTO HoaDon (MaHD, NgayLap, MaKH, TongTien, TrangThai) VALUES
('HD01', '2024-01-10', 'KH01', 49500000, 'Đã thanh toán'),
('HD02', '2024-01-15', 'KH02', 12000000, 'Đã thanh toán'),
('HD03', '2024-02-01', 'KH03', 108000000, 'Đã thanh toán'),
('HD04', '2024-02-14', 'KH04', 38000000, 'Đã thanh toán'),
('HD05', '2024-03-05', 'KH01', 7200000, 'Đang xử lý');

-- Seed Chi tiết hóa đơn
INSERT INTO CTHoaDon (MaHD, MaSP, SoLuong, DonGia) VALUES
('HD01', 'SP01', 1, 38000000),
('HD01', 'SP02', 1, 11500000),
('HD02', 'SP04', 5, 2400000),
('HD03', 'SP01', 2, 38000000),
('HD03', 'SP03', 1, 32000000),
('HD04', 'SP01', 1, 38000000),
('HD05', 'SP05', 2, 3600000);
    `,
    tables: [
      {
        name: 'KhachHang',
        description: 'Thông tin đối tác và khách hàng',
        columns: [
          { name: 'MaKH', type: 'VARCHAR(10)', pk: true, description: 'Mã khách hàng' },
          { name: 'TenKH', type: 'VARCHAR(100)', nullable: false, description: 'Tên công ty hoặc khách hàng' },
          { name: 'DiaChi', type: 'VARCHAR(150)', description: 'Địa chỉ liên hệ' },
          { name: 'DienThoai', type: 'VARCHAR(15)', description: 'Số điện thoại' },
          { name: 'Email', type: 'VARCHAR(100)', description: 'Địa chỉ thư điện tử' },
        ],
      },
      {
        name: 'SanPham',
        description: 'Danh mục mặt hàng thiết bị công nghệ',
        columns: [
          { name: 'MaSP', type: 'VARCHAR(10)', pk: true, description: 'Mã sản phẩm' },
          { name: 'TenSP', type: 'VARCHAR(100)', nullable: false, description: 'Tên sản phẩm' },
          { name: 'DonViTinh', type: 'VARCHAR(20)', description: 'Đơn vị tính (Chiếc, Cái...)' },
          { name: 'GiaBan', type: 'DECIMAL(12,2)', description: 'Giá niêm yết' },
          { name: 'SoLuongTon', type: 'INT', description: 'Số lượng còn trong kho' },
          { name: 'MaNCC', type: 'VARCHAR(10)', fk: { table: 'NhaCungCap', column: 'MaNCC' }, description: 'Nhà cung cấp' },
        ],
      },
      {
        name: 'HoaDon',
        description: 'Hóa đơn bán hàng',
        columns: [
          { name: 'MaHD', type: 'VARCHAR(10)', pk: true, description: 'Mã số hóa đơn' },
          { name: 'NgayLap', type: 'DATE', description: 'Ngày phát hành hóa đơn' },
          { name: 'MaKH', type: 'VARCHAR(10)', fk: { table: 'KhachHang', column: 'MaKH' }, description: 'Khách hàng mua' },
          { name: 'TongTien', type: 'DECIMAL(14,2)', description: 'Tổng giá trị đơn hàng' },
          { name: 'TrangThai', type: 'VARCHAR(30)', description: 'Trạng thái thanh toán' },
        ],
      },
      {
        name: 'CTHoaDon',
        description: 'Chi tiết từng dòng sản phẩm trong hóa đơn',
        columns: [
          { name: 'MaHD', type: 'VARCHAR(10)', pk: true, fk: { table: 'HoaDon', column: 'MaHD' }, description: 'Mã hóa đơn' },
          { name: 'MaSP', type: 'VARCHAR(10)', pk: true, fk: { table: 'SanPham', column: 'MaSP' }, description: 'Mã sản phẩm' },
          { name: 'SoLuong', type: 'INT', description: 'Số lượng mua' },
          { name: 'DonGia', type: 'DECIMAL(12,2)', description: 'Đơn giá tại thời điểm xuất hóa đơn' },
        ],
      },
    ],
  },

  qltv: {
    id: 'qltv',
    name: 'Quản lý Thư viện & Đầu sách (QLTV)',
    tagline: 'Mô hình trung tâm thông tin thư viện đại học',
    description: 'Bao gồm Tác giả, Chủ đề, Nhà xuất bản, Sách, Độc giả và Phiếu mượn, được dùng trong các slide thủ tục, hàm và trigger của bài giảng.',
    initSql: `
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
  GiaBan DECIMAL(10,2) CHECK (GiaBan > 0),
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

-- Seed Tác giả
INSERT INTO TacGia (MaTG, TenTG, QueQuan) VALUES
('TG01', 'Chu Thị Hường', 'Hà Nội'),
('TG02', 'Nguyễn Kim Anh', 'Hà Nội'),
('TG03', 'Đặng Văn Đức', 'Nam Định'),
('TG04', 'Abraham Silberschatz', 'Mỹ');

-- Seed Chủ đề
INSERT INTO ChuDe (MaCD, TenCD) VALUES
('CD01', 'Cơ sở dữ liệu'),
('CD02', 'Khoa học Dữ liệu & AI'),
('CD03', 'Lập trình ứng dụng'),
('CD04', 'Mạng máy tính & Bảo mật');

-- Seed NXB
INSERT INTO NhaXuatBan (MaNXB, TenNXB, DiaChi) VALUES
('NXB01', 'NXB Quân đội Nhân dân', 'Hà Nội'),
('NXB02', 'NXB Bách Khoa Hà Nội', 'Hà Nội'),
('NXB03', 'NXB Giáo Dục', 'Hà Nội'),
('NXB04', 'McGraw-Hill Education', 'New York, USA');

-- Seed Sách
INSERT INTO Sach (MaSach, TenSach, GiaBan, SoLuongTon, MaCD, MaNXB, MaTG) VALUES
('S001', 'Giáo trình Cơ sở dữ liệu và Hệ quản trị SQL Server', 85000, 45, 'CD01', 'NXB01', 'TG01'),
('S002', 'Nguyên lý các hệ cơ sở dữ liệu', 120000, 30, 'CD01', 'NXB02', 'TG02'),
('S003', 'Thiết kế cơ sở dữ liệu quan hệ và chuẩn hóa', 95000, 20, 'CD01', 'NXB03', 'TG03'),
('S004', 'Database System Concepts 7th Edition', 450000, 15, 'CD01', 'NXB04', 'TG04'),
('S005', 'Học sâu và Trí tuệ nhân tạo hiện đại', 180000, 25, 'CD02', 'NXB02', 'TG02'),
('S006', 'Lập trình T-SQL nâng cao trong SQL Server', 110000, 50, 'CD03', 'NXB01', 'TG01');

-- Seed Độc giả
INSERT INTO DocGia (MaDG, HoTen, NgaySinh, DiaChi) VALUES
('DG01', 'Phạm Minh Tuấn', '2003-02-10', 'Cầu Giấy, Hà Nội'),
('DG02', 'Vũ Khánh Linh', '2004-05-18', 'Đống Đa, Hà Nội'),
('DG03', 'Nguyễn Gia Bảo', '2003-09-22', 'Hai Bà Trưng, Hà Nội');

-- Seed Phiếu mượn
INSERT INTO PhieuMuon (MaPM, MaDG, MaSach, NgayMuon, NgayTra, TrangThai) VALUES
('PM01', 'DG01', 'S001', '2024-02-01', '2024-02-15', 'Đã trả'),
('PM02', 'DG01', 'S006', '2024-02-20', NULL, 'Đang mượn'),
('PM03', 'DG02', 'S002', '2024-03-01', NULL, 'Đang mượn'),
('PM04', 'DG03', 'S004', '2024-03-05', '2024-03-12', 'Đã trả');
    `,
    tables: [
      {
        name: 'Sach',
        description: 'Kho sách và ấn phẩm',
        columns: [
          { name: 'MaSach', type: 'VARCHAR(10)', pk: true, description: 'Mã cuốn sách' },
          { name: 'TenSach', type: 'VARCHAR(150)', nullable: false, description: 'Tựa đề cuốn sách' },
          { name: 'GiaBan', type: 'DECIMAL(10,2)', description: 'Giá tiền bìa' },
          { name: 'SoLuongTon', type: 'INT', description: 'Số bản lưu trữ' },
          { name: 'MaCD', type: 'VARCHAR(10)', fk: { table: 'ChuDe', column: 'MaCD' }, description: 'Chủ đề phân loại' },
          { name: 'MaNXB', type: 'VARCHAR(10)', fk: { table: 'NhaXuatBan', column: 'MaNXB' }, description: 'Nhà xuất bản' },
          { name: 'MaTG', type: 'VARCHAR(10)', fk: { table: 'TacGia', column: 'MaTG' }, description: 'Tác giả chính' },
        ],
      },
      {
        name: 'DocGia',
        description: 'Hồ sơ thẻ thư viện độc giả',
        columns: [
          { name: 'MaDG', type: 'VARCHAR(10)', pk: true, description: 'Mã độc giả' },
          { name: 'HoTen', type: 'VARCHAR(100)', nullable: false, description: 'Họ tên độc giả' },
          { name: 'NgaySinh', type: 'DATE', description: 'Ngày sinh' },
          { name: 'DiaChi', type: 'VARCHAR(150)', description: 'Địa chỉ cư trú' },
        ],
      },
      {
        name: 'PhieuMuon',
        description: 'Nhật ký mượn và trả sách',
        columns: [
          { name: 'MaPM', type: 'VARCHAR(10)', pk: true, description: 'Mã số phiếu mượn' },
          { name: 'MaDG', type: 'VARCHAR(10)', fk: { table: 'DocGia', column: 'MaDG' }, description: 'Độc giả mượn' },
          { name: 'MaSach', type: 'VARCHAR(10)', fk: { table: 'Sach', column: 'MaSach' }, description: 'Sách được mượn' },
          { name: 'NgayMuon', type: 'DATE', description: 'Ngày mượn' },
          { name: 'NgayTra', type: 'DATE', description: 'Ngày trả thực tế (NULL nếu đang mượn)' },
          { name: 'TrangThai', type: 'VARCHAR(30)', description: 'Tình trạng mượn' },
        ],
      },
    ],
  },
};

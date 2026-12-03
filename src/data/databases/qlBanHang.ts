import { SampleDatabase } from '@/types';

export const qlBanHangDb: SampleDatabase = {
  id: 'QL_BanHang',
  legacyId: 'qlbh',
  name: 'QL_BanHang',
  displayName: 'QL_BanHang (Quản lý Bán hàng)',
  description: 'CSDL thương mại bán lẻ gồm Khách hàng, Nhà cung cấp, Sản phẩm, Hóa đơn và Chi tiết hóa đơn.',
  initSql: `
PRAGMA foreign_keys = OFF;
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
  GiaBan DECIMAL(18,2) CHECK (GiaBan > 0),
  SoLuongTon INT DEFAULT 0 CHECK (SoLuongTon >= 0),
  MaNCC VARCHAR(10),
  FOREIGN KEY (MaNCC) REFERENCES NhaCungCap(MaNCC)
);

CREATE TABLE HoaDon (
  MaHD VARCHAR(10) PRIMARY KEY,
  NgayLap DATE DEFAULT CURRENT_DATE,
  MaKH VARCHAR(10) NOT NULL,
  TongTien DECIMAL(18,2) DEFAULT 0,
  TrangThai VARCHAR(30) DEFAULT 'Đã thanh toán',
  FOREIGN KEY (MaKH) REFERENCES KhachHang(MaKH)
);

CREATE TABLE CTHoaDon (
  MaHD VARCHAR(10) NOT NULL,
  MaSP VARCHAR(10) NOT NULL,
  SoLuong INT CHECK (SoLuong > 0),
  DonGia DECIMAL(18,2) CHECK (DonGia > 0),
  PRIMARY KEY (MaHD, MaSP),
  FOREIGN KEY (MaHD) REFERENCES HoaDon(MaHD),
  FOREIGN KEY (MaSP) REFERENCES SanPham(MaSP)
);

INSERT INTO KhachHang (MaKH, TenKH, DiaChi, DienThoai, Email) VALUES
('KH01', 'Công ty TNHH Ánh Dương', 'Hà Nội', '0912345678', 'anhduong@tech.vn'),
('KH02', 'Cửa hàng Mai Linh', 'Hải Phòng', '0987654321', 'mailinh@shop.vn'),
('KH03', 'Tập đoàn Sao Nam', 'Đà Nẵng', '0905123456', 'saonam@corp.vn'),
('KH04', 'Siêu thị Toàn Cầu', 'TP. Hồ Chí Minh', '0938112233', 'toancau@retail.vn'),
('KH05', 'Nguyễn Tuấn Kiệt', 'Cần Thơ', '0945998877', 'tuankiet@gmail.com'),
('KH06', 'Công ty Minh Phát', 'Hà Nội', '0911223344', 'minhphat@biz.vn'),
('KH07', 'Trần Bảo Ngọc', 'Hà Nội', '0977889900', NULL),
('KH08', 'Trung tâm Tin học Bắc Việt', 'Bắc Ninh', '0966554433', 'bacviet@edu.vn'),
('KH09', 'Lê Thành Công', 'Nghệ An', '0933445566', 'thanhcong@gmail.com'),
('KH10', 'Doanh nghiệp Hòa Bình', 'TP. Hồ Chí Minh', '0909887766', 'hoabinh@biz.vn'),
('KH11', 'Phạm Quỳnh Anh', 'Đà Nẵng', '0922334455', NULL),
('KH12', 'Công ty Tân Tiến', 'Hải Phòng', '0918776655', 'tantien@vn.com'),
('KH13', 'Hoàng Đức Mạnh', 'Nam Định', '0981223344', 'ducmanh@gmail.com'),
('KH14', 'Vũ Thị Minh Thư', 'Hà Nội', NULL, 'minhthu@gmail.com'),
('KH15', 'Cửa hàng Đại Việt', 'Thanh Hóa', '0971234567', NULL),
('KH16', 'Nguyễn Hải Đăng', 'Quảng Ninh', NULL, NULL);

INSERT INTO NhaCungCap (MaNCC, TenNCC, DiaChi, DienThoai) VALUES
('NCC01', 'Dell Technologies Vietnam', 'Mỹ Đình, Hà Nội', '0243888999'),
('NCC02', 'Asus Vietnam', 'Quận 1, TP. Hồ Chí Minh', '0283999888'),
('NCC03', 'Logitech Distribution', 'Hải Châu, Đà Nẵng', '02363555666'),
('NCC04', 'LG Electronics VN', 'Hải An, Hải Phòng', '02253666777'),
('NCC05', 'Lenovo Partner Hub', 'Cầu Giấy, Hà Nội', '0243777888');

INSERT INTO SanPham (MaSP, TenSP, DonViTinh, GiaBan, SoLuongTon, MaNCC) VALUES
('SP01', 'Laptop Dell XPS 15', 'Chiếc', 38000000, 15, 'NCC01'),
('SP02', 'Màn hình Dell UltraSharp 27', 'Chiếc', 11500000, 28, 'NCC01'),
('SP03', 'Laptop Asus ROG Strix G16', 'Chiếc', 32000000, 10, 'NCC02'),
('SP04', 'Chuột Logitech MX Master 3S', 'Cái', 2400000, 65, 'NCC03'),
('SP05', 'Bàn phím Logitech MX Mechanical', 'Cái', 3600000, 40, 'NCC03'),
('SP06', 'Tai nghe Asus ROG Cetra', 'Cái', 1850000, 0, 'NCC02'),
('SP07', 'Màn hình LG UltraWide 34', 'Chiếc', 14200000, 12, 'NCC04'),
('SP08', 'Laptop Dell Latitude 7440', 'Chiếc', 29500000, 18, 'NCC01'),
('SP09', 'Webcam Logitech Brio 4K', 'Cái', 4500000, 22, 'NCC03'),
('SP10', 'Router Wifi Asus RT-AX86U', 'Cái', 5900000, 14, 'NCC02'),
('SP11', 'Màn hình LG 24MP400', 'Chiếc', 3200000, 50, 'NCC04'),
('SP12', 'Chuột Logitech G502 X', 'Cái', 1950000, 35, 'NCC03'),
('SP13', 'Bàn phím Asus ROG Azoth', 'Cái', 6200000, 8, 'NCC02'),
('SP14', 'Dock sạc Dell WD19TBS', 'Cái', 5400000, 0, 'NCC01'),
('SP15', 'Loa Logitech Z407', 'Bộ', 2600000, 19, 'NCC03'),
('SP16', 'Màn hình LG Gram View 16', 'Chiếc', 7800000, 7, 'NCC04'),
('SP17', 'Cáp Thunderbolt 4 Dell', 'Sợi', 950000, 80, 'NCC01'),
('SP18', 'Giá đỡ màn hình LG Ergo', 'Chiếc', 1650000, 25, 'NCC04');

INSERT INTO HoaDon (MaHD, NgayLap, MaKH, TongTien, TrangThai) VALUES
('HD01', '2024-01-10', 'KH01', 49500000, 'Đã thanh toán'),
('HD02', '2024-01-15', 'KH02', 12000000, 'Đã thanh toán'),
('HD03', '2024-02-01', 'KH03', 108000000, 'Đã thanh toán'),
('HD04', '2024-02-14', 'KH04', 38000000, 'Đã thanh toán'),
('HD05', '2024-03-05', 'KH01', 7200000, 'Đang xử lý'),
('HD06', '2024-04-12', 'KH05', 14200000, 'Đã thanh toán'),
('HD07', '2024-05-20', 'KH06', 65400000, 'Đã thanh toán'),
('HD08', '2024-06-18', 'KH07', 6400000, 'Đã thanh toán'),
('HD09', '2024-07-02', 'KH08', 32000000, 'Đã thanh toán'),
('HD10', '2024-08-19', 'KH02', 15600000, 'Đã hủy'),
('HD11', '2024-09-25', 'KH03', 88500000, 'Đã thanh toán'),
('HD12', '2024-10-14', 'KH09', 4500000, 'Đã thanh toán'),
('HD13', '2024-11-08', 'KH10', 29500000, 'Đã thanh toán'),
('HD14', '2024-12-22', 'KH01', 23000000, 'Đã thanh toán'),
('HD15', '2025-01-09', 'KH04', 76000000, 'Đã thanh toán'),
('HD16', '2025-02-17', 'KH11', 6200000, 'Đang xử lý'),
('HD17', '2025-03-11', 'KH12', 40000000, 'Đã thanh toán'),
('HD18', '2025-04-04', 'KH06', 11800000, 'Đã thanh toán'),
('HD19', '2025-05-15', 'KH13', 3900000, 'Đã thanh toán'),
('HD20', '2025-06-01', 'KH03', 28400000, 'Đang xử lý');

INSERT INTO CTHoaDon (MaHD, MaSP, SoLuong, DonGia) VALUES
('HD01', 'SP01', 1, 38000000),
('HD01', 'SP02', 1, 11500000),
('HD02', 'SP04', 5, 2400000),
('HD03', 'SP01', 2, 38000000),
('HD03', 'SP03', 1, 32000000),
('HD04', 'SP01', 1, 38000000),
('HD05', 'SP05', 2, 3600000),
('HD06', 'SP07', 1, 14200000),
('HD07', 'SP08', 2, 29500000),
('HD07', 'SP11', 2, 3200000),
('HD08', 'SP11', 2, 3200000),
('HD09', 'SP11', 10, 3200000),
('HD10', 'SP16', 2, 7800000),
('HD11', 'SP08', 3, 29500000),
('HD12', 'SP09', 1, 4500000),
('HD13', 'SP08', 1, 29500000),
('HD14', 'SP02', 2, 11500000),
('HD15', 'SP01', 2, 38000000),
('HD16', 'SP13', 1, 6200000),
('HD17', 'SP03', 1, 32000000),
('HD17', 'SP04', 2, 2400000),
('HD17', 'SP09', 1, 4600000),
('HD18', 'SP10', 2, 5900000),
('HD19', 'SP12', 2, 1950000),
('HD20', 'SP07', 2, 14200000);

PRAGMA foreign_keys = ON;
  `,
  tables: [
    {
      name: 'KhachHang',
      description: 'Khách hàng cá nhân và doanh nghiệp',
      columns: [
        { name: 'MaKH', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenKH', type: 'NVARCHAR(100)', nullable: false },
        { name: 'DiaChi', type: 'NVARCHAR(150)', nullable: true },
        { name: 'DienThoai', type: 'VARCHAR(15)', nullable: true },
        { name: 'Email', type: 'VARCHAR(100)', nullable: true },
      ],
    },
    {
      name: 'NhaCungCap',
      description: 'Nhà cung cấp thiết bị công nghệ',
      columns: [
        { name: 'MaNCC', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenNCC', type: 'NVARCHAR(100)', nullable: false },
        { name: 'DiaChi', type: 'NVARCHAR(150)', nullable: true },
        { name: 'DienThoai', type: 'VARCHAR(15)', nullable: true },
      ],
    },
    {
      name: 'SanPham',
      description: 'Danh mục sản phẩm kinh doanh',
      columns: [
        { name: 'MaSP', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'TenSP', type: 'NVARCHAR(100)', nullable: false },
        { name: 'DonViTinh', type: 'NVARCHAR(20)', nullable: true },
        { name: 'GiaBan', type: 'DECIMAL(18,2)', nullable: true },
        { name: 'SoLuongTon', type: 'INT', nullable: true },
        { name: 'MaNCC', type: 'VARCHAR(10)', fk: { table: 'NhaCungCap', column: 'MaNCC' }, nullable: true },
      ],
    },
    {
      name: 'HoaDon',
      description: 'Hóa đơn bán hàng',
      columns: [
        { name: 'MaHD', type: 'VARCHAR(10)', pk: true, nullable: false },
        { name: 'NgayLap', type: 'DATE', nullable: true },
        { name: 'MaKH', type: 'VARCHAR(10)', fk: { table: 'KhachHang', column: 'MaKH' }, nullable: false },
        { name: 'TongTien', type: 'DECIMAL(18,2)', nullable: true },
        { name: 'TrangThai', type: 'NVARCHAR(30)', nullable: true },
      ],
    },
    {
      name: 'CTHoaDon',
      description: 'Chi tiết mặt hàng theo hóa đơn',
      columns: [
        { name: 'MaHD', type: 'VARCHAR(10)', pk: true, fk: { table: 'HoaDon', column: 'MaHD' }, nullable: false },
        { name: 'MaSP', type: 'VARCHAR(10)', pk: true, fk: { table: 'SanPham', column: 'MaSP' }, nullable: false },
        { name: 'SoLuong', type: 'INT', nullable: true },
        { name: 'DonGia', type: 'DECIMAL(18,2)', nullable: true },
      ],
    },
  ],
};

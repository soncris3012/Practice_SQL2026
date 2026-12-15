import { Exercise } from '@/types';
import { advancedPracticeExercises } from './advancedExercises';
import { businessPromptsMap } from './businessPrompts';

const basePracticeExercises: Exercise[] = [
  // =========================================================================
  // PHẦN 1: SELECT & LỌC DỮ LIỆU CƠ BẢN (Chương 1, 2, 9)
  // =========================================================================
  {
    id: 'EX-01',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.2 & Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Truy vấn toàn bộ quan hệ SinhVien',
    level: 'Cơ bản',
    topic: 'SELECT *',
    database: 'QL_SinhVien',
    description: 'Lấy toàn bộ bộ dữ liệu (tất cả các cột và các dòng) trong bảng SinhVien.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Lấy đầy đủ tất cả các cột của bảng SinhVien',
      'Không lọc điều kiện WHERE',
    ],
    syntaxSummary: [
      'SELECT * FROM TenBang;',
      'Ký tự * biểu diễn phép chọn toàn bộ thuộc tính của quan hệ.',
    ],
    validationQuery: 'SELECT * FROM SinhVien;',
    hints: [
      'Dùng từ khóa SELECT * FROM theo sau là tên bảng SinhVien.',
    ],
    solution: 'SELECT * FROM SinhVien;',
    explanation: 'Trong SQL, dấu * chọn toàn bộ các cột theo thứ tự định nghĩa trong lược đồ bảng.',
  },
  {
    id: 'EX-02',
    chapterId: 'chuong-3',
    chapterLabel: 'Ch.3 & Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Phép chiếu & Lọc sinh viên có học bổng',
    level: 'Cơ bản',
    topic: 'SELECT / WHERE',
    database: 'QL_SinhVien',
    description:
      'Lấy danh sách MaSV, HoTen và HocBong của các sinh viên có mức học bổng lớn hơn 0.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Chỉ hiển thị 3 cột: MaSV, HoTen, HocBong',
      'Điều kiện lọc: HocBong > 0',
    ],
    syntaxSummary: [
      'SELECT Cot1, Cot2 FROM TenBang WHERE DieuKien;',
      'Tương ứng phép Chọn (σ) và phép Chiếu (π) trong Đại số quan hệ.',
    ],
    validationQuery: 'SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong > 0;',
    requireExactColumnNames: true,
    hints: [
      'Liệt kê 3 cột MaSV, HoTen, HocBong sau SELECT.',
      'Thêm mệnh đề WHERE HocBong > 0.',
    ],
    solution: 'SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong > 0;',
    explanation: 'Mệnh đề WHERE lọc bỏ các dòng có HocBong = 0 hoặc NULL trước khi chiếu 3 cột kết quả.',
  },
  {
    id: 'EX-03',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Lọc đa điều kiện với Unicode N\'...\'',
    level: 'Cơ bản',
    topic: 'AND / Unicode',
    database: 'QL_SinhVien',
    description:
      "Tìm sinh viên có GioiTinh là 'Nữ' và QueQuan ở 'Hà Nội'. Hiển thị MaSV, HoTen, GioiTinh, QueQuan.",
    relatedTables: ['SinhVien'],
    requirements: [
      "Điều kiện: GioiTinh = N'Nữ' AND QueQuan = N'Hà Nội'",
      'Hiển thị 4 cột: MaSV, HoTen, GioiTinh, QueQuan',
    ],
    syntaxSummary: [
      "WHERE Cot1 = N'Giá trị' AND Cot2 = N'Giá trị'",
      "Tiền tố N'...' chuẩn SQL Server dùng cho chuỗi Unicode tiếng Việt (NVARCHAR).",
    ],
    validationQuery:
      "SELECT MaSV, HoTen, GioiTinh, QueQuan FROM SinhVien WHERE GioiTinh = N'Nữ' AND QueQuan = N'Hà Nội';",
    requireExactColumnNames: true,
    hints: [
      'Kết hợp hai điều kiện bằng toán tử logic AND.',
      "Đặt chuỗi trong dấu nháy đơn, có thể dùng tiền tố N'Nữ', N'Hà Nội'.",
    ],
    solution:
      "SELECT MaSV, HoTen, GioiTinh, QueQuan FROM SinhVien WHERE GioiTinh = N'Nữ' AND QueQuan = N'Hà Nội';",
    explanation: 'Toán tử AND yêu cầu mọi điều kiện thành phần cùng đúng trên một bản ghi.',
  },
  {
    id: 'EX-04',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.9 & Ch.10',
    category: 'SELECT & Lọc cơ bản',
    title: 'Xử lý giá trị NULL với IS NULL và ISNULL()',
    level: 'Cơ bản',
    topic: 'NULL & ISNULL',
    database: 'QL_SinhVien',
    description:
      'Tìm các sinh viên bị thiếu thông tin QueQuan hoặc thiếu HocBong (mang giá trị NULL). Hiển thị MaSV, HoTen, QueQuan và HocBongThucTe (dùng ISNULL(HocBong, 0)).',
    relatedTables: ['SinhVien'],
    requirements: [
      'Lọc các dòng có QueQuan IS NULL OR HocBong IS NULL',
      'Hiển thị MaSV, HoTen, QueQuan, ISNULL(HocBong, 0) AS HocBongThucTe',
    ],
    syntaxSummary: [
      'WHERE Cot IS NULL (tuyệt đối không viết Cot = NULL)',
      'ISNULL(BieuThuc, GiaTriThayThe) -> thay NULL bằng giá trị mặc định trong T-SQL.',
    ],
    validationQuery:
      'SELECT MaSV, HoTen, QueQuan, ISNULL(HocBong, 0) AS HocBongThucTe FROM SinhVien WHERE QueQuan IS NULL OR HocBong IS NULL;',
    requireExactColumnNames: true,
    hints: [
      'Dùng QueQuan IS NULL OR HocBong IS NULL trong WHERE.',
      'Trong SELECT, dùng ISNULL(HocBong, 0) AS HocBongThucTe.',
    ],
    solution:
      'SELECT MaSV, HoTen, QueQuan, ISNULL(HocBong, 0) AS HocBongThucTe FROM SinhVien WHERE QueQuan IS NULL OR HocBong IS NULL;',
    explanation:
      'Trong SQL logic 3 giá trị, phép so sánh = NULL luôn trả về UNKNOWN. Phải dùng IS NULL để kiểm tra NULL.',
  },
  {
    id: 'EX-05',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 & Ch.10',
    category: 'SELECT & Lọc cơ bản',
    title: 'Lấy TOP 5 sinh viên học bổng cao nhất',
    level: 'Cơ bản',
    topic: 'SELECT TOP & ORDER BY',
    database: 'QL_SinhVien',
    description:
      'Lấy MaSV, HoTen, HocBong của 5 sinh viên có học bổng cao nhất. Nếu bằng học bổng thì sắp xếp HoTen tăng dần (A-Z).',
    relatedTables: ['SinhVien'],
    requirements: [
      'Sử dụng SELECT TOP 5',
      'Sắp xếp ORDER BY HocBong DESC, HoTen ASC',
    ],
    syntaxSummary: [
      'SELECT TOP N Cot1, Cot2 FROM TenBang ORDER BY Cot1 DESC, Cot2 ASC;',
      'TOP N cắt N dòng đầu tiên sau khi đã sắp xếp.',
    ],
    validationQuery:
      'SELECT TOP 5 MaSV, HoTen, HocBong FROM SinhVien ORDER BY HocBong DESC, HoTen ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Viết SELECT TOP 5 MaSV, HoTen, HocBong FROM SinhVien',
      'Thêm ORDER BY HocBong DESC, HoTen ASC ở cuối câu lệnh.',
    ],
    solution:
      'SELECT TOP 5 MaSV, HoTen, HocBong FROM SinhVien ORDER BY HocBong DESC, HoTen ASC;',
    explanation: 'ORDER BY luôn được đánh giá trước khi TOP 5 trích xuất 5 bản ghi đứng đầu.',
  },
  {
    id: 'EX-06',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Liệt kê danh sách tỉnh/thành không trùng lặp',
    level: 'Cơ bản',
    topic: 'DISTINCT',
    database: 'QL_SinhVien',
    description:
      'Liệt kê các giá trị QueQuan khác nhau của sinh viên (loại bỏ trùng lặp và bỏ qua giá trị NULL).',
    relatedTables: ['SinhVien'],
    requirements: [
      'Chỉ chọn cột QueQuan với DISTINCT',
      'Loại bỏ giá trị NULL bằng WHERE QueQuan IS NOT NULL',
      'Sắp xếp theo QueQuan tăng dần',
    ],
    syntaxSummary: [
      'SELECT DISTINCT Cot FROM TenBang WHERE Cot IS NOT NULL ORDER BY Cot;',
    ],
    validationQuery:
      'SELECT DISTINCT QueQuan FROM SinhVien WHERE QueQuan IS NOT NULL ORDER BY QueQuan ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Dùng SELECT DISTINCT QueQuan FROM SinhVien.',
      'Thêm WHERE QueQuan IS NOT NULL và ORDER BY QueQuan ASC.',
    ],
    solution:
      'SELECT DISTINCT QueQuan FROM SinhVien WHERE QueQuan IS NOT NULL ORDER BY QueQuan ASC;',
    explanation: 'DISTINCT khử trùng lặp trên tập kết quả chiếu (tương ứng phép chiếu toán học của ĐSQH).',
  },
  {
    id: 'EX-07',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Tìm kiếm theo mẫu ký tự với LIKE',
    level: 'Cơ bản',
    topic: 'LIKE Pattern',
    database: 'QL_SinhVien',
    description: "Lấy MaSV và HoTen của các sinh viên mang họ 'Nguyễn'.",
    relatedTables: ['SinhVien'],
    requirements: [
      "Điều kiện: HoTen LIKE N'Nguyễn %'",
      'Hiển thị 2 cột: MaSV, HoTen',
    ],
    syntaxSummary: [
      "WHERE Cot LIKE N'Chuỗi%'",
      'Ký tự % đại diện cho 0 hoặc nhiều ký tự bất kỳ; _ đại diện cho đúng 1 ký tự.',
    ],
    validationQuery: "SELECT MaSV, HoTen FROM SinhVien WHERE HoTen LIKE N'Nguyễn %';",
    requireExactColumnNames: true,
    hints: [
      "Dùng HoTen LIKE N'Nguyễn %' để khớp đúng họ Nguyễn có dấu cách phía sau.",
    ],
    solution: "SELECT MaSV, HoTen FROM SinhVien WHERE HoTen LIKE N'Nguyễn %';",
    explanation: "Mẫu 'Nguyễn %' đảm bảo bắt đầu bằng 'Nguyễn ' thay vì khớp nhầm chữ lót.",
  },
  {
    id: 'EX-08',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Lọc sản phẩm theo khoảng giá (BETWEEN) hoặc hết hàng',
    level: 'Cơ bản',
    topic: 'BETWEEN & OR',
    database: 'QL_BanHang',
    description:
      'Tìm MaSP, TenSP, GiaBan, SoLuongTon của các sản phẩm có GiaBan từ 2.000.000 đến 15.000.000 đồng hoặc đang hết hàng (SoLuongTon = 0).',
    relatedTables: ['SanPham'],
    requirements: [
      'Dùng GiaBan BETWEEN 2000000 AND 15000000 OR SoLuongTon = 0',
      'Sắp xếp GiaBan tăng dần',
    ],
    syntaxSummary: [
      'WHERE (Cot BETWEEN min AND max) OR Cot2 = 0',
      'BETWEEN bao gồm cả hai giá trị biên min và max.',
    ],
    validationQuery:
      'SELECT MaSP, TenSP, GiaBan, SoLuongTon FROM SanPham WHERE (GiaBan BETWEEN 2000000 AND 15000000) OR SoLuongTon = 0 ORDER BY GiaBan ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Kết hợp BETWEEN 2000000 AND 15000000 với OR SoLuongTon = 0.',
    ],
    solution:
      'SELECT MaSP, TenSP, GiaBan, SoLuongTon FROM SanPham WHERE (GiaBan BETWEEN 2000000 AND 15000000) OR SoLuongTon = 0 ORDER BY GiaBan ASC;',
    explanation: 'Toán tử BETWEEN viết gọn cho >= và <=; chú ý ưu tiên phép toán khi kết hợp OR.',
  },
  {
    id: 'EX-09',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Lọc hóa đơn theo danh sách trạng thái với IN',
    level: 'Cơ bản',
    topic: 'Toán tử IN',
    database: 'QL_BanHang',
    description:
      "Lấy MaHD, NgayLap, MaKH, TongTien, TrangThai của các hóa đơn có TrangThai là 'Đang xử lý' hoặc 'Đã hủy'.",
    relatedTables: ['HoaDon'],
    requirements: [
      "Dùng toán tử IN (N'Đang xử lý', N'Đã hủy')",
      'Sắp xếp theo NgayLap giảm dần',
    ],
    syntaxSummary: [
      "WHERE Cot IN (N'Giá trị 1', N'Giá trị 2')",
      'Toán tử IN ngắn gọn hơn nhiều điều kiện OR liên tiếp trên cùng một cột.',
    ],
    validationQuery:
      "SELECT MaHD, NgayLap, MaKH, TongTien, TrangThai FROM HoaDon WHERE TrangThai IN (N'Đang xử lý', N'Đã hủy') ORDER BY NgayLap DESC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      "Viết WHERE TrangThai IN (N'Đang xử lý', N'Đã hủy').",
    ],
    solution:
      "SELECT MaHD, NgayLap, MaKH, TongTien, TrangThai FROM HoaDon WHERE TrangThai IN (N'Đang xử lý', N'Đã hủy') ORDER BY NgayLap DESC;",
    explanation: 'Toán tử IN kiểm tra phần tử thuộc tập hợp hữu hạn các giá trị chỉ định.',
  },
  {
    id: 'EX-10',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9',
    category: 'SELECT & Lọc cơ bản',
    title: 'Liệt kê các phiếu mượn sách chưa trả',
    level: 'Cơ bản',
    topic: 'IS NULL / Thư viện',
    database: 'QL_ThuVien',
    description:
      'Tìm MaPM, MaDG, MaSach, NgayMuon, TrangThai của tất cả các phiếu mượn hiện chưa trả sách (NgayTra IS NULL).',
    relatedTables: ['PhieuMuon'],
    requirements: [
      'Điều kiện NgayTra IS NULL',
      'Sắp xếp theo NgayMuon tăng dần',
    ],
    syntaxSummary: [
      'WHERE NgayTra IS NULL ORDER BY NgayMuon ASC;',
    ],
    validationQuery:
      'SELECT MaPM, MaDG, MaSach, NgayMuon, TrangThai FROM PhieuMuon WHERE NgayTra IS NULL ORDER BY NgayMuon ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Phiếu chưa trả có cột NgayTra nhận giá trị NULL.',
    ],
    solution:
      'SELECT MaPM, MaDG, MaSach, NgayMuon, TrangThai FROM PhieuMuon WHERE NgayTra IS NULL ORDER BY NgayMuon ASC;',
    explanation: 'Bao gồm cả các phiếu Đang mượn và Quá hạn vì cả hai đều chưa ghi nhận ngày trả thực tế.',
  },

  // =========================================================================
  // PHẦN 2: JOIN & ĐẠI SỐ QUAN HỆ (Chương 3, 10)
  // =========================================================================
  {
    id: 'EX-11',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.3 & Ch.10',
    category: 'JOIN & Đại số quan hệ',
    title: 'Kết nối Sinh viên với Lớp (INNER JOIN)',
    level: 'Cơ bản',
    topic: 'INNER JOIN',
    database: 'QL_SinhVien',
    description:
      'Hiển thị MaSV, HoTen, TenLop của tất cả sinh viên bằng cách kết nối bảng SinhVien và Lop.',
    relatedTables: ['SinhVien', 'Lop'],
    requirements: [
      'Kết nối trên điều kiện sv.MaLop = l.MaLop',
      'Hiển thị 3 cột: MaSV, HoTen, TenLop',
    ],
    syntaxSummary: [
      'SELECT a.Cot, b.Cot FROM BangA a INNER JOIN BangB b ON a.Khoa = b.Khoa;',
      'Tương ứng phép Kết nối tự nhiên (⋈) trong Đại số quan hệ.',
    ],
    validationQuery:
      'SELECT sv.MaSV, sv.HoTen, l.TenLop FROM SinhVien sv INNER JOIN Lop l ON sv.MaLop = l.MaLop;',
    requireExactColumnNames: true,
    hints: [
      'Đặt bí danh sv cho SinhVien và l cho Lop.',
      'Điều kiện kết nối: ON sv.MaLop = l.MaLop.',
    ],
    solution:
      'SELECT sv.MaSV, sv.HoTen, l.TenLop FROM SinhVien sv INNER JOIN Lop l ON sv.MaLop = l.MaLop;',
    explanation: 'INNER JOIN ghép mỗi sinh viên với đúng một dòng lớp tương ứng qua khóa ngoại MaLop.',
  },
  {
    id: 'EX-12',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'JOIN & Đại số quan hệ',
    title: 'Kết nối nhiều bảng: Sinh viên - Lớp - Khoa',
    level: 'Trung bình',
    topic: 'Multi-table JOIN',
    database: 'QL_SinhVien',
    description:
      'Hiển thị thông tin MaSV, HoTen, TenLop, TenKhoa của toàn bộ sinh viên trong trường.',
    relatedTables: ['SinhVien', 'Lop', 'Khoa'],
    requirements: [
      'Kết nối SinhVien -> Lop -> Khoa',
      'Hiển thị 4 cột: MaSV, HoTen, TenLop, TenKhoa',
    ],
    syntaxSummary: [
      'FROM A JOIN B ON A.k = B.k JOIN C ON B.k2 = C.k2',
    ],
    validationQuery:
      'SELECT sv.MaSV, sv.HoTen, l.TenLop, k.TenKhoa FROM SinhVien sv JOIN Lop l ON sv.MaLop = l.MaLop JOIN Khoa k ON l.MaKhoa = k.MaKhoa;',
    requireExactColumnNames: true,
    hints: [
      'Viết hai mệnh đề JOIN liên tiếp từ SinhVien sang Lop rồi từ Lop sang Khoa.',
    ],
    solution:
      'SELECT sv.MaSV, sv.HoTen, l.TenLop, k.TenKhoa FROM SinhVien sv JOIN Lop l ON sv.MaLop = l.MaLop JOIN Khoa k ON l.MaKhoa = k.MaKhoa;',
    explanation: 'Kết nối bắc cầu qua bảng trung gian Lop để lấy tên khoa quản lý.',
  },
  {
    id: 'EX-13',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'JOIN & Đại số quan hệ',
    title: 'Tra cứu bảng điểm chi tiết học phần',
    level: 'Trung bình',
    topic: 'JOIN 3 bảng',
    database: 'QL_SinhVien',
    description:
      'Hiển thị danh sách điểm thi gồm: MaSV, HoTen, TenMH, LanThi, DiemThi. Sắp xếp theo MaSV tăng dần, TenMH tăng dần.',
    relatedTables: ['SinhVien', 'KetQua', 'MonHoc'],
    requirements: [
      'Kết nối SinhVien, KetQua và MonHoc',
      'Hiển thị 5 cột đúng tên và thứ tự yêu cầu',
    ],
    syntaxSummary: [
      'SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.LanThi, kq.DiemThi FROM ...',
    ],
    validationQuery:
      'SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.LanThi, kq.DiemThi FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV JOIN MonHoc mh ON kq.MaMH = mh.MaMH ORDER BY sv.MaSV ASC, mh.TenMH ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Bảng KetQua giữ vai trò bảng liên kết N:N giữa SinhVien và MonHoc.',
    ],
    solution:
      'SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.LanThi, kq.DiemThi FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV JOIN MonHoc mh ON kq.MaMH = mh.MaMH ORDER BY sv.MaSV ASC, mh.TenMH ASC;',
    explanation: 'Liên kết nhiều-nhiều (M:N) sau khi chuyển đổi sang mô hình quan hệ được truy vấn qua bảng trung gian.',
  },
  {
    id: 'EX-14',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.3 & Ch.10',
    category: 'JOIN & Đại số quan hệ',
    title: 'Bảo toàn toàn bộ Khoa bằng LEFT JOIN',
    level: 'Trung bình',
    topic: 'LEFT OUTER JOIN',
    database: 'QL_SinhVien',
    description:
      'Liệt kê tất cả các Khoa (MaKhoa, TenKhoa) và TenLop trực thuộc. Nếu khoa chưa có lớp thì TenLop hiển thị NULL.',
    relatedTables: ['Khoa', 'Lop'],
    requirements: [
      'Sử dụng LEFT JOIN từ Khoa sang Lop',
      'Hiển thị MaKhoa, TenKhoa, TenLop',
    ],
    syntaxSummary: [
      'SELECT A.cot, B.cot FROM A LEFT JOIN B ON A.id = B.id;',
      'LEFT JOIN (⟕) giữ lại mọi dòng của bảng bên trái kể cả khi không khớp bên phải.',
    ],
    validationQuery:
      'SELECT k.MaKhoa, k.TenKhoa, l.TenLop FROM Khoa k LEFT JOIN Lop l ON k.MaKhoa = l.MaKhoa;',
    requireExactColumnNames: true,
    hints: [
      'Đặt Khoa bên trái từ khóa LEFT JOIN.',
    ],
    solution:
      'SELECT k.MaKhoa, k.TenKhoa, l.TenLop FROM Khoa k LEFT JOIN Lop l ON k.MaKhoa = l.MaKhoa;',
    explanation: 'Khoa QTKD chưa có lớp nào vẫn xuất hiện với giá trị TenLop = NULL.',
  },
  {
    id: 'EX-15',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.3 & Ch.10',
    category: 'JOIN & Đại số quan hệ',
    title: 'Tìm môn học chưa có ai dự thi (Anti-Join)',
    level: 'Trung bình',
    topic: 'Anti-Join',
    database: 'QL_SinhVien',
    description:
      'Tìm MaMH và TenMH của các môn học hiện chưa có bất kỳ điểm thi nào trong bảng KetQua.',
    relatedTables: ['MonHoc', 'KetQua'],
    requirements: [
      'Dùng LEFT JOIN kết hợp WHERE kq.MaMH IS NULL',
      'Hiển thị MaMH, TenMH',
    ],
    syntaxSummary: [
      'SELECT A.* FROM A LEFT JOIN B ON A.id = B.id WHERE B.id IS NULL;',
      'Mẫu Anti-Join giúp tìm tập phần tử bên A không tồn tại liên kết bên B.',
    ],
    validationQuery:
      'SELECT mh.MaMH, mh.TenMH FROM MonHoc mh LEFT JOIN KetQua kq ON mh.MaMH = kq.MaMH WHERE kq.MaMH IS NULL;',
    requireExactColumnNames: true,
    hints: [
      'LEFT JOIN MonHoc với KetQua theo MaMH, sau đó lọc WHERE kq.MaMH IS NULL.',
    ],
    solution:
      'SELECT mh.MaMH, mh.TenMH FROM MonHoc mh LEFT JOIN KetQua kq ON mh.MaMH = kq.MaMH WHERE kq.MaMH IS NULL;',
    explanation: 'Khi không có dòng khớp bên KetQua, toàn bộ cột phía kq mang giá trị NULL.',
  },
  {
    id: 'EX-16',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'JOIN & Đại số quan hệ',
    title: 'Tự kết nối tìm người quản lý (SELF JOIN)',
    level: 'Trung bình',
    topic: 'SELF JOIN',
    database: 'QL_NhanSu',
    description:
      'Hiển thị MaNV, HoTen (đặt tên cột TenNhanVien) và tên người quản lý trực tiếp (TenQuanLy) của những nhân viên có người quản lý.',
    relatedTables: ['NhanVien'],
    requirements: [
      'Tự nối bảng NhanVien (nv) với chính nó (ql) qua nv.MaNQL = ql.MaNV',
      'Hiển thị 3 cột: MaNV, TenNhanVien, TenQuanLy',
    ],
    syntaxSummary: [
      'SELECT a.HoTen AS TenNhanVien, b.HoTen AS TenQuanLy FROM NhanVien a JOIN NhanVien b ON a.MaNQL = b.MaNV;',
    ],
    validationQuery:
      'SELECT nv.MaNV, nv.HoTen AS TenNhanVien, ql.HoTen AS TenQuanLy FROM NhanVien nv JOIN NhanVien ql ON nv.MaNQL = ql.MaNV;',
    requireExactColumnNames: true,
    hints: [
      'Sử dụng hai bí danh khác nhau (nv và ql) cho cùng bảng NhanVien.',
    ],
    solution:
      'SELECT nv.MaNV, nv.HoTen AS TenNhanVien, ql.HoTen AS TenQuanLy FROM NhanVien nv JOIN NhanVien ql ON nv.MaNQL = ql.MaNV;',
    explanation: 'Liên kết đệ quy 1:N trên chính thực thể NhanVien được giải quyết bằng SELF JOIN.',
  },
  {
    id: 'EX-17',
    chapterId: 'chuong-3',
    chapterLabel: 'Ch.3 (ĐSQH)',
    category: 'JOIN & Đại số quan hệ',
    title: 'Phép hiệu ĐSQH: Nhân viên không có thân nhân',
    level: 'Trung bình',
    topic: 'EXCEPT / MINUS',
    database: 'QL_NhanSu',
    description:
      'Áp dụng phép hiệu tập hợp (π_{MaNV}(NhanVien) − π_{MaNV}(ThanNhan)): Tìm MaNV của các nhân viên chưa khai báo bất kỳ thân nhân nào.',
    relatedTables: ['NhanVien', 'ThanNhan'],
    requirements: [
      'Chỉ trả về cột MaNV',
      'Có thể dùng EXCEPT hoặc LEFT JOIN / NOT EXISTS',
      'Sắp xếp MaNV tăng dần',
    ],
    syntaxSummary: [
      'SELECT MaNV FROM NhanVien EXCEPT SELECT MaNV FROM ThanNhan;',
      'Toán tử EXCEPT trong SQL tương đương trực tiếp với phép Trừ (R - S) của Đại số quan hệ.',
    ],
    validationQuery:
      'SELECT MaNV FROM NhanVien EXCEPT SELECT MaNV FROM ThanNhan ORDER BY MaNV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Lấy toàn bộ MaNV từ NhanVien trừ đi tập MaNV xuất hiện trong ThanNhan bằng EXCEPT.',
    ],
    solution: 'SELECT MaNV FROM NhanVien EXCEPT SELECT MaNV FROM ThanNhan ORDER BY MaNV ASC;',
    explanation: 'Toán tử EXCEPT trả về các giá trị xuất hiện ở tập trên nhưng vắng mặt ở tập dưới.',
  },
  {
    id: 'EX-18',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.3 & Ch.10',
    category: 'JOIN & Đại số quan hệ',
    title: 'Phép hợp ĐSQH: Gộp danh bạ điện thoại (UNION)',
    level: 'Trung bình',
    topic: 'UNION',
    database: 'QL_BanHang',
    description:
      'Tạo danh bạ tổng hợp gồm Ten và DienThoai từ cả hai bảng KhachHang và NhaCungCap (bỏ qua các dòng có DienThoai IS NULL).',
    relatedTables: ['KhachHang', 'NhaCungCap'],
    requirements: [
      'Hiển thị 2 cột: Ten, DienThoai',
      'Loại bỏ các dòng DienThoai IS NULL',
      'Dùng UNION để gộp và khử trùng',
    ],
    syntaxSummary: [
      'SELECT Cot1 AS Ten, Cot2 FROM BangA UNION SELECT Cot1, Cot2 FROM BangB;',
      'Hai tập kết quả phải khả hợp (cùng số cột và tương thích kiểu dữ liệu).',
    ],
    validationQuery:
      'SELECT TenKH AS Ten, DienThoai FROM KhachHang WHERE DienThoai IS NOT NULL UNION SELECT TenNCC AS Ten, DienThoai FROM NhaCungCap WHERE DienThoai IS NOT NULL;',
    requireExactColumnNames: true,
    hints: [
      'Đặt bí danh Ten ở truy vấn SELECT đầu tiên trong UNION.',
      'Lọc DienThoai IS NOT NULL ở cả hai nhánh SELECT.',
    ],
    solution:
      'SELECT TenKH AS Ten, DienThoai FROM KhachHang WHERE DienThoai IS NOT NULL UNION SELECT TenNCC AS Ten, DienThoai FROM NhaCungCap WHERE DienThoai IS NOT NULL;',
    explanation: 'UNION gộp hai tập khả hợp và tự động loại bỏ bản ghi trùng lặp (UNION ALL giữ lại).',
  },
  {
    id: 'EX-19',
    chapterId: 'chuong-3',
    chapterLabel: 'Ch.3 (ĐSQH)',
    category: 'JOIN & Đại số quan hệ',
    title: 'Phép giao ĐSQH: Khách vừa có đơn Đã thanh toán vừa Đang xử lý',
    level: 'Trung bình',
    topic: 'INTERSECT',
    database: 'QL_BanHang',
    description:
      "Tìm MaKH của những khách hàng vừa có ít nhất một hóa đơn 'Đã thanh toán' VÀ vừa có ít nhất một hóa đơn 'Đang xử lý'.",
    relatedTables: ['HoaDon'],
    requirements: [
      'Hiển thị cột MaKH',
      'Sử dụng toán tử INTERSECT (hoặc Subquery/JOIN)',
    ],
    syntaxSummary: [
      'SELECT MaKH FROM HoaDon WHERE ... INTERSECT SELECT MaKH FROM HoaDon WHERE ...;',
      'INTERSECT biểu diễn trực tiếp phép Giao (R ∩ S) trong Đại số quan hệ.',
    ],
    validationQuery:
      "SELECT MaKH FROM HoaDon WHERE TrangThai = N'Đã thanh toán' INTERSECT SELECT MaKH FROM HoaDon WHERE TrangThai = N'Đang xử lý';",
    requireExactColumnNames: true,
    hints: [
      "Viết 2 truy vấn lọc theo 2 trạng thái rồi nối bằng INTERSECT.",
    ],
    solution:
      "SELECT MaKH FROM HoaDon WHERE TrangThai = N'Đã thanh toán' INTERSECT SELECT MaKH FROM HoaDon WHERE TrangThai = N'Đang xử lý';",
    explanation: 'INTERSECT trả về giao của hai tập mã khách hàng thỏa mãn cả hai điều kiện trạng thái.',
  },
  {
    id: 'EX-20',
    chapterId: 'chuong-3',
    chapterLabel: 'Ch.3 (ĐSQH)',
    category: 'JOIN & Đại số quan hệ',
    title: 'Phép chia ĐSQH: Nhân viên tham gia TẤT CẢ đề án',
    level: 'Nâng cao',
    topic: 'Relational Division',
    database: 'QL_NhanSu',
    description:
      'Tìm MaNV và HoTen của những nhân viên được phân công tham gia đầy đủ TẤT CẢ các đề án trong bảng DeAn.',
    relatedTables: ['NhanVien', 'PhanCong', 'DeAn'],
    requirements: [
      'Hiển thị 2 cột: MaNV, HoTen',
      'Số đề án nhân viên tham gia (COUNT(DISTINCT pc.MaDA)) bằng tổng số đề án trong DeAn',
    ],
    syntaxSummary: [
      'GROUP BY nv.MaNV, nv.HoTen HAVING COUNT(DISTINCT pc.MaDA) = (SELECT COUNT(*) FROM DeAn)',
      'Đây là cách cài đặt chuẩn phép chia Đại số quan hệ (R ÷ S) trong SQL.',
    ],
    validationQuery:
      'SELECT nv.MaNV, nv.HoTen FROM NhanVien nv JOIN PhanCong pc ON nv.MaNV = pc.MaNV GROUP BY nv.MaNV, nv.HoTen HAVING COUNT(DISTINCT pc.MaDA) = (SELECT COUNT(*) FROM DeAn);',
    requireExactColumnNames: true,
    hints: [
      'Kết nối NhanVien với PhanCong, gom nhóm theo nv.MaNV, nv.HoTen.',
      'Trong HAVING, so sánh COUNT(DISTINCT pc.MaDA) = (SELECT COUNT(*) FROM DeAn).',
    ],
    solution:
      'SELECT nv.MaNV, nv.HoTen FROM NhanVien nv JOIN PhanCong pc ON nv.MaNV = pc.MaNV GROUP BY nv.MaNV, nv.HoTen HAVING COUNT(DISTINCT pc.MaDA) = (SELECT COUNT(*) FROM DeAn);',
    explanation: 'Nhân viên tham gia đủ 6/6 đề án (NV001) sẽ thỏa mãn đẳng thức đếm tập hợp.',
  },

  // =========================================================================
  // PHẦN 3: GOM NHÓM, THỐNG KÊ & HÀM T-SQL (Chương 10, 11)
  // =========================================================================
  {
    id: 'EX-21',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Hàm tổng hợp & Bản chất NULL với COUNT',
    level: 'Cơ bản',
    topic: 'COUNT(*) vs COUNT(col)',
    database: 'QL_SinhVien',
    description:
      'Thống kê trên toàn bảng SinhVien: Tổng số sinh viên (TongSoSV), số sinh viên có ghi nhận quê quán (CoQueQuan), và tổng tiền học bổng toàn trường (TongHocBong).',
    relatedTables: ['SinhVien'],
    requirements: [
      'TongSoSV dùng COUNT(*)',
      'CoQueQuan dùng COUNT(QueQuan)',
      'TongHocBong dùng SUM(ISNULL(HocBong, 0))',
    ],
    syntaxSummary: [
      'COUNT(*) đếm tất cả các dòng kể cả NULL;',
      'COUNT(Cot) và SUM(Cot) bỏ qua các ô mang giá trị NULL.',
    ],
    validationQuery:
      'SELECT COUNT(*) AS TongSoSV, COUNT(QueQuan) AS CoQueQuan, SUM(ISNULL(HocBong, 0)) AS TongHocBong FROM SinhVien;',
    requireExactColumnNames: true,
    hints: [
      'Đặt đúng bí danh TongSoSV, CoQueQuan, TongHocBong.',
    ],
    solution:
      'SELECT COUNT(*) AS TongSoSV, COUNT(QueQuan) AS CoQueQuan, SUM(ISNULL(HocBong, 0)) AS TongHocBong FROM SinhVien;',
    explanation: 'Có 20 sinh viên nhưng chỉ 19 người có QueQuan khác NULL.',
  },
  {
    id: 'EX-22',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Thống kê sĩ số từng lớp (bao gồm lớp 0 SV)',
    level: 'Trung bình',
    topic: 'LEFT JOIN + GROUP BY',
    database: 'QL_SinhVien',
    description:
      'Thống kê MaLop, TenLop và SoLuongSV của tất cả các lớp học (kể cả lớp chưa có sinh viên phải hiển thị SoLuongSV = 0).',
    relatedTables: ['Lop', 'SinhVien'],
    requirements: [
      'Dùng LEFT JOIN từ Lop sang SinhVien',
      'Đếm bằng COUNT(sv.MaSV) — không dùng COUNT(*) vì dòng NULL vẫn đếm thành 1!',
      'GROUP BY l.MaLop, l.TenLop',
    ],
    syntaxSummary: [
      'SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SoLuongSV FROM Lop l LEFT JOIN SinhVien sv ... GROUP BY l.MaLop, l.TenLop;',
    ],
    validationQuery:
      'SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SoLuongSV FROM Lop l LEFT JOIN SinhVien sv ON l.MaLop = sv.MaLop GROUP BY l.MaLop, l.TenLop ORDER BY SoLuongSV DESC, l.MaLop ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Sắp xếp theo SoLuongSV DESC, l.MaLop ASC.',
      'Dùng COUNT(sv.MaSV) để lớp KHMT01 trả về 0 thay vì 1.',
    ],
    solution:
      'SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SoLuongSV FROM Lop l LEFT JOIN SinhVien sv ON l.MaLop = sv.MaLop GROUP BY l.MaLop, l.TenLop ORDER BY SoLuongSV DESC, l.MaLop ASC;',
    explanation: 'Bẫy phổ biến: dùng COUNT(*) sau LEFT JOIN sẽ đếm dòng có khóa ngoại NULL là 1.',
  },
  {
    id: 'EX-23',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Lọc nhóm điều kiện với HAVING',
    level: 'Trung bình',
    topic: 'HAVING',
    database: 'QL_SinhVien',
    description:
      'Tìm MaLop và SiSo của các lớp có từ 4 sinh viên trở lên.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Gom nhóm theo MaLop',
      'Lọc nhóm bằng HAVING COUNT(MaSV) >= 4',
    ],
    syntaxSummary: [
      'SELECT Nhom, COUNT(*) AS SL FROM Bang GROUP BY Nhom HAVING COUNT(*) >= N;',
      'WHERE lọc trước khi gom nhóm; HAVING lọc sau khi gom nhóm.',
    ],
    validationQuery:
      'SELECT MaLop, COUNT(MaSV) AS SiSo FROM SinhVien GROUP BY MaLop HAVING COUNT(MaSV) >= 4;',
    requireExactColumnNames: true,
    hints: [
      'Không được đặt COUNT(MaSV) >= 4 trong WHERE; hãy đặt trong HAVING.',
    ],
    solution:
      'SELECT MaLop, COUNT(MaSV) AS SiSo FROM SinhVien GROUP BY MaLop HAVING COUNT(MaSV) >= 4;',
    explanation: 'SQL xử lý GROUP BY xong mới áp dụng điều kiện lọc nhóm HAVING.',
  },
  {
    id: 'EX-24',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Điểm trung bình các môn học (AVG & ROUND)',
    level: 'Trung bình',
    topic: 'AVG / ROUND',
    database: 'QL_SinhVien',
    description:
      'Tính điểm thi trung bình của từng môn đã có kết quả thi: MaMH, TenMH, DiemTrungBinh (làm tròn 2 chữ số thập phân). Sắp xếp điểm giảm dần.',
    relatedTables: ['MonHoc', 'KetQua'],
    requirements: [
      'Kết nối MonHoc và KetQua',
      'Dùng ROUND(AVG(kq.DiemThi), 2) AS DiemTrungBinh',
      'Sắp xếp ORDER BY DiemTrungBinh DESC',
    ],
    syntaxSummary: [
      'ROUND(AVG(Cot), 2) AS TenCot',
      'Tất cả cột ở SELECT không nằm trong hàm tổng hợp đều phải có mặt trong GROUP BY.',
    ],
    validationQuery:
      'SELECT mh.MaMH, mh.TenMH, ROUND(AVG(kq.DiemThi), 2) AS DiemTrungBinh FROM MonHoc mh JOIN KetQua kq ON mh.MaMH = kq.MaMH GROUP BY mh.MaMH, mh.TenMH ORDER BY DiemTrungBinh DESC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Gom nhóm theo cả mh.MaMH và mh.TenMH.',
    ],
    solution:
      'SELECT mh.MaMH, mh.TenMH, ROUND(AVG(kq.DiemThi), 2) AS DiemTrungBinh FROM MonHoc mh JOIN KetQua kq ON mh.MaMH = kq.MaMH GROUP BY mh.MaMH, mh.TenMH ORDER BY DiemTrungBinh DESC;',
    explanation: 'ORDER BY thực thi sau SELECT nên có thể sắp xếp theo bí danh DiemTrungBinh.',
  },
  {
    id: 'EX-25',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Thống kê doanh thu theo sản phẩm (Chỉ đơn đã thanh toán)',
    level: 'Trung bình',
    topic: 'WHERE + JOIN + GROUP BY',
    database: 'QL_BanHang',
    description:
      "Tính tổng số lượng bán (TongSoLuong) và tổng doanh thu (DoanhThu = SUM(ct.SoLuong * ct.DonGia)) cho từng sản phẩm trên các hóa đơn 'Đã thanh toán'.",
    relatedTables: ['SanPham', 'CTHoaDon', 'HoaDon'],
    requirements: [
      'Kết nối SanPham, CTHoaDon và HoaDon',
      "Lọc TrangThai = N'Đã thanh toán' bằng WHERE trước khi GROUP BY",
      'Hiển thị MaSP, TenSP, TongSoLuong, DoanhThu sắp xếp DoanhThu giảm dần',
    ],
    syntaxSummary: [
      'SELECT sp.MaSP, sp.TenSP, SUM(ct.SoLuong) AS TongSoLuong, SUM(ct.SoLuong * ct.DonGia) AS DoanhThu',
      'Lọc trạng thái hóa đơn bằng WHERE để tối ưu trước khi gom nhóm.',
    ],
    validationQuery:
      "SELECT sp.MaSP, sp.TenSP, SUM(ct.SoLuong) AS TongSoLuong, SUM(ct.SoLuong * ct.DonGia) AS DoanhThu FROM SanPham sp JOIN CTHoaDon ct ON sp.MaSP = ct.MaSP JOIN HoaDon hd ON ct.MaHD = hd.MaHD WHERE hd.TrangThai = N'Đã thanh toán' GROUP BY sp.MaSP, sp.TenSP ORDER BY DoanhThu DESC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      "Lọc hd.TrangThai = N'Đã thanh toán' trước khi gom nhóm.",
    ],
    solution:
      "SELECT sp.MaSP, sp.TenSP, SUM(ct.SoLuong) AS TongSoLuong, SUM(ct.SoLuong * ct.DonGia) AS DoanhThu FROM SanPham sp JOIN CTHoaDon ct ON sp.MaSP = ct.MaSP JOIN HoaDon hd ON ct.MaHD = hd.MaHD WHERE hd.TrangThai = N'Đã thanh toán' GROUP BY sp.MaSP, sp.TenSP ORDER BY DoanhThu DESC;",
    explanation: 'Loại bỏ sớm các đơn Đang xử lý hoặc Đã hủy giúp con số doanh thu phản ánh chính xác thực tế.',
  },
  {
    id: 'EX-26',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Tìm TOP 3 khách hàng chi tiêu cao nhất',
    level: 'Trung bình',
    topic: 'TOP + GROUP BY',
    database: 'QL_BanHang',
    description:
      "Tìm MaKH, TenKH và TongChiTieu của 3 khách hàng có tổng giá trị hóa đơn 'Đã thanh toán' cao nhất.",
    relatedTables: ['KhachHang', 'HoaDon'],
    requirements: [
      "Chỉ tính các hóa đơn có TrangThai = N'Đã thanh toán'",
      'Dùng SELECT TOP 3 kết hợp ORDER BY TongChiTieu DESC',
    ],
    syntaxSummary: [
      'SELECT TOP 3 kh.MaKH, kh.TenKH, SUM(hd.TongTien) AS TongChiTieu ... ORDER BY TongChiTieu DESC;',
    ],
    validationQuery:
      "SELECT TOP 3 kh.MaKH, kh.TenKH, SUM(hd.TongTien) AS TongChiTieu FROM KhachHang kh JOIN HoaDon hd ON kh.MaKH = hd.MaKH WHERE hd.TrangThai = N'Đã thanh toán' GROUP BY kh.MaKH, kh.TenKH ORDER BY TongChiTieu DESC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Gom nhóm theo kh.MaKH, kh.TenKH và sắp xếp giảm dần theo TongChiTieu.',
    ],
    solution:
      "SELECT TOP 3 kh.MaKH, kh.TenKH, SUM(hd.TongTien) AS TongChiTieu FROM KhachHang kh JOIN HoaDon hd ON kh.MaKH = hd.MaKH WHERE hd.TrangThai = N'Đã thanh toán' GROUP BY kh.MaKH, kh.TenKH ORDER BY TongChiTieu DESC;",
    explanation: 'Kết hợp WHERE, GROUP BY, ORDER BY và TOP 3 theo đúng thứ tự thực thi logic SQL Server.',
  },
  {
    id: 'EX-27',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Thống kê quỹ lương theo phòng ban',
    level: 'Trung bình',
    topic: 'AVG / MAX / MIN',
    database: 'QL_NhanSu',
    description:
      'Tính SoNhanVien, LuongTrungBinh (làm tròn 0 chữ số) và LuongCaoNhat theo từng phòng ban có nhân viên. Sắp xếp LuongTrungBinh giảm dần.',
    relatedTables: ['PhongBan', 'NhanVien'],
    requirements: [
      'Hiển thị TenPB, SoNhanVien, LuongTrungBinh, LuongCaoNhat',
      'AVG(nv.Luong) bỏ qua giá trị NULL (NV016); dùng COUNT(nv.MaNV) cho SoNhanVien',
    ],
    syntaxSummary: [
      'ROUND(AVG(Luong), 0) AS LuongTrungBinh',
    ],
    validationQuery:
      'SELECT pb.TenPB, COUNT(nv.MaNV) AS SoNhanVien, ROUND(AVG(nv.Luong), 0) AS LuongTrungBinh, MAX(nv.Luong) AS LuongCaoNhat FROM PhongBan pb JOIN NhanVien nv ON pb.MaPB = nv.MaPB GROUP BY pb.TenPB ORDER BY LuongTrungBinh DESC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Dùng INNER JOIN để loại phòng ban chưa có nhân viên (PB05).',
    ],
    solution:
      'SELECT pb.TenPB, COUNT(nv.MaNV) AS SoNhanVien, ROUND(AVG(nv.Luong), 0) AS LuongTrungBinh, MAX(nv.Luong) AS LuongCaoNhat FROM PhongBan pb JOIN NhanVien nv ON pb.MaPB = nv.MaPB GROUP BY pb.TenPB ORDER BY LuongTrungBinh DESC;',
    explanation: 'Lưu ý AVG(nv.Luong) tự động bỏ qua nhân viên có Luong = NULL trong khi COUNT(nv.MaNV) vẫn đếm người đó.',
  },
  {
    id: 'EX-28',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Tính số ngày mượn sách bằng hàm DATEDIFF & ISNULL',
    level: 'Trung bình',
    topic: 'DATEDIFF / CONCAT',
    database: 'QL_ThuVien',
    description:
      "Với các phiếu mượn đã phát sinh trong tháng 2/2025 (YEAR(NgayMuon) = 2025 AND MONTH(NgayMuon) = 2), hãy hiển thị MaPM, NhanDe = CONCAT(pm.MaPM, ': ', s.TenSach) và SoNgayMuon tính đến NgayTra (nếu chưa trả dùng mốc '2025-03-15').",
    relatedTables: ['PhieuMuon', 'Sach'],
    requirements: [
      'Hiển thị 3 cột: MaPM, NhanDe, SoNgayMuon',
      "Dùng DATEDIFF(day, pm.NgayMuon, ISNULL(pm.NgayTra, '2025-03-15')) AS SoNgayMuon",
      'Sắp xếp MaPM tăng dần',
    ],
    syntaxSummary: [
      'YEAR(d), MONTH(d), DAY(d): trích xuất thành phần thời gian',
      "DATEDIFF(day, NgayBatDau, ISNULL(NgayKetThuc, '2025-03-15'))",
      "CONCAT(a, ': ', b) hoặc a + ': ' + b: nối chuỗi an toàn",
    ],
    validationQuery:
      "SELECT pm.MaPM, CONCAT(pm.MaPM, ': ', s.TenSach) AS NhanDe, DATEDIFF(day, pm.NgayMuon, ISNULL(pm.NgayTra, '2025-03-15')) AS SoNgayMuon FROM PhieuMuon pm JOIN Sach s ON pm.MaSach = s.MaSach WHERE YEAR(pm.NgayMuon) = 2025 AND MONTH(pm.NgayMuon) = 2 ORDER BY pm.MaPM ASC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Kết nối PhieuMuon và Sach qua MaSach.',
      "Lọc YEAR(pm.NgayMuon) = 2025 AND MONTH(pm.NgayMuon) = 2.",
    ],
    solution:
      "SELECT pm.MaPM, CONCAT(pm.MaPM, ': ', s.TenSach) AS NhanDe, DATEDIFF(day, pm.NgayMuon, ISNULL(pm.NgayTra, '2025-03-15')) AS SoNgayMuon FROM PhieuMuon pm JOIN Sach s ON pm.MaSach = s.MaSach WHERE YEAR(pm.NgayMuon) = 2025 AND MONTH(pm.NgayMuon) = 2 ORDER BY pm.MaPM ASC;",
    explanation: 'Các hàm T-SQL ngày tháng kết hợp ISNULL giúp xử lý mượt các mốc thời gian chưa hoàn tất.',
  },
  {
    id: 'EX-29',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Phân loại kết quả thi bằng biểu thức CASE WHEN',
    level: 'Trung bình',
    topic: 'CASE WHEN',
    database: 'QL_SinhVien',
    description:
      "Lấy điểm thi môn 'CSDL' (lần 1): MaSV, DiemThi, và cột XepLoai theo quy tắc: >= 9.0 là 'Xuất sắc', >= 8.0 là 'Giỏi', >= 6.5 là 'Khá', >= 5.0 là 'Trung bình', dưới 5.0 là 'Không đạt'.",
    relatedTables: ['KetQua'],
    requirements: [
      "Lọc MaMH = 'CSDL' AND LanThi = 1",
      'Dùng CASE WHEN ... THEN ... ELSE ... END AS XepLoai',
      'Sắp xếp DiemThi giảm dần, MaSV tăng dần',
    ],
    syntaxSummary: [
      "CASE WHEN Diem >= 9.0 THEN N'Xuất sắc' WHEN Diem >= 8.0 THEN N'Giỏi' ELSE N'Khác' END",
    ],
    validationQuery:
      "SELECT MaSV, DiemThi, CASE WHEN DiemThi >= 9.0 THEN N'Xuất sắc' WHEN DiemThi >= 8.0 THEN N'Giỏi' WHEN DiemThi >= 6.5 THEN N'Khá' WHEN DiemThi >= 5.0 THEN N'Trung bình' ELSE N'Không đạt' END AS XepLoai FROM KetQua WHERE MaMH = 'CSDL' AND LanThi = 1 ORDER BY DiemThi DESC, MaSV ASC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Đặt các điều kiện CASE WHEN theo thứ tự ngưỡng điểm giảm dần từ 9.0 xuống 5.0.',
    ],
    solution:
      "SELECT MaSV, DiemThi, CASE WHEN DiemThi >= 9.0 THEN N'Xuất sắc' WHEN DiemThi >= 8.0 THEN N'Giỏi' WHEN DiemThi >= 6.5 THEN N'Khá' WHEN DiemThi >= 5.0 THEN N'Trung bình' ELSE N'Không đạt' END AS XepLoai FROM KetQua WHERE MaMH = 'CSDL' AND LanThi = 1 ORDER BY DiemThi DESC, MaSV ASC;",
    explanation: 'CASE WHEN đánh giá từ trên xuống dưới và dừng ở nhánh đầu tiên thỏa mãn.',
  },

  // =========================================================================
  // PHẦN 4: SUBQUERY, EXISTS, CTE & WINDOW FUNCTIONS (Chương 10, 11)
  // =========================================================================
  {
    id: 'EX-30',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'Subquery, CTE & Window',
    title: 'Sinh viên đạt học bổng cao nhất (Scalar Subquery)',
    level: 'Trung bình',
    topic: 'Scalar Subquery',
    database: 'QL_SinhVien',
    description:
      'Tìm MaSV, HoTen, HocBong của những sinh viên có mức học bổng bằng mức cao nhất toàn trường.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Dùng truy vấn con tìm MAX(HocBong)',
      'So sánh bằng = (trả về được nhiều SV nếu đồng hạng)',
    ],
    syntaxSummary: [
      'WHERE Cot = (SELECT MAX(Cot) FROM Bang);',
    ],
    validationQuery:
      'SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong = (SELECT MAX(HocBong) FROM SinhVien);',
    requireExactColumnNames: true,
    hints: [
      'Truy vấn con trả về 1 giá trị duy nhất: (SELECT MAX(HocBong) FROM SinhVien).',
    ],
    solution:
      'SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong = (SELECT MAX(HocBong) FROM SinhVien);',
    explanation: 'Khác với TOP 1, cách viết với MAX() bảo toàn được toàn bộ các bản ghi đồng hạng cao nhất.',
  },
  {
    id: 'EX-31',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'Subquery, CTE & Window',
    title: 'Điểm thi cao hơn mức trung bình môn CSDL',
    level: 'Trung bình',
    topic: 'Subquery lồng nhau',
    database: 'QL_SinhVien',
    description:
      "Tìm MaSV, HoTen, DiemThi của sinh viên có điểm thi môn 'CSDL' lớn hơn điểm trung bình của toàn môn 'CSDL'.",
    relatedTables: ['SinhVien', 'KetQua'],
    requirements: [
      'Hiển thị 3 cột: MaSV, HoTen, DiemThi',
      "So sánh kq.DiemThi > (SELECT AVG(DiemThi) FROM KetQua WHERE MaMH = 'CSDL')",
      'Sắp xếp DiemThi giảm dần',
    ],
    syntaxSummary: [
      "WHERE kq.MaMH = 'CSDL' AND kq.DiemThi > (SELECT AVG(DiemThi) FROM KetQua WHERE MaMH = 'CSDL')",
    ],
    validationQuery:
      "SELECT sv.MaSV, sv.HoTen, kq.DiemThi FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV WHERE kq.MaMH = 'CSDL' AND kq.DiemThi > (SELECT AVG(DiemThi) FROM KetQua WHERE MaMH = 'CSDL') ORDER BY kq.DiemThi DESC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Kết nối SinhVien và KetQua để lấy thêm HoTen.',
    ],
    solution:
      "SELECT sv.MaSV, sv.HoTen, kq.DiemThi FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV WHERE kq.MaMH = 'CSDL' AND kq.DiemThi > (SELECT AVG(DiemThi) FROM KetQua WHERE MaMH = 'CSDL') ORDER BY kq.DiemThi DESC;",
    explanation: 'Cho phép so sánh từng dòng với giá trị tổng hợp mà không cần GROUP BY.',
  },
  {
    id: 'EX-32',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'Subquery, CTE & Window',
    title: 'Sinh viên chưa từng có điểm thi nào (NOT IN an toàn)',
    level: 'Trung bình',
    topic: 'NOT IN / NOT EXISTS',
    database: 'QL_SinhVien',
    description:
      'Tìm MaSV và HoTen của các sinh viên chưa từng tham gia dự thi bất kỳ môn nào.',
    relatedTables: ['SinhVien', 'KetQua'],
    requirements: [
      'Hiển thị MaSV, HoTen',
      'Dùng NOT IN (SELECT DISTINCT MaSV FROM KetQua WHERE MaSV IS NOT NULL) hoặc NOT EXISTS',
    ],
    syntaxSummary: [
      'WHERE MaSV NOT IN (SELECT MaSV FROM KetQua WHERE MaSV IS NOT NULL)',
      'Luôn lọc IS NOT NULL trong subquery của NOT IN để tránh bẫy NULL.',
    ],
    validationQuery:
      'SELECT MaSV, HoTen FROM SinhVien WHERE MaSV NOT IN (SELECT DISTINCT MaSV FROM KetQua WHERE MaSV IS NOT NULL) ORDER BY MaSV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'SV019 và SV020 chưa từng có điểm trong KetQua.',
    ],
    solution:
      'SELECT MaSV, HoTen FROM SinhVien WHERE MaSV NOT IN (SELECT DISTINCT MaSV FROM KetQua WHERE MaSV IS NOT NULL) ORDER BY MaSV ASC;',
    explanation: 'Nếu tập con chứa NULL, NOT IN sẽ không trả về dòng nào; NOT EXISTS hoặc lọc IS NOT NULL khắc phục triệt để.',
  },
  {
    id: 'EX-33',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'Subquery, CTE & Window',
    title: 'Phòng ban đang có nhân sự (EXISTS)',
    level: 'Trung bình',
    topic: 'Correlated EXISTS',
    database: 'QL_NhanSu',
    description:
      'Tìm MaPB, TenPB của các phòng ban có ít nhất 1 nhân viên đang công tác bằng toán tử EXISTS.',
    relatedTables: ['PhongBan', 'NhanVien'],
    requirements: [
      'Dùng truy vấn con tương quan EXISTS',
      'Sắp xếp MaPB tăng dần',
    ],
    syntaxSummary: [
      'WHERE EXISTS (SELECT 1 FROM BangCon c WHERE c.Khoa = p.Khoa)',
    ],
    validationQuery:
      'SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE EXISTS (SELECT 1 FROM NhanVien nv WHERE nv.MaPB = pb.MaPB) ORDER BY pb.MaPB ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'EXISTS trả về TRUE ngay khi phát hiện bản ghi đầu tiên khớp ở bảng NhanVien.',
    ],
    solution:
      'SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE EXISTS (SELECT 1 FROM NhanVien nv WHERE nv.MaPB = pb.MaPB) ORDER BY pb.MaPB ASC;',
    explanation: 'EXISTS tối ưu hơn IN trên tập con lớn vì cơ chế short-circuit dừng sớm.',
  },
  {
    id: 'EX-34',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10',
    category: 'Subquery, CTE & Window',
    title: 'Phòng ban chưa chủ trì đề án nào (NOT EXISTS)',
    level: 'Trung bình',
    topic: 'NOT EXISTS',
    database: 'QL_NhanSu',
    description:
      'Tìm MaPB, TenPB của các phòng ban không chủ trì bất kỳ đề án nào trong bảng DeAn.',
    relatedTables: ['PhongBan', 'DeAn'],
    requirements: [
      'Dùng WHERE NOT EXISTS',
      'Hiển thị MaPB, TenPB',
    ],
    syntaxSummary: [
      'WHERE NOT EXISTS (SELECT 1 FROM DeAn da WHERE da.PhongChuTri = pb.MaPB)',
    ],
    validationQuery:
      'SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE NOT EXISTS (SELECT 1 FROM DeAn da WHERE da.PhongChuTri = pb.MaPB);',
    requireExactColumnNames: true,
    hints: [
      'Phòng PB05 (Pháp chế & Tuân thủ) hiện chưa chủ trì đề án nào.',
    ],
    solution:
      'SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE NOT EXISTS (SELECT 1 FROM DeAn da WHERE da.PhongChuTri = pb.MaPB);',
    explanation: 'NOT EXISTS an toàn tuyệt đối ngay cả khi cột đối chiếu có giá trị NULL.',
  },
  {
    id: 'EX-35',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (CTE)',
    category: 'Subquery, CTE & Window',
    title: 'Sử dụng CTE tính tổng giờ tham gia đề án',
    level: 'Nâng cao',
    topic: 'WITH CTE',
    database: 'QL_NhanSu',
    description:
      'Sử dụng Common Table Expression (WITH) tính TongGio làm việc của từng nhân viên, sau đó kết nối với NhanVien để lấy danh sách MaNV, HoTen, TongGio của những người làm từ 40 giờ trở lên.',
    relatedTables: ['NhanVien', 'PhanCong'],
    requirements: [
      'Khai báo khối WITH ... AS (...)',
      'Lọc TongGio >= 40 và sắp xếp TongGio giảm dần',
    ],
    syntaxSummary: [
      'WITH CTE_Name AS (SELECT MaNV, SUM(SoGio) AS TongGio FROM PhanCong GROUP BY MaNV)',
      'SELECT ... FROM CTE_Name JOIN NhanVien ... WHERE TongGio >= 40;',
    ],
    validationQuery:
      'WITH GioLam AS (SELECT MaNV, SUM(SoGio) AS TongGio FROM PhanCong GROUP BY MaNV) SELECT nv.MaNV, nv.HoTen, gl.TongGio FROM NhanVien nv JOIN GioLam gl ON nv.MaNV = gl.MaNV WHERE gl.TongGio >= 40 ORDER BY gl.TongGio DESC, nv.MaNV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'CTE đóng vai trò bảng tạm tồn tại trong phạm vi một câu lệnh SELECT duy nhất.',
    ],
    solution:
      'WITH GioLam AS (SELECT MaNV, SUM(SoGio) AS TongGio FROM PhanCong GROUP BY MaNV) SELECT nv.MaNV, nv.HoTen, gl.TongGio FROM NhanVien nv JOIN GioLam gl ON nv.MaNV = gl.MaNV WHERE gl.TongGio >= 40 ORDER BY gl.TongGio DESC, nv.MaNV ASC;',
    explanation: 'CTE giúp tách truy vấn phức tạp thành các bước logic rõ ràng, dễ bảo trì thay cho subquery lồng sâu.',
  },
  {
    id: 'EX-36',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (Window)',
    category: 'Subquery, CTE & Window',
    title: 'Xếp hạng mức lương theo từng phòng ban (RANK)',
    level: 'Nâng cao',
    topic: 'Window Function RANK()',
    database: 'QL_NhanSu',
    description:
      'Hiển thị MaPB, MaNV, HoTen, Luong và thứ hạng lương HangLuong trong từng phòng ban (bỏ qua nhân viên có Luong IS NULL).',
    relatedTables: ['NhanVien'],
    requirements: [
      'Dùng RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC) AS HangLuong',
      'Lọc Luong IS NOT NULL',
      'Sắp xếp MaPB ASC, HangLuong ASC',
    ],
    syntaxSummary: [
      'RANK() OVER (PARTITION BY Nhom ORDER BY GiaTri DESC) AS Hang',
      'Hàm cửa sổ tính toán trên nhóm dòng mà không làm gộp mất chi tiết từng dòng như GROUP BY.',
    ],
    validationQuery:
      'SELECT MaPB, MaNV, HoTen, Luong, RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC) AS HangLuong FROM NhanVien WHERE Luong IS NOT NULL ORDER BY MaPB ASC, HangLuong ASC, MaNV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'PARTITION BY MaPB chia cửa sổ xếp hạng riêng theo từng phòng ban.',
    ],
    solution:
      'SELECT MaPB, MaNV, HoTen, Luong, RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC) AS HangLuong FROM NhanVien WHERE Luong IS NOT NULL ORDER BY MaPB ASC, HangLuong ASC, MaNV ASC;',
    explanation: 'Khác với GROUP BY, Window Functions giữ nguyên từng dòng nhân viên kèm thứ hạng nội bộ.',
  },
  {
    id: 'EX-37',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (Window)',
    category: 'Subquery, CTE & Window',
    title: 'Tính doanh thu lũy kế theo thời gian (Running Total)',
    level: 'Nâng cao',
    topic: 'SUM() OVER',
    database: 'QL_BanHang',
    description:
      "Với các hóa đơn 'Đã thanh toán' trong năm 2024, hiển thị MaHD, NgayLap, TongTien và doanh thu cộng dồn DoanhThuLuyKe theo thứ tự thời gian (NgayLap, MaHD).",
    relatedTables: ['HoaDon'],
    requirements: [
      "Lọc YEAR(NgayLap) = 2024 AND TrangThai = N'Đã thanh toán'",
      'Dùng SUM(TongTien) OVER (ORDER BY NgayLap, MaHD) AS DoanhThuLuyKe',
    ],
    syntaxSummary: [
      'SUM(Cot) OVER (ORDER BY NgayLap, KhoaChinh) AS LuyKe',
    ],
    validationQuery:
      "SELECT MaHD, NgayLap, TongTien, SUM(TongTien) OVER (ORDER BY NgayLap, MaHD) AS DoanhThuLuyKe FROM HoaDon WHERE YEAR(NgayLap) = 2024 AND TrangThai = N'Đã thanh toán' ORDER BY NgayLap ASC, MaHD ASC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Đưa cả MaHD vào ORDER BY trong OVER(...) để bảo đảm thứ tự lũy kế xác định.',
    ],
    solution:
      "SELECT MaHD, NgayLap, TongTien, SUM(TongTien) OVER (ORDER BY NgayLap, MaHD) AS DoanhThuLuyKe FROM HoaDon WHERE YEAR(NgayLap) = 2024 AND TrangThai = N'Đã thanh toán' ORDER BY NgayLap ASC, MaHD ASC;",
    explanation: 'Hàm cửa sổ SUM() OVER (ORDER BY ...) thực hiện phép cộng dồn tự nhiên không cần self-join.',
  },

  // =========================================================================
  // PHẦN 5: DDL, DML, CHUẨN HÓA & GIAO DỊCH (Chương 4, 5, 6, 7, 9, 13)
  // =========================================================================
  {
    id: 'EX-38',
    chapterId: 'chuong-4',
    chapterLabel: 'Ch.4 & Ch.5',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Kiểm tra dị thường/lặp dữ liệu thi lại (Chuẩn hóa thực chiến)',
    level: 'Trung bình',
    topic: 'Phụ thuộc hàm & Khóa',
    database: 'QL_SinhVien',
    description:
      'Trong bảng KetQua, khóa chính là (MaSV, MaMH, LanThi) nên cặp (MaSV, MaMH) có thể lặp nếu sinh viên thi lại. Hãy viết truy vấn tìm các cặp MaSV, MaMH có tổng số lần thi > 1 (chứng tỏ MaSV, MaMH không xác định duy nhất DiemThi).',
    relatedTables: ['KetQua'],
    requirements: [
      'Hiển thị MaSV, MaMH, SoLanThi = COUNT(*)',
      'Lọc HAVING COUNT(*) > 1',
      'Sắp xếp MaSV ASC',
    ],
    syntaxSummary: [
      'X -> Y bị vi phạm khi tồn tại 2 bộ có cùng giá trị X nhưng xuất hiện >= 2 dòng khác Y.',
      'GROUP BY X HAVING COUNT(*) > 1 là kỹ thuật SQL kiểm chứng khóa ứng viên và PTH trên dữ liệu thật.',
    ],
    validationQuery:
      'SELECT MaSV, MaMH, COUNT(*) AS SoLanThi FROM KetQua GROUP BY MaSV, MaMH HAVING COUNT(*) > 1 ORDER BY MaSV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Gom nhóm theo MaSV, MaMH và kiểm tra HAVING COUNT(*) > 1.',
    ],
    solution:
      'SELECT MaSV, MaMH, COUNT(*) AS SoLanThi FROM KetQua GROUP BY MaSV, MaMH HAVING COUNT(*) > 1 ORDER BY MaSV ASC;',
    explanation:
      'Về lý thuyết chuẩn hóa (Ch.4-5), đây là minh chứng thực nghiệm lý do phải thêm thuộc tính LanThi vào khóa chính.',
  },
  {
    id: 'EX-39',
    chapterId: 'chuong-5',
    chapterLabel: 'Ch.5 & Ch.6',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Kiểm chứng nhất quán dữ liệu dư thừa (Chuẩn hóa 3NF)',
    level: 'Nâng cao',
    topic: 'Kiểm soát dư thừa 3NF',
    database: 'QL_BanHang',
    description:
      'Cột TongTien trong bảng HoaDon là thuộc tính dẫn xuất từ bảng CTHoaDon (vi phạm tính tối giản nếu không đồng bộ). Hãy viết truy vấn hiển thị MaHD, TienHoaDon (hd.TongTien), và TienChiTiet (SUM(ct.SoLuong * ct.DonGia)) của các hóa đơn có sự chênh lệch (ABS(hd.TongTien - SUM(ct.SoLuong * ct.DonGia)) > 0).',
    relatedTables: ['HoaDon', 'CTHoaDon'],
    requirements: [
      'Kết nối HoaDon và CTHoaDon, gom nhóm theo hd.MaHD, hd.TongTien',
      'Lọc HAVING hd.TongTien <> SUM(ct.SoLuong * ct.DonGia)',
    ],
    syntaxSummary: [
      'Thuộc tính dẫn xuất lưu cứng có nguy cơ gây dị thường cập nhật (Update Anomaly).',
      'Dùng GROUP BY + HAVING để đối soát tính nhất quán giữa bảng tổng và bảng chi tiết.',
    ],
    validationQuery:
      'SELECT hd.MaHD, hd.TongTien AS TienHoaDon, SUM(ct.SoLuong * ct.DonGia) AS TienChiTiet FROM HoaDon hd JOIN CTHoaDon ct ON hd.MaHD = ct.MaHD GROUP BY hd.MaHD, hd.TongTien HAVING hd.TongTien <> SUM(ct.SoLuong * ct.DonGia);',
    requireExactColumnNames: true,
    hints: [
      'Trong bản dữ liệu mẫu có 1 hóa đơn bị sai lệch đơn giá chi tiết (HD17).',
    ],
    solution:
      'SELECT hd.MaHD, hd.TongTien AS TienHoaDon, SUM(ct.SoLuong * ct.DonGia) AS TienChiTiet FROM HoaDon hd JOIN CTHoaDon ct ON hd.MaHD = ct.MaHD GROUP BY hd.MaHD, hd.TongTien HAVING hd.TongTien <> SUM(ct.SoLuong * ct.DonGia);',
    explanation: 'Phát hiện lỗi sai lệch TongTien ở hóa đơn HD17 (40.000.000 lưu sẵn vs 41.400.000 thực tế từ CTHoaDon) - minh họa điển hình cho dị thường cập nhật khi không chuẩn hóa 3NF.',
  },
  {
    id: 'EX-40',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.7 & Ch.9 (DDL)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Tạo bảng mới chuẩn T-SQL (CREATE TABLE + IDENTITY)',
    level: 'Cơ bản',
    topic: 'CREATE TABLE DDL',
    database: 'QL_SinhVien',
    gradingMode: 'ddl_table',
    description:
      'Tạo bảng mới có tên LogHocVu gồm 3 cột: MaLog INT IDENTITY(1,1) PRIMARY KEY, MaSV VARCHAR(10) NOT NULL, NoiDung NVARCHAR(200) NOT NULL.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Tên bảng: LogHocVu',
      'Cột: MaLog (IDENTITY PRIMARY KEY), MaSV (VARCHAR(10) NOT NULL), NoiDung (NVARCHAR(200) NOT NULL)',
    ],
    syntaxSummary: [
      'CREATE TABLE TenBang (Id INT IDENTITY(1,1) PRIMARY KEY, Cot NVARCHAR(100) NOT NULL);',
    ],
    validationQuery:
      "SELECT name FROM pragma_table_info('LogHocVu') ORDER BY cid;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Sử dụng lệnh CREATE TABLE LogHocVu (...).',
    ],
    solution:
      'CREATE TABLE LogHocVu (\n  MaLog INT IDENTITY(1,1) PRIMARY KEY,\n  MaSV VARCHAR(10) NOT NULL,\n  NoiDung NVARCHAR(200) NOT NULL\n);',
    explanation: 'Lớp T-SQL Adapter chuyển IDENTITY(1,1) và NVARCHAR sang chuẩn SQLite autoincrement thực thi thật.',
  },
  {
    id: 'EX-41',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (DDL)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Mở rộng cấu trúc bảng (ALTER TABLE ADD)',
    level: 'Cơ bản',
    topic: 'ALTER TABLE',
    database: 'QL_SinhVien',
    gradingMode: 'ddl_table',
    description:
      'Bổ sung một cột mới tên GhiChu kiểu NVARCHAR(200) vào bảng SinhVien.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Sử dụng lệnh ALTER TABLE SinhVien ADD GhiChu NVARCHAR(200);',
    ],
    syntaxSummary: [
      'ALTER TABLE TenBang ADD TenCot KieuDuLieu;',
    ],
    validationQuery:
      "SELECT name FROM pragma_table_info('SinhVien') WHERE name = 'GhiChu';",
    requireExactColumnNames: true,
    hints: [
      'Cú pháp chuẩn: ALTER TABLE SinhVien ADD GhiChu NVARCHAR(200);',
    ],
    solution: 'ALTER TABLE SinhVien ADD GhiChu NVARCHAR(200);',
    explanation: 'ALTER TABLE thay đổi lược đồ quan hệ ngay cả khi bảng đang chứa dữ liệu.',
  },
  {
    id: 'EX-42',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (DML)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Thêm bản ghi mới vào danh mục (INSERT INTO)',
    level: 'Cơ bản',
    topic: 'INSERT INTO',
    database: 'QL_SinhVien',
    gradingMode: 'dml_state',
    description:
      "Thêm một môn học mới vào bảng MonHoc với thông tin: MaMH = 'SQL_NC', TenMH = N'Tối ưu hóa SQL', SoTinChi = 3.",
    relatedTables: ['MonHoc'],
    requirements: [
      'Chèn đúng 3 giá trị cho MaMH, TenMH, SoTinChi',
    ],
    syntaxSummary: [
      "INSERT INTO TenBang (Cot1, Cot2, Cot3) VALUES ('gt1', N'gt2', 3);",
    ],
    validationQuery:
      "SELECT MaMH, TenMH, SoTinChi FROM MonHoc WHERE MaMH = 'SQL_NC';",
    requireExactColumnNames: true,
    hints: [
      "INSERT INTO MonHoc (MaMH, TenMH, SoTinChi) VALUES ('SQL_NC', N'Tối ưu hóa SQL', 3);",
    ],
    solution:
      "INSERT INTO MonHoc (MaMH, TenMH, SoTinChi) VALUES ('SQL_NC', N'Tối ưu hóa SQL', 3);",
    explanation: 'Lệnh INSERT phải tuân thủ toàn bộ ràng buộc khóa chính và CHECK (SoTinChi > 0).',
  },
  {
    id: 'EX-43',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.9 & Ch.11 (DML)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Cập nhật học bổng theo điều kiện (UPDATE)',
    level: 'Trung bình',
    topic: 'UPDATE + WHERE',
    database: 'QL_SinhVien',
    gradingMode: 'dml_state',
    description:
      "Tăng thêm 10% học bổng (HocBong = HocBong * 1.1) cho tất cả sinh viên thuộc lớp 'CNTT01' hiện có HocBong > 0.",
    relatedTables: ['SinhVien'],
    requirements: [
      "Cập nhật bảng SinhVien với điều kiện MaLop = 'CNTT01' AND HocBong > 0",
    ],
    syntaxSummary: [
      'UPDATE TenBang SET Cot = GiaTriMoi WHERE DieuKien;',
      'Luôn viết SELECT kiểm tra vùng dữ liệu trước khi chạy UPDATE.',
    ],
    validationQuery:
      "SELECT MaSV, HocBong FROM SinhVien WHERE MaLop = 'CNTT01' ORDER BY MaSV;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      "UPDATE SinhVien SET HocBong = HocBong * 1.1 WHERE MaLop = 'CNTT01' AND HocBong > 0;",
    ],
    solution:
      "UPDATE SinhVien SET HocBong = HocBong * 1.1 WHERE MaLop = 'CNTT01' AND HocBong > 0;",
    explanation: 'Lệnh UPDATE theo tập hợp (Set-based) nhanh hơn rất nhiều so với vòng lặp Cursor.',
  },
  {
    id: 'EX-44',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (DML)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Xóa dữ liệu an toàn tôn trọng khóa ngoại (DELETE)',
    level: 'Trung bình',
    topic: 'DELETE + FK Order',
    database: 'QL_BanHang',
    gradingMode: 'dml_state',
    description:
      "Xóa hóa đơn 'HD10' (đang ở trạng thái 'Đã hủy') khỏi CSDL. Lưu ý phải xóa dữ liệu con trong bảng CTHoaDon trước khi xóa HoaDon để không vi phạm Foreign Key.",
    relatedTables: ['CTHoaDon', 'HoaDon'],
    requirements: [
      "Xóa dòng MaHD = 'HD10' ở CTHoaDon trước",
      "Xóa dòng MaHD = 'HD10' ở HoaDon sau",
    ],
    syntaxSummary: [
      "DELETE FROM BangCon WHERE KhoaNgoai = 'GT';",
      "DELETE FROM BangCha WHERE KhoaChinh = 'GT';",
    ],
    validationQuery:
      "SELECT COUNT(*) AS ConLai FROM HoaDon WHERE MaHD = 'HD10';",
    requireExactColumnNames: true,
    hints: [
      "Viết 2 câu DELETE cách nhau bởi dấu chấm phẩy (;).",
    ],
    solution:
      "DELETE FROM CTHoaDon WHERE MaHD = 'HD10';\nDELETE FROM HoaDon WHERE MaHD = 'HD10';",
    explanation: 'Khi ràng buộc toàn vẹn tham chiếu đang bật, xóa bảng cha trước bảng con sẽ gặp lỗi Msg 547.',
  },
  {
    id: 'EX-45',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10 (VIEW)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Tạo khung nhìn VIEW và truy vấn từ View',
    level: 'Trung bình',
    topic: 'CREATE OR ALTER VIEW',
    database: 'QL_SinhVien',
    gradingMode: 'ddl_table',
    description:
      'Tạo khung nhìn tên vw_SinhVienXuatSac gồm MaSV, HoTen, MaLop, HocBong của các sinh viên có HocBong >= 1500000.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Tên View: vw_SinhVienXuatSac',
      'Điều kiện lọc trong View: HocBong >= 1500000',
    ],
    syntaxSummary: [
      'CREATE OR ALTER VIEW TenView AS SELECT ... FROM ... WHERE ...;',
    ],
    validationQuery:
      'SELECT MaSV, HoTen, MaLop, HocBong FROM vw_SinhVienXuatSac ORDER BY MaSV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'CREATE VIEW vw_SinhVienXuatSac AS SELECT MaSV, HoTen, MaLop, HocBong FROM SinhVien WHERE HocBong >= 1500000;',
    ],
    solution:
      'CREATE OR ALTER VIEW vw_SinhVienXuatSac AS\nSELECT MaSV, HoTen, MaLop, HocBong\nFROM SinhVien\nWHERE HocBong >= 1500000;',
    explanation: 'View đóng gói câu truy vấn phức tạp thành bảng ảo phục vụ bảo mật và tái sử dụng.',
  },
  {
    id: 'EX-46',
    chapterId: 'chuong-13',
    chapterLabel: 'Ch.13 (Transaction)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Thực thi giao dịch nguyên tử (Transaction ACID)',
    level: 'Nâng cao',
    topic: 'BEGIN TRAN / COMMIT',
    database: 'QL_BanHang',
    gradingMode: 'dml_state',
    description:
      "Mở một Transaction (BEGIN TRANSACTION), cập nhật giảm giá bán 10% (GiaBan = GiaBan * 0.9) cho tất cả sản phẩm của nhà cung cấp 'NCC01', và chốt giao dịch bằng COMMIT.",
    relatedTables: ['SanPham'],
    requirements: [
      'Bắt đầu bằng BEGIN TRANSACTION (hoặc BEGIN TRAN)',
      "UPDATE SanPham SET GiaBan = GiaBan * 0.9 WHERE MaNCC = 'NCC01'",
      'Kết thúc bằng COMMIT',
    ],
    syntaxSummary: [
      'BEGIN TRANSACTION;',
      '  UPDATE ...;',
      'COMMIT;',
      'Đảm bảo tính Nguyên tử (Atomicity): hoặc thành công toàn bộ, hoặc ROLLBACK hoàn nguyên.',
    ],
    validationQuery:
      "SELECT MaSP, GiaBan FROM SanPham WHERE MaNCC = 'NCC01' ORDER BY MaSP ASC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      "Gói lệnh UPDATE bên trong BEGIN TRANSACTION; ... COMMIT;.",
    ],
    solution:
      "BEGIN TRANSACTION;\nUPDATE SanPham SET GiaBan = GiaBan * 0.9 WHERE MaNCC = 'NCC01';\nCOMMIT;",
    explanation: 'Giao dịch bảo đảm tính toàn vẹn ACID khi thực hiện chuỗi cập nhật liên hoàn.',
  },
  {
    id: 'EX-47',
    chapterId: 'chuong-3',
    chapterLabel: 'Ch.3 (Phép chia ĐSQH)',
    category: 'JOIN & Đại số quan hệ',
    title: 'Phép chia quan hệ: Nhân viên tham gia tất cả đề án phòng PB01',
    level: 'Nâng cao',
    topic: 'Relational Division / HAVING COUNT',
    database: 'QL_NhanSu',
    description:
      "Tìm MaNV và HoTen của những nhân viên tham gia TẤT CẢ các đề án do phòng 'PB01' chủ trì, sắp xếp theo MaNV tăng dần.",
    relatedTables: ['NhanVien', 'PhanCong', 'DeAn'],
    requirements: [
      'Cột đầu ra: MaNV, HoTen',
      "Điều kiện: Tham gia đủ mọi đề án có PhongChuTri = 'PB01'",
      'Sắp xếp theo MaNV tăng dần',
    ],
    syntaxSummary: [
      'Cách 1 (Đếm số đề án): GROUP BY + HAVING COUNT(DISTINCT pc.MaDA) = (SELECT COUNT(*) FROM DeAn WHERE ...)',
      'Cách 2 (Phép chia phủ định kép): WHERE NOT EXISTS (... NOT EXISTS (...))',
    ],
    validationQuery:
      "SELECT nv.MaNV, nv.HoTen FROM NhanVien nv JOIN PhanCong pc ON nv.MaNV = pc.MaNV JOIN DeAn da ON pc.MaDA = da.MaDA WHERE da.PhongChuTri = 'PB01' GROUP BY nv.MaNV, nv.HoTen HAVING COUNT(DISTINCT da.MaDA) = (SELECT COUNT(*) FROM DeAn WHERE PhongChuTri = 'PB01') ORDER BY nv.MaNV ASC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      "Lọc các phân công thuộc đề án có da.PhongChuTri = 'PB01'.",
      "Dùng GROUP BY nv.MaNV, nv.HoTen rồi so sánh COUNT(DISTINCT da.MaDA) với tổng số đề án của phòng 'PB01'.",
    ],
    solution:
      "SELECT nv.MaNV, nv.HoTen\nFROM NhanVien nv\nINNER JOIN PhanCong pc ON nv.MaNV = pc.MaNV\nINNER JOIN DeAn da ON pc.MaDA = da.MaDA\nWHERE da.PhongChuTri = 'PB01'\nGROUP BY nv.MaNV, nv.HoTen\nHAVING COUNT(DISTINCT da.MaDA) = (\n  SELECT COUNT(*) FROM DeAn WHERE PhongChuTri = 'PB01'\n)\nORDER BY nv.MaNV ASC;",
    explanation: 'Phép chia quan hệ (r ÷ s) trong SQL thường được cài đặt bằng đếm nhóm HAVING COUNT hoặc phủ định kép NOT EXISTS.',
  },
  {
    id: 'EX-48',
    chapterId: 'chuong-10',
    chapterLabel: 'Ch.10 (Pivot CASE)',
    category: 'GROUP BY, HAVING & Hàm T-SQL',
    title: 'Xoay bảng thống kê chéo Nam / Nữ theo lớp (CASE WHEN)',
    level: 'Trung bình',
    topic: 'CASE WHEN Pivot',
    database: 'QL_SinhVien',
    description:
      'Thống kê theo từng MaLop số lượng sinh viên Nam (SoNam), số lượng sinh viên Nữ (SoNu) và tổng số sinh viên (TongSo), sắp xếp theo MaLop tăng dần.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Cột đầu ra: MaLop, SoNam, SoNu, TongSo',
      'Dùng SUM(CASE WHEN GioiTinh = ... THEN 1 ELSE 0 END)',
      'Sắp xếp theo MaLop tăng dần',
    ],
    syntaxSummary: [
      "SUM(CASE WHEN Cot = N'GiáTrị' THEN 1 ELSE 0 END) AS TenCotMoi",
    ],
    validationQuery:
      "SELECT MaLop, SUM(CASE WHEN GioiTinh = N'Nam' THEN 1 ELSE 0 END) AS SoNam, SUM(CASE WHEN GioiTinh = N'Nữ' THEN 1 ELSE 0 END) AS SoNu, COUNT(*) AS TongSo FROM SinhVien GROUP BY MaLop ORDER BY MaLop ASC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      "GROUP BY MaLop và dùng hai biểu thức SUM(CASE WHEN GioiTinh = N'Nam' ...), SUM(CASE WHEN GioiTinh = N'Nữ' ...).",
    ],
    solution:
      "SELECT MaLop,\n       SUM(CASE WHEN GioiTinh = N'Nam' THEN 1 ELSE 0 END) AS SoNam,\n       SUM(CASE WHEN GioiTinh = N'Nữ' THEN 1 ELSE 0 END) AS SoNu,\n       COUNT(*) AS TongSo\nFROM SinhVien\nGROUP BY MaLop\nORDER BY MaLop ASC;",
    explanation: 'Kỹ thuật kết hợp SUM và CASE WHEN giúp xoay giá trị dòng thành cột báo cáo tương đương PIVOT.',
  },
  {
    id: 'EX-49',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (DDL Constraints)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Tạo bảng đầy đủ 5 ràng buộc (PK, FK, UNIQUE, CHECK, DEFAULT)',
    level: 'Trung bình',
    topic: 'CREATE TABLE Constraints',
    database: 'QL_SinhVien',
    gradingMode: 'ddl_table',
    description:
      "Tạo bảng ChungChi gồm: MaCC (VARCHAR(10) PRIMARY KEY), TenCC (NVARCHAR(100) NOT NULL UNIQUE), MaSV (VARCHAR(10) NOT NULL tham chiếu SinhVien(MaSV)), DiemDat (FLOAT CHECK (DiemDat >= 0 AND DiemDat <= 10)), TrangThai (NVARCHAR(20) DEFAULT N'Hợp lệ').",
    relatedTables: ['SinhVien'],
    requirements: [
      'Tên bảng: ChungChi',
      'Đủ 5 cột: MaCC, TenCC, MaSV, DiemDat, TrangThai',
      'Đủ ràng buộc PRIMARY KEY, UNIQUE, FOREIGN KEY, CHECK và DEFAULT',
    ],
    syntaxSummary: [
      'CREATE TABLE TenBang (',
      '  Col1 VARCHAR(10) PRIMARY KEY,',
      '  Col2 NVARCHAR(100) NOT NULL UNIQUE,',
      '  Col3 VARCHAR(10) NOT NULL REFERENCES BangCha(Khoa),',
      "  Col4 FLOAT CHECK (Col4 >= 0 AND Col4 <= 10),",
      "  Col5 NVARCHAR(20) DEFAULT N'GiáTrị'",
      ');',
    ],
    validationQuery:
      "INSERT INTO ChungChi(MaCC, TenCC, MaSV, DiemDat) VALUES ('CC01', N'MOS Excel', 'SV001', 8.5); SELECT MaCC, TenCC, MaSV, DiemDat, TrangThai FROM ChungChi;",
    requireExactColumnNames: true,
    hints: [
      "Dùng DEFAULT N'Hợp lệ' cho cột TrangThai và FOREIGN KEY (MaSV) REFERENCES SinhVien(MaSV).",
    ],
    solution:
      "CREATE TABLE ChungChi (\n  MaCC VARCHAR(10) PRIMARY KEY,\n  TenCC NVARCHAR(100) NOT NULL UNIQUE,\n  MaSV VARCHAR(10) NOT NULL,\n  DiemDat FLOAT CHECK (DiemDat >= 0 AND DiemDat <= 10),\n  TrangThai NVARCHAR(20) DEFAULT N'Hợp lệ',\n  FOREIGN KEY (MaSV) REFERENCES SinhVien(MaSV)\n);",
    explanation: 'Kết hợp đồng thời 5 loại ràng buộc giúp đảm bảo toàn vẹn thực thể, miền giá trị và tham chiếu ngay ở tầng CSDL.',
  },
  {
    id: 'EX-50',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (ALTER + UPDATE)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Thêm cột có DEFAULT (ALTER TABLE) và cập nhật dữ liệu',
    level: 'Cơ bản',
    topic: 'ALTER TABLE ADD DEFAULT',
    database: 'QL_SinhVien',
    gradingMode: 'ddl_table',
    description:
      "Mở rộng bảng Khoa bằng lệnh ALTER TABLE thêm cột EmailLienHe kiểu VARCHAR(100) có giá trị mặc định DEFAULT 'info@mta.edu.vn', sau đó cập nhật EmailLienHe = 'cntt@mta.edu.vn' cho khoa có MaKhoa = 'CNTT'.",
    relatedTables: ['Khoa'],
    requirements: [
      "ALTER TABLE Khoa ADD EmailLienHe VARCHAR(100) DEFAULT 'info@mta.edu.vn'",
      "UPDATE Khoa SET EmailLienHe = 'cntt@mta.edu.vn' WHERE MaKhoa = 'CNTT'",
    ],
    syntaxSummary: [
      "ALTER TABLE TenBang ADD TenCot VARCHAR(100) DEFAULT 'MacDinh';",
      "UPDATE TenBang SET TenCot = 'Moi' WHERE DieuKien;",
    ],
    validationQuery:
      'SELECT MaKhoa, EmailLienHe FROM Khoa ORDER BY MaKhoa ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Viết lần lượt 2 câu lệnh ALTER TABLE và UPDATE cách nhau bởi dấu chấm phẩy (;).',
    ],
    solution:
      "ALTER TABLE Khoa ADD EmailLienHe VARCHAR(100) DEFAULT 'info@mta.edu.vn';\nUPDATE Khoa SET EmailLienHe = 'cntt@mta.edu.vn' WHERE MaKhoa = 'CNTT';",
    explanation: 'Khi thêm cột mới kèm DEFAULT vào bảng đã có dữ liệu, các dòng cũ tự nhận giá trị mặc định trước khi cập nhật ngoại lệ.',
  },
  {
    id: 'EX-51',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (DROP TABLE)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Xóa bảng đúng thứ tự ràng buộc khóa ngoại (DROP TABLE)',
    level: 'Cơ bản',
    topic: 'DROP TABLE Order',
    database: 'QL_ThuVien',
    gradingMode: 'ddl_table',
    description:
      'Xóa hoàn toàn hai bảng PhieuMuon và DocGia khỏi CSDL QL_ThuVien bằng lệnh DROP TABLE theo đúng thứ tự ràng buộc khóa ngoại (xóa bảng con trước, bảng cha sau).',
    relatedTables: ['PhieuMuon', 'DocGia'],
    requirements: [
      'Xóa bảng PhieuMuon trước (đang giữ FK MaDG)',
      'Xóa bảng DocGia sau',
    ],
    syntaxSummary: [
      'DROP TABLE BangCon;',
      'DROP TABLE BangCha;',
    ],
    validationQuery:
      "SELECT COUNT(*) AS ConLai FROM sqlite_master WHERE type = 'table' AND name IN ('PhieuMuon', 'DocGia');",
    requireExactColumnNames: true,
    hints: [
      'PhieuMuon tham chiếu tới DocGia(MaDG) nên phải chạy DROP TABLE PhieuMuon; trước DROP TABLE DocGia;.',
    ],
    solution:
      'DROP TABLE PhieuMuon;\nDROP TABLE DocGia;',
    explanation: 'Hệ quản trị CSDL không cho phép DROP bảng cha khi vẫn còn bảng con tham chiếu khóa ngoại tới nó.',
  },
  {
    id: 'EX-52',
    chapterId: 'chuong-7',
    chapterLabel: 'Ch.7 (INDEX)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Tạo chỉ mục phi cụm tăng tốc tìm kiếm (CREATE INDEX)',
    level: 'Cơ bản',
    topic: 'CREATE INDEX',
    database: 'QL_BanHang',
    gradingMode: 'ddl_table',
    description:
      'Tạo chỉ mục tên IX_SanPham_MaNCC trên cột MaNCC của bảng SanPham để tăng tốc truy vấn lọc sản phẩm theo nhà cung cấp.',
    relatedTables: ['SanPham'],
    requirements: [
      'Tên chỉ mục: IX_SanPham_MaNCC',
      'Bảng và cột đánh chỉ mục: SanPham(MaNCC)',
    ],
    syntaxSummary: [
      'CREATE INDEX TenChiMuc ON TenBang(TenCot);',
      'DROP INDEX TenBang.TenChiMuc; (hoặc DROP INDEX IF EXISTS TenChiMuc;)',
    ],
    validationQuery:
      "SELECT name, tbl_name FROM sqlite_master WHERE type = 'index' AND name = 'IX_SanPham_MaNCC';",
    requireExactColumnNames: true,
    hints: [
      'CREATE INDEX IX_SanPham_MaNCC ON SanPham(MaNCC);',
    ],
    solution:
      'CREATE INDEX IX_SanPham_MaNCC ON SanPham(MaNCC);',
    explanation: 'Nonclustered Index giúp bộ tối ưu tìm thẳng tới các dòng theo MaNCC mà không phải quét toàn bảng.',
  },
  {
    id: 'EX-53',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (INSERT Multi)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Thêm nhiều bản ghi cùng lúc bằng INSERT INTO',
    level: 'Cơ bản',
    topic: 'Multi-row INSERT',
    database: 'QL_ThuVien',
    gradingMode: 'dml_state',
    description:
      "Thêm đồng thời 2 chủ đề sách mới vào bảng ChuDe bằng một câu lệnh INSERT INTO: ('CD07', N'Trí tuệ nhân tạo') và ('CD08', N'An toàn thông tin').",
    relatedTables: ['ChuDe'],
    requirements: [
      "Dòng 1: MaCD = 'CD07', TenCD = N'Trí tuệ nhân tạo'",
      "Dòng 2: MaCD = 'CD08', TenCD = N'An toàn thông tin'",
    ],
    syntaxSummary: [
      'INSERT INTO TenBang(Cot1, Cot2) VALUES (GT1, GT2), (GT3, GT4);',
    ],
    validationQuery:
      "SELECT MaCD, TenCD FROM ChuDe WHERE MaCD IN ('CD07', 'CD08') ORDER BY MaCD ASC;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      "Liệt kê 2 bộ giá trị sau VALUES cách nhau bằng dấu phẩy (,).",
    ],
    solution:
      "INSERT INTO ChuDe(MaCD, TenCD)\nVALUES\n  ('CD07', N'Trí tuệ nhân tạo'),\n  ('CD08', N'An toàn thông tin');",
    explanation: 'Chèn nhiều dòng trong một câu lệnh INSERT giúp giảm số lần giao tiếp mạng và gọn mã SQL.',
  },
  {
    id: 'EX-54',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (UPDATE CASE)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Cập nhật học bổng theo ĐTB bằng UPDATE kết hợp CASE & Subquery',
    level: 'Nâng cao',
    topic: 'UPDATE + CASE + Subquery',
    database: 'QL_SinhVien',
    gradingMode: 'dml_state',
    description:
      'Cập nhật lại cột HocBong cho toàn bộ bảng SinhVien dựa trên điểm trung bình AVG(DiemThi) trong bảng KetQua: ĐTB >= 8.5 gán 2000000; ĐTB >= 7.5 gán 1000000; ngược lại (kể cả chưa có điểm) gán 0.',
    relatedTables: ['SinhVien', 'KetQua'],
    requirements: [
      'Dùng UPDATE SinhVien SET HocBong = CASE ... END',
      'Tính AVG(DiemThi) theo từng SinhVien.MaSV bằng Subquery tương quan',
    ],
    syntaxSummary: [
      'UPDATE Bang SET Cot = CASE',
      '  WHEN (SELECT AVG(...) FROM ... WHERE ...) >= 8.5 THEN ...',
      '  WHEN ... >= 7.5 THEN ...',
      '  ELSE 0',
      'END;',
    ],
    validationQuery:
      'SELECT MaSV, HocBong FROM SinhVien ORDER BY MaSV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Nhánh ELSE 0 tự động xử lý cả sinh viên có ĐTB < 7.5 lẫn sinh viên có AVG(DiemThi) là NULL.',
    ],
    solution:
      'UPDATE SinhVien\nSET HocBong = CASE\n  WHEN (SELECT AVG(DiemThi) FROM KetQua WHERE MaSV = SinhVien.MaSV) >= 8.5 THEN 2000000\n  WHEN (SELECT AVG(DiemThi) FROM KetQua WHERE MaSV = SinhVien.MaSV) >= 7.5 THEN 1000000\n  ELSE 0\nEND;',
    explanation: 'Kết hợp UPDATE, CASE WHEN và Subquery giúp cập nhật hàng loạt theo logic nhiều nhánh mà không cần dùng Cursor.',
  },
  {
    id: 'EX-55',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (DELETE Subquery)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Xóa khách hàng chưa từng mua hàng bằng DELETE + Subquery',
    level: 'Trung bình',
    topic: 'DELETE + NOT IN / NOT EXISTS',
    database: 'QL_BanHang',
    gradingMode: 'dml_state',
    description:
      'Xóa tất cả khách hàng trong bảng KhachHang chưa từng phát sinh bất kỳ hóa đơn nào trong bảng HoaDon.',
    relatedTables: ['KhachHang', 'HoaDon'],
    requirements: [
      'Dùng DELETE FROM KhachHang kết hợp NOT IN hoặc NOT EXISTS',
      'Không ảnh hưởng tới khách hàng đã có hóa đơn',
    ],
    syntaxSummary: [
      'DELETE FROM BangA WHERE NOT EXISTS (SELECT 1 FROM BangB WHERE BangB.FK = BangA.PK);',
    ],
    validationQuery:
      'SELECT MaKH, TenKH FROM KhachHang ORDER BY MaKH ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Dùng WHERE NOT EXISTS (SELECT 1 FROM HoaDon hd WHERE hd.MaKH = KhachHang.MaKH) để tránh rủi ro giá trị NULL của NOT IN.',
    ],
    solution:
      'DELETE FROM KhachHang\nWHERE NOT EXISTS (\n  SELECT 1 FROM HoaDon hd WHERE hd.MaKH = KhachHang.MaKH\n);',
    explanation: 'NOT EXISTS là mẫu an toàn nhất khi xóa các bản ghi mồ côi chưa phát sinh dữ liệu liên kết ở bảng con.',
  },
  {
    id: 'EX-56',
    chapterId: 'chuong-13',
    chapterLabel: 'Ch.13 (Trigger)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Tạo Trigger AFTER INSERT tự động giảm tồn kho sản phẩm',
    level: 'Nâng cao',
    topic: 'CREATE TRIGGER AFTER INSERT',
    database: 'QL_BanHang',
    gradingMode: 'ddl_table',
    description:
      'Tạo Trigger tên trg_GiamTonKho gắn AFTER INSERT trên bảng CTHoaDon để tự động cập nhật giảm SoLuongTon trong bảng SanPham đi đúng lượng NEW.SoLuong vừa được chèn cho MaSP tương ứng.',
    relatedTables: ['CTHoaDon', 'SanPham'],
    requirements: [
      'Tên Trigger: trg_GiamTonKho',
      'Sự kiện: AFTER INSERT ON CTHoaDon',
      'Trong thân Trigger cập nhật SanPham.SoLuongTon = SoLuongTon - NEW.SoLuong WHERE MaSP = NEW.MaSP',
    ],
    syntaxSummary: [
      'CREATE TRIGGER TenTrigger AFTER INSERT ON BangSuKien',
      'BEGIN',
      '  UPDATE BangDich SET Cot = Cot - NEW.SoLuong WHERE Khoa = NEW.Khoa;',
      'END;',
    ],
    validationQuery:
      "INSERT INTO CTHoaDon(MaHD, MaSP, SoLuong, DonGia) VALUES ('HD01', 'SP17', 5, 890000); SELECT MaSP, SoLuongTon FROM SanPham WHERE MaSP = 'SP17';",
    requireExactColumnNames: true,
    hints: [
      'Trong môi trường thực hành SQLite của trình duyệt, dòng mới vừa chèn được truy cập qua tiền tố NEW (NEW.MaSP, NEW.SoLuong).',
    ],
    solution:
      'CREATE TRIGGER trg_GiamTonKho\nAFTER INSERT ON CTHoaDon\nBEGIN\n  UPDATE SanPham\n  SET SoLuongTon = SoLuongTon - NEW.SoLuong\n  WHERE MaSP = NEW.MaSP;\nEND;',
    explanation: 'Trigger tự động thực thi nghiệp vụ đồng bộ tồn kho ngay khi phát sinh chi tiết hóa đơn mới (tương ứng bảng ảo INSERTED trong SQL Server).',
  },
];

export const practiceExercises: Exercise[] = [
  ...basePracticeExercises.map((ex) => ({
    ...ex,
    businessPrompt: ex.businessPrompt || businessPromptsMap[ex.id],
  })),
  ...advancedPracticeExercises,
];

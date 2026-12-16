import { Exercise } from '@/types';

export const advancedPracticeExercises: Exercise[] = [
  // =========================================================================
  // PHẦN 6: ĐỀ NGHIỆP VỤ (BLIND-SCHEMA) — ĐA CƠ SỞ DỮ LIỆU (EX-57 -> EX-66)
  // =========================================================================
  {
    id: 'EX-57',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 1',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Khách hàng chưa từng phát sinh hóa đơn',
    level: 'Trung bình',
    topic: 'LEFT JOIN / IS NULL',
    database: 'QL_BanHang',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Tìm mã khách hàng, tên khách hàng và số điện thoại của những khách hàng chưa từng lập bất kỳ hóa đơn nào trong hệ thống.',
    businessPrompt:
      'Lập danh sách khách hàng chưa từng mua hàng (chưa có bất kỳ hóa đơn nào được ghi nhận). Hiển thị mã, tên và số điện thoại.',
    relatedTables: ['KhachHang', 'HoaDon'],
    requirements: ['Dùng LEFT JOIN kết hợp IS NULL hoặc NOT EXISTS', 'Hiển thị: MaKH, TenKH, DienThoai'],
    syntaxSummary: ['SELECT ... FROM BangA LEFT JOIN BangB ON ... WHERE BangB.Khoa IS NULL;'],
    validationQuery:
      'SELECT k.MaKH, k.TenKH, k.DienThoai FROM KhachHang k LEFT JOIN HoaDon h ON k.MaKH = h.MaKH WHERE h.MaHD IS NULL;',
    requireExactColumnNames: true,
    hints: [
      'Xác định 2 bảng lưu thông tin khách hàng và hóa đơn trong Object Explorer.',
      'Dùng LEFT JOIN từ bảng khách hàng sang bảng hóa đơn theo MaKH.',
      'Lọc các dòng không có hóa đơn bằng điều kiện khóa chính của hóa đơn IS NULL.',
    ],
    solution:
      'SELECT k.MaKH, k.TenKH, k.DienThoai FROM KhachHang k LEFT JOIN HoaDon h ON k.MaKH = h.MaKH WHERE h.MaHD IS NULL;',
    explanation: 'LEFT JOIN giữ lại toàn bộ khách hàng; những khách hàng chưa có hóa đơn sẽ có h.MaHD mang giá trị NULL.',
  },
  {
    id: 'EX-58',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 1',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Thống kê doanh thu thực tế theo khách hàng',
    level: 'Trung bình',
    topic: 'JOIN / GROUP BY / HAVING',
    database: 'QL_BanHang',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Tính tổng số lượng hóa đơn và tổng doanh thu (từ chi tiết hóa đơn: SoLuong * DonGia) của từng khách hàng đã thanh toán, chỉ lấy khách có tổng doanh thu trên 10.000.000.',
    businessPrompt:
      'Thống kê số lượng đơn và tổng giá trị mua hàng thực tế (tính từ chi tiết từng mặt hàng đã bán) của các khách hàng đối với những hóa đơn đã thanh toán. Chỉ giữ lại khách có tổng chi tiêu lớn hơn 10.000.000.',
    relatedTables: ['KhachHang', 'HoaDon', 'CTHoaDon'],
    requirements: ['Nối 3 bảng KhachHang, HoaDon, CTHoaDon', 'Lọc TrangThai = N\'Đã thanh toán\'', 'GROUP BY theo khách hàng và HAVING > 10000000'],
    syntaxSummary: ['SELECT ..., COUNT(DISTINCT h.MaHD), SUM(ct.SoLuong * ct.DonGia) FROM ... GROUP BY ... HAVING ...'],
    validationQuery:
      "SELECT k.MaKH, k.TenKH, COUNT(DISTINCT h.MaHD) AS SoDon, SUM(ct.SoLuong * ct.DonGia) AS DoanhThu FROM KhachHang k JOIN HoaDon h ON k.MaKH = h.MaKH JOIN CTHoaDon ct ON h.MaHD = ct.MaHD WHERE h.TrangThai = N'Đã thanh toán' GROUP BY k.MaKH, k.TenKH HAVING SUM(ct.SoLuong * ct.DonGia) > 10000000 ORDER BY DoanhThu DESC;",
    checkOrder: true,
    hints: [
      'Cần nối bảng khách hàng -> hóa đơn -> chi tiết hóa đơn để tính tổng SoLuong * DonGia.',
      'Chú ý lọc trạng thái hóa đơn trong WHERE trước khi GROUP BY, và dùng COUNT(DISTINCT MaHD) để tránh đếm trùng đơn.',
      'Dùng HAVING SUM(SoLuong * DonGia) > 10000000 và sắp xếp giảm dần theo doanh thu.',
    ],
    solution:
      "SELECT k.MaKH, k.TenKH, COUNT(DISTINCT h.MaHD) AS SoDon, SUM(ct.SoLuong * ct.DonGia) AS DoanhThu FROM KhachHang k JOIN HoaDon h ON k.MaKH = h.MaKH JOIN CTHoaDon ct ON h.MaHD = ct.MaHD WHERE h.TrangThai = N'Đã thanh toán' GROUP BY k.MaKH, k.TenKH HAVING SUM(ct.SoLuong * ct.DonGia) > 10000000 ORDER BY DoanhThu DESC;",
    explanation: 'Khi JOIN từ HoaDon sang CTHoaDon, một hóa đơn có nhiều dòng chi tiết nên phải dùng COUNT(DISTINCT h.MaHD) để đếm đúng số đơn.',
  },
  {
    id: 'EX-59',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 1',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Mặt hàng bán chạy nhất theo tổng số lượng',
    level: 'Trung bình',
    topic: 'TOP / GROUP BY / ORDER BY',
    database: 'QL_BanHang',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Tìm 3 sản phẩm có tổng số lượng bán ra cao nhất. Hiển thị MaSP, TenSP và TongSoLuong.',
    businessPrompt:
      'Cho biết 3 mặt hàng có tổng số lượng bán ra nhiều nhất từ trước đến nay (gồm mã, tên sản phẩm và tổng số lượng đã bán).',
    relatedTables: ['SanPham', 'CTHoaDon'],
    requirements: ['Hiển thị 3 dòng đầu sau khi sắp xếp giảm dần theo tổng số lượng'],
    syntaxSummary: ['SELECT TOP 3 ... FROM ... JOIN ... GROUP BY ... ORDER BY ... DESC;'],
    validationQuery:
      'SELECT TOP 3 s.MaSP, s.TenSP, SUM(ct.SoLuong) AS TongSoLuong FROM SanPham s JOIN CTHoaDon ct ON s.MaSP = ct.MaSP GROUP BY s.MaSP, s.TenSP ORDER BY TongSoLuong DESC;',
    checkOrder: true,
    hints: [
      'Nối bảng sản phẩm với bảng chi tiết hóa đơn theo mã sản phẩm.',
      'Gom nhóm theo MaSP, TenSP và dùng SUM(SoLuong).',
      'Sắp xếp giảm dần theo tổng số lượng và lấy TOP 3.',
    ],
    solution:
      'SELECT TOP 3 s.MaSP, s.TenSP, SUM(ct.SoLuong) AS TongSoLuong FROM SanPham s JOIN CTHoaDon ct ON s.MaSP = ct.MaSP GROUP BY s.MaSP, s.TenSP ORDER BY TongSoLuong DESC;',
    explanation: 'Kết hợp GROUP BY, SUM và SELECT TOP 3 ORDER BY DESC.',
  },
  {
    id: 'EX-60',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 2',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Nhân viên và tên người quản lý trực tiếp',
    level: 'Trung bình',
    topic: 'SELF JOIN',
    database: 'QL_NhanSu',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Liệt kê MaNV, HoTen nhân viên cùng với HoTen người quản lý trực tiếp (đặt tên cột TenQuanLy; nếu không có quản lý thì hiển thị NULL).',
    businessPrompt:
      'In danh sách toàn bộ nhân viên gồm mã nhân viên, họ tên và họ tên người quản lý trực tiếp của họ (giữ lại cả nhân viên cấp cao nhất chưa có người quản lý).',
    relatedTables: ['NhanVien'],
    requirements: ['Dùng LEFT JOIN tự nối bảng NhanVien (MaNQL = MaNV)'],
    syntaxSummary: ['SELECT nv.MaNV, nv.HoTen, ql.HoTen AS TenQuanLy FROM NhanVien nv LEFT JOIN NhanVien ql ON nv.MaNQL = ql.MaNV;'],
    validationQuery:
      'SELECT nv.MaNV, nv.HoTen, ql.HoTen AS TenQuanLy FROM NhanVien nv LEFT JOIN NhanVien ql ON nv.MaNQL = ql.MaNV;',
    requireExactColumnNames: true,
    hints: [
      'Xem cột MaNQL trong bảng NhanVien: nó tham chiếu ngược lại MaNV của chính bảng NhanVien.',
      'Dùng LEFT JOIN chính bảng NhanVien với 2 bí danh khác nhau (nv và ql).',
    ],
    solution:
      'SELECT nv.MaNV, nv.HoTen, ql.HoTen AS TenQuanLy FROM NhanVien nv LEFT JOIN NhanVien ql ON nv.MaNQL = ql.MaNV;',
    explanation: 'Self-join bằng LEFT JOIN giúp giữ lại cả giám đốc/trưởng phòng có MaNQL là NULL.',
  },
  {
    id: 'EX-61',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 2',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Nhân viên làm việc vượt mức giờ trung bình của đề án',
    level: 'Nâng cao',
    topic: 'Correlated Subquery',
    database: 'QL_NhanSu',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Tìm MaNV, HoTen, MaDA và SoGio của những phân công có SoGio lớn hơn mức trung bình SoGio của chính đề án đó.',
    businessPrompt:
      'Tìm những nhân viên có số giờ tham gia vào một đề án cao hơn mức giờ làm trung bình của tất cả nhân viên trong chính đề án đó.',
    relatedTables: ['NhanVien', 'PhanCong'],
    requirements: ['Hiển thị: MaNV, HoTen, MaDA, SoGio'],
    syntaxSummary: ['WHERE pc.SoGio > (SELECT AVG(pc2.SoGio) FROM PhanCong pc2 WHERE pc2.MaDA = pc.MaDA)'],
    validationQuery:
      'SELECT nv.MaNV, nv.HoTen, pc.MaDA, pc.SoGio FROM NhanVien nv JOIN PhanCong pc ON nv.MaNV = pc.MaNV WHERE pc.SoGio > (SELECT AVG(pc2.SoGio) FROM PhanCong pc2 WHERE pc2.MaDA = pc.MaDA);',
    requireExactColumnNames: true,
    hints: [
      'Nối NhanVien với PhanCong để lấy tên nhân viên và số giờ theo từng đề án.',
      'Dùng truy vấn con tương quan (Correlated Subquery) tính AVG(SoGio) cho cùng MaDA.',
    ],
    solution:
      'SELECT nv.MaNV, nv.HoTen, pc.MaDA, pc.SoGio FROM NhanVien nv JOIN PhanCong pc ON nv.MaNV = pc.MaNV WHERE pc.SoGio > (SELECT AVG(pc2.SoGio) FROM PhanCong pc2 WHERE pc2.MaDA = pc.MaDA);',
    explanation: 'Truy vấn con tương quan tính giá trị trung bình riêng cho từng MaDA ở vòng ngoài.',
  },
  {
    id: 'EX-62',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 2',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Phòng ban có tổng lương cao hơn 40.000.000',
    level: 'Cơ bản',
    topic: 'JOIN / GROUP BY / HAVING',
    database: 'QL_NhanSu',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Liệt kê MaPB, TenPB, SoNhanVien và TongLuong của các phòng ban có tổng quỹ lương lớn hơn 40.000.000.',
    businessPrompt:
      'Thống kê số nhân viên và tổng tiền lương hàng tháng của từng phòng ban, chỉ hiển thị những phòng có tổng lương vượt quá 40.000.000.',
    relatedTables: ['PhongBan', 'NhanVien'],
    requirements: ['Sắp xếp giảm dần theo TongLuong'],
    syntaxSummary: ['SELECT pb.MaPB, pb.TenPB, COUNT(nv.MaNV) AS SoNhanVien, SUM(nv.Luong) AS TongLuong ... HAVING SUM(nv.Luong) > 40000000'],
    validationQuery:
      'SELECT pb.MaPB, pb.TenPB, COUNT(nv.MaNV) AS SoNhanVien, SUM(nv.Luong) AS TongLuong FROM PhongBan pb JOIN NhanVien nv ON pb.MaPB = nv.MaPB GROUP BY pb.MaPB, pb.TenPB HAVING SUM(nv.Luong) > 40000000 ORDER BY TongLuong DESC;',
    checkOrder: true,
    hints: [
      'Nối bảng phòng ban và nhân viên theo MaPB.',
      'Dùng COUNT và SUM rồi lọc nhóm bằng HAVING SUM(Luong) > 40000000.',
    ],
    solution:
      'SELECT pb.MaPB, pb.TenPB, COUNT(nv.MaNV) AS SoNhanVien, SUM(nv.Luong) AS TongLuong FROM PhongBan pb JOIN NhanVien nv ON pb.MaPB = nv.MaPB GROUP BY pb.MaPB, pb.TenPB HAVING SUM(nv.Luong) > 40000000 ORDER BY TongLuong DESC;',
    explanation: 'Điều kiện trên hàm tổng hợp SUM phải đặt ở HAVING, không đặt ở WHERE.',
  },
  {
    id: 'EX-63',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 3',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Đầu sách chưa từng được độc giả nào mượn',
    level: 'Cơ bản',
    topic: 'NOT IN / NOT EXISTS',
    database: 'QL_ThuVien',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Tìm MaSach, TenSach và SoLuongTon của những cuốn sách chưa từng xuất hiện trong bất kỳ phiếu mượn nào.',
    businessPrompt:
      'Thống kê danh sách các đầu sách trong thư viện chưa có độc giả nào mượn (chưa từng xuất hiện trong lịch sử mượn trả).',
    relatedTables: ['Sach', 'PhieuMuon'],
    requirements: ['Hiển thị: MaSach, TenSach, SoLuongTon'],
    syntaxSummary: ['WHERE NOT EXISTS (SELECT 1 FROM PhieuMuon pm WHERE pm.MaSach = s.MaSach)'],
    validationQuery:
      'SELECT s.MaSach, s.TenSach, s.SoLuongTon FROM Sach s WHERE NOT EXISTS (SELECT 1 FROM PhieuMuon pm WHERE pm.MaSach = s.MaSach);',
    requireExactColumnNames: true,
    hints: [
      'Kiểm tra xem MaSach của bảng Sach có nằm trong PhieuMuon hay không.',
      'Dùng NOT EXISTS hoặc LEFT JOIN PhieuMuon ... WHERE pm.MaPM IS NULL.',
    ],
    solution:
      'SELECT s.MaSach, s.TenSach, s.SoLuongTon FROM Sach s WHERE NOT EXISTS (SELECT 1 FROM PhieuMuon pm WHERE pm.MaSach = s.MaSach);',
    explanation: 'NOT EXISTS an toàn hơn NOT IN khi cột con có khả năng chứa NULL.',
  },
  {
    id: 'EX-64',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 3',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Độc giả đang mượn quá hạn hoặc chưa trả sách',
    level: 'Trung bình',
    topic: 'JOIN / WHERE / NULL',
    database: 'QL_ThuVien',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Liệt kê MaDG, HoTen, TenSach và NgayMuon của các phiếu mượn có TrangThai là "Đang mượn" (hoặc NgayTra IS NULL).',
    businessPrompt:
      'Lập danh sách độc giả hiện vẫn đang giữ sách chưa trả, kèm theo tên cuốn sách và ngày mượn.',
    relatedTables: ['DocGia', 'PhieuMuon', 'Sach'],
    requirements: ['Nối 3 bảng DocGia, PhieuMuon, Sach', 'Sắp xếp theo NgayMuon tăng dần'],
    syntaxSummary: ["WHERE pm.TrangThai = N'Đang mượn' OR pm.NgayTra IS NULL"],
    validationQuery:
      "SELECT dg.MaDG, dg.HoTen, s.TenSach, pm.NgayMuon FROM DocGia dg JOIN PhieuMuon pm ON dg.MaDG = pm.MaDG JOIN Sach s ON pm.MaSach = s.MaSach WHERE pm.TrangThai = N'Đang mượn' OR pm.NgayTra IS NULL ORDER BY pm.NgayMuon ASC;",
    checkOrder: true,
    hints: [
      'Nối DocGia -> PhieuMuon -> Sach.',
      "Kiểm tra trạng thái 'Đang mượn' hoặc ngày trả chưa có (IS NULL).",
    ],
    solution:
      "SELECT dg.MaDG, dg.HoTen, s.TenSach, pm.NgayMuon FROM DocGia dg JOIN PhieuMuon pm ON dg.MaDG = pm.MaDG JOIN Sach s ON pm.MaSach = s.MaSach WHERE pm.TrangThai = N'Đang mượn' OR pm.NgayTra IS NULL ORDER BY pm.NgayMuon ASC;",
    explanation: 'Dùng IS NULL thay vì = NULL để kiểm tra ngày trả chưa được cập nhật.',
  },
  {
    id: 'EX-65',
    chapterId: 'chuong-3',
    chapterLabel: 'Ôn thi Đề 4',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Sinh viên thi đỗ tất cả các môn đã đăng ký',
    level: 'Nâng cao',
    topic: 'NOT EXISTS / Phép chia logic',
    database: 'QL_SinhVien',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Tìm MaSV, HoTen của các sinh viên đã có kết quả thi và không có môn nào bị điểm dưới 5.0 (ở lần thi cao nhất của mỗi môn, hoặc đơn giản là mọi dòng trong KetQua của SV đó đều >= 5.0).',
    businessPrompt:
      'Tìm những sinh viên đã có điểm thi và chưa từng trượt bất kỳ môn nào (tất cả điểm thi ghi nhận đều từ 5.0 trở lên).',
    relatedTables: ['SinhVien', 'KetQua'],
    requirements: ['Phải có ít nhất 1 dòng điểm (EXISTS)', 'Không tồn tại dòng điểm < 5 (NOT EXISTS)'],
    syntaxSummary: ['WHERE EXISTS (...) AND NOT EXISTS (...)'],
    validationQuery:
      'SELECT sv.MaSV, sv.HoTen FROM SinhVien sv WHERE EXISTS (SELECT 1 FROM KetQua kq WHERE kq.MaSV = sv.MaSV) AND NOT EXISTS (SELECT 1 FROM KetQua kq WHERE kq.MaSV = sv.MaSV AND kq.DiemThi < 5.0);',
    requireExactColumnNames: true,
    hints: [
      'Phủ định của "mọi môn đều >= 5" là "không tồn tại môn nào < 5".',
      'Đừng quên kiểm tra EXISTS để loại những sinh viên chưa thi môn nào.',
    ],
    solution:
      'SELECT sv.MaSV, sv.HoTen FROM SinhVien sv WHERE EXISTS (SELECT 1 FROM KetQua kq WHERE kq.MaSV = sv.MaSV) AND NOT EXISTS (SELECT 1 FROM KetQua kq WHERE kq.MaSV = sv.MaSV AND kq.DiemThi < 5.0);',
    explanation: 'Kết hợp EXISTS và NOT EXISTS là mẫu chuẩn để giải bài toán "tất cả đều thỏa điều kiện" trong đề thi.',
  },
  {
    id: 'EX-66',
    chapterId: 'chuong-9',
    chapterLabel: 'Ôn thi Đề 4',
    category: 'Đề nghiệp vụ (Blind-Schema)',
    title: 'Điểm trung bình tích lũy theo số tín chỉ của sinh viên',
    level: 'Trung bình',
    topic: 'Weighted AVG / GROUP BY',
    database: 'QL_SinhVien',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Tính điểm trung bình có trọng số theo tín chỉ: SUM(DiemThi * SoTinChi) / SUM(SoTinChi) (làm tròn 2 chữ số thập phân, đặt tên DiemTB) cho từng sinh viên, chỉ tính các dòng lần thi = 1.',
    businessPrompt:
      'Tính điểm trung bình có nhân hệ số tín chỉ (làm tròn 2 chữ số thập phân) ở lần thi thứ nhất cho từng sinh viên. Hiển thị mã sinh viên, họ tên và điểm trung bình, sắp xếp từ cao xuống thấp.',
    relatedTables: ['SinhVien', 'KetQua', 'MonHoc'],
    requirements: ['Lọc LanThi = 1', 'Dùng ROUND(..., 2)', 'Sắp xếp DiemTB giảm dần'],
    syntaxSummary: ['ROUND(SUM(kq.DiemThi * mh.SoTinChi) * 1.0 / SUM(mh.SoTinChi), 2) AS DiemTB'],
    validationQuery:
      'SELECT sv.MaSV, sv.HoTen, ROUND(SUM(kq.DiemThi * mh.SoTinChi) * 1.0 / SUM(mh.SoTinChi), 2) AS DiemTB FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV JOIN MonHoc mh ON kq.MaMH = mh.MaMH WHERE kq.LanThi = 1 GROUP BY sv.MaSV, sv.HoTen ORDER BY DiemTB DESC;',
    checkOrder: true,
    hints: [
      'Nối 3 bảng SinhVien, KetQua và MonHoc để lấy cả DiemThi và SoTinChi.',
      'Nhân 1.0 trước khi chia để tránh chia nguyên, sau đó dùng ROUND(..., 2).',
    ],
    solution:
      'SELECT sv.MaSV, sv.HoTen, ROUND(SUM(kq.DiemThi * mh.SoTinChi) * 1.0 / SUM(mh.SoTinChi), 2) AS DiemTB FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV JOIN MonHoc mh ON kq.MaMH = mh.MaMH WHERE kq.LanThi = 1 GROUP BY sv.MaSV, sv.HoTen ORDER BY DiemTB DESC;',
    explanation: 'Công thức điểm trung bình tích lũy có trọng số là câu kinh điển trong các đề thi QL_SinhVien.',
  },

  // =========================================================================
  // PHẦN 7: THỦ TỤC, HÀM & TRIGGER T-SQL (CÂU 4–5 ĐỀ THI) (EX-67 -> EX-80)
  // =========================================================================
  {
    id: 'EX-67',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Thủ tục tra cứu danh sách sinh viên theo mã lớp',
    level: 'Cơ bản',
    topic: 'CREATE PROCEDURE',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Viết Stored Procedure tên sp_DSSV_TheoLop nhận tham số @MaLop VARCHAR(10), trả về MaSV, HoTen, GioiTinh, HocBong của các sinh viên thuộc lớp đó (sắp xếp theo MaSV tăng dần).',
    businessPrompt:
      'Xây dựng thủ tục lưu trữ sp_DSSV_TheoLop nhận vào mã lớp, liệt kê danh sách sinh viên thuộc lớp đó gồm mã sinh viên, họ tên, giới tính và học bổng (xếp tăng dần theo mã sinh viên).',
    relatedTables: ['SinhVien'],
    requirements: ['Tên thủ tục: sp_DSSV_TheoLop(@MaLop VARCHAR(10))', 'Chạy được qua EXEC sp_DSSV_TheoLop \'CNTT01\''],
    syntaxSummary: [
      'CREATE PROCEDURE sp_Ten(@ThamSo Kieu)',
      'AS BEGIN SELECT ... WHERE Cot = @ThamSo; END;',
    ],
    testCalls: ["EXEC sp_DSSV_TheoLop 'CNTT01';", "EXEC sp_DSSV_TheoLop 'CNTT02';"],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Khai báo tham số @MaLop VARCHAR(10) ngay sau tên thủ tục.',
      'Bên trong BEGIN ... END viết câu SELECT lọc WHERE MaLop = @MaLop ORDER BY MaSV.',
    ],
    solution:
      'CREATE PROCEDURE sp_DSSV_TheoLop(@MaLop VARCHAR(10))\nAS\nBEGIN\n  SELECT MaSV, HoTen, GioiTinh, HocBong\n  FROM SinhVien\n  WHERE MaLop = @MaLop\n  ORDER BY MaSV ASC;\nEND;',
    explanation: 'Stored Procedure giúp đóng gói câu truy vấn có tham số để tái sử dụng nhiều lần qua lệnh EXEC.',
  },
  {
    id: 'EX-68',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Thủ tục thống kê kết quả học tập theo môn học',
    level: 'Trung bình',
    topic: 'CREATE PROC / GROUP BY',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Viết thủ tục sp_ThongKeMonHoc(@MaMH VARCHAR(10)) trả về TenMH, SoLuotThi, DiemTB (làm tròn 2 chữ số) và DiemCaoNhat của môn học có mã @MaMH.',
    businessPrompt:
      'Viết thủ tục sp_ThongKeMonHoc nhận vào mã môn học, trả về tên môn học, tổng số lượt thi, điểm trung bình (làm tròn 2 số thập phân) và điểm cao nhất của môn đó.',
    relatedTables: ['MonHoc', 'KetQua'],
    requirements: ['Tên thủ tục: sp_ThongKeMonHoc(@MaMH VARCHAR(10))', 'Cột trả về: TenMH, SoLuotThi, DiemTB, DiemCaoNhat'],
    syntaxSummary: ['CREATE PROC sp_ThongKeMonHoc(@MaMH VARCHAR(10)) AS BEGIN SELECT ... FROM MonHoc JOIN KetQua ... END'],
    testCalls: ["EXEC sp_ThongKeMonHoc 'CSDL';", "EXEC sp_ThongKeMonHoc 'CTDL';"],
    validationQuery: '',
    requireExactColumnNames: true,
    hints: [
      'Nối MonHoc và KetQua theo MaMH, lọc WHERE mh.MaMH = @MaMH.',
      'Gom nhóm theo mh.TenMH để tính COUNT(*), ROUND(AVG(DiemThi), 2) và MAX(DiemThi).',
    ],
    solution:
      'CREATE PROCEDURE sp_ThongKeMonHoc(@MaMH VARCHAR(10))\nAS\nBEGIN\n  SELECT mh.TenMH, COUNT(kq.MaSV) AS SoLuotThi, ROUND(AVG(kq.DiemThi), 2) AS DiemTB, MAX(kq.DiemThi) AS DiemCaoNhat\n  FROM MonHoc mh\n  JOIN KetQua kq ON mh.MaMH = kq.MaMH\n  WHERE mh.MaMH = @MaMH\n  GROUP BY mh.TenMH;\nEND;',
    explanation: 'Kết hợp tham số đầu vào @MaMH với JOIN và các hàm tổng hợp.',
  },
  {
    id: 'EX-69',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Thủ tục thêm sinh viên có kiểm tra khóa chính & khóa ngoại',
    level: 'Nâng cao',
    topic: 'PROC / IF EXISTS / RAISERROR',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Viết thủ tục sp_ThemSinhVien(@MaSV VARCHAR(10), @HoTen NVARCHAR(100), @GioiTinh NVARCHAR(10), @MaLop VARCHAR(10)) kiểm tra: nếu @MaSV đã tồn tại hoặc @MaLop chưa tồn tại trong bảng Lop thì báo lỗi bằng RAISERROR; ngược lại thực hiện INSERT vào SinhVien.',
    businessPrompt:
      'Xây dựng thủ tục sp_ThemSinhVien nhận mã sinh viên, họ tên, giới tính và mã lớp. Phải kiểm tra nếu trùng mã sinh viên hoặc mã lớp không tồn tại thì báo lỗi không cho thêm; nếu hợp lệ thì thêm mới sinh viên.',
    relatedTables: ['SinhVien', 'Lop'],
    requirements: [
      'Kiểm tra EXISTS trong SinhVien và NOT EXISTS trong Lop',
      'Dùng RAISERROR khi vi phạm',
    ],
    syntaxSummary: [
      'IF EXISTS (SELECT 1 FROM SinhVien WHERE MaSV = @MaSV) BEGIN RAISERROR(N\'...\', 16, 1); RETURN; END;',
    ],
    testCalls: [
      "EXEC sp_ThemSinhVien 'SV001', N'Trùng mã', N'Nam', 'CNTT01';",
      "EXEC sp_ThemSinhVien 'SV998', N'Sai lớp', N'Nam', 'LOP_AO';",
      "EXEC sp_ThemSinhVien 'SV999', N'Lê Minh Anh', N'Nữ', 'CNTT01';",
    ],
    validationQuery: "SELECT MaSV, HoTen, GioiTinh, MaLop FROM SinhVien WHERE MaSV = 'SV999';",
    requireExactColumnNames: true,
    hints: [
      'Dùng khối IF EXISTS (SELECT 1 FROM SinhVien WHERE MaSV = @MaSV) BEGIN RAISERROR(...); RETURN; END.',
      'Thêm khối IF NOT EXISTS (SELECT 1 FROM Lop WHERE MaLop = @MaLop) BEGIN RAISERROR(...); RETURN; END.',
      'Cuối thủ tục viết INSERT INTO SinhVien (MaSV, HoTen, GioiTinh, MaLop) VALUES (...).',
    ],
    solution:
      "CREATE PROCEDURE sp_ThemSinhVien(@MaSV VARCHAR(10), @HoTen NVARCHAR(100), @GioiTinh NVARCHAR(10), @MaLop VARCHAR(10))\nAS\nBEGIN\n  IF EXISTS (SELECT 1 FROM SinhVien WHERE MaSV = @MaSV)\n  BEGIN\n    RAISERROR(N'Mã sinh viên đã tồn tại!', 16, 1);\n    RETURN;\n  END;\n  IF NOT EXISTS (SELECT 1 FROM Lop WHERE MaLop = @MaLop)\n  BEGIN\n    RAISERROR(N'Mã lớp không tồn tại!', 16, 1);\n    RETURN;\n  END;\n  INSERT INTO SinhVien (MaSV, HoTen, GioiTinh, MaLop) VALUES (@MaSV, @HoTen, @GioiTinh, @MaLop);\nEND;",
    explanation: 'Đây là mẫu câu 4–5 điển hình trong đề thi: thủ tục thêm dữ liệu có kiểm tra toàn vẹn nghiệp vụ trước khi INSERT.',
  },
  {
    id: 'EX-70',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Thủ tục cập nhật đơn giá sản phẩm có kiểm tra hợp lệ',
    level: 'Trung bình',
    topic: 'PROC / UPDATE / IF',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Viết thủ tục sp_CapNhatGia(@MaSP VARCHAR(10), @GiaMoi DECIMAL(18,2)): nếu @GiaMoi <= 0 hoặc @MaSP không tồn tại thì RAISERROR; ngược lại cập nhật GiaBan = @GiaMoi cho sản phẩm đó.',
    businessPrompt:
      'Viết thủ tục sp_CapNhatGia nhận vào mã sản phẩm và giá bán mới. Nếu giá mới <= 0 hoặc mã sản phẩm không tồn tại thì báo lỗi; ngược lại cập nhật lại giá bán cho sản phẩm.',
    relatedTables: ['SanPham'],
    requirements: ['Kiểm tra @GiaMoi <= 0 và NOT EXISTS trong SanPham'],
    syntaxSummary: ['IF @GiaMoi <= 0 BEGIN RAISERROR(...); RETURN; END;'],
    testCalls: [
      "EXEC sp_CapNhatGia 'SP01', -5000;",
      "EXEC sp_CapNhatGia 'SP999', 100000;",
      "EXEC sp_CapNhatGia 'SP01', 39500000;",
    ],
    validationQuery: "SELECT MaSP, GiaBan FROM SanPham WHERE MaSP = 'SP01';",
    requireExactColumnNames: true,
    hints: [
      'Kiểm tra IF @GiaMoi <= 0 trước rồi kiểm tra IF NOT EXISTS (SELECT 1 FROM SanPham WHERE MaSP = @MaSP).',
      'Sau đó thực hiện UPDATE SanPham SET GiaBan = @GiaMoi WHERE MaSP = @MaSP.',
    ],
    solution:
      "CREATE PROCEDURE sp_CapNhatGia(@MaSP VARCHAR(10), @GiaMoi DECIMAL(18,2))\nAS\nBEGIN\n  IF @GiaMoi <= 0\n  BEGIN\n    RAISERROR(N'Giá mới phải lớn hơn 0!', 16, 1);\n    RETURN;\n  END;\n  IF NOT EXISTS (SELECT 1 FROM SanPham WHERE MaSP = @MaSP)\n  BEGIN\n    RAISERROR(N'Không tìm thấy sản phẩm!', 16, 1);\n    RETURN;\n  END;\n  UPDATE SanPham SET GiaBan = @GiaMoi WHERE MaSP = @MaSP;\nEND;",
    explanation: 'Kiểm tra cả miền giá trị tham số lẫn sự tồn tại khóa chính trước khi UPDATE.',
  },
  {
    id: 'EX-71',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Thủ tục thống kê đơn hàng của khách hàng',
    level: 'Trung bình',
    topic: 'PROC / LEFT JOIN',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Viết thủ tục sp_DonHangCuaKhach(@MaKH VARCHAR(10)) trả về MaHD, NgayLap, TongTien, TrangThai của khách hàng đó (sắp xếp theo NgayLap tăng dần, MaHD tăng dần).',
    businessPrompt:
      'Viết thủ tục sp_DonHangCuaKhach nhận vào mã khách hàng, hiển thị toàn bộ hóa đơn của khách (mã hóa đơn, ngày lập, tổng tiền, trạng thái), sắp xếp theo ngày lập tăng dần.',
    relatedTables: ['HoaDon'],
    requirements: ['Cột trả về: MaHD, NgayLap, TongTien, TrangThai'],
    syntaxSummary: ['CREATE PROC sp_DonHangCuaKhach(@MaKH VARCHAR(10)) AS BEGIN SELECT ... FROM HoaDon WHERE MaKH = @MaKH ORDER BY NgayLap, MaHD; END;'],
    testCalls: ["EXEC sp_DonHangCuaKhach 'KH01';", "EXEC sp_DonHangCuaKhach 'KH02';"],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: ['Truy vấn trực tiếp bảng HoaDon với điều kiện WHERE MaKH = @MaKH.'],
    solution:
      'CREATE PROCEDURE sp_DonHangCuaKhach(@MaKH VARCHAR(10))\nAS\nBEGIN\n  SELECT MaHD, NgayLap, TongTien, TrangThai\n  FROM HoaDon\n  WHERE MaKH = @MaKH\n  ORDER BY NgayLap ASC, MaHD ASC;\nEND;',
    explanation: 'Thủ tục lọc hóa đơn theo mã khách hàng truyền vào.',
  },
  {
    id: 'EX-72',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Hàm vô hướng đếm số sách đang mượn của độc giả',
    level: 'Trung bình',
    topic: 'CREATE FUNCTION (Scalar)',
    database: 'QL_ThuVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'function',
    description:
      "Viết Scalar Function tên fn_SoSachDangMuon(@MaDG VARCHAR(10)) trả về kiểu INT là số lượng phiếu mượn có TrangThai = 'Đang mượn' của độc giả @MaDG.",
    businessPrompt:
      'Xây dựng hàm fn_SoSachDangMuon nhận vào mã độc giả, trả về số lượng đầu sách mà độc giả đó hiện đang mượn chưa trả.',
    relatedTables: ['PhieuMuon'],
    requirements: ['Trả về kiểu INT (nếu chưa mượn trả về 0)', 'Gọi thử bằng SELECT dbo.fn_SoSachDangMuon(\'DG01\')'],
    syntaxSummary: [
      'CREATE FUNCTION fn_Ten(@p Kieu) RETURNS INT AS BEGIN DECLARE @kq INT; SELECT @kq = COUNT(*) ...; RETURN ISNULL(@kq, 0); END;',
    ],
    testCalls: [
      "SELECT dbo.fn_SoSachDangMuon('DG01') AS SoDangMuon;",
      "SELECT MaDG, HoTen, dbo.fn_SoSachDangMuon(MaDG) AS SoDangMuon FROM DocGia ORDER BY MaDG;",
    ],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Khai báo biến @sl INT, gán SELECT @sl = COUNT(*) FROM PhieuMuon WHERE MaDG = @MaDG AND TrangThai = N\'Đang mượn\'.',
      'Trả về RETURN ISNULL(@sl, 0);.',
    ],
    solution:
      "CREATE FUNCTION fn_SoSachDangMuon(@MaDG VARCHAR(10))\nRETURNS INT\nAS\nBEGIN\n  DECLARE @sl INT;\n  SELECT @sl = COUNT(*) FROM PhieuMuon WHERE MaDG = @MaDG AND TrangThai = N'Đang mượn';\n  RETURN ISNULL(@sl, 0);\nEND;",
    explanation: 'Scalar Function có thể gọi trực tiếp trong danh sách cột SELECT hoặc trong mệnh đề WHERE.',
  },
  {
    id: 'EX-73',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Hàm trả về bảng danh sách sinh viên của một lớp',
    level: 'Cơ bản',
    topic: 'Inline Table-Valued Function',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'function',
    description:
      'Viết Inline Table-Valued Function tên fncDSSV(@MaLop VARCHAR(10)) RETURNS TABLE trả về MaSV, HoTen, NgaySinh của các sinh viên thuộc lớp @MaLop.',
    businessPrompt:
      'Viết hàm trả về bảng fncDSSV nhận vào mã lớp, trả về danh sách gồm mã sinh viên, họ tên và ngày sinh của các sinh viên thuộc lớp đó.',
    relatedTables: ['SinhVien'],
    requirements: ['Dùng RETURNS TABLE AS RETURN (SELECT ...)', 'Gọi bằng SELECT * FROM dbo.fncDSSV(\'CNTT01\')'],
    syntaxSummary: [
      'CREATE FUNCTION fncDSSV(@MaLop VARCHAR(10)) RETURNS TABLE AS RETURN (SELECT ... FROM SinhVien WHERE MaLop = @MaLop);',
    ],
    testCalls: ["SELECT * FROM dbo.fncDSSV('CNTT01') ORDER BY MaSV;"],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Inline Table-Valued Function không dùng BEGIN ... END mà viết trực tiếp RETURNS TABLE AS RETURN (SELECT ...).',
    ],
    solution:
      'CREATE FUNCTION fncDSSV(@MaLop VARCHAR(10))\nRETURNS TABLE\nAS\nRETURN (\n  SELECT MaSV, HoTen, NgaySinh\n  FROM SinhVien\n  WHERE MaLop = @MaLop\n);',
    explanation: 'Hàm trả về bảng (Table-Valued Function) được dùng sau từ khóa FROM giống như một View có tham số.',
  },
  {
    id: 'EX-74',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Hàm tính tổng tiền thực tế của một hóa đơn',
    level: 'Trung bình',
    topic: 'CREATE FUNCTION (Scalar)',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'function',
    description:
      'Viết Scalar Function fn_TinhTongTienHD(@MaHD VARCHAR(10)) trả về DECIMAL(18,2) là SUM(SoLuong * DonGia) của hóa đơn @MaHD trong bảng CTHoaDon (nếu chưa có chi tiết thì trả về 0).',
    businessPrompt:
      'Xây dựng hàm fn_TinhTongTienHD nhận vào mã hóa đơn, tính và trả về tổng thành tiền thực tế từ các dòng chi tiết của hóa đơn đó (trả về 0 nếu hóa đơn chưa có mặt hàng nào).',
    relatedTables: ['CTHoaDon'],
    requirements: ['Dùng ISNULL(..., 0) để tránh trả về NULL'],
    syntaxSummary: ['SELECT @tong = SUM(SoLuong * DonGia) FROM CTHoaDon WHERE MaHD = @MaHD; RETURN ISNULL(@tong, 0);'],
    testCalls: [
      "SELECT MaHD, dbo.fn_TinhTongTienHD(MaHD) AS TongThucTe FROM HoaDon ORDER BY MaHD;",
    ],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Khai báo biến @tong DECIMAL(18,2), tính SUM(SoLuong * DonGia) trong CTHoaDon WHERE MaHD = @MaHD.',
      'Trả về ISNULL(@tong, 0).',
    ],
    solution:
      'CREATE FUNCTION fn_TinhTongTienHD(@MaHD VARCHAR(10))\nRETURNS DECIMAL(18,2)\nAS\nBEGIN\n  DECLARE @tong DECIMAL(18,2);\n  SELECT @tong = SUM(SoLuong * DonGia) FROM CTHoaDon WHERE MaHD = @MaHD;\n  RETURN ISNULL(@tong, 0);\nEND;',
    explanation: 'Hàm vô hướng tính tổng tiền hóa đơn là dạng bài cực hay xuất hiện trong đề thi quản lý bán hàng.',
  },
  {
    id: 'EX-75',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Hàm đếm số đề án nhân viên đang tham gia',
    level: 'Cơ bản',
    topic: 'CREATE FUNCTION (Scalar)',
    database: 'QL_NhanSu',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'function',
    description:
      'Viết Scalar Function fn_SoDeAn(@MaNV VARCHAR(10)) trả về INT là số lượng đề án mà nhân viên @MaNV tham gia trong bảng PhanCong.',
    businessPrompt:
      'Viết hàm fn_SoDeAn nhận vào mã nhân viên, trả về tổng số đề án mà nhân viên đó đang được phân công thực hiện.',
    relatedTables: ['PhanCong'],
    requirements: ['Trả về 0 nếu nhân viên chưa tham gia đề án nào'],
    syntaxSummary: ['SELECT @dem = COUNT(*) FROM PhanCong WHERE MaNV = @MaNV; RETURN ISNULL(@dem, 0);'],
    testCalls: [
      "SELECT MaNV, HoTen, dbo.fn_SoDeAn(MaNV) AS SoDeAn FROM NhanVien ORDER BY MaNV;",
    ],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: ['Đếm số dòng trong PhanCong theo MaNV = @MaNV.'],
    solution:
      'CREATE FUNCTION fn_SoDeAn(@MaNV VARCHAR(10))\nRETURNS INT\nAS\nBEGIN\n  DECLARE @dem INT;\n  SELECT @dem = COUNT(*) FROM PhanCong WHERE MaNV = @MaNV;\n  RETURN ISNULL(@dem, 0);\nEND;',
    explanation: 'Dùng hàm fn_SoDeAn trực tiếp trên danh sách nhân viên.',
  },
  {
    id: 'EX-76',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Hàm bảng liệt kê nhân viên theo phòng ban',
    level: 'Cơ bản',
    topic: 'Inline Table-Valued Function',
    database: 'QL_NhanSu',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'function',
    description:
      'Viết Inline Table-Valued Function fn_NV_PhongBan(@MaPB VARCHAR(10)) trả về MaNV, HoTen, Phai, Luong của các nhân viên thuộc phòng @MaPB.',
    businessPrompt:
      'Viết hàm trả về bảng fn_NV_PhongBan nhận mã phòng ban, liệt kê mã nhân viên, họ tên, giới tính và lương của các nhân viên thuộc phòng đó.',
    relatedTables: ['NhanVien'],
    requirements: ['Gọi bằng SELECT * FROM dbo.fn_NV_PhongBan(\'PB01\')'],
    syntaxSummary: ['CREATE FUNCTION fn_NV_PhongBan(@MaPB VARCHAR(10)) RETURNS TABLE AS RETURN (SELECT ...);'],
    testCalls: ["SELECT * FROM dbo.fn_NV_PhongBan('PB01') ORDER BY MaNV;"],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: ['Dùng RETURNS TABLE AS RETURN (SELECT MaNV, HoTen, Phai, Luong FROM NhanVien WHERE MaPB = @MaPB).'],
    solution:
      'CREATE FUNCTION fn_NV_PhongBan(@MaPB VARCHAR(10))\nRETURNS TABLE\nAS\nRETURN (\n  SELECT MaNV, HoTen, Phai, Luong\n  FROM NhanVien\n  WHERE MaPB = @MaPB\n);',
    explanation: 'Inline TVF giúp tham số hóa truy vấn lọc nhân viên theo phòng ban.',
  },
  {
    id: 'EX-77',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Trigger cập nhật tồn kho khi bán hàng (inserted)',
    level: 'Nâng cao',
    topic: 'CREATE TRIGGER / inserted',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'trigger',
    description:
      'Viết Trigger T-SQL tên trg_CapNhatTonKho trên bảng CTHoaDon (AFTER INSERT) sử dụng bảng ảo inserted để tự động giảm SoLuongTon trong SanPham đi lượng SoLuong vừa bán.',
    businessPrompt:
      'Xây dựng Trigger trên bảng chi tiết hóa đơn để mỗi khi thêm một mặt hàng vào hóa đơn, hệ thống tự động trừ số lượng tồn kho tương ứng của sản phẩm đó.',
    relatedTables: ['CTHoaDon', 'SanPham'],
    requirements: ['Dùng cú pháp SQL Server: ON CTHoaDon AFTER INSERT', 'Nối SanPham với bảng ảo inserted'],
    syntaxSummary: [
      'CREATE TRIGGER trg_Ten ON CTHoaDon AFTER INSERT AS BEGIN UPDATE SanPham SET SoLuongTon = SanPham.SoLuongTon - ins.SoLuong FROM SanPham JOIN inserted ins ON SanPham.MaSP = ins.MaSP; END;',
    ],
    testCalls: ["INSERT INTO CTHoaDon (MaHD, MaSP, SoLuong, DonGia) VALUES ('HD02', 'SP01', 2, 38000000);"],
    validationQuery: "SELECT MaSP, SoLuongTon FROM SanPham WHERE MaSP = 'SP01';",
    requireExactColumnNames: true,
    hints: [
      'Đặt trigger trên bảng CTHoaDon với sự kiện AFTER INSERT.',
      'Bên trong trigger viết UPDATE SanPham SET SoLuongTon = SanPham.SoLuongTon - ins.SoLuong FROM SanPham JOIN inserted ins ON SanPham.MaSP = ins.MaSP.',
    ],
    solution:
      'CREATE TRIGGER trg_CapNhatTonKho ON CTHoaDon\nAFTER INSERT\nAS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE SanPham\n  SET SoLuongTon = SanPham.SoLuongTon - ins.SoLuong\n  FROM SanPham\n  JOIN inserted ins ON SanPham.MaSP = ins.MaSP;\nEND;',
    explanation: 'Trong SQL Server, bảng ảo inserted chứa các dòng vừa được chèn vào bảng gắn trigger.',
  },
  {
    id: 'EX-78',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Trigger chặn xóa hóa đơn đã thanh toán (deleted)',
    level: 'Nâng cao',
    topic: 'CREATE TRIGGER / deleted / ROLLBACK',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'trigger',
    description:
      "Viết Trigger trg_ChanXoaHoaDon trên HoaDon (AFTER DELETE) kiểm tra bảng ảo deleted: nếu TrangThai = 'Đã thanh toán' thì gọi RAISERROR và ROLLBACK TRANSACTION.",
    businessPrompt:
      'Viết Trigger ngăn không cho xóa các hóa đơn đã ở trạng thái "Đã thanh toán". Nếu người dùng cố tình xóa, hệ thống phải báo lỗi và hủy thao tác.',
    relatedTables: ['HoaDon'],
    requirements: ["Dùng IF EXISTS (SELECT 1 FROM deleted WHERE TrangThai = N'Đã thanh toán')", 'Dùng RAISERROR và ROLLBACK TRANSACTION'],
    syntaxSummary: [
      "IF EXISTS (SELECT 1 FROM deleted WHERE TrangThai = N'Đã thanh toán') BEGIN RAISERROR(N'...', 16, 1); ROLLBACK TRANSACTION; END;",
    ],
    testCalls: [
      "DELETE FROM HoaDon WHERE MaHD = 'HD01';",
    ],
    validationQuery: "SELECT MaHD, TrangThai FROM HoaDon WHERE MaHD = 'HD01';",
    requireExactColumnNames: true,
    hints: [
      'Sự kiện xóa dùng bảng ảo deleted.',
      "Kiểm tra IF EXISTS (SELECT 1 FROM deleted WHERE TrangThai = N'Đã thanh toán') rồi gọi RAISERROR và ROLLBACK TRANSACTION.",
    ],
    solution:
      "CREATE TRIGGER trg_ChanXoaHoaDon ON HoaDon\nAFTER DELETE\nAS\nBEGIN\n  IF EXISTS (SELECT 1 FROM deleted WHERE TrangThai = N'Đã thanh toán')\n  BEGIN\n    RAISERROR(N'Không được phép xóa hóa đơn đã thanh toán!', 16, 1);\n    ROLLBACK TRANSACTION;\n  END;\nEND;",
    explanation: 'Trigger kiểm tra dữ liệu bị xóa trong bảng ảo deleted và hủy giao dịch bằng ROLLBACK khi vi phạm.',
  },
  {
    id: 'EX-79',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Trigger kiểm tra điểm thi hợp lệ trong [0, 10]',
    level: 'Trung bình',
    topic: 'CREATE TRIGGER / inserted',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'trigger',
    description:
      'Viết Trigger trg_KiemTraDiemThi trên KetQua (AFTER INSERT) kiểm tra nếu dòng mới thêm trong inserted có DiemThi < 0 hoặc DiemThi > 10 thì RAISERROR và ROLLBACK TRANSACTION.',
    businessPrompt:
      'Viết Trigger kiểm soát dữ liệu khi nhập điểm thi mới: nếu điểm nhỏ hơn 0 hoặc lớn hơn 10 thì báo lỗi và không cho lưu.',
    relatedTables: ['KetQua'],
    requirements: ['Dùng bảng ảo inserted', 'Kiểm tra DiemThi < 0 OR DiemThi > 10'],
    syntaxSummary: ['IF EXISTS (SELECT 1 FROM inserted WHERE DiemThi < 0 OR DiemThi > 10) BEGIN RAISERROR(...); ROLLBACK TRANSACTION; END;'],
    testCalls: [
      "INSERT INTO KetQua (MaSV, MaMH, DiemThi, LanThi) VALUES ('SV001', 'CSDL', 11.5, 2);",
      "INSERT INTO KetQua (MaSV, MaMH, DiemThi, LanThi) VALUES ('SV001', 'CSDL', 9.0, 2);",
    ],
    validationQuery: "SELECT MaSV, MaMH, DiemThi, LanThi FROM KetQua WHERE MaSV = 'SV001' AND MaMH = 'CSDL' AND LanThi = 2;",
    requireExactColumnNames: true,
    hints: [
      'Dùng AFTER INSERT trên KetQua.',
      'Kiểm tra IF EXISTS (SELECT 1 FROM inserted WHERE DiemThi < 0 OR DiemThi > 10) và gọi RAISERROR + ROLLBACK.',
    ],
    solution:
      "CREATE TRIGGER trg_KiemTraDiemThi ON KetQua\nAFTER INSERT\nAS\nBEGIN\n  IF EXISTS (SELECT 1 FROM inserted WHERE DiemThi < 0 OR DiemThi > 10)\n  BEGIN\n    RAISERROR(N'Điểm thi phải nằm trong khoảng từ 0 đến 10!', 16, 1);\n    ROLLBACK TRANSACTION;\n  END;\nEND;",
    explanation: 'Trigger kiểm tra miền giá trị bằng bảng ảo inserted.',
  },
  {
    id: 'EX-80',
    chapterId: 'chuong-11',
    chapterLabel: 'Ch.11 (T-SQL)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Trigger tự động trừ tồn kho sách khi lập phiếu mượn',
    level: 'Nâng cao',
    topic: 'CREATE TRIGGER / inserted',
    database: 'QL_ThuVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'trigger',
    description:
      'Viết Trigger trg_MuonSach trên PhieuMuon (AFTER INSERT) cập nhật bảng Sach để giảm SoLuongTon đi 1 đơn vị cho cuốn sách vừa được mượn.',
    businessPrompt:
      'Xây dựng Trigger trên bảng phiếu mượn để mỗi khi độc giả mượn thêm một cuốn sách mới, số lượng tồn của cuốn sách đó tự động giảm đi 1.',
    relatedTables: ['PhieuMuon', 'Sach'],
    requirements: ['Đặt trigger trên PhieuMuon AFTER INSERT', 'Nối Sach với bảng ảo inserted theo MaSach'],
    syntaxSummary: [
      'UPDATE Sach SET SoLuongTon = Sach.SoLuongTon - 1 FROM Sach JOIN inserted ins ON Sach.MaSach = ins.MaSach;',
    ],
    testCalls: ["INSERT INTO PhieuMuon (MaPM, MaDG, MaSach, NgayMuon, TrangThai) VALUES ('PM99', 'DG01', 'S001', '2025-03-01', N'Đang mượn');"],
    validationQuery: "SELECT MaSach, SoLuongTon FROM Sach WHERE MaSach = 'S001';",
    requireExactColumnNames: true,
    hints: [
      'Viết UPDATE Sach SET SoLuongTon = Sach.SoLuongTon - 1 FROM Sach JOIN inserted ins ON Sach.MaSach = ins.MaSach.',
    ],
    solution:
      'CREATE TRIGGER trg_MuonSach ON PhieuMuon\nAFTER INSERT\nAS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE Sach\n  SET SoLuongTon = Sach.SoLuongTon - 1\n  FROM Sach\n  JOIN inserted ins ON Sach.MaSach = ins.MaSach;\nEND;',
    explanation: 'Trigger cập nhật bảng cha (Sach) khi phát sinh bản ghi mới ở bảng giao dịch (PhieuMuon).',
  },

  // =========================================================================
  // PHẦN 8: CÂU 4–5 KẾT HỢP NÂNG CAO (EX-81 -> EX-86)
  // =========================================================================
  {
    id: 'EX-81',
    chapterId: 'chuong-12',
    chapterLabel: 'Ch.12 (T-SQL Nâng cao)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Thủ tục lọc sinh viên giỏi theo khoa và ngưỡng điểm',
    level: 'Nâng cao',
    topic: 'PROC / JOIN / GROUP BY / HAVING',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Viết thủ tục sp_SV_DatNguongKhoa(@MaKhoa VARCHAR(10), @MinDiem DECIMAL(4,2)) trả về MaSV, HoTen, DiemTB (làm tròn 2 chữ số) của các sinh viên thuộc khoa @MaKhoa có điểm trung bình đạt từ @MinDiem trở lên (sắp xếp DiemTB giảm dần, MaSV tăng dần).',
    businessPrompt:
      'Xây dựng thủ tục sp_SV_DatNguongKhoa nhận mã khoa và ngưỡng điểm tối thiểu; trả về mã sinh viên, họ tên và điểm trung bình (làm tròn 2 số thập phân) của những sinh viên thuộc khoa đó đạt từ ngưỡng điểm trở lên.',
    relatedTables: ['SinhVien', 'Lop', 'KetQua'],
    requirements: [
      'Nối SinhVien -> Lop -> KetQua để lọc theo MaKhoa',
      'Dùng GROUP BY sv.MaSV, sv.HoTen và HAVING AVG(kq.DiemThi) >= @MinDiem',
    ],
    syntaxSummary: [
      'CREATE PROC sp_SV_DatNguongKhoa(@MaKhoa VARCHAR(10), @MinDiem DECIMAL(4,2)) AS BEGIN SELECT ... JOIN ... WHERE l.MaKhoa = @MaKhoa GROUP BY ... HAVING AVG(...) >= @MinDiem ORDER BY ...; END;',
    ],
    testCalls: [
      "EXEC sp_SV_DatNguongKhoa 'CNTT', 8.0;",
      "EXEC sp_SV_DatNguongKhoa 'HTTT', 7.0;",
    ],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Cần nối 3 bảng: SinhVien với Lop (lấy MaKhoa) và KetQua (lấy DiemThi).',
      'Điều kiện MaKhoa lọc trong WHERE, còn điều kiện AVG(DiemThi) >= @MinDiem phải đặt ở HAVING.',
    ],
    solution:
      'CREATE PROCEDURE sp_SV_DatNguongKhoa(@MaKhoa VARCHAR(10), @MinDiem DECIMAL(4,2))\nAS\nBEGIN\n  SELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.DiemThi), 2) AS DiemTB\n  FROM SinhVien sv\n  JOIN Lop l ON sv.MaLop = l.MaLop\n  JOIN KetQua kq ON sv.MaSV = kq.MaSV\n  WHERE l.MaKhoa = @MaKhoa\n  GROUP BY sv.MaSV, sv.HoTen\n  HAVING AVG(kq.DiemThi) >= @MinDiem\n  ORDER BY DiemTB DESC, sv.MaSV ASC;\nEND;',
    explanation: 'Kết hợp Stored Procedure nhiều tham số với JOIN 3 bảng và GROUP BY/HAVING.',
  },
  {
    id: 'EX-82',
    chapterId: 'chuong-12',
    chapterLabel: 'Ch.12 (T-SQL Nâng cao)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Thủ tục đồng bộ tổng tiền hóa đơn từ chi tiết',
    level: 'Nâng cao',
    topic: 'PROC / UPDATE / Subquery / RAISERROR',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Viết thủ tục sp_DongBoTongTien(@MaHD VARCHAR(10)): nếu @MaHD chưa tồn tại trong HoaDon thì RAISERROR; ngược lại tính tổng SUM(SoLuong * DonGia) từ CTHoaDon (dùng ISNULL về 0) và cập nhật vào cột TongTien của HoaDon.',
    businessPrompt:
      'Xây dựng thủ tục sp_DongBoTongTien nhận mã hóa đơn. Nếu mã hóa đơn không tồn tại thì báo lỗi; ngược lại tính lại tổng tiền thực tế từ các mặt hàng đã mua và cập nhật vào hóa đơn tương ứng.',
    relatedTables: ['HoaDon', 'CTHoaDon'],
    requirements: ['Kiểm tra NOT EXISTS trong HoaDon', 'Cập nhật TongTien = ISNULL((SELECT SUM(SoLuong * DonGia) ...), 0)'],
    syntaxSummary: [
      'UPDATE HoaDon SET TongTien = ISNULL((SELECT SUM(SoLuong * DonGia) FROM CTHoaDon WHERE MaHD = @MaHD), 0) WHERE MaHD = @MaHD;',
    ],
    testCalls: [
      "EXEC sp_DongBoTongTien 'HD_AO';",
      "EXEC sp_DongBoTongTien 'HD01';",
    ],
    validationQuery: "SELECT MaHD, TongTien FROM HoaDon WHERE MaHD = 'HD01';",
    requireExactColumnNames: true,
    hints: [
      'Kiểm tra tồn tại @MaHD trong HoaDon trước bằng IF NOT EXISTS.',
      'Gán biến @tong hoặc dùng truy vấn con trong UPDATE HoaDon SET TongTien = ...',
    ],
    solution:
      "CREATE PROCEDURE sp_DongBoTongTien(@MaHD VARCHAR(10))\nAS\nBEGIN\n  IF NOT EXISTS (SELECT 1 FROM HoaDon WHERE MaHD = @MaHD)\n  BEGIN\n    RAISERROR(N'Hóa đơn không tồn tại!', 16, 1);\n    RETURN;\n  END;\n  DECLARE @tong DECIMAL(18,2);\n  SELECT @tong = SUM(SoLuong * DonGia) FROM CTHoaDon WHERE MaHD = @MaHD;\n  UPDATE HoaDon SET TongTien = ISNULL(@tong, 0) WHERE MaHD = @MaHD;\nEND;",
    explanation: 'Mẫu thủ tục xử lý đồng bộ dữ liệu tổng hợp thường xuất hiện ở câu 4–5 đề thi.',
  },
  {
    id: 'EX-83',
    chapterId: 'chuong-12',
    chapterLabel: 'Ch.12 (T-SQL Nâng cao)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Hàm tính ĐTB tích lũy theo số tín chỉ của sinh viên',
    level: 'Nâng cao',
    topic: 'Scalar Function / Weighted AVG',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'function',
    description:
      'Viết Scalar Function fn_DiemTB_TinChi(@MaSV VARCHAR(10)) trả về DECIMAL(4,2) là điểm trung bình tích lũy lần thi = 1 theo công thức SUM(DiemThi * SoTinChi) / SUM(SoTinChi) làm tròn 2 chữ số (chưa thi môn nào trả về 0).',
    businessPrompt:
      'Viết hàm fn_DiemTB_TinChi nhận mã sinh viên, tính điểm trung bình có nhân hệ số tín chỉ ở lần thi thứ nhất (làm tròn 2 chữ số thập phân; nếu chưa có điểm thì trả về 0).',
    relatedTables: ['KetQua', 'MonHoc'],
    requirements: ['Lọc LanThi = 1', 'Dùng ISNULL(..., 0) để xử lý sinh viên chưa có điểm'],
    syntaxSummary: [
      'SELECT @tb = ROUND(SUM(kq.DiemThi * mh.SoTinChi) * 1.0 / SUM(mh.SoTinChi), 2) FROM KetQua kq JOIN MonHoc mh ON kq.MaMH = mh.MaMH WHERE kq.MaSV = @MaSV AND kq.LanThi = 1;',
    ],
    testCalls: [
      "SELECT MaSV, HoTen, dbo.fn_DiemTB_TinChi(MaSV) AS DiemTB FROM SinhVien ORDER BY MaSV;",
    ],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Kết nối KetQua với MonHoc để nhân DiemThi * SoTinChi.',
      'Nhân 1.0 trước khi chia SUM(SoTinChi) rồi bọc ISNULL(@tb, 0).',
    ],
    solution:
      'CREATE FUNCTION fn_DiemTB_TinChi(@MaSV VARCHAR(10))\nRETURNS DECIMAL(4,2)\nAS\nBEGIN\n  DECLARE @tb DECIMAL(4,2);\n  SELECT @tb = ROUND(SUM(kq.DiemThi * mh.SoTinChi) * 1.0 / SUM(mh.SoTinChi), 2)\n  FROM KetQua kq\n  JOIN MonHoc mh ON kq.MaMH = mh.MaMH\n  WHERE kq.MaSV = @MaSV AND kq.LanThi = 1;\n  RETURN ISNULL(@tb, 0);\nEND;',
    explanation: 'Hàm vô hướng đóng gói logic tính ĐTB tín chỉ giúp tái sử dụng ngay trong câu SELECT.',
  },
  {
    id: 'EX-84',
    chapterId: 'chuong-12',
    chapterLabel: 'Ch.12 (T-SQL Nâng cao)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Hàm bảng nhiều câu lệnh lọc khách hàng VIP',
    level: 'Nâng cao',
    topic: 'Multi-statement TVF (@Table)',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'function',
    description:
      "Viết Multi-statement Table-Valued Function fn_KhachVIP(@MinChiTieu DECIMAL(18,2)) RETURNS @KQ TABLE (MaKH VARCHAR(10), TenKH NVARCHAR(100), TongChiTieu DECIMAL(18,2)) đưa vào @KQ những khách hàng có tổng TongTien hóa đơn 'Đã thanh toán' >= @MinChiTieu.",
    businessPrompt:
      'Xây dựng hàm trả về bảng nhiều câu lệnh fn_KhachVIP nhận ngưỡng chi tiêu tối thiểu, trả về danh sách mã khách hàng, tên khách hàng và tổng tiền các đơn đã thanh toán đạt từ ngưỡng đó trở lên.',
    relatedTables: ['KhachHang', 'HoaDon'],
    requirements: ['Dùng RETURNS @KQ TABLE (...) AS BEGIN INSERT INTO @KQ ... RETURN; END'],
    syntaxSummary: [
      'CREATE FUNCTION fn_Ten(@p Kieu) RETURNS @KQ TABLE (...) AS BEGIN INSERT INTO @KQ SELECT ...; RETURN; END;',
    ],
    testCalls: ["SELECT * FROM dbo.fn_KhachVIP(20000000) ORDER BY TongChiTieu DESC, MaKH ASC;"],
    validationQuery: '',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Khai báo biến bảng trả về RETURNS @KQ TABLE (MaKH VARCHAR(10), TenKH NVARCHAR(100), TongChiTieu DECIMAL(18,2)).',
      "Trong BEGIN ... END thực hiện INSERT INTO @KQ SELECT ... WHERE hd.TrangThai = N'Đã thanh toán' GROUP BY ... HAVING SUM(...) >= @MinChiTieu rồi RETURN;.",
    ],
    solution:
      "CREATE FUNCTION fn_KhachVIP(@MinChiTieu DECIMAL(18,2))\nRETURNS @KQ TABLE (MaKH VARCHAR(10), TenKH NVARCHAR(100), TongChiTieu DECIMAL(18,2))\nAS\nBEGIN\n  INSERT INTO @KQ\n  SELECT kh.MaKH, kh.TenKH, SUM(hd.TongTien)\n  FROM KhachHang kh\n  JOIN HoaDon hd ON kh.MaKH = hd.MaKH\n  WHERE hd.TrangThai = N'Đã thanh toán'\n  GROUP BY kh.MaKH, kh.TenKH\n  HAVING SUM(hd.TongTien) >= @MinChiTieu;\n  RETURN;\nEND;",
    explanation: 'Multi-statement TVF kết hợp khai báo cấu trúc bảng trả về tường minh với INSERT INTO @KQ.',
  },
  {
    id: 'EX-85',
    chapterId: 'chuong-13',
    chapterLabel: 'Ch.13 (Trigger đa dòng)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Trigger đa dòng: Chặn bán vượt tồn kho & trừ kho',
    level: 'Nâng cao',
    topic: 'TRIGGER / inserted / Đa dòng',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'trigger',
    description:
      'Viết Trigger trg_KiemTraVaTruKho trên CTHoaDon (AFTER INSERT): nếu có mặt hàng trong inserted có ins.SoLuong > SanPham.SoLuongTon thì RAISERROR và ROLLBACK TRANSACTION; ngược lại cập nhật giảm SoLuongTon bằng JOIN inserted (đảm bảo chạy đúng khi chèn nhiều dòng cùng lúc).',
    businessPrompt:
      'Xây dựng Trigger khi thêm chi tiết hóa đơn: kiểm tra nếu số lượng đặt mua của mặt hàng bất kỳ vượt quá tồn kho hiện tại thì báo lỗi và hủy giao dịch; nếu đủ hàng thì trừ tồn kho tương ứng (xử lý được khi thêm nhiều mặt hàng cùng lúc).',
    relatedTables: ['CTHoaDon', 'SanPham'],
    requirements: [
      'Không gán đơn lẻ DECLARE @sl ... = (SELECT ... FROM inserted)',
      'Dùng IF EXISTS (... JOIN inserted ...) + UPDATE SanPham ... FROM SanPham JOIN inserted ...',
    ],
    syntaxSummary: [
      'IF EXISTS (SELECT 1 FROM inserted ins JOIN SanPham sp ON ins.MaSP = sp.MaSP WHERE ins.SoLuong > sp.SoLuongTon) ...',
      'UPDATE SanPham SET SoLuongTon = SanPham.SoLuongTon - ins.SoLuong FROM SanPham JOIN inserted ins ON SanPham.MaSP = ins.MaSP;',
    ],
    testCalls: [
      "INSERT INTO CTHoaDon (MaHD, MaSP, SoLuong, DonGia) VALUES ('HD02', 'SP01', 9999, 38000000);",
      "INSERT INTO CTHoaDon (MaHD, MaSP, SoLuong, DonGia) VALUES ('HD02', 'SP01', 1, 38000000), ('HD02', 'SP02', 2, 11500000);",
    ],
    validationQuery: "SELECT MaSP, SoLuongTon FROM SanPham WHERE MaSP IN ('SP01', 'SP02') ORDER BY MaSP;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Bước 1: Dùng IF EXISTS nối bảng inserted với SanPham theo MaSP kiểm tra ins.SoLuong > sp.SoLuongTon.',
      'Bước 2: Cập nhật trừ tồn kho qua UPDATE ... FROM SanPham JOIN inserted.',
    ],
    solution:
      "CREATE TRIGGER trg_KiemTraVaTruKho ON CTHoaDon\nAFTER INSERT\nAS\nBEGIN\n  IF EXISTS (\n    SELECT 1 FROM inserted ins\n    JOIN SanPham sp ON ins.MaSP = sp.MaSP\n    WHERE ins.SoLuong > sp.SoLuongTon\n  )\n  BEGIN\n    RAISERROR(N'Số lượng đặt vượt quá tồn kho!', 16, 1);\n    ROLLBACK TRANSACTION;\n    RETURN;\n  END;\n  UPDATE SanPham\n  SET SoLuongTon = SanPham.SoLuongTon - ins.SoLuong\n  FROM SanPham\n  JOIN inserted ins ON SanPham.MaSP = ins.MaSP;\nEND;",
    explanation: 'Khi thi viết tay, việc dùng JOIN inserted thay vì gán biến vô hướng giúp trigger xử lý chuẩn ngay cả khi INSERT nhiều dòng cùng lúc.',
  },
  {
    id: 'EX-86',
    chapterId: 'chuong-13',
    chapterLabel: 'Ch.13 (Trigger hoàn kho)',
    category: 'Thủ tục, Hàm & Trigger (T-SQL)',
    title: 'Trigger AFTER DELETE hoàn trả tồn kho (deleted)',
    level: 'Trung bình',
    topic: 'CREATE TRIGGER / deleted',
    database: 'QL_BanHang',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'trigger',
    description:
      'Viết Trigger trg_HoanTonKhoKhiXoa trên CTHoaDon (AFTER DELETE) sử dụng bảng ảo deleted để cộng trả lại SoLuongTon cho các sản phẩm bị xóa khỏi chi tiết hóa đơn.',
    businessPrompt:
      'Xây dựng Trigger tự động hoàn trả lại số lượng tồn kho cho sản phẩm khi một dòng chi tiết hóa đơn bị xóa khỏi đơn hàng.',
    relatedTables: ['CTHoaDon', 'SanPham'],
    requirements: ['Đặt trigger AFTER DELETE trên CTHoaDon', 'Nối SanPham với deleted theo MaSP'],
    syntaxSummary: [
      'UPDATE SanPham SET SoLuongTon = SanPham.SoLuongTon + del.SoLuong FROM SanPham JOIN deleted del ON SanPham.MaSP = del.MaSP;',
    ],
    testCalls: ["DELETE FROM CTHoaDon WHERE MaHD = 'HD01' AND MaSP = 'SP01';"],
    validationQuery: "SELECT MaSP, SoLuongTon FROM SanPham WHERE MaSP = 'SP01';",
    requireExactColumnNames: true,
    hints: [
      'Dùng AFTER DELETE trên CTHoaDon và bảng ảo deleted.',
      'Cộng lại SoLuongTon + del.SoLuong qua JOIN deleted del ON SanPham.MaSP = del.MaSP.',
    ],
    solution:
      'CREATE TRIGGER trg_HoanTonKhoKhiXoa ON CTHoaDon\nAFTER DELETE\nAS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE SanPham\n  SET SoLuongTon = SanPham.SoLuongTon + del.SoLuong\n  FROM SanPham\n  JOIN deleted del ON SanPham.MaSP = del.MaSP;\nEND;',
    explanation: 'Bảng ảo deleted lưu các dòng vừa bị xóa khỏi CTHoaDon.',
  },

  // =========================================================================
  // PHẦN 9: SỬA LỖI VIẾT TAY PHÒNG THI (EX-87 -> EX-90)
  // =========================================================================
  {
    id: 'EX-87',
    chapterId: 'chuong-10',
    chapterLabel: 'Ôn thi Soát lỗi',
    category: 'Sửa lỗi viết tay (Phòng thi)',
    title: 'Sửa lỗi GROUP BY thiếu cột và AVG trong WHERE',
    level: 'Trung bình',
    topic: 'GROUP BY / HAVING Trap',
    database: 'QL_SinhVien',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Đoạn SQL trong Editor có 2 lỗi viết tay kinh điển khi thống kê sinh viên đạt ĐTB >= 8.0 (MaSV, HoTen, DiemTB làm tròn 2 chữ số, sắp xếp DiemTB giảm dần). Hãy tự đọc bằng mắt và sửa lại cho đúng chuẩn.',
    businessPrompt:
      'Tìm và sửa toàn bộ lỗi sai trong truy vấn thống kê mã sinh viên, họ tên và điểm trung bình (làm tròn 2 chữ số, đặt tên DiemTB) của các sinh viên đạt điểm trung bình >= 8.0 (sắp xếp giảm dần theo DiemTB).',
    starterSql:
      '-- Đoạn code dưới đây bị sai 2 chỗ rất hay gặp khi viết tay trên giấy:\nSELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.DiemThi), 2) AS DiemTB\nFROM SinhVien sv\nJOIN KetQua kq ON sv.MaSV = kq.MaSV\nWHERE AVG(kq.DiemThi) >= 8.0\nGROUP BY sv.MaSV\nORDER BY DiemTB DESC;',
    relatedTables: ['SinhVien', 'KetQua'],
    requirements: ['Đưa AVG(kq.DiemThi) >= 8.0 sang HAVING', 'Bổ sung sv.HoTen vào GROUP BY'],
    syntaxSummary: ['GROUP BY sv.MaSV, sv.HoTen HAVING AVG(kq.DiemThi) >= 8.0'],
    validationQuery:
      'SELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.DiemThi), 2) AS DiemTB FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV GROUP BY sv.MaSV, sv.HoTen HAVING AVG(kq.DiemThi) >= 8.0 ORDER BY DiemTB DESC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Lỗi 1: Hàm tổng hợp AVG(...) không được nằm trong mệnh đề WHERE.',
      'Lỗi 2: Mọi cột không nằm trong hàm tổng hợp ở SELECT (sv.HoTen) đều phải liệt kê trong GROUP BY.',
    ],
    solution:
      'SELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.DiemThi), 2) AS DiemTB\nFROM SinhVien sv\nJOIN KetQua kq ON sv.MaSV = kq.MaSV\nGROUP BY sv.MaSV, sv.HoTen\nHAVING AVG(kq.DiemThi) >= 8.0\nORDER BY DiemTB DESC;',
    explanation: 'Hai lỗi sai kinh điển nhất khi viết tay: nhầm WHERE thành HAVING và quên liệt kê đủ cột không tổng hợp ở GROUP BY.',
  },
  {
    id: 'EX-88',
    chapterId: 'chuong-10',
    chapterLabel: 'Ôn thi Soát lỗi',
    category: 'Sửa lỗi viết tay (Phòng thi)',
    title: 'Sửa lỗi so sánh = NULL và bẫy NOT IN với NULL',
    level: 'Trung bình',
    topic: 'IS NULL / NOT EXISTS Trap',
    database: 'QL_ThuVien',
    tier: 'tier3_blind',
    exerciseKind: 'query',
    description:
      'Đoạn SQL trong Editor tìm phiếu mượn chưa trả sách (NgayTra NULL) nhưng dùng sai toán tử `= NULL` và sai điều kiện sắp xếp. Hãy sửa lại cho đúng (MaPM, MaDG, MaSach, NgayMuon, xếp tăng dần theo MaPM).',
    businessPrompt:
      'Tìm và sửa lỗi trong truy vấn liệt kê mã phiếu mượn, mã độc giả, mã sách và ngày mượn của các phiếu chưa trả sách (ngày trả đang trống), sắp xếp theo mã phiếu tăng dần.',
    starterSql:
      '-- Đoạn code dưới đây bị mất điểm viết tay vì lỗi so sánh NULL:\nSELECT MaPM, MaDG, MaSach, NgayMuon\nFROM PhieuMuon\nWHERE NgayTra = NULL\nORDER BY MaPM ASC;',
    relatedTables: ['PhieuMuon'],
    requirements: ['Đổi = NULL thành IS NULL'],
    syntaxSummary: ['WHERE NgayTra IS NULL'],
    validationQuery: 'SELECT MaPM, MaDG, MaSach, NgayMuon FROM PhieuMuon WHERE NgayTra IS NULL ORDER BY MaPM ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: ['Trong SQL, phép so sánh = NULL luôn trả về UNKNOWN; phải viết NgayTra IS NULL.'],
    solution:
      'SELECT MaPM, MaDG, MaSach, NgayMuon\nFROM PhieuMuon\nWHERE NgayTra IS NULL\nORDER BY MaPM ASC;',
    explanation: 'Viết = NULL khi đi thi là lỗi mất điểm trực tiếp ở cả câu truy vấn lẫn Trigger.',
  },
  {
    id: 'EX-89',
    chapterId: 'chuong-12',
    chapterLabel: 'Ôn thi Soát lỗi',
    category: 'Sửa lỗi viết tay (Phòng thi)',
    title: 'Sửa lỗi cú pháp Stored Procedure thiếu AS / BEGIN / @',
    level: 'Trung bình',
    topic: 'CREATE PROC Syntax Check',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'procedure',
    description:
      'Sửa lại Stored Procedure sp_ThemMonHoc(@MaMH VARCHAR(10), @TenMH NVARCHAR(100), @SoTinChi INT) bị sai cú pháp viết tay (thiếu AS, thiếu BEGIN...END cho nhánh IF, thiếu @ trước tham số trong VALUES).',
    businessPrompt:
      'Đọc kỹ và sửa toàn bộ lỗi cú pháp T-SQL trong thủ tục sp_ThemMonHoc (kiểm tra trùng mã môn học trước khi thêm mới).',
    starterSql:
      "-- Đoạn code thủ tục này đang thiếu AS, thiếu BEGIN..END cho IF và thiếu dấu @ ở VALUES:\nCREATE PROC sp_ThemMonHoc(@MaMH VARCHAR(10), @TenMH NVARCHAR(100), @SoTinChi INT)\nBEGIN\n  IF EXISTS (SELECT 1 FROM MonHoc WHERE MaMH = @MaMH)\n    RAISERROR(N'Mã môn học đã tồn tại!', 16, 1);\n    RETURN;\n  INSERT INTO MonHoc(MaMH, TenMH, SoTinChi) VALUES (MaMH, TenMH, @SoTinChi);\nEND;",
    relatedTables: ['MonHoc'],
    requirements: [
      'Thêm từ khóa AS trước BEGIN thân thủ tục',
      'Bọc RAISERROR + RETURN trong BEGIN ... END của IF',
      'Thêm tiền tố @ cho @MaMH, @TenMH ở VALUES',
    ],
    syntaxSummary: ['CREATE PROC Ten(@p Kieu) AS BEGIN IF ... BEGIN ... END ... END;'],
    testCalls: [
      "EXEC sp_ThemMonHoc 'CSDL', N'Trùng', 3;",
      "EXEC sp_ThemMonHoc 'SQL99', N'Thực hành SQL', 3;",
    ],
    validationQuery: "SELECT MaMH, TenMH, SoTinChi FROM MonHoc WHERE MaMH = 'SQL99';",
    requireExactColumnNames: true,
    hints: [
      'Sau danh sách tham số (...) của CREATE PROC bắt buộc phải có từ khóa AS trước BEGIN.',
      'Nhánh IF có 2 lệnh (RAISERROR và RETURN) nên bắt buộc phải bọc trong BEGIN ... END, nếu không RETURN luôn chạy cả khi không lỗi!',
      'Tham số trong VALUES phải viết đủ dấu @: @MaMH, @TenMH, @SoTinChi.',
    ],
    solution:
      "CREATE PROC sp_ThemMonHoc(@MaMH VARCHAR(10), @TenMH NVARCHAR(100), @SoTinChi INT)\nAS\nBEGIN\n  IF EXISTS (SELECT 1 FROM MonHoc WHERE MaMH = @MaMH)\n  BEGIN\n    RAISERROR(N'Mã môn học đã tồn tại!', 16, 1);\n    RETURN;\n  END;\n  INSERT INTO MonHoc(MaMH, TenMH, SoTinChi) VALUES (@MaMH, @TenMH, @SoTinChi);\nEND;",
    explanation: 'Quên BEGIN...END sau IF khiến lệnh RETURN thực thi vô điều kiện; quên AS hoặc dấu @ cũng là lỗi phổ biến khi viết tay.',
  },
  {
    id: 'EX-90',
    chapterId: 'chuong-13',
    chapterLabel: 'Ôn thi Soát lỗi',
    category: 'Sửa lỗi viết tay (Phòng thi)',
    title: 'Sửa lỗi Trigger viết nhầm NEW thành inserted và thiếu ROLLBACK',
    level: 'Nâng cao',
    topic: 'TRIGGER T-SQL vs SQLite',
    database: 'QL_SinhVien',
    gradingMode: 'procedural',
    tier: 'tier4_procedural',
    exerciseKind: 'trigger',
    description:
      'Sửa lại Trigger trg_ChanHocBongAm trên bảng SinhVien (AFTER INSERT) bị viết sai sang cú pháp không phải SQL Server (nhầm thứ tự ON/AFTER, thiếu bảng ảo inserted và thiếu ROLLBACK TRANSACTION).',
    businessPrompt:
      'Tìm và sửa toàn bộ lỗi trong Trigger trg_ChanHocBongAm để chặn thao tác thêm sinh viên nếu HocBong < 0 theo đúng cú pháp chuẩn SQL Server.',
    starterSql:
      "-- Trigger này viết sai thứ tự ON, nhầm NEW của SQLite và thiếu ROLLBACK:\nCREATE TRIGGER trg_ChanHocBongAm AFTER INSERT ON SinhVien\nAS\nBEGIN\n  IF (NEW.HocBong < 0)\n  BEGIN\n    RAISERROR(N'Học bổng không được âm!', 16, 1);\n  END;\nEND;",
    relatedTables: ['SinhVien'],
    requirements: [
      'Đặt ON SinhVien trước AFTER INSERT',
      'Kiểm tra IF EXISTS (SELECT 1 FROM inserted WHERE HocBong < 0)',
      'Thêm ROLLBACK TRANSACTION sau RAISERROR',
    ],
    syntaxSummary: [
      'CREATE TRIGGER Ten ON Bang AFTER INSERT AS BEGIN IF EXISTS (SELECT 1 FROM inserted WHERE ...) BEGIN RAISERROR(...); ROLLBACK TRANSACTION; END; END;',
    ],
    testCalls: [
      "INSERT INTO SinhVien(MaSV, HoTen, GioiTinh, HocBong, MaLop) VALUES ('SV888', N'Lỗi âm', N'Nam', -100, 'CNTT01');",
      "INSERT INTO SinhVien(MaSV, HoTen, GioiTinh, HocBong, MaLop) VALUES ('SV889', N'Hợp lệ', N'Nam', 500000, 'CNTT01');",
    ],
    validationQuery: "SELECT MaSV, HocBong FROM SinhVien WHERE MaSV IN ('SV888', 'SV889') ORDER BY MaSV;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Trong SQL Server, tên bảng đứng ngay sau từ khóa ON: CREATE TRIGGER trg_ChanHocBongAm ON SinhVien AFTER INSERT.',
      'Dùng IF EXISTS (SELECT 1 FROM inserted WHERE HocBong < 0) và gọi thêm ROLLBACK TRANSACTION;.',
    ],
    solution:
      "CREATE TRIGGER trg_ChanHocBongAm ON SinhVien\nAFTER INSERT\nAS\nBEGIN\n  IF EXISTS (SELECT 1 FROM inserted WHERE HocBong < 0)\n  BEGIN\n    RAISERROR(N'Học bổng không được âm!', 16, 1);\n    ROLLBACK TRANSACTION;\n  END;\nEND;",
    explanation: 'Trong đề thi SQL Server, Trigger luôn viết ON TenBang AFTER ..., đọc dữ liệu qua bảng ảo inserted/deleted và hủy giao dịch bằng ROLLBACK TRANSACTION.',
  },
  {
    id: 'EX-91',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (DDL Production)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'Tạo bảng chuẩn Production với IDENTITY(1,1) và CONSTRAINT đặt tên tường minh',
    level: 'Trung bình',
    topic: 'Named Constraints (PK_, FK_, UQ_, CK_, DF_)',
    database: 'QL_SinhVien',
    gradingMode: 'ddl_table',
    exerciseKind: 'ddl',
    description:
      'Tạo bảng dbo.LichHocBoSung mô phỏng chuẩn dự án SQL Server: MaLich INT IDENTITY(1,1) CONSTRAINT PK_LichHocBoSung PRIMARY KEY, MaSV VARCHAR(10) NOT NULL, ThuTrongTuan TINYINT NOT NULL, TuGio TIME(0) NOT NULL, DenGio TIME(0) NOT NULL, HoanThanh BIT NOT NULL CONSTRAINT DF_LichHoc_HoanThanh DEFAULT (0), cùng các ràng buộc đặt tên FK_LichHoc_SinhVien, UQ_LichHoc_Ca(MaSV, ThuTrongTuan, TuGio), CK_LichHoc_Thu (BETWEEN 2 AND 8), CK_LichHoc_Gio (TuGio < DenGio).',
    businessPrompt:
      'Viết câu lệnh CREATE TABLE dbo.LichHocBoSung với đầy đủ tên CONSTRAINT chuẩn (PK_, DF_, FK_, UQ_, CK_) như trong script triển khai thực tế của SQL Server.',
    relatedTables: ['SinhVien'],
    requirements: [
      'Khóa chính tự tăng: MaLich INT IDENTITY(1,1) CONSTRAINT PK_LichHocBoSung PRIMARY KEY',
      'Cột BIT mặc định 0: HoanThanh BIT NOT NULL CONSTRAINT DF_LichHoc_HoanThanh DEFAULT (0)',
      'Khóa ngoại CONSTRAINT FK_LichHoc_SinhVien FOREIGN KEY (MaSV) REFERENCES dbo.SinhVien(MaSV)',
      'Ràng buộc duy nhất CONSTRAINT UQ_LichHoc_Ca UNIQUE (MaSV, ThuTrongTuan, TuGio)',
      'Hai ràng buộc CHECK: ThuTrongTuan BETWEEN 2 AND 8 và TuGio < DenGio',
    ],
    syntaxSummary: [
      'Col INT IDENTITY(1,1) CONSTRAINT PK_Ten PRIMARY KEY,',
      'Flag BIT NOT NULL CONSTRAINT DF_Ten DEFAULT (0),',
      'CONSTRAINT FK_Ten FOREIGN KEY (Col) REFERENCES dbo.BangCha(Col),',
      'CONSTRAINT UQ_Ten UNIQUE (Col1, Col2),',
      'CONSTRAINT CK_Ten CHECK (DieuKien)',
    ],
    validationQuery:
      "INSERT INTO dbo.LichHocBoSung(MaSV, ThuTrongTuan, TuGio, DenGio) VALUES ('SV001', 2, '07:30:00', '09:30:00'); SELECT MaLich, MaSV, ThuTrongTuan, TuGio, DenGio, HoanThanh FROM dbo.LichHocBoSung;",
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Đặt CONSTRAINT PK_LichHocBoSung PRIMARY KEY ngay sau INT IDENTITY(1,1), và CONSTRAINT DF_LichHoc_HoanThanh DEFAULT (0) ngay sau BIT NOT NULL.',
      'Các ràng buộc mức bảng FK_, UQ_, CK_ đặt ở cuối danh sách cột trong CREATE TABLE.',
    ],
    solution:
      "CREATE TABLE dbo.LichHocBoSung (\n  MaLich       INT IDENTITY(1,1) CONSTRAINT PK_LichHocBoSung PRIMARY KEY,\n  MaSV         VARCHAR(10) NOT NULL,\n  ThuTrongTuan TINYINT NOT NULL,\n  TuGio        TIME(0) NOT NULL,\n  DenGio       TIME(0) NOT NULL,\n  HoanThanh    BIT NOT NULL CONSTRAINT DF_LichHoc_HoanThanh DEFAULT (0),\n  CONSTRAINT FK_LichHoc_SinhVien FOREIGN KEY (MaSV) REFERENCES dbo.SinhVien(MaSV),\n  CONSTRAINT UQ_LichHoc_Ca UNIQUE (MaSV, ThuTrongTuan, TuGio),\n  CONSTRAINT CK_LichHoc_Thu CHECK (ThuTrongTuan BETWEEN 2 AND 8),\n  CONSTRAINT CK_LichHoc_Gio CHECK (TuGio < DenGio)\n);",
    explanation:
      'Trong script SQL Server thực tế, mọi ràng buộc đều được đặt tên theo tiền tố PK_, FK_, UQ_, CK_, DF_ để dễ bảo trì, ALTER/DROP và xác định chính xác ràng buộc bị vi phạm khi phát sinh lỗi.',
  },
  {
    id: 'EX-92',
    chapterId: 'chuong-9',
    chapterLabel: 'Ch.9 (ALTER CONSTRAINT)',
    category: 'DDL, DML, Chuẩn hóa & Giao dịch',
    title: 'ALTER TABLE ADD CONSTRAINT, ALTER COLUMN và tạo INDEX',
    level: 'Trung bình',
    topic: 'ALTER TABLE ADD CONSTRAINT & ALTER COLUMN',
    database: 'QL_SinhVien',
    gradingMode: 'ddl_table',
    exerciseKind: 'ddl',
    description:
      'Thực hiện chuỗi lệnh chuẩn hóa bảng SinhVien sau khi đã tạo: (1) Thêm cột MaThe NVARCHAR(20) NULL; (2) Cập nhật MaThe = MaSV; (3) Đổi cột MaThe sang NOT NULL bằng ALTER COLUMN; (4) Thêm CONSTRAINT UQ_SinhVien_MaThe UNIQUE (MaThe) và CONSTRAINT CK_SinhVien_HocBong CHECK (HocBong >= 0); (5) Tạo NONCLUSTERED INDEX IX_SinhVien_Lop ON SinhVien (MaLop).',
    businessPrompt:
      'Mở rộng bảng SinhVien đang có dữ liệu bằng ALTER TABLE ADD, UPDATE, ALTER COLUMN NOT NULL, ALTER TABLE ADD CONSTRAINT và CREATE NONCLUSTERED INDEX.',
    relatedTables: ['SinhVien'],
    requirements: [
      'ALTER TABLE SinhVien ADD MaThe NVARCHAR(20) NULL;',
      'UPDATE SinhVien SET MaThe = MaSV;',
      'ALTER TABLE SinhVien ALTER COLUMN MaThe NVARCHAR(20) NOT NULL;',
      'ALTER TABLE SinhVien ADD CONSTRAINT UQ_SinhVien_MaThe UNIQUE (MaThe);',
      'ALTER TABLE SinhVien ADD CONSTRAINT CK_SinhVien_HocBong CHECK (HocBong >= 0);',
      'CREATE NONCLUSTERED INDEX IX_SinhVien_Lop ON SinhVien (MaLop);',
    ],
    syntaxSummary: [
      'ALTER TABLE Bang ADD Cot Kieu NULL;',
      'ALTER TABLE Bang ALTER COLUMN Cot Kieu NOT NULL;',
      'ALTER TABLE Bang ADD CONSTRAINT Ten_UQ UNIQUE (Cot);',
      'CREATE NONCLUSTERED INDEX IX_Ten ON Bang (Cot);',
    ],
    validationQuery:
      'SELECT TOP 3 MaSV, MaThe FROM SinhVien ORDER BY MaSV ASC;',
    checkOrder: true,
    requireExactColumnNames: true,
    hints: [
      'Vì bảng SinhVien đã có dữ liệu nên phải thêm cột ở trạng thái NULL, gán giá trị xong mới ALTER COLUMN ... NOT NULL.',
      'Dùng ALTER TABLE SinhVien ADD CONSTRAINT ... cho từng ràng buộc UNIQUE và CHECK.',
    ],
    solution:
      "ALTER TABLE SinhVien ADD MaThe NVARCHAR(20) NULL;\nUPDATE SinhVien SET MaThe = MaSV;\nALTER TABLE SinhVien ALTER COLUMN MaThe NVARCHAR(20) NOT NULL;\nALTER TABLE SinhVien ADD CONSTRAINT UQ_SinhVien_MaThe UNIQUE (MaThe);\nALTER TABLE SinhVien ADD CONSTRAINT CK_SinhVien_HocBong CHECK (HocBong >= 0);\nCREATE NONCLUSTERED INDEX IX_SinhVien_Lop ON SinhVien (MaLop);",
    explanation:
      'Đây là quy trình chuẩn khi thêm cột bắt buộc NOT NULL vào bảng đã có sẵn dữ liệu trong SQL Server, kết hợp bổ sung ràng buộc có tên và chỉ mục.',
  },
];

export const businessPromptsMap: Record<string, string> = {
  'EX-01': 'Hiển thị toàn bộ thông tin của tất cả sinh viên hiện có trong cơ sở dữ liệu.',
  'EX-02': 'Lập danh sách mã sinh viên, họ tên và mức học bổng của những sinh viên đang được hưởng học bổng.',
  'EX-03': 'Tìm các sinh viên nữ có quê quán ở Hà Nội (hiển thị mã sinh viên, họ tên, giới tính và quê quán).',
  'EX-04':
    'Liệt kê mã sinh viên, họ tên, quê quán và mức học bổng (nếu chưa có học bổng thì quy đổi về 0) của những sinh viên bị thiếu thông tin quê quán hoặc chưa có học bổng.',
  'EX-05':
    'Cho biết mã sinh viên, họ tên và mức học bổng của 5 sinh viên có học bổng cao nhất (nếu bằng học bổng thì xếp theo họ tên từ A đến Z).',
  'EX-06': 'Liệt kê danh sách các tỉnh/thành quê quán khác nhau của sinh viên (không trùng lặp, bỏ qua trường hợp trống và xếp tăng dần).',
  'EX-07': 'Tìm mã sinh viên và họ tên của các sinh viên mang họ "Nguyễn".',
  'EX-08':
    'Liệt kê mã sản phẩm, tên sản phẩm, giá bán và số lượng tồn của các sản phẩm có giá bán trong khoảng từ 2.000.000 đến 15.000.000 đồng hoặc hiện đã hết hàng trong kho (sắp xếp theo giá bán tăng dần).',
  'EX-09':
    'Cho biết mã hóa đơn, ngày lập, mã khách hàng, tổng tiền và trạng thái của những đơn hàng đang xử lý hoặc đã hủy (sắp xếp từ mới nhất đến cũ nhất).',
  'EX-10':
    'Liệt kê mã phiếu mượn, mã độc giả, mã sách, ngày mượn và trạng thái của các phiếu mượn hiện vẫn chưa trả sách (xếp tăng dần theo ngày mượn).',
  'EX-11': 'Lập danh sách mã sinh viên, họ tên kèm theo tên lớp học mà sinh viên đó đang theo học.',
  'EX-12': 'Cho biết mã sinh viên, họ tên, tên lớp và tên khoa quản lý của toàn bộ sinh viên trong trường.',
  'EX-13':
    'In bảng điểm chi tiết gồm mã sinh viên, họ tên, tên môn học, lần thi và điểm thi (sắp xếp tăng dần theo mã sinh viên, sau đó theo tên môn học).',
  'EX-14':
    'Liệt kê toàn bộ mã khoa, tên khoa và tên các lớp trực thuộc (giữ lại cả những khoa mới thành lập chưa có lớp nào).',
  'EX-15': 'Tìm mã môn học và tên môn học của các học phần chưa có bất kỳ sinh viên nào dự thi.',
  'EX-16':
    'Liệt kê mã nhân viên, họ tên nhân viên (cột TenNhanVien) cùng họ tên người quản lý trực tiếp (cột TenQuanLy) của những nhân viên có người quản lý.',
  'EX-17': 'Tìm mã của những nhân viên chưa khai báo bất kỳ thân nhân nào (sắp xếp tăng dần theo mã nhân viên).',
  'EX-18':
    'Tổng hợp danh bạ tên (cột Ten) và số điện thoại liên hệ của cả khách hàng lẫn nhà cung cấp (loại bỏ các đơn vị chưa có số điện thoại).',
  'EX-19':
    'Tìm mã của những khách hàng vừa có hóa đơn đã thanh toán vừa có hóa đơn đang ở trạng thái đang xử lý.',
  'EX-20': 'Cho biết mã nhân viên và họ tên của những người được phân công tham gia đầy đủ tất cả đề án của công ty.',
  'EX-21':
    'Thống kê trên toàn trường: tổng số sinh viên (TongSoSV), số sinh viên có thông tin quê quán (CoQueQuan) và tổng tiền học bổng cấp phát (TongHocBong).',
  'EX-22':
    'Thống kê mã lớp, tên lớp và sĩ số sinh viên (SoLuongSV) của tất cả các lớp học (lớp chưa có sinh viên ghi nhận sĩ số bằng 0).',
  'EX-23': 'Tìm mã lớp và sĩ số (SiSo) của những lớp có từ 4 sinh viên trở lên.',
  'EX-24':
    'Tính điểm thi trung bình (làm tròn 2 chữ số thập phân, cột DiemTrungBinh) của từng môn học đã có kết quả thi; hiển thị mã môn, tên môn và điểm trung bình theo thứ tự giảm dần.',
  'EX-25':
    'Thống kê theo từng sản phẩm tổng số lượng đã bán (TongSoLuong) và tổng doanh thu thực tế (DoanhThu) chỉ tính trên các hóa đơn đã thanh toán (hiển thị mã sản phẩm, tên sản phẩm, sắp xếp doanh thu giảm dần).',
  'EX-26':
    'Cho biết mã khách hàng, tên khách hàng và tổng số tiền mua hàng (TongChiTieu) của 3 khách hàng chi tiêu nhiều nhất trên các hóa đơn đã thanh toán.',
  'EX-27':
    'Thống kê theo từng phòng ban: tên phòng ban, số nhân viên (SoNhanVien), lương trung bình làm tròn đến hàng đơn vị (LuongTrungBinh) và lương cao nhất (LuongCaoNhat), xếp giảm dần theo lương trung bình.',
  'EX-28':
    "Với các phiếu mượn lập trong tháng 2 năm 2025, hiển thị mã phiếu, tiêu đề ghép dạng 'MaPM: TenSach' (cột NhanDe) và số ngày mượn tính đến ngày trả (nếu chưa trả thì tính đến mốc 2025-03-15, cột SoNgayMuon).",
  'EX-29':
    "In kết quả thi môn 'CSDL' lần thứ nhất gồm mã sinh viên, điểm thi và xếp loại (cột XepLoai: >= 9.0 Xuất sắc, >= 8.0 Giỏi, >= 6.5 Khá, >= 5.0 Trung bình, còn lại Không đạt).",
  'EX-30': 'Tìm mã sinh viên, họ tên và mức học bổng của những sinh viên đạt mức học bổng cao nhất toàn trường.',
  'EX-31': 'Liệt kê mã sinh viên, họ tên và điểm thi môn CSDL của những sinh viên có điểm môn này cao hơn mức trung bình toàn môn.',
  'EX-32': 'Tìm mã sinh viên và họ tên của các sinh viên chưa từng có điểm thi của bất kỳ môn học nào (xếp tăng dần theo mã sinh viên).',
  'EX-33': 'Liệt kê mã phòng ban và tên phòng ban của các phòng hiện đang có nhân sự làm việc (xếp tăng dần theo mã phòng ban).',
  'EX-34': 'Tìm mã và tên của các phòng ban hiện chưa chủ trì đề án nào.',
  'EX-35':
    'Thống kê mã nhân viên, họ tên và tổng số giờ tham gia đề án (TongGio) của những nhân viên có tổng giờ làm từ 40 giờ trở lên.',
  'EX-36':
    'Xếp hạng mức lương giảm dần (HangLuong) của từng nhân viên trong nội bộ phòng ban của họ; hiển thị mã phòng, mã nhân viên, họ tên, lương và thứ hạng (bỏ qua người chưa có lương).',
  'EX-37':
    'Với các hóa đơn đã thanh toán trong năm 2024, hiển thị mã hóa đơn, ngày lập, tổng tiền và doanh thu cộng dồn theo trình tự thời gian (cột DoanhThuLuyKe).',
  'EX-38':
    'Tìm các cặp mã sinh viên, mã môn học có số lần dự thi nhiều hơn 1 lần (kèm cột SoLanThi, xếp tăng dần theo mã sinh viên).',
  'EX-39':
    'Tìm các hóa đơn có tổng tiền ghi trên phiếu (TienHoaDon) bị lệch so với tổng tiền tính từ chi tiết mặt hàng (TienChiTiet).',
  'EX-40':
    'Viết câu lệnh tạo bảng LogHocVu gồm 3 cột: MaLog số nguyên tự tăng (khóa chính), MaSV chuỗi tối đa 10 ký tự bắt buộc nhập, và NoiDung chuỗi Unicode tối đa 200 ký tự bắt buộc nhập.',
  'EX-41': 'Viết câu lệnh bổ sung cột GhiChu (chuỗi Unicode tối đa 200 ký tự) vào bảng lưu thông tin sinh viên.',
  'EX-42': "Thêm môn học mới có mã 'SQL_NC', tên 'Tối ưu hóa SQL', số tín chỉ là 3.",
  'EX-43': "Tăng thêm 10% học bổng cho các sinh viên lớp 'CNTT01' hiện đang có học bổng.",
  'EX-44': "Xóa hoàn toàn hóa đơn mã 'HD10' và dữ liệu chi tiết liên quan khỏi cơ sở dữ liệu.",
  'EX-45':
    'Tạo khung nhìn vw_SinhVienXuatSac lưu danh sách mã sinh viên, họ tên, mã lớp và học bổng của các sinh viên đạt học bổng từ 1.500.000 trở lên.',
  'EX-46':
    "Thực hiện một giao dịch giảm 10% giá bán cho toàn bộ sản phẩm của nhà cung cấp 'NCC01' và xác nhận lưu thay đổi.",
  'EX-47': "Tìm mã nhân viên và họ tên của những nhân viên tham gia đầy đủ mọi đề án do phòng 'PB01' chủ trì (xếp tăng dần theo mã nhân viên).",
  'EX-48':
    'Thống kê theo từng mã lớp số lượng sinh viên nam (SoNam), số lượng sinh viên nữ (SoNu) và tổng số sinh viên (TongSo), xếp tăng dần theo mã lớp.',
  'EX-49':
    "Tạo bảng ChungChi gồm: MaCC (mã 10 ký tự, khóa chính), TenCC (chuỗi Unicode 100 ký tự, không trùng và bắt buộc nhập), MaSV (mã 10 ký tự bắt buộc nhập tham chiếu bảng sinh viên), DiemDat (số thực từ 0 đến 10), và TrangThai (chuỗi Unicode 20 ký tự, mặc định N'Hợp lệ').",
  'EX-50':
    "Bổ sung cột EmailLienHe (chuỗi 100 ký tự, mặc định 'info@mta.edu.vn') vào bảng khoa, sau đó cập nhật email khoa 'CNTT' thành 'cntt@mta.edu.vn'.",
  'EX-51': 'Xóa hoàn toàn hai bảng lưu phiếu mượn và độc giả ra khỏi hệ thống mà không bị lỗi ràng buộc khóa ngoại.',
  'EX-52': 'Tạo chỉ mục tên IX_SanPham_MaNCC giúp tăng tốc tìm kiếm sản phẩm theo mã nhà cung cấp.',
  'EX-53': "Trong một câu lệnh thêm mới duy nhất, bổ sung 2 chủ đề sách: ('CD07', N'Trí tuệ nhân tạo') và ('CD08', N'An toàn thông tin').",
  'EX-54':
    'Cập nhật học bổng cho toàn bộ sinh viên căn cứ theo điểm thi trung bình: >= 8.5 là 2.000.000; từ 7.5 đến dưới 8.5 là 1.000.000; còn lại (kể cả chưa thi) là 0.',
  'EX-55': 'Xóa khỏi hệ thống những khách hàng chưa từng mua hàng lần nào.',
  'EX-56':
    'Tạo Trigger tên trg_GiamTonKho tự động trừ số lượng tồn kho sản phẩm tương ứng mỗi khi có mặt hàng được thêm mới vào chi tiết hóa đơn.',
};

import { Exercise } from "@/types";

export const sqlExercises: Exercise[] = [
  {
    "id": "ex-01",
    "chapterId": "chuong-9",
    "title": "Truy vấn toàn bộ sinh viên",
    "level": "Cơ bản",
    "topic": "SELECT cơ bản",
    "database": "qlsv",
    "description": "Lấy toàn bộ thông tin của tất cả sinh viên đang có trong cơ sở dữ liệu.",
    "requirements": [
      "Chọn tất cả các cột từ bảng SinhVien",
      "Không lọc hoặc sắp xếp dữ liệu"
    ],
    "validationQuery": "SELECT * FROM SinhVien;",
    "hints": [
      "Sử dụng ký tự đại diện * để lấy toàn bộ các cột.",
      "Cú pháp: SELECT * FROM Tên_Bảng;"
    ],
    "solution": "SELECT * FROM SinhVien;",
    "explanation": "Ký tự * đại diện cho tất cả các cột trong bảng được chọn."
  },
  {
    "id": "ex-02",
    "chapterId": "chuong-9",
    "title": "Lọc sinh viên có học bổng",
    "level": "Cơ bản",
    "topic": "Mệnh đề WHERE",
    "database": "qlsv",
    "description": "Lấy danh sách Mã sinh viên (MaSV), Họ tên (HoTen) và Mức học bổng (HocBong) của các sinh viên được nhận học bổng (HocBong > 0).",
    "requirements": [
      "Chỉ chọn 3 cột: MaSV, HoTen, HocBong",
      "Điều kiện: HocBong > 0"
    ],
    "validationQuery": "SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong > 0;",
    "hints": [
      "Dùng mệnh đề WHERE để lọc điều kiện.",
      "Cột học bổng là HocBong."
    ],
    "solution": "SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong > 0;",
    "explanation": "Mệnh đề WHERE lọc ra các bản ghi có giá trị HocBong lớn hơn 0."
  },
  {
    "id": "ex-03",
    "chapterId": "chuong-9",
    "title": "Lọc sinh viên nữ quê Hà Nội",
    "level": "Cơ bản",
    "topic": "Toán tử AND",
    "database": "qlsv",
    "description": "Tìm danh sách sinh viên Nữ có quê quán ở Hà Nội. Hiển thị MaSV, HoTen, GioiTinh, QueQuan.",
    "requirements": [
      "Chỉ lấy sinh viên có GioiTinh = \"Nữ\" và QueQuan = \"Hà Nội\"",
      "Hiển thị 4 cột: MaSV, HoTen, GioiTinh, QueQuan"
    ],
    "validationQuery": "SELECT MaSV, HoTen, GioiTinh, QueQuan FROM SinhVien WHERE GioiTinh = 'Nữ' AND QueQuan = 'Hà Nội';",
    "hints": [
      "Kết hợp 2 điều kiện bằng toán tử AND.",
      "Chuỗi ký tự đặt trong dấu nháy đơn."
    ],
    "solution": "SELECT MaSV, HoTen, GioiTinh, QueQuan FROM SinhVien WHERE GioiTinh = 'Nữ' AND QueQuan = 'Hà Nội';",
    "explanation": "Toán tử AND yêu cầu cả hai điều kiện cùng phải thỏa mãn đồng thời."
  },
  {
    "id": "ex-04",
    "chapterId": "chuong-9",
    "title": "Sắp xếp danh sách sinh viên theo học bổng giảm dần",
    "level": "Cơ bản",
    "topic": "ORDER BY",
    "database": "qlsv",
    "description": "Lấy toàn bộ thông tin sinh viên, sắp xếp theo mức học bổng từ cao xuống thấp. Nếu trùng học bổng thì sắp xếp họ tên theo bảng chữ cái A-Z.",
    "requirements": [
      "Sắp xếp HocBong giảm dần (DESC)",
      "Sắp xếp HoTen tăng dần (ASC)"
    ],
    "validationQuery": "SELECT * FROM SinhVien ORDER BY HocBong DESC, HoTen ASC;",
    "hints": [
      "Sử dụng mệnh đề ORDER BY ở cuối câu lệnh.",
      "Từ khóa DESC là giảm dần, ASC là tăng dần."
    ],
    "solution": "SELECT * FROM SinhVien ORDER BY HocBong DESC, HoTen ASC;",
    "explanation": "ORDER BY sắp xếp dữ liệu theo thứ tự ưu tiên các cột từ trái qua phải."
  },
  {
    "id": "ex-05",
    "chapterId": "chuong-9",
    "title": "Lấy danh sách các tỉnh quê quán không trùng lặp",
    "level": "Cơ bản",
    "topic": "DISTINCT",
    "database": "qlsv",
    "description": "Liệt kê danh sách các tỉnh/thành quê quán của sinh viên trong trường, mỗi tỉnh chỉ hiển thị đúng 1 lần.",
    "requirements": [
      "Chỉ chọn cột QueQuan",
      "Loại bỏ các giá trị trùng lặp"
    ],
    "validationQuery": "SELECT DISTINCT QueQuan FROM SinhVien;",
    "hints": [
      "Sử dụng từ khóa DISTINCT ngay sau SELECT."
    ],
    "solution": "SELECT DISTINCT QueQuan FROM SinhVien;",
    "explanation": "DISTINCT loại bỏ tất cả các dòng trùng lặp trong tập kết quả."
  },
  {
    "id": "ex-06",
    "chapterId": "chuong-9",
    "title": "Tìm kiếm sinh viên có họ \"Nguyễn\"",
    "level": "Cơ bản",
    "topic": "Toán tử LIKE",
    "database": "qlsv",
    "description": "Lấy thông tin MaSV và HoTen của những sinh viên có họ bắt đầu bằng chữ \"Nguyễn\".",
    "requirements": [
      "Điều kiện tìm kiếm tên bắt đầu bằng \"Nguyễn %\"",
      "Hiển thị MaSV, HoTen"
    ],
    "validationQuery": "SELECT MaSV, HoTen FROM SinhVien WHERE HoTen LIKE 'Nguyễn %';",
    "hints": [
      "Dùng toán tử LIKE kết hợp với ký tự đại diện %."
    ],
    "solution": "SELECT MaSV, HoTen FROM SinhVien WHERE HoTen LIKE 'Nguyễn %';",
    "explanation": "Dấu % đại diện cho một chuỗi bất kỳ ký tự nào."
  },
  {
    "id": "ex-07",
    "chapterId": "chuong-9",
    "title": "Lọc sinh viên có học bổng trong khoảng xác định",
    "level": "Cơ bản",
    "topic": "Toán tử BETWEEN",
    "database": "qlsv",
    "description": "Lấy danh sách MaSV, HoTen, HocBong của các sinh viên có mức học bổng từ 1.000.000 đến 1.800.000 đồng (bao gồm cả 2 mốc).",
    "requirements": [
      "Sử dụng toán tử BETWEEN ... AND ...",
      "Hiển thị 3 cột: MaSV, HoTen, HocBong"
    ],
    "validationQuery": "SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong BETWEEN 1000000 AND 1800000;",
    "hints": [
      "BETWEEN min AND max bao gồm cả giá trị min và max."
    ],
    "solution": "SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong BETWEEN 1000000 AND 1800000;",
    "explanation": "BETWEEN là cú pháp ngắn gọn tương đương với HocBong >= 1000000 AND HocBong <= 1800000."
  },
  {
    "id": "ex-08",
    "chapterId": "chuong-9",
    "title": "Lọc sinh viên thuộc danh sách lớp chỉ định",
    "level": "Cơ bản",
    "topic": "Toán tử IN",
    "database": "qlsv",
    "description": "Lấy MaSV, HoTen, MaLop của những sinh viên học lớp \"CNTT01\" hoặc \"HTTT01\".",
    "requirements": [
      "Sử dụng toán tử IN (...)",
      "Hiển thị MaSV, HoTen, MaLop"
    ],
    "validationQuery": "SELECT MaSV, HoTen, MaLop FROM SinhVien WHERE MaLop IN ('CNTT01', 'HTTT01');",
    "hints": [
      "Cú pháp: WHERE Cot IN ('gt1', 'gt2')"
    ],
    "solution": "SELECT MaSV, HoTen, MaLop FROM SinhVien WHERE MaLop IN ('CNTT01', 'HTTT01');",
    "explanation": "Toán tử IN kiểm tra xem giá trị có nằm trong một tập hợp hữu hạn các giá trị hay không."
  },
  {
    "id": "ex-09",
    "chapterId": "chuong-10",
    "title": "Kết nối sinh viên với lớp học (INNER JOIN)",
    "level": "Trung bình",
    "topic": "INNER JOIN",
    "database": "qlsv",
    "description": "Hiển thị danh sách gồm MaSV, HoTen, TenLop của từng sinh viên bằng cách kết nối bảng SinhVien với bảng Lop.",
    "requirements": [
      "Kết nối bảng SinhVien và Lop qua trường MaLop",
      "Hiển thị 3 cột: MaSV, HoTen, TenLop"
    ],
    "validationQuery": "SELECT sv.MaSV, sv.HoTen, l.TenLop FROM SinhVien sv INNER JOIN Lop l ON sv.MaLop = l.MaLop;",
    "hints": [
      "Dùng INNER JOIN ... ON ... để thiết lập điều kiện nối."
    ],
    "solution": "SELECT sv.MaSV, sv.HoTen, l.TenLop FROM SinhVien sv INNER JOIN Lop l ON sv.MaLop = l.MaLop;",
    "explanation": "INNER JOIN đối khớp MaLop của SinhVien với MaLop của Lop để lấy tên lớp."
  },
  {
    "id": "ex-10",
    "chapterId": "chuong-10",
    "title": "Kết nối 3 bảng: Sinh viên - Lớp - Khoa",
    "level": "Trung bình",
    "topic": "Multi-table JOIN",
    "database": "qlsv",
    "description": "Hiển thị thông tin MaSV, HoTen, TenLop, TenKhoa của tất cả sinh viên trong trường.",
    "requirements": [
      "Kết nối SinhVien với Lop, sau đó nối tiếp với Khoa",
      "Hiển thị 4 cột: MaSV, HoTen, TenLop, TenKhoa"
    ],
    "validationQuery": "SELECT sv.MaSV, sv.HoTen, l.TenLop, k.TenKhoa FROM SinhVien sv JOIN Lop l ON sv.MaLop = l.MaLop JOIN Khoa k ON l.MaKhoa = k.MaKhoa;",
    "hints": [
      "Viết 2 mệnh đề JOIN liên tiếp: SinhVien -> Lop -> Khoa."
    ],
    "solution": "SELECT sv.MaSV, sv.HoTen, l.TenLop, k.TenKhoa FROM SinhVien sv JOIN Lop l ON sv.MaLop = l.MaLop JOIN Khoa k ON l.MaKhoa = k.MaKhoa;",
    "explanation": "Phép kết nối chuỗi 3 bảng cho phép lấy thuộc tính từ nhiều bảng liên quan logic."
  },
  {
    "id": "ex-11",
    "chapterId": "chuong-10",
    "title": "Tra cứu điểm thi chi tiết của sinh viên",
    "level": "Trung bình",
    "topic": "JOIN nhiều bảng",
    "database": "qlsv",
    "description": "Hiển thị kết quả học tập gồm: MaSV, HoTen, TenMH, DiemThi, LanThi.",
    "requirements": [
      "Kết nối SinhVien, KetQua và MonHoc",
      "Hiển thị: MaSV, HoTen, TenMH, DiemThi, LanThi"
    ],
    "validationQuery": "SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.DiemThi, kq.LanThi FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV JOIN MonHoc mh ON kq.MaMH = mh.MaMH;",
    "hints": [
      "KetQua là bảng trung gian kết nối SinhVien và MonHoc."
    ],
    "solution": "SELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.DiemThi, kq.LanThi FROM SinhVien sv JOIN KetQua kq ON sv.MaSV = kq.MaSV JOIN MonHoc mh ON kq.MaMH = mh.MaMH;",
    "explanation": "Truy vấn bảng điểm chuẩn kết nối 3 bảng bằng khóa chính - khóa ngoại."
  },
  {
    "id": "ex-12",
    "chapterId": "chuong-10",
    "title": "Bảo toàn danh sách khoa (LEFT JOIN)",
    "level": "Trung bình",
    "topic": "LEFT JOIN",
    "database": "qlsv",
    "description": "Liệt kê tất cả các Khoa và các Lớp trực thuộc. Nếu khoa nào chưa có lớp thì cột TenLop hiển thị NULL.",
    "requirements": [
      "Sử dụng LEFT JOIN từ bảng Khoa sang bảng Lop",
      "Hiển thị MaKhoa, TenKhoa, TenLop"
    ],
    "validationQuery": "SELECT k.MaKhoa, k.TenKhoa, l.TenLop FROM Khoa k LEFT JOIN Lop l ON k.MaKhoa = l.MaKhoa;",
    "hints": [
      "LEFT JOIN giữ lại mọi dòng của bảng bên trái (Khoa)."
    ],
    "solution": "SELECT k.MaKhoa, k.TenKhoa, l.TenLop FROM Khoa k LEFT JOIN Lop l ON k.MaKhoa = l.MaKhoa;",
    "explanation": "Khoa KHMT chưa mở lớp nào nhưng vẫn xuất hiện trong kết quả nhờ LEFT JOIN."
  },
  {
    "id": "ex-13",
    "chapterId": "chuong-10",
    "title": "Tìm khoa chưa mở lớp nào (Anti-Join)",
    "level": "Trung bình",
    "topic": "Anti-Join",
    "database": "qlsv",
    "description": "Tìm mã và tên của các khoa hiện tại chưa có bất kỳ lớp sinh hoạt nào.",
    "requirements": [
      "Sử dụng LEFT JOIN kết hợp WHERE ... IS NULL",
      "Hiển thị MaKhoa, TenKhoa"
    ],
    "validationQuery": "SELECT k.MaKhoa, k.TenKhoa FROM Khoa k LEFT JOIN Lop l ON k.MaKhoa = l.MaKhoa WHERE l.MaLop IS NULL;",
    "hints": [
      "Sau khi LEFT JOIN, những khoa không có lớp sẽ có l.MaLop mang giá trị NULL."
    ],
    "solution": "SELECT k.MaKhoa, k.TenKhoa FROM Khoa k LEFT JOIN Lop l ON k.MaKhoa = l.MaKhoa WHERE l.MaLop IS NULL;",
    "explanation": "Mẫu Anti-Join là kỹ thuật SQL kinh điển để tìm các phần tử chưa có liên kết."
  },
  {
    "id": "ex-14",
    "chapterId": "chuong-10",
    "title": "Tìm người quản lý của nhân viên (SELF JOIN)",
    "level": "Nâng cao",
    "topic": "SELF JOIN",
    "database": "qlda",
    "description": "Hiển thị Họ tên nhân viên và Họ tên người quản lý trực tiếp của nhân viên đó. Đặt tên cột là TenNhanVien và TenQuanLy.",
    "requirements": [
      "Tự kết nối bảng NhanVien với chính nó qua MaNQL = MaNV",
      "Hiển thị TenNhanVien và TenQuanLy"
    ],
    "validationQuery": "SELECT nv.HoTen AS TenNhanVien, ql.HoTen AS TenQuanLy FROM NhanVien nv JOIN NhanVien ql ON nv.MaNQL = ql.MaNV;",
    "hints": [
      "Dùng 2 bí danh: nv cho nhân viên, ql cho người quản lý."
    ],
    "solution": "SELECT nv.HoTen AS TenNhanVien, ql.HoTen AS TenQuanLy FROM NhanVien nv JOIN NhanVien ql ON nv.MaNQL = ql.MaNV;",
    "explanation": "SELF JOIN cho phép biểu diễn các quan hệ phân cấp trong cùng một bảng."
  },
  {
    "id": "ex-15",
    "chapterId": "chuong-10",
    "title": "Đếm tổng số sinh viên và tổng quỹ học bổng",
    "level": "Cơ bản",
    "topic": "Hàm tổng hợp",
    "database": "qlsv",
    "description": "Tính tổng số sinh viên trong trường và tổng số tiền học bổng đã cấp. Đặt tên cột là TongSoSV và TongHocBong.",
    "requirements": [
      "Dùng COUNT(*) và SUM(HocBong)"
    ],
    "validationQuery": "SELECT COUNT(*) AS TongSoSV, SUM(HocBong) AS TongHocBong FROM SinhVien;",
    "hints": [
      "COUNT(*) đếm số dòng, SUM tính tổng."
    ],
    "solution": "SELECT COUNT(*) AS TongSoSV, SUM(HocBong) AS TongHocBong FROM SinhVien;",
    "explanation": "Các hàm tổng hợp khi không có GROUP BY sẽ tính toán trên toàn bộ bảng."
  },
  {
    "id": "ex-16",
    "chapterId": "chuong-10",
    "title": "Thống kê số lượng sinh viên theo từng lớp (GROUP BY)",
    "level": "Trung bình",
    "topic": "GROUP BY",
    "database": "qlsv",
    "description": "Đếm số lượng sinh viên trong mỗi lớp. Hiển thị MaLop, TenLop và SoLuongSV.",
    "requirements": [
      "GROUP BY theo MaLop và TenLop",
      "Đếm số sinh viên bằng COUNT(sv.MaSV)"
    ],
    "validationQuery": "SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SoLuongSV FROM Lop l LEFT JOIN SinhVien sv ON l.MaLop = sv.MaLop GROUP BY l.MaLop, l.TenLop;",
    "hints": [
      "Mọi cột trong SELECT không phải hàm tổng hợp đều phải có trong GROUP BY."
    ],
    "solution": "SELECT l.MaLop, l.TenLop, COUNT(sv.MaSV) AS SoLuongSV FROM Lop l LEFT JOIN SinhVien sv ON l.MaLop = sv.MaLop GROUP BY l.MaLop, l.TenLop;",
    "explanation": "Dùng LEFT JOIN để lớp chưa có sinh viên vẫn hiển thị số lượng 0."
  },
  {
    "id": "ex-17",
    "chapterId": "chuong-10",
    "title": "Lọc các lớp có từ 3 sinh viên trở lên (HAVING)",
    "level": "Trung bình",
    "topic": "HAVING",
    "database": "qlsv",
    "description": "Tìm các lớp học có sĩ số từ 3 sinh viên trở lên. Hiển thị MaLop và SiSo.",
    "requirements": [
      "Gom nhóm theo MaLop",
      "Điều kiện nhóm: COUNT(MaSV) >= 3"
    ],
    "validationQuery": "SELECT MaLop, COUNT(MaSV) AS SiSo FROM SinhVien GROUP BY MaLop HAVING COUNT(MaSV) >= 3;",
    "hints": [
      "Dùng mệnh đề HAVING sau GROUP BY để lọc hàm COUNT."
    ],
    "solution": "SELECT MaLop, COUNT(MaSV) AS SiSo FROM SinhVien GROUP BY MaLop HAVING COUNT(MaSV) >= 3;",
    "explanation": "Mệnh đề HAVING lọc các nhóm kết quả thỏa mãn điều kiện tổng hợp."
  },
  {
    "id": "ex-18",
    "chapterId": "chuong-10",
    "title": "Tính điểm trung bình của từng môn học",
    "level": "Trung bình",
    "topic": "AVG & ROUND",
    "database": "qlsv",
    "description": "Tính điểm thi trung bình của từng môn học, làm tròn 2 chữ số thập phân. Sắp xếp điểm trung bình giảm dần.",
    "requirements": [
      "Hiển thị MaMH, TenMH, DiemTrungBinh",
      "Sắp xếp ORDER BY DiemTrungBinh DESC"
    ],
    "validationQuery": "SELECT mh.MaMH, mh.TenMH, ROUND(AVG(kq.DiemThi), 2) AS DiemTrungBinh FROM MonHoc mh JOIN KetQua kq ON mh.MaMH = kq.MaMH GROUP BY mh.MaMH, mh.TenMH ORDER BY DiemTrungBinh DESC;",
    "hints": [
      "Dùng hàm AVG(kq.DiemThi) và hàm ROUND(..., 2)."
    ],
    "solution": "SELECT mh.MaMH, mh.TenMH, ROUND(AVG(kq.DiemThi), 2) AS DiemTrungBinh FROM MonHoc mh JOIN KetQua kq ON mh.MaMH = kq.MaMH GROUP BY mh.MaMH, mh.TenMH ORDER BY DiemTrungBinh DESC;",
    "explanation": "AVG tính giá trị trung bình, ROUND làm tròn số thập phân trong SQLite/SQL."
  },
  {
    "id": "ex-19",
    "chapterId": "chuong-10",
    "title": "Tìm sinh viên có học bổng cao nhất trường (Subquery vô hướng)",
    "level": "Trung bình",
    "topic": "Scalar Subquery",
    "database": "qlsv",
    "description": "Tìm thông tin MaSV, HoTen, HocBong của sinh viên đạt mức học bổng cao nhất trường.",
    "requirements": [
      "Dùng Subquery tìm MAX(HocBong)",
      "So sánh HocBong = (SELECT MAX(HocBong) FROM SinhVien)"
    ],
    "validationQuery": "SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong = (SELECT MAX(HocBong) FROM SinhVien);",
    "hints": [
      "Subquery trả về mức học bổng lớn nhất để mệnh đề WHERE so sánh."
    ],
    "solution": "SELECT MaSV, HoTen, HocBong FROM SinhVien WHERE HocBong = (SELECT MAX(HocBong) FROM SinhVien);",
    "explanation": "Truy vấn con vô hướng trả về 1 giá trị duy nhất cho phép so sánh bằng =."
  },
  {
    "id": "ex-20",
    "chapterId": "chuong-10",
    "title": "Tìm sinh viên có điểm thi CSDL lớn hơn điểm trung bình",
    "level": "Trung bình",
    "topic": "Subquery lồng nhau",
    "database": "qlsv",
    "description": "Lấy danh sách sinh viên có điểm thi môn CSDL cao hơn điểm trung bình chung của môn CSDL.",
    "requirements": [
      "Hiển thị MaSV, DiemThi",
      "Điều kiện DiemThi > (SELECT AVG(DiemThi) FROM KetQua WHERE MaMH = \"CSDL\")"
    ],
    "validationQuery": "SELECT MaSV, DiemThi FROM KetQua WHERE MaMH = 'CSDL' AND DiemThi > (SELECT AVG(DiemThi) FROM KetQua WHERE MaMH = 'CSDL');",
    "hints": [
      "Tính AVG(DiemThi) của riêng môn CSDL trong Subquery."
    ],
    "solution": "SELECT MaSV, DiemThi FROM KetQua WHERE MaMH = 'CSDL' AND DiemThi > (SELECT AVG(DiemThi) FROM KetQua WHERE MaMH = 'CSDL');",
    "explanation": "So sánh điểm của từng cá nhân với ngưỡng trung bình của toàn bộ môn thi."
  },
  {
    "id": "ex-21",
    "chapterId": "chuong-10",
    "title": "Tìm sinh viên chưa từng thi môn nào (NOT IN)",
    "level": "Trung bình",
    "topic": "Toán tử NOT IN",
    "database": "qlsv",
    "description": "Tìm mã và họ tên của những sinh viên chưa có bất kỳ điểm thi môn nào trong bảng KetQua.",
    "requirements": [
      "Sử dụng WHERE MaSV NOT IN (SELECT MaSV FROM KetQua)"
    ],
    "validationQuery": "SELECT MaSV, HoTen FROM SinhVien WHERE MaSV NOT IN (SELECT DISTINCT MaSV FROM KetQua);",
    "hints": [
      "Tập con trong Subquery là danh sách sinh viên đã có điểm."
    ],
    "solution": "SELECT MaSV, HoTen FROM SinhVien WHERE MaSV NOT IN (SELECT DISTINCT MaSV FROM KetQua);",
    "explanation": "Toán tử NOT IN lọc ra các sinh viên không xuất hiện trong tập kết quả của subquery."
  },
  {
    "id": "ex-22",
    "chapterId": "chuong-10",
    "title": "Tìm phòng ban có nhân viên (EXISTS)",
    "level": "Trung bình",
    "topic": "Toán tử EXISTS",
    "database": "qlda",
    "description": "Lấy thông tin MaPB và TenPB của các phòng ban có ít nhất một nhân viên làm việc.",
    "requirements": [
      "Sử dụng truy vấn con tương quan với EXISTS"
    ],
    "validationQuery": "SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE EXISTS (SELECT 1 FROM NhanVien nv WHERE nv.MaPB = pb.MaPB);",
    "hints": [
      "EXISTS kiểm tra xem có ít nhất 1 dòng thỏa mãn trong subquery hay không."
    ],
    "solution": "SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE EXISTS (SELECT 1 FROM NhanVien nv WHERE nv.MaPB = pb.MaPB);",
    "explanation": "EXISTS trả về TRUE ngay khi tìm thấy bản ghi đầu tiên, tối ưu hiệu năng."
  },
  {
    "id": "ex-23",
    "chapterId": "chuong-10",
    "title": "Tìm phòng ban chưa phụ trách đề án nào (NOT EXISTS)",
    "level": "Trung bình",
    "topic": "Toán tử NOT EXISTS",
    "database": "qlda",
    "description": "Lấy MaPB và TenPB của những phòng ban không chủ trì bất kỳ đề án nào.",
    "requirements": [
      "Sử dụng WHERE NOT EXISTS"
    ],
    "validationQuery": "SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE NOT EXISTS (SELECT 1 FROM DeAn da WHERE da.PhongChuTri = pb.MaPB);",
    "hints": [
      "NOT EXISTS trả về TRUE nếu subquery không tìm thấy bản ghi nào."
    ],
    "solution": "SELECT pb.MaPB, pb.TenPB FROM PhongBan pb WHERE NOT EXISTS (SELECT 1 FROM DeAn da WHERE da.PhongChuTri = pb.MaPB);",
    "explanation": "NOT EXISTS là giải pháp an toàn và nhanh chóng để tìm quan hệ phủ định."
  },
  {
    "id": "ex-24",
    "chapterId": "chuong-10",
    "title": "Gộp danh sách số điện thoại khách hàng và đối tác (UNION)",
    "level": "Trung bình",
    "topic": "UNION",
    "database": "qlbh",
    "description": "Tạo danh bạ tổng hợp gồm: Ten và DienThoai từ cả 2 bảng KhachHang và NhaCungCap.",
    "requirements": [
      "Sử dụng UNION để gộp và loại bỏ số điện thoại trùng lặp",
      "Hiển thị 2 cột: Ten, DienThoai"
    ],
    "validationQuery": "SELECT TenKH AS Ten, DienThoai FROM KhachHang UNION SELECT TenNCC AS Ten, DienThoai FROM NhaCungCap;",
    "hints": [
      "Hai câu truy vấn trong UNION phải cùng số lượng và kiểu cột."
    ],
    "solution": "SELECT TenKH AS Ten, DienThoai FROM KhachHang UNION SELECT TenNCC AS Ten, DienThoai FROM NhaCungCap;",
    "explanation": "UNION gộp hai tập kết quả lại và tự động lọc các dòng trùng nhau."
  },
  {
    "id": "ex-25",
    "chapterId": "chuong-10",
    "title": "Tính tổng doanh thu bán hàng theo từng sản phẩm",
    "level": "Nâng cao",
    "topic": "Thống kê tổng hợp",
    "database": "qlbh",
    "description": "Tính tổng doanh thu mang lại của từng sản phẩm (DoanhThu = SUM(SoLuong * DonGia)). Sắp xếp theo doanh thu giảm dần.",
    "requirements": [
      "Kết nối SanPham và CTHoaDon",
      "Hiển thị MaSP, TenSP, DoanhThu",
      "Sắp xếp ORDER BY DoanhThu DESC"
    ],
    "validationQuery": "SELECT sp.MaSP, sp.TenSP, SUM(ct.SoLuong * ct.DonGia) AS DoanhThu FROM SanPham sp JOIN CTHoaDon ct ON sp.MaSP = ct.MaSP GROUP BY sp.MaSP, sp.TenSP ORDER BY DoanhThu DESC;",
    "hints": [
      "Tính tổng của biểu thức SUM(SoLuong * DonGia)."
    ],
    "solution": "SELECT sp.MaSP, sp.TenSP, SUM(ct.SoLuong * ct.DonGia) AS DoanhThu FROM SanPham sp JOIN CTHoaDon ct ON sp.MaSP = ct.MaSP GROUP BY sp.MaSP, sp.TenSP ORDER BY DoanhThu DESC;",
    "explanation": "Biểu thức tích số lượng và đơn giá được tính toán trước khi gom nhóm và tính tổng."
  },
  {
    "id": "ex-26",
    "chapterId": "chuong-10",
    "title": "Tìm khách hàng chi tiêu nhiều tiền nhất",
    "level": "Nâng cao",
    "topic": "Gom nhóm & Subquery",
    "database": "qlbh",
    "description": "Tìm MaKH, TenKH và Tổng tiền đã mua của khách hàng có tổng chi tiêu cao nhất.",
    "requirements": [
      "Gom nhóm theo khách hàng, tính tổng tiền",
      "Lấy khách hàng đứng đầu"
    ],
    "validationQuery": "SELECT kh.MaKH, kh.TenKH, SUM(hd.TongTien) AS TongChiTieu FROM KhachHang kh JOIN HoaDon hd ON kh.MaKH = hd.MaKH GROUP BY kh.MaKH, kh.TenKH ORDER BY TongChiTieu DESC LIMIT 1;",
    "hints": [
      "Sắp xếp ORDER BY TongChiTieu DESC và lấy LIMIT 1."
    ],
    "solution": "SELECT kh.MaKH, kh.TenKH, SUM(hd.TongTien) AS TongChiTieu FROM KhachHang kh JOIN HoaDon hd ON kh.MaKH = hd.MaKH GROUP BY kh.MaKH, kh.TenKH ORDER BY TongChiTieu DESC LIMIT 1;",
    "explanation": "LIMIT 1 sau ORDER BY DESC lấy ra bản ghi đứng đầu bảng xếp hạng."
  },
  {
    "id": "ex-27",
    "chapterId": "chuong-10",
    "title": "Tìm nhân viên tham gia tất cả các đề án (Phép chia SQL)",
    "level": "Nâng cao",
    "topic": "Relational Division in SQL",
    "database": "qlda",
    "description": "Tìm MaNV và HoTen của những nhân viên tham gia đầy đủ TẤT CẢ các đề án hiện có của công ty.",
    "requirements": [
      "So sánh số lượng đề án nhân viên tham gia bằng tổng số đề án trong bảng DeAn",
      "Dùng GROUP BY và HAVING COUNT(DISTINCT MaDA) = (SELECT COUNT(*) FROM DeAn)"
    ],
    "validationQuery": "SELECT nv.MaNV, nv.HoTen FROM NhanVien nv JOIN PhanCong pc ON nv.MaNV = pc.MaNV GROUP BY nv.MaNV, nv.HoTen HAVING COUNT(DISTINCT pc.MaDA) = (SELECT COUNT(*) FROM DeAn);",
    "hints": [
      "Đếm số lượng đề án nhân viên làm việc trong bảng PhanCong so sánh với tổng số đề án."
    ],
    "solution": "SELECT nv.MaNV, nv.HoTen FROM NhanVien nv JOIN PhanCong pc ON nv.MaNV = pc.MaNV GROUP BY nv.MaNV, nv.HoTen HAVING COUNT(DISTINCT pc.MaDA) = (SELECT COUNT(*) FROM DeAn);",
    "explanation": "Phương pháp đếm bằng tổng số là cách biểu diễn phép chia đại số quan hệ tối ưu nhất trong SQL."
  },
  {
    "id": "ex-28",
    "chapterId": "chuong-10",
    "title": "Tạo View sinh viên xuất sắc và truy vấn",
    "level": "Trung bình",
    "topic": "Khung nhìn VIEW",
    "database": "qlsv",
    "description": "Tạo khung nhìn vw_SinhVienKhaGioi chứa MaSV, HoTen, MaLop của sinh viên có HocBong >= 1500000. Sau đó viết câu lệnh SELECT lấy toàn bộ dữ liệu từ View vừa tạo.",
    "requirements": [
      "Tạo view vw_SinhVienKhaGioi",
      "Truy vấn SELECT * FROM vw_SinhVienKhaGioi"
    ],
    "validationQuery": "SELECT * FROM vw_SinhVienKhaGioi;",
    "hints": [
      "Cú pháp: CREATE VIEW TenView AS SELECT ..."
    ],
    "solution": "CREATE VIEW IF NOT EXISTS vw_SinhVienKhaGioi AS SELECT MaSV, HoTen, MaLop FROM SinhVien WHERE HocBong >= 1500000;\nSELECT * FROM vw_SinhVienKhaGioi;",
    "explanation": "Khung nhìn cho phép tái sử dụng câu truy vấn phức tạp như một bảng thông thường."
  },
  {
    "id": "ex-29",
    "chapterId": "chuong-10",
    "title": "Tính lương trung bình theo từng phòng ban",
    "level": "Trung bình",
    "topic": "Thống kê lương",
    "database": "qlda",
    "description": "Tính mức lương trung bình của nhân viên ở mỗi phòng ban. Hiển thị TenPB và LuongTrungBinh, làm tròn số nguyên.",
    "requirements": [
      "Hiển thị TenPB, LuongTrungBinh",
      "Sắp xếp theo lương giảm dần"
    ],
    "validationQuery": "SELECT pb.TenPB, ROUND(AVG(nv.Luong)) AS LuongTrungBinh FROM PhongBan pb JOIN NhanVien nv ON pb.MaPB = nv.MaPB GROUP BY pb.TenPB ORDER BY LuongTrungBinh DESC;",
    "hints": [
      "Dùng hàm AVG(nv.Luong) và ROUND(...)."
    ],
    "solution": "SELECT pb.TenPB, ROUND(AVG(nv.Luong)) AS LuongTrungBinh FROM PhongBan pb JOIN NhanVien nv ON pb.MaPB = nv.MaPB GROUP BY pb.TenPB ORDER BY LuongTrungBinh DESC;",
    "explanation": "Tính toán phân tích chi phí nhân sự theo từng đơn vị phòng ban."
  },
  {
    "id": "ex-30",
    "chapterId": "chuong-10",
    "title": "Tìm đề án có tổng số giờ làm việc nhiều nhất",
    "level": "Nâng cao",
    "topic": "Aggregation & Top 1",
    "database": "qlda",
    "description": "Tìm MaDA, TenDA và TongSoGio làm việc của đề án có tổng số giờ lao động lớn nhất công ty.",
    "requirements": [
      "Tính SUM(SoGio) theo từng đề án",
      "Lấy đề án đứng đầu"
    ],
    "validationQuery": "SELECT da.MaDA, da.TenDA, SUM(pc.SoGio) AS TongSoGio FROM DeAn da JOIN PhanCong pc ON da.MaDA = pc.MaDA GROUP BY da.MaDA, da.TenDA ORDER BY TongSoGio DESC LIMIT 1;",
    "hints": [
      "ORDER BY TongSoGio DESC LIMIT 1"
    ],
    "solution": "SELECT da.MaDA, da.TenDA, SUM(pc.SoGio) AS TongSoGio FROM DeAn da JOIN PhanCong pc ON da.MaDA = pc.MaDA GROUP BY da.MaDA, da.TenDA ORDER BY TongSoGio DESC LIMIT 1;",
    "explanation": "Phân tích dự án tiêu tốn nhiều nguồn lực nhất của tổ chức."
  }
];

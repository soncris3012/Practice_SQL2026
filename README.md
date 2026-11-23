# Practice_SQL2026: Nền Tảng Học Tập Cơ Sở Dữ Liệu & SQL Playground Trực Tuyến

> **Website học tập môn Cơ sở dữ liệu (Database Systems) chuẩn đại học, tích hợp môi trường thực hành SQLite WASM chạy trực tiếp trên trình duyệt, dựa trên toàn bộ 13 bài giảng PDF của Giảng viên Chu Thị Hường - Bộ môn Hệ thống Thông tin - Viện Công nghệ Thông tin & Truyền thông - Học viện Kỹ thuật Quân sự.**

---

## 🌟 Tính Năng Nổi Bật

1. **Hệ thống bài giảng 13 Chương chuẩn hóa theo cấu trúc 10 phần:**
   - Chương 1: Các khái niệm cơ bản về CSDL & Mô hình ER (78 slides)
   - Chương 2: Mô hình quan hệ & 7 Bước chuyển đổi ER sang Quan hệ (45 slides)
   - Chương 3: Đại số quan hệ (Chọn, Chiếu, Nối tự nhiên, Phép chia, Nối ngoài) (75 slides)
   - Chương 4: Lý thuyết chuẩn hóa I: Phụ thuộc hàm, Tiên đề Armstrong, Thuật toán tìm bao đóng $X^+$ (42 slides)
   - Chương 5: Lý thuyết chuẩn hóa II: Thuật toán tìm khóa (L/R/D/O) & Các dạng chuẩn 1NF, 2NF, 3NF, BCNF (52 slides)
   - Chương 6: Lý thuyết chuẩn hóa III: Nối không mất thông tin, Bảng Chase, Bảo toàn phụ thuộc hàm & Thuật toán chuẩn hóa 3NF (69 slides)
   - Chương 7: Hệ quản trị CSDL SQL Server: Kiến trúc Page 8KB, Extent 64KB, Data File (.mdf, .ndf), Log File (.ldf), Filegroups (68 slides)
   - Chương 8: Quản trị CSDL: Xác thực (Windows/Mixed Mode), Server Logins vs Database Users, Phân quyền GRANT/REVOKE/DENY, Sao lưu Backup & Phục hồi Restore (34 slides)
   - Chương 9: Ngôn ngữ SQL: Định nghĩa dữ liệu (DDL) với 6 loại ràng buộc toàn vẹn & Thao tác dữ liệu (DML) (30 slides)
   - Chương 10: Truy vấn nâng cao: Thứ tự thực thi logic, Các loại JOINs, GROUP BY & HAVING, Truy vấn con Subqueries, Toán tử EXISTS, VIEW (58 slides)
   - Chương 11: Lập trình T-SQL & Vòng đời 5 bước của Con trỏ (Cursor) (43 slides)
   - Chương 12: Thủ tục lưu trữ (Stored Procedures) & Hàm tự định nghĩa (User-Defined Functions) (26 slides)
   - Chương 13: Triggers (Bảng ảo INSERTED/DELETED, AFTER vs INSTEAD OF), Giao dịch 4 tính chất ACID & Tích hợp Machine Learning / AI (32 slides)

2. **SQL Playground Thực Thi Trực Tiếp Trong Trình Duyệt:**
   - Sử dụng **SQLite WebAssembly (sql.js)** chạy 100% client-side, zero latency, không cần backend server phức tạp.
   - 4 Cơ sở dữ liệu mẫu thực tế: Quản lý Sinh viên (QLSV), Quản lý Công ty & Đề án (QLDA), Quản lý Bán hàng (QLBH), Quản lý Thư viện (QLTV).
   - Bộ kiểm tra cấu trúc bảng (Schema Inspector), danh sách cột, kiểu dữ liệu, huy hiệu PK/FK và xem nhanh dữ liệu mẫu.
   - CodeMirror SQL Editor với tô màu cú pháp, gợi ý từ khóa, đo thời gian thực thi (ms) và số dòng kết quả.
   - Lưu trữ câu truy vấn lên Cloud thông qua Supabase.

3. **Hệ Thống Chấm Điểm Bài Tập SQL Tự Động:**
   - 30 bài tập thực hành từ Cơ bản đến Nâng cao (SELECT, WHERE, JOINs, GROUP BY/HAVING, Subqueries, UNION, VIEW).
   - Chấm điểm ngữ nghĩa thực tế: chạy câu truy vấn của học viên và so sánh tập kết quả với validation query chuẩn.
   - Gợi ý từng bước (hints) và đáp án tham khảo mở khóa theo nhu cầu.

4. **Bộ Công Cụ Toán Học Chuẩn Hóa CSDL:**
   - Máy tính bao đóng $X^+$ từng bước với giải thích chi tiết.
   - Thuật toán phân hoạch tập thuộc tính L/R/D/O và tìm tất cả các khóa ứng viên.
   - Bộ phân tích dạng chuẩn nhận diện vi phạm 1NF, 2NF, 3NF, BCNF.

5. **Đề Thi Thử Cuối Kỳ Chuẩn Hóa:**
   - Đề thi 40 câu hỏi trắc nghiệm khách quan tính giờ 60 phút.
   - Chấm điểm tức thì kèm giải thích chi tiết cho từng phương án.

6. **Đồng Bộ Tiến Độ Học Tập:**
   - Tự động lưu tiến độ vào LocalStorage và đồng bộ lên **Supabase** (`practice_sql_progress`, `practice_sql_submissions`, `practice_sql_quiz_results`).

---

## 🛠️ Công Nghệ Sử Dụng

- **Frontend:** React 18, Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide React
- **SQL Engine:** SQL.js / SQLite3 WebAssembly
- **Code Editor:** CodeMirror 6 (`@uiw/react-codemirror`, `@codemirror/lang-sql`)
- **Database Backend:** Supabase (PostgreSQL with Row Level Security)
- **Deployment:** Vercel & GitHub

---

## 🚀 Hướng Dẫn Cài Đặt & Khởi Chạy Local

```bash
# Clone repository
git clone https://github.com/soncris3012/Practice_SQL2026.git
cd Practice_SQL2026

# Cài đặt thư viện
npm install

# Khởi chạy máy chủ phát triển
npm run dev
```

Mở trình duyệt tại: `http://localhost:3000`

---

## 🎓 Tác Quyền & Tham Khảo

- Giáo trình & Bài giảng điện tử: **Giảng viên Chu Thị Hường** - Bộ môn Hệ thống Thông tin - Viện Công nghệ Thông tin và Truyền thông - Học viện Kỹ thuật Quân sự.

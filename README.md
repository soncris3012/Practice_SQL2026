# Practice_SQL2026 — SSMS-Style T-SQL Workbench & Database Learning Platform

[![Workbench CI](https://github.com/soncris3012/Practice_SQL2026/actions/workflows/ci.yml/badge.svg)](https://github.com/soncris3012/Practice_SQL2026/actions/workflows/ci.yml)
[![Live Production](https://img.shields.io/badge/Live_Demo-practice--sql2026.vercel.app-0078D4)](https://practice-sql2026.vercel.app)
[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-000000)](https://nextjs.org/)
[![TypeScript 5.6](https://img.shields.io/badge/TypeScript-5.6-3178C6)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2E7D32)](./LICENSE)

Nền tảng thực hành truy vấn **T-SQL (Code-first)** mô phỏng giao diện và luồng làm việc của **Microsoft SQL Server Management Studio (SSMS) / Azure Data Studio**, chạy trực tiếp 100% trên trình duyệt bằng WebAssembly và tích hợp toàn bộ kiến thức môn **Cơ sở dữ liệu (13 Chương bài giảng đại học)**.

- **Live Demo:** https://practice-sql2026.vercel.app

---

## Kiến trúc hệ thống

```mermaid
flowchart LR
  Editor["CodeMirror 6 T-SQL Editor"] --> Adapter["T-SQL Lexer & Transpiler (tsqlAdapter.ts)"]
  Adapter --> WasmDB["In-Browser SQLite WASM (sqlEngine.ts)"]
  WasmDB --> Explorer["Live Object Explorer (PK / FK Schema)"]
  WasmDB --> Grader["Isolated Clone Auto-Grader (46 Exercises)"]
  WasmDB --> LocalIDB["IndexedDB & localStorage"]
  LocalIDB <--> Firebase["Firebase Auth & Cloud Firestore Sync"]
```

---

## Tính năng cốt lõi

### 1. Môi trường Workbench chuẩn SSMS / Azure Data Studio
- **Full-viewport Split-Pane IDE (`100vh`)**: Không cuộn tràn trang, hỗ trợ kéo giãn kích thước giữa `Object Explorer`, `SQL Query Editor` và khung `Results / Messages`.
- **Object Explorer trực tiếp**: Duyệt cây `Databases -> Tables -> Columns`, hiển thị khóa chính (`PK`), khóa ngoại (`FK`), kiểu dữ liệu chuẩn SQL Server và xem nhanh `SELECT TOP 100 *`.
- **Phím tắt thực thi chuẩn IDE**: Nhấn `F5` hoặc `Ctrl/Cmd + Enter` để chạy truy vấn, hỗ trợ khôi phục trạng thái CSDL gốc tức thì (`Reset DB`) và chuyển đổi giao diện `SSMS Classic Light` / `Azure Data Studio Dark`.

### 2. Bộ biên dịch tương thích T-SQL (`src/engine/tsqlAdapter.ts`)
- Tách batch theo từ khóa `GO` và thực thi đa câu lệnh độc lập.
- Chuyển mã cú pháp đặc trưng của SQL Server sang SQLite WASM: `SELECT TOP (N)`, `NVARCHAR` & chuỗi Unicode `N'...'`, `IDENTITY(1,1)`, `ISNULL()`, `IIF()`, `LEN()`, `CHARINDEX()`, `STUFF()`, `LEFT()`, `RIGHT()`, `DATEADD()`, `DATEDIFF()`, `GETDATE()`, `YEAR()/MONTH()/DAY()`, `NEWID()`.
- Chuẩn hóa thông báo lỗi theo định dạng `Msg ..., Level 16, State 1, Line N` của SQL Server.

### 3. Hệ thống 56 bài tập T-SQL tự động chấm điểm ngữ nghĩa
- Phân bố trên **4 Cơ sở dữ liệu nghiệp vụ**: `QL_SinhVien`, `QL_CongTy`, `QL_BanHang`, `QL_ThuVien`.
- Bao phủ 6 nhóm chủ đề: `SELECT / WHERE`, `JOIN & Đại số quan hệ`, `GROUP BY / HAVING`, `Subquery`, `CTE & Window Functions`, `DML & DDL`.
- **3 chế độ chấm điểm trên bản sao CSDL cô lập (Isolated Database Clones)**:
  - `result`: Đối chiếu tập kết quả, kiểu cột và thứ tự sắp xếp (`ORDER BY`).
  - `dml_state`: Thực thi `INSERT / UPDATE / DELETE` trên CSDL clone rồi kiểm chứng trạng thái bảng sau thay đổi.
  - `ddl_table`: Kiểm chứng cấu trúc bảng, khóa chính, khóa ngoại và ràng buộc `CHECK / DEFAULT` sau lệnh `CREATE / ALTER TABLE`.

### 4. Ngăn kéo Tài liệu tra cứu khoa học & Công cụ chuẩn hóa
- Cô đọng toàn bộ **13 Chương bài giảng Cơ sở dữ liệu**, bảng đối chiếu khái niệm, bẫy đề thi thường gặp và đề thi thử 40 câu trắc nghiệm.
- Component `<MathText />` hiển thị chuẩn xác ký hiệu Đại số quan hệ & Lý thuyết chuẩn hóa (`σ`, `π`, `ρ`, `⋈`, `⟕`, `∩`, `∪`, `⊆`, `⊂`, `∀`, `⇔`, `⇒`, `X⁺`, `K₀⁺`, chỉ số trên/dưới HTML `<sub>`/`<sup>`).
- **Máy tính chuẩn hóa tương tác (`normalizationEngine.ts`)**: Tính bao đóng từng bước $X^{(0)} \dots X^{(k)}$, phân hoạch tập thuộc tính `L / R / D / O` tìm mọi khóa ứng viên, và kiểm tra vi phạm `1NF`, `2NF`, `3NF`, `BCNF` (hỗ trợ cả ký hiệu đơn `AB -> C` lẫn tên cột thực tế `(MaSV, MaMH) -> Diem`).

### 5. Lưu trữ Local-First & Đồng bộ đám mây Firebase
- Hoạt động đầy đủ ngay ở chế độ **Local Mode** (`IndexedDB` lưu snapshot nhị phân SQLite + `localStorage` lưu tiến độ bài tập & truy vấn đã lưu).
- Đăng nhập Google qua **Firebase Authentication** để đồng bộ tiến độ, lịch sử truy vấn và snapshot CSDL lên **Cloud Firestore** (kèm `firestore.rules` kiểm soát quyền sở hữu theo `uid` và giới hạn kích thước an toàn).

---

## Cài đặt & Phát triển tại máy local

### Yêu cầu
- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### Khởi chạy nhanh

```bash
git clone https://github.com/soncris3012/Practice_SQL2026.git
cd Practice_SQL2026
npm install

# Sao chép cấu hình môi trường (tùy chọn nếu muốn bật đồng bộ Firebase)
cp .env.example .env.local

# Chạy máy chủ phát triển tại http://localhost:3000
npm run dev
```

### Kiểm thử & Xác minh chất lượng (CI)

```bash
# Kiểm tra kiểu dữ liệu TypeScript
npm run typecheck

# Chạy bộ kiểm thử tự động (56 bài tập T-SQL + Chuẩn hóa + 84 câu trắc nghiệm)
npm test

# Build bản Production Next.js
npm run build
```

---

## Cấu trúc thư mục chính

```text
src/
├── app/                   # Next.js 14 App Router entrypoints & global styles
├── components/workbench/  # Giao diện SSMS Workbench, Editor, Grid, ReferenceDrawer, MathText
├── data/                  # 4 CSDL mẫu, 46 bài tập T-SQL, 13 chương lý thuyết, Cheat-sheet, Đề thi
├── engine/                # Bộ biên dịch T-SQL (tsqlAdapter.ts) & SQLite WASM runner (sqlEngine.ts)
├── lib/                   # Thuật toán bao đóng, tìm khóa L/R/D/O và kiểm tra dạng chuẩn 1NF-BCNF
└── services/              # Firebase Auth, Cloud Firestore & IndexedDB sync (dbSyncService.ts)
scripts/
└── verify-workbench.ts    # Bộ kiểm thử tự động chạy trên local & GitHub Actions CI
```

---

## Nguồn học liệu & Giấy phép

- Nội dung học thuật được biên soạn dựa trên hệ thống 13 bài giảng môn **Cơ sở dữ liệu** của **Giảng viên Chu Thị Hường** — Bộ môn Hệ thống Thông tin, Viện Công nghệ Thông tin & Truyền thông, Học viện Kỹ thuật Quân sự.
- Mã nguồn dự án được phát hành theo giấy phép [MIT License](./LICENSE). Xem hướng dẫn đóng góp tại [CONTRIBUTING.md](./CONTRIBUTING.md).

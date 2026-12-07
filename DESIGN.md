# DESIGN.md — Design System & UI Copy Specification

Tài liệu này khóa cứng toàn bộ quy chuẩn thị giác, bố cục và văn bản hiển thị cho ứng dụng học Cơ sở dữ liệu & thực hành SQL. Mọi thay đổi giao diện bắt buộc tuân thủ các thông số dưới đây; không đưa bất kỳ quy tắc nội bộ hay chú thích kỹ thuật nào từ tài liệu này lên màn hình người dùng.

---

## 1. Bảng màu (Color Tokens)

Chỉ sử dụng nền phẳng trung tính kết hợp **duy nhất 1 màu nhấn chính (`#2563EB`)** cho hành động chính và trạng thái đang chọn.

| Token | Light Mode | Dark Mode | Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FFFFFF` | `#0B0D10` | Nền vùng làm việc chính, nội dung bài giảng, trình soạn thảo |
| `--bg-surface` | `#F8F9FA` | `#14171D` | Thanh công cụ, thanh điều hướng trái, tiêu đề bảng, khối mã |
| `--border-subtle` | `#E5E7EB` | `#242933` | Đường chia vùng 1px, khung bảng, viền nút và ô nhập |
| `--text-primary` | `#111827` | `#F3F4F6` | Tiêu đề, nội dung bài học, dữ liệu chính |
| `--text-secondary` | `#6B7280` | `#9CA3AF` | Nhãn phụ, chú thích nguồn trang slide, siêu dữ liệu cột |
| `--accent-primary` | `#2563EB` | `#2563EB` | Nút hành động chính (`Chạy`, `Chấm bài`, `Nộp bài`) và chỉ báo mục đang chọn |
| `--accent-hover` | `#1D4ED8` | `#3B82F6` | Trạng thái di chuột trên nút hành động chính |
| `--status-ok` | `#16A34A` | `#4ADE80` | Chấm tròn trạng thái hoàn thành / đúng kết quả |
| `--status-err` | `#DC2626` | `#F87171` | Thông báo lỗi cú pháp SQL / kết quả sai |

---

## 2. Hình học & Bề mặt (Geometry & Surfaces)

- **Bề mặt phẳng tuyệt đối**: Chỉ dùng nền đặc (`solid background`) và đường viền mảnh `1px solid`.
- **Cấm hiệu ứng trang trí**: Không gradient nền, không chữ chuyển màu, không `backdrop-blur` / kính mờ, không phát sáng (`glow`), không bóng đổ dày.
- **Hai cấp độ bo góc duy nhất**:
  - `6px` (`rounded-[6px]`): Nút bấm, ô nhập liệu (`input`, `select`, `textarea`).
  - `8px` (`rounded-[8px]`): Khối bảng dữ liệu, khối mã SQL, hộp hội thoại / khung tra cứu độc lập. Các vách ngăn chia màn hình làm việc (split-pane) giữ góc phẳng `0px`.
- **Không lồng thẻ trong thẻ (Zero Nested Cards)**: Không đặt card có viền bên trong một card có viền khác. Phân tách các mục con bằng đường kẻ ngang `1px` (`divide-y`) hoặc khoảng trắng có nhịp điệu.

---

## 3. Thang chữ (Typography)

- **Font giao diện & bài đọc (`--font-sans`)**: `IBM Plex Sans` (hỗ trợ đầy đủ dấu tiếng Việt, độ rõ học thuật cao).
- **Font mã nguồn, công thức & số liệu (`--font-mono`)**: `JetBrains Mono` kèm `font-variant-numeric: tabular-nums` cho toàn bộ mã bài tập, số thứ tự dòng, thời gian, kích thước và cột số trong bảng.
- **Kích thước & Phân cấp**:
  - Tiêu đề bài học: `20px` / `font-semibold` / `leading-[1.35]`
  - Tiêu đề mục lớn trong bài học: `15px` / `font-semibold` / `leading-[1.45]`
  - Nội dung bài giảng: `14px` / `leading-[1.7]`
  - Nhãn điều hướng, nút bấm, thanh công cụ: `13px` / `font-medium`
  - Bảng kết quả SQL & trình soạn thảo: `13px` (`JetBrains Mono`) / `leading-[1.55]`
- **Cấm Eyebrow Labels**: Không sử dụng các dòng chữ nhỏ in hoa giãn chữ (`uppercase tracking-wider`) phía trên tiêu đề.

---

## 4. Bố cục & Kỷ luật ngôn ngữ (Layout & Copy Discipline)

- **Vào thẳng màn hình làm việc**: Gồm thanh công cụ trên cùng (`44px`), thanh mục lục bên trái và vùng làm việc chính (`Bài học`, `Thực hành SQL`, `Chuẩn hóa`, `Trắc nghiệm`). Không dùng Hero Banner, không lưới thẻ thống kê KPI hình thức, không biểu đồ trang trí.
- **Ngôn ngữ hiển thị nhất quán**: Toàn bộ nhãn điều hướng và thao tác hiển thị bằng tiếng Việt ngắn gọn (1–3 từ: `Bài học`, `Thực hành SQL`, `Chuẩn hóa`, `Trắc nghiệm`, `Cấu trúc bảng`, `Bài tập`, `Đã lưu`, `Chạy`, `Chấm bài`, `Khôi phục`, `Lưu`, `Đăng nhập`), giữ nguyên từ khóa chuyên môn chuẩn (`SELECT`, `JOIN`, `PK`, `FK`, `NULL`, `1NF`–`BCNF`, `T-SQL`).
- **Không lộ văn bản thừa**: Không hiển thị câu chào mừng, câu khẩu hiệu giải thích công dụng trang, emoji, hoặc thông số kỹ thuật giả lập ở thanh trạng thái (như phiên bản framework/engine nội bộ).
- **Trạng thái tinh gọn**: Dùng chấm màu nhỏ (`6px–8px`) hoặc dấu kiểm đơn sắc đi kèm chữ thường; không biến các cột hay nhãn mức độ thành hàng loạt viên thuốc (`pill badge`) đa sắc.

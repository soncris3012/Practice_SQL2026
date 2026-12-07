# Hướng dẫn đóng góp (Contributing Guide)

Cảm ơn bạn đã quan tâm đóng góp cho **Practice_SQL2026**! Dự án tuân thủ quy trình làm việc chuẩn theo nhánh và Pull Request để đảm bảo chất lượng mã nguồn và lịch sử Git rõ ràng.

## Quy trình phát triển chuẩn

1. **Tạo Issue trước khi viết code**
   - Sử dụng biểu mẫu **Bug Report** hoặc **Feature Request** trên GitHub Issues để mô tả rõ bài toán cần giải quyết.

2. **Tạo nhánh chức năng từ `main`**
   - Đặt tên nhánh theo quy ước:
     - `feat/<ten-tinh-nang>` cho tính năng hoặc bài tập SQL mới
     - `fix/<ten-loi>` cho bản vá lỗi
     - `docs/<noi-dung>` cho cập nhật tài liệu
     - `test/<noi-dung>` hoặc `ci/<noi-dung>` cho kiểm thử và tự động hóa

3. **Chạy kiểm thử cục bộ trước khi commit**
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
   Tất cả 46+ bài tập T-SQL, bộ công cụ chuẩn hóa và kiểm tra kiểu TypeScript phải pass 100%.

4. **Quy tắc giao diện SSMS Desktop UI**
   - Giữ phong cách Desktop IDE sắc gọn: `border-radius` tối đa `2px` cho bảng/khung và `3px` cho nút bấm.
   - Không dùng hiệu ứng phát sáng, gradient sặc sỡ hoặc emoji trong thành phần giao diện ứng dụng.
   - Sử dụng `<MathText />` cho các biểu thức Đại số quan hệ / Phụ thuộc hàm; giữ nguyên văn bản thuần cho các khối mã `<pre>` T-SQL.

5. **Mở Pull Request & Code Review**
   - Liên kết Issue tương ứng trong mô tả PR (`Closes #<so-issue>`).
   - Thực hiện kiểm tra chéo (Code Review / Self-review) và chờ pipeline **Workbench CI** báo xanh trước khi **Squash and merge** vào `main`.

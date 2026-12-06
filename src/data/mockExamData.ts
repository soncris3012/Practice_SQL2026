import { Quiz } from '@/types';

export const mockFinalExam: Quiz = {
  id: 'mock-final-exam',
  title: 'Đề Thi Thử Kết Thúc Học Phần: Cơ Sở Dữ Liệu & Hệ Quản Trị SQL',
  description: 'Đề thi chuẩn hóa 40 câu trắc nghiệm tổng hợp toàn bộ 13 chương bài giảng. Thời gian làm bài: 60 phút. Điểm đạt: >= 7.0/10.',
  timeMinutes: 60,
  questions: [
    {
      id: 'fe-01',
      type: 'single_choice',
      question: 'Tính chất nào sau đây là mục tiêu hàng đầu của hệ cơ sở dữ liệu so với hệ thống tệp tin truyền thống?',
      options: [
        'Tăng tốc độ đọc ghi lên gấp 10 lần',
        'Giảm thiểu sự dư thừa dữ liệu và loại bỏ các mâu thuẫn dữ liệu',
        'Lưu trữ dữ liệu mà không cần phần cứng ổ cứng',
        'Tự động viết code ứng dụng'
      ],
      correctAnswer: 'Giảm thiểu sự dư thừa dữ liệu và loại bỏ các mâu thuẫn dữ liệu',
      explanation: 'CSDL tổ chức dữ liệu tập trung nhằm giảm trùng lặp, đảm bảo tính nhất quán và toàn vẹn dữ liệu.'
    },
    {
      id: 'fe-02',
      type: 'single_choice',
      question: 'Trong mô hình ER, một thuộc tính có thể nhận nhiều giá trị đồng thời cho một thực thể (ví dụ: Số điện thoại) được gọi là gì?',
      options: ['Thuộc tính phức hợp', 'Thuộc tính đơn trị', 'Thuộc tính đa trị', 'Thuộc tính dẫn xuất'],
      correctAnswer: 'Thuộc tính đa trị',
      explanation: 'Thuộc tính đa trị (Multi-valued Attribute) được ký hiệu bằng hình elip nét đôi trong ERD.'
    },
    {
      id: 'fe-03',
      type: 'single_choice',
      question: 'Khi chuyển đổi mối liên kết Một - Nhiều (1:N) từ mô hình ER sang mô hình quan hệ, quy tắc chuẩn là gì?',
      options: [
        'Đưa khóa chính của bên 1 sang làm khóa ngoại ở bên N',
        'Đưa khóa chính của bên N sang làm khóa ngoại ở bên 1',
        'Tạo một bảng mới riêng biệt để lưu mối liên kết',
        'Gộp hai thực thể thành một bảng duy nhất'
      ],
      correctAnswer: 'Đưa khóa chính của bên 1 sang làm khóa ngoại ở bên N',
      explanation: 'Bên N có thể chứa khóa ngoại trỏ về bên 1 mà không làm vi phạm tính nguyên tố 1NF.'
    },
    {
      id: 'fe-04',
      type: 'single_choice',
      question: 'Trong đại số quan hệ, phép toán nào sau đây là phép toán hai ngôi yêu cầu hai quan hệ tham gia phải khả hợp (Union-compatible)?',
      options: ['Phép chiếu (π)', 'Phép chọn (σ)', 'Phép hợp (∪)', 'Phép tích Đề-các (×)'],
      correctAnswer: 'Phép hợp (∪)',
      explanation: 'Phép hợp, giao và trừ tập hợp bắt buộc hai quan hệ phải có cùng bậc và cùng kiểu dữ liệu tương ứng.'
    },
    {
      id: 'fe-05',
      type: 'single_choice',
      question: 'Cho R(A, B, C, D) với F = { A → B, B → C, C → D }. Bao đóng của tập thuộc tính {A} là gì?',
      options: ['{A, B}', '{A, B, C}', '{A, B, C, D}', '{B, C, D}'],
      correctAnswer: '{A, B, C, D}',
      explanation: 'A → B nạp B, B → C nạp C, C → D nạp D. Do đó A^{+} = ABCD = R.'
    },
    {
      id: 'fe-06',
      type: 'single_choice',
      question: 'Một thuộc tính được gọi là \"Thuộc tính khóa\" (Prime Attribute) khi nào?',
      options: [
        'Nó xuất hiện trong tất cả các khóa của quan hệ',
        'Nó tham gia vào ít nhất một khóa ứng viên nào đó của quan hệ',
        'Nó là khóa chính được chọn',
        'Nó không nhận giá trị NULL'
      ],
      correctAnswer: 'Nó tham gia vào ít nhất một khóa ứng viên nào đó của quan hệ',
      explanation: 'Thuộc tính khóa là thành phần của ít nhất một khóa ứng viên bất kỳ.'
    },
    {
      id: 'fe-07',
      type: 'single_choice',
      question: 'Lược đồ quan hệ R đạt dạng chuẩn 2 (2NF) khi và chỉ khi thỏa mãn điều kiện nào?',
      options: [
        'Đạt 1NF và mọi thuộc tính không khóa đều phụ thuộc hàm đầy đủ vào khóa chính',
        'Đạt 1NF và không có thuộc tính đa trị',
        'Mọi phụ thuộc hàm đều có vế trái là siêu khóa',
        'Tất cả các thuộc tính đều là số nguyên'
      ],
      correctAnswer: 'Đạt 1NF và mọi thuộc tính không khóa đều phụ thuộc hàm đầy đủ vào khóa chính',
      explanation: '2NF loại bỏ các phụ thuộc hàm bộ phận vào một phần của khóa chính.'
    },
    {
      id: 'fe-08',
      type: 'single_choice',
      question: 'Lược đồ quan hệ R đạt dạng chuẩn 3 (3NF) nếu với mọi phụ thuộc hàm không hiển nhiên X -> A, điều kiện nào sau đây thỏa mãn?',
      options: [
        'X là siêu khóa HOẶC A là thuộc tính khóa',
        'X bắt buộc phải là khóa chính',
        'A bắt buộc không được là thuộc tính khóa',
        'X và A phải cùng nằm trong một bảng'
      ],
      correctAnswer: 'X là siêu khóa HOẶC A là thuộc tính khóa',
      explanation: 'Đây là định nghĩa tổng quát của 3NF theo chuẩn lý thuyết CSDL quốc tế.'
    },
    {
      id: 'fe-09',
      type: 'single_choice',
      question: 'Trong thuật toán phân hoạch thuộc tính L, R, D, O để tìm khóa, tập L chứa các thuộc tính nào?',
      options: [
        'Thuộc tính chỉ xuất hiện ở vế phải của tập phụ thuộc hàm',
        'Thuộc tính chỉ xuất hiện ở vế trái của tập phụ thuộc hàm',
        'Thuộc tính xuất hiện ở cả hai vế',
        'Thuộc tính không xuất hiện ở vế nào'
      ],
      correctAnswer: 'Thuộc tính chỉ xuất hiện ở vế trái của tập phụ thuộc hàm',
      explanation: 'L = Left, tập các thuộc tính chỉ ở vế trái, bắt buộc phải có mặt trong mọi khóa.'
    },
    {
      id: 'fe-10',
      type: 'single_choice',
      question: 'Một phép tách R thành (R1, R2) là nối không mất thông tin (Lossless Join) khi và chỉ khi:',
      options: [
        '(R_{1} ∩ R_{2}) → (R_{1} − R_{2}) thuộc F^{+} HOẶC (R_{1} ∩ R_{2}) → (R_{2} − R_{1}) thuộc F^{+}',
        'R1 và R2 không có thuộc tính chung nào',
        'Số thuộc tính của R1 bằng số thuộc tính của R2',
        'Cả hai bảng đều đạt dạng chuẩn 3NF'
      ],
      correctAnswer: '(R_{1} ∩ R_{2}) → (R_{1} − R_{2}) thuộc F^{+} HOẶC (R_{1} ∩ R_{2}) → (R_{2} − R_{1}) thuộc F^{+}',
      explanation: 'Định lý tách 2 quan hệ: Phần giao phải là siêu khóa của ít nhất một trong hai bảng con.'
    },
    {
      id: 'fe-11',
      type: 'single_choice',
      question: 'Đơn vị lưu trữ dữ liệu cơ bản nhỏ nhất (I/O Unit) trong SQL Server có kích thước là bao nhiêu?',
      options: ['4 KB', '8 KB', '16 KB', '64 KB'],
      correctAnswer: '8 KB',
      explanation: 'Một Data Page trong SQL Server luôn có kích thước cố định 8 KB (8192 bytes).'
    },
    {
      id: 'fe-12',
      type: 'single_choice',
      question: 'Một Extent trong SQL Server bao gồm bao nhiêu Data Pages liên tiếp?',
      options: ['4 trang (32 KB)', '8 trang (64 KB)', '16 trang (128 KB)', '32 trang (256 KB)'],
      correctAnswer: '8 trang (64 KB)',
      explanation: '1 Extent = 8 Pages liên tiếp = 8 * 8 KB = 64 KB.'
    },
    {
      id: 'fe-13',
      type: 'single_choice',
      question: 'Tệp nào sau đây chứa nhật ký ghi lại mọi thay đổi dữ liệu phục vụ sao lưu và phục hồi?',
      options: ['Primary Data File (.mdf)', 'Secondary Data File (.ndf)', 'Transaction Log File (.ldf)', 'Backup File (.bak)'],
      correctAnswer: 'Transaction Log File (.ldf)',
      explanation: 'Tệp .ldf lưu trữ Transaction Log theo cơ chế Write-Ahead Logging.'
    },
    {
      id: 'fe-14',
      type: 'single_choice',
      question: 'Lệnh phân quyền nào sau đây có quyền ưu tiên cao nhất trong SQL Server, phủ quyết mọi quyền hạn khác?',
      options: ['GRANT', 'REVOKE', 'DENY', 'ALLOW'],
      correctAnswer: 'DENY',
      explanation: 'DENY luôn có mức ưu tiên cao nhất trong ma trận bảo mật của SQL Server.'
    },
    {
      id: 'fe-15',
      type: 'single_choice',
      question: 'Thứ tự thực thi logic chuẩn của Database Engine đối với câu lệnh SQL là:',
      options: [
        'SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY',
        'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY',
        'FROM -> SELECT -> WHERE -> GROUP BY -> HAVING -> ORDER BY',
        'WHERE -> FROM -> GROUP BY -> HAVING -> SELECT -> ORDER BY'
      ],
      correctAnswer: 'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY',
      explanation: 'FROM chạy đầu tiên để nạp bảng, WHERE lọc dòng, gom nhóm, sau đó SELECT mới chọn cột hiển thị.'
    },
    {
      id: 'fe-16',
      type: 'single_choice',
      question: 'Điểm khác nhau cơ bản giữa mệnh đề WHERE và mệnh đề HAVING là gì?',
      options: [
        'WHERE lọc trước khi gom nhóm; HAVING lọc sau khi gom nhóm và có thể chứa hàm tổng hợp',
        'WHERE dùng cho số, HAVING dùng cho chuỗi',
        'WHERE lọc các nhóm, HAVING lọc từng dòng',
        'Hai mệnh đề hoàn toàn tương đương nhau'
      ],
      correctAnswer: 'WHERE lọc trước khi gom nhóm; HAVING lọc sau khi gom nhóm và có thể chứa hàm tổng hợp',
      explanation: 'WHERE tác động trên từng dòng đơn lẻ, HAVING tác động trên các nhóm bản ghi.'
    },
    {
      id: 'fe-17',
      type: 'single_choice',
      question: 'Khi sử dụng toán tử NOT IN với Subquery, nguy cơ nào sau đây có thể khiến câu truy vấn trả về kết quả rỗng ngoài dự kiến?',
      options: [
        'Subquery trả về quá 100 dòng',
        'Subquery chứa dù chỉ một giá trị NULL trong tập kết quả',
        'Subquery không có mệnh đề ORDER BY',
        'Tên cột trong Subquery viết hoa'
      ],
      correctAnswer: 'Subquery chứa dù chỉ một giá trị NULL trong tập kết quả',
      explanation: 'Trong logic 3 giá trị của SQL, `x NOT IN (val, NULL)` tương đương `x != val AND x != NULL`, dẫn tới giá trị Unknown.'
    },
    {
      id: 'fe-18',
      type: 'single_choice',
      question: 'Toán tử nào sau đây trong T-SQL kiểm tra sự tồn tại của bản ghi trong subquery và dừng quét ngay khi tìm thấy dòng đầu tiên?',
      options: ['IN', 'LIKE', 'EXISTS', 'ANY'],
      correctAnswer: 'EXISTS',
      explanation: 'EXISTS là toán tử tối ưu hiệu năng cao nhất để kiểm tra sự tồn tại của quan hệ.'
    },
    {
      id: 'fe-19',
      type: 'single_choice',
      question: 'Sự khác biệt về hiệu năng giữa UNION và UNION ALL là gì?',
      options: [
        'UNION ALL nhanh hơn UNION vì nó không cần sắp xếp để loại bỏ các dòng trùng lặp',
        'UNION nhanh hơn UNION ALL',
        'UNION ALL chỉ áp dụng cho bảng tạm',
        'Hai lệnh có tốc độ hoàn toàn bằng nhau'
      ],
      correctAnswer: 'UNION ALL nhanh hơn UNION vì nó không cần sắp xếp để loại bỏ các dòng trùng lặp',
      explanation: 'UNION bắt buộc phải thực hiện thao tác SORT khử dòng trùng lặp, tốn nhiều CPU và RAM.'
    },
    {
      id: 'fe-20',
      type: 'single_choice',
      question: 'Khẳng định nào sau đây là ĐÚNG về Khung nhìn (VIEW)?',
      options: [
        'VIEW nhân đôi dữ liệu vật lý trên ổ cứng',
        'VIEW là một bảng ảo, chỉ lưu trữ định nghĩa câu lệnh truy vấn trong danh mục hệ thống',
        'VIEW không thể kết nối nhiều bảng',
        'VIEW tự động xóa bảng gốc khi bị DROP'
      ],
      correctAnswer: 'VIEW là một bảng ảo, chỉ lưu trữ định nghĩa câu lệnh truy vấn trong danh mục hệ thống',
      explanation: 'Standard View không chiếm dung lượng lưu trữ bản ghi, chỉ tái thực thi truy vấn nền khi được gọi.'
    },
    {
      id: 'fe-21',
      type: 'single_choice',
      question: 'Trong lập trình T-SQL, tên biến cục bộ bắt buộc phải bắt đầu bằng ký tự nào?',
      options: ['#', '$', '@', '@@'],
      correctAnswer: '@',
      explanation: 'Biến cục bộ bắt đầu bằng 1 ký tự @ (ví dụ: @Diem, @MaSV). @@ là tiền tố của biến hệ thống.'
    },
    {
      id: 'fe-22',
      type: 'single_choice',
      question: 'Trình tự 5 bước trong vòng đời của một Con trỏ (Cursor) trong T-SQL là gì?',
      options: [
        'DECLARE -> OPEN -> FETCH NEXT -> CLOSE -> DEALLOCATE',
        'OPEN -> DECLARE -> FETCH NEXT -> DEALLOCATE -> CLOSE',
        'CREATE -> START -> READ -> STOP -> DROP',
        'DECLARE -> FETCH -> OPEN -> DROP -> CLOSE'
      ],
      correctAnswer: 'DECLARE -> OPEN -> FETCH NEXT -> CLOSE -> DEALLOCATE',
      explanation: 'Vòng đời chuẩn 5 bước của Cursor trong SQL Server.'
    },
    {
      id: 'fe-23',
      type: 'single_choice',
      question: 'Biến hệ thống @@FETCH_STATUS trả về giá trị bao nhiêu khi lệnh FETCH NEXT đọc dòng thành công?',
      options: ['1', '0', '-1', 'NULL'],
      correctAnswer: '0',
      explanation: '@@FETCH_STATUS = 0 nghĩa là đọc thành công; -1 là hết dữ liệu.'
    },
    {
      id: 'fe-24',
      type: 'single_choice',
      question: 'Stored Procedure mang lại lợi ích nào sau đây cho hệ thống ứng dụng mạng?',
      options: [
        'Giảm thiểu lưu lượng mạng vì chỉ cần truyền lệnh EXEC và tham số thay vì cả câu SQL dài',
        'Ngăn chặn tấn công SQL Injection nhờ cơ chế tách biệt mã và tham số',
        'Tái sử dụng kế hoạch thực thi (Execution Plan) đã biên dịch sẵn trong cache',
        'Tất cả các lợi ích trên'
      ],
      correctAnswer: 'Tất cả các lợi ích trên',
      explanation: 'Stored Procedure là giải pháp toàn diện cho hiệu năng, băng thông mạng và an toàn bảo mật.'
    },
    {
      id: 'fe-25',
      type: 'single_choice',
      question: 'Hành động nào sau đây TUYỆT ĐỐI BỊ CẤM bên trong thân một User-Defined Function (Hàm người dùng)?',
      options: [
        'Thực hiện câu lệnh SELECT đọc dữ liệu',
        'Chạy lệnh INSERT/UPDATE làm thay đổi dữ liệu của bảng trong CSDL',
        'Khai báo biến cục bộ',
        'Sử dụng vòng lặp WHILE'
      ],
      correctAnswer: 'Chạy lệnh INSERT/UPDATE làm thay đổi dữ liệu của bảng trong CSDL',
      explanation: 'Function không được phép tạo ra các tác dụng phụ (side-effects) làm thay đổi trạng thái của CSDL.'
    },
    {
      id: 'fe-26',
      type: 'single_choice',
      question: 'Bảng logic tạm thời nào trong Trigger lưu giữ các giá trị của dòng dữ liệu TRƯỚC KHI bị cập nhật hoặc bị xóa?',
      options: ['Bảng INSERTED', 'Bảng DELETED', 'Bảng UPDATED', 'Bảng HISTORY'],
      correctAnswer: 'Bảng DELETED',
      explanation: 'Bảng DELETED lưu giữ bản ghi cũ bị xóa hoặc ảnh chụp trước khi sửa của lệnh UPDATE.'
    },
    {
      id: 'fe-27',
      type: 'single_choice',
      question: 'Phát biểu nào sau đây đúng về AFTER Trigger?',
      options: [
        'Kích hoạt thay thế cho câu lệnh DML',
        'Kích hoạt sau khi thao tác DML đã thực thi xong và có thể dùng ROLLBACK TRANSACTION để hủy bỏ thao tác nếu vi phạm',
        'Chỉ kích hoạt trên View',
        'Tự động chạy định kỳ mỗi đêm'
      ],
      correctAnswer: 'Kích hoạt sau khi thao tác DML đã thực thi xong và có thể dùng ROLLBACK TRANSACTION để hủy bỏ thao tác nếu vi phạm',
      explanation: 'AFTER Trigger chạy sau khi kiểm tra xong các ràng buộc cơ bản và cho phép hủy toàn bộ giao dịch.'
    },
    {
      id: 'fe-28',
      type: 'single_choice',
      question: 'Đặc tính \"Atomicity\" (Tính nguyên tố) trong 4 tính chất ACID của giao dịch có nghĩa là gì?',
      options: [
        'Giao dịch chạy trên một luồng CPU duy nhất',
        'Tất cả các thao tác trong giao dịch phải thành công trọn vẹn, nếu có lỗi thì toàn bộ phải hoàn nguyên (All or Nothing)',
        'Dữ liệu được lưu trữ dưới dạng các hạt nguyên tử',
        'Các giao dịch không nhìn thấy nhau'
      ],
      correctAnswer: 'Tất cả các thao tác trong giao dịch phải thành công trọn vẹn, nếu có lỗi thì toàn bộ phải hoàn nguyên (All or Nothing)',
      explanation: 'Tính nguyên tố bảo đảm giao dịch là một khối thống nhất không thể chia cắt.'
    },
    {
      id: 'fe-29',
      type: 'single_choice',
      question: 'Thủ tục hệ thống nào trong SQL Server cho phép chạy trực tiếp các kịch bản Python hoặc R để huấn luyện mô hình Machine Learning?',
      options: ['sp_run_ml', 'sp_execute_external_script', 'sp_call_python', 'sp_ai_service'],
      correctAnswer: 'sp_execute_external_script',
      explanation: 'Thủ tục `sp_execute_external_script` là cầu nối thực thi mã Python/R trong Database Engine.'
    },
    {
      id: 'fe-30',
      type: 'single_choice',
      question: 'Trong câu lệnh: SELECT COUNT(HocBong) FROM SinhVien; hàm COUNT sẽ xử lý các dòng có HocBong = NULL như thế nào?',
      options: [
        'Vẫn đếm các dòng có HocBong = NULL',
        'Bỏ qua, không đếm các dòng có HocBong = NULL',
        'Gán giá trị NULL thành 0 rồi đếm',
        'Báo lỗi cú pháp'
      ],
      correctAnswer: 'Bỏ qua, không đếm các dòng có HocBong = NULL',
      explanation: 'COUNT(Cot) bỏ qua các giá trị NULL, chỉ đếm các dòng có giá trị xác định (khác với COUNT(*)).'
    }
  ]
};

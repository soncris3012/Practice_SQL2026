# -*- coding: utf-8 -*-
"""Chapters 9 to 13 Course Data"""

def get_chapters_9_to_13():
    return [
        # =========================================================
        # CHƯƠNG 9
        # =========================================================
        {
            "id": "chuong-9",
            "chapterNumber": 9,
            "title": "Chương 9: Ngôn Ngữ SQL: Định Nghĩa Dữ Liệu (DDL) & Thao Tác Dữ Liệu (DML)",
            "shortTitle": "Ngôn Ngữ SQL: DDL & DML",
            "pdfFilename": "BaiGiang9.pdf",
            "totalPages": 30,
            "badge": "Lập trình SQL cốt lõi",
            "description": "Nghiên cứu ngôn ngữ SQL chuẩn ANSI: Các lệnh định nghĩa dữ liệu DDL (CREATE, ALTER, DROP TABLE) với đầy đủ các ràng buộc toàn vẹn và các lệnh thao tác dữ liệu DML (INSERT, UPDATE, DELETE).",
            "lessons": [
                {
                    "id": "bai-9-1",
                    "chapterId": "chuong-9",
                    "title": "Bài 1: Ngôn Ngữ Định Nghĩa Dữ Liệu (DDL) & Các Ràng Buộc Toàn Vẹn",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang9.pdf",
                        "chapter": "Chương 9: Ngôn ngữ SQL",
                        "slides": "Slide 2 - 18"
                    },
                    "objectives": [
                        "Nắm vững các kiểu dữ liệu thông dụng trong SQL: INT, BIGINT, DECIMAL/NUMERIC, VARCHAR, NVARCHAR, DATE, DATETIME, BIT.",
                        "Viết thành thạo lệnh CREATE TABLE với các ràng buộc: PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT.",
                        "Hiểu cơ chế kiểm tra ràng buộc ở mức cột (Column-level) và mức bảng (Table-level).",
                        "Sử dụng thành thạo lệnh ALTER TABLE (thêm cột, sửa kiểu cột, thêm ràng buộc) và DROP TABLE."
                    ],
                    "prerequisites": [
                        "Mô hình dữ liệu quan hệ và các ràng buộc toàn vẹn (Chương 2).",
                        "Kiến thức tạo database (Chương 7)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Lệnh CREATE TABLE và Kiểu dữ liệu",
                            "content": "Lệnh CREATE TABLE dùng để khai báo cấu trúc bảng, các trường dữ liệu và các quy tắc nghiệp vụ bảo vệ tính toàn vẹn:",
                            "subsections": [
                                {
                                    "title": "Các kiểu dữ liệu chính",
                                    "body": "Kiểu số: INT (4 bytes), BIGINT (8 bytes), DECIMAL(p, s) (số thực chính xác cao). Kiểu chuỗi: CHAR(n) (chuỗi độ dài cố định), VARCHAR(n) (chuỗi ký tự độ dài thay đổi), NVARCHAR(n) (hỗ trợ Unicode tiếng Việt có dấu, chiếm 2 bytes/ký tự). Kiểu ngày giờ: DATE (YYYY-MM-DD), DATETIME."
                                },
                                {
                                    "title": "6 Ràng buộc toàn vẹn cốt lõi",
                                    "body": "1) PRIMARY KEY: Định danh duy nhất, không trùng lặp, không mang giá trị NULL; 2) FOREIGN KEY: Tham chiếu tới PK/UNIQUE của bảng khác (hỗ trợ ON DELETE/UPDATE CASCADE); 3) UNIQUE: Đảm bảo giá trị duy nhất (cho phép tối đa 1 giá trị NULL trong SQL Server); 4) NOT NULL: Bắt buộc phải có giá trị; 5) CHECK: Kiểm tra biểu thức logic (ví dụ CHECK (Diem >= 0 AND Diem <= 10)); 6) DEFAULT: Giá trị mặc định khi không nhập (ví dụ DEFAULT 0)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Sửa đổi cấu trúc với ALTER TABLE & DROP TABLE",
                            "content": "Khi nghiệp vụ thay đổi, ta dùng ALTER TABLE để điều chỉnh bảng mà không làm mất dữ liệu hiện có:",
                            "subsections": [
                                {
                                    "title": "Các thao tác ALTER TABLE",
                                    "body": "Thêm cột: ALTER TABLE SinhVien ADD Email VARCHAR(100);\nXóa cột: ALTER TABLE SinhVien DROP COLUMN Email;\nThêm ràng buộc: ALTER TABLE SinhVien ADD CONSTRAINT CK_Tuoi CHECK (Tuoi >= 18);\nXóa bảng: DROP TABLE SinhVien (lưu ý không thể xóa bảng đang được bảng khác tham chiếu tới qua FK)."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "DDL (Data Definition Language)", "definition": "Tập hợp các lệnh định nghĩa lược đồ CSDL gồm CREATE, ALTER, DROP, TRUNCATE.", "note": "Tự động COMMIT." },
                        { "term": "Ràng buộc CHECK", "definition": "Quy tắc kiểm tra giá trị của cột phải thỏa mãn một điều kiện vị từ logic.", "note": "Bảo vệ toàn vẹn ngữ nghĩa." },
                        { "term": "CASCADE", "definition": "Hành động tự động xóa/sửa các bản ghi con tương ứng khi bản ghi cha bị xóa/sửa.", "note": "ON DELETE CASCADE." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Cú pháp khai báo Foreign Key ở mức bảng",
                            "formula": "CONSTRAINT [Tên_FK] FOREIGN KEY (Cot_FK) REFERENCES Bang_Cha(Cot_PK) [ON DELETE CASCADE]",
                            "explanation": "Nên đặt tên constraint rõ ràng để dễ dàng bật/tắt hoặc xóa bỏ khi cần."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tạo bảng Khách hàng có ràng buộc kiểm tra Email và Số điện thoại",
                            "problem": "Tạo bảng KhachHang(MaKH, TenKH, Email, SoDT, NgayTao) với các ràng buộc chuẩn.",
                            "solution": "CREATE TABLE KhachHang (\n  MaKH VARCHAR(10) PRIMARY KEY,\n  TenKH NVARCHAR(100) NOT NULL,\n  Email VARCHAR(100) UNIQUE NOT NULL,\n  SoDT VARCHAR(15) CHECK (LEN(SoDT) >= 10),\n  NgayTao DATE DEFAULT CURRENT_DATE\n);",
                            "explanation": "Đảm bảo Email không trùng lặp, Số điện thoại tối thiểu 10 ký tự, ngày tạo tự lấy ngày hiện tại."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Thiết kế bảng tài khoản người dùng an toàn", "details": "Sử dụng ràng buộc CHECK để bắt buộc mật khẩu mã hóa có độ dài tối thiểu và trạng thái tài khoản chỉ nằm trong tập ('ACTIVE', 'BANNED', 'PENDING')." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Dùng kiểu VARCHAR thay vì NVARCHAR cho các trường lưu tên tiếng Việt.",
                            "consequence": "Dữ liệu tiếng Việt có dấu bị lỗi font chữ thành các ký tự '??' khi lưu vào CSDL.",
                            "howToFix": "Luôn dùng kiểu dữ liệu Unicode có tiền tố 'N' (như NVARCHAR, NCHAR) cho thông tin tiếng Việt."
                        }
                    ],
                    "summary": [
                        "DDL gồm CREATE TABLE, ALTER TABLE, DROP TABLE.",
                        "6 loại ràng buộc: PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT.",
                        "Dùng NVARCHAR để lưu trữ văn bản Unicode tiếng Việt."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Khi muốn xóa toàn bộ dữ liệu trong bảng một cách nhanh chóng mà không ghi nhật ký từng dòng và giữ lại cấu trúc bảng, ta dùng lệnh nào?",
                            "options": ["DELETE FROM Table", "DROP TABLE Table", "TRUNCATE TABLE Table", "REMOVE TABLE Table"],
                            "answer": "TRUNCATE TABLE Table",
                            "explanation": "TRUNCATE TABLE giải phóng toàn bộ trang dữ liệu (deallocate data pages), nhanh hơn DELETE rất nhiều và không xóa mất định nghĩa bảng như DROP TABLE."
                        }
                    ]
                },
                {
                    "id": "bai-9-2",
                    "chapterId": "chuong-9",
                    "title": "Bài 2: Ngôn Ngữ Thao Tác Dữ Liệu (DML): INSERT, UPDATE, DELETE",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang9.pdf",
                        "chapter": "Chương 9: Ngôn ngữ SQL",
                        "slides": "Slide 19 - 30"
                    },
                    "objectives": [
                        "Viết thành thạo lệnh INSERT INTO để chèn một dòng, chèn nhiều dòng và chèn từ câu truy vấn khác (INSERT INTO ... SELECT).",
                        "Làm chủ lệnh UPDATE để cập nhật một hoặc nhiều cột kèm điều kiện WHERE chính xác.",
                        "Sử dụng lệnh DELETE có điều kiện và hiểu hậu quả khi quên mệnh đề WHERE.",
                        "Nắm vững các best practices khi viết code SQL DML (Slide 27-30)."
                    ],
                    "prerequisites": [
                        "Cấu trúc bảng và các ràng buộc toàn vẹn ở Bài 1.",
                        "Khái niệm khóa chính và khóa ngoại."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Chèn dữ liệu với INSERT INTO",
                            "content": "Lệnh INSERT dùng để thêm một hoặc nhiều bản ghi mới vào quan hệ:",
                            "subsections": [
                                {
                                    "title": "Cú pháp chuẩn chỉ định danh sách cột",
                                    "body": "INSERT INTO Bang (Cot1, Cot2, Cot3) VALUES (GiaTri1, GiaTri2, GiaTri3);\nKhuyến nghị: Luôn chỉ định rõ ràng danh sách tên cột để tránh lỗi tiềm ẩn khi cấu trúc bảng thay đổi thứ tự cột trong tương lai."
                                },
                                {
                                    "title": "Chèn nhiều dòng cùng lúc (Multi-row Insert)",
                                    "body": "INSERT INTO Khoa (MaKhoa, TenKhoa) VALUES\n('CNTT', 'Công nghệ thông tin'),\n('HTTT', 'Hệ thống thông tin'),\n('KHMT', 'Khoa học máy tính');"
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Cập nhật và Xóa dữ liệu: UPDATE & DELETE",
                            "content": "Hai lệnh làm biến đổi dữ liệu hiện hữu trong bảng:",
                            "subsections": [
                                {
                                    "title": "Cập nhật dữ liệu với UPDATE",
                                    "body": "UPDATE Bang SET Cot1 = GiaTriMoi, Cot2 = Cot2 * 1.1 WHERE DieuKien;\nCẢNH BÁO: Nếu không có mệnh đề WHERE, TOÀN BỘ các dòng trong bảng sẽ bị cập nhật!"
                                },
                                {
                                    "title": "Xóa dữ liệu với DELETE",
                                    "body": "DELETE FROM Bang WHERE DieuKien;\nTương tự UPDATE, nếu không có WHERE, toàn bộ bản ghi sẽ bị xóa sạch."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "DML (Data Manipulation Language)", "definition": "Tập hợp các lệnh thao tác trên các bản ghi dữ liệu gồm SELECT, INSERT, UPDATE, DELETE.", "note": "Có thể ROLLBACK trong Transaction." },
                        { "term": "INSERT INTO ... SELECT", "definition": "Cú pháp chèn dữ liệu hàng loạt từ kết quả của một câu truy vấn SELECT vào bảng đích.", "note": "Hữu ích khi sao chép dữ liệu." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Quy tắc an toàn khi chạy UPDATE và DELETE",
                            "formula": "Luôn viết 'SELECT * FROM Bang WHERE ...' để kiểm tra danh sách dòng sẽ bị ảnh hưởng TRƯỚC KHI đổi từ SELECT sang UPDATE/DELETE!",
                            "explanation": "Quy tắc phòng ngừa việc vô tình cập nhật hoặc xóa nhầm dữ liệu quan trọng."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tăng học bổng 20% cho sinh viên xuất sắc",
                            "problem": "Tăng học bổng thêm 20% cho các sinh viên lớp 'CNTT01' có học bổng hiện tại > 0.",
                            "solution": "UPDATE SinhVien\nSET HocBong = HocBong * 1.20\nWHERE MaLop = 'CNTT01' AND HocBong > 0;",
                            "explanation": "Chỉ những dòng thỏa mãn cả 2 điều kiện trong mệnh đề WHERE mới được cập nhật học bổng."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Giao dịch trừ tiền tài khoản ngân hàng", "details": "Thực hiện lệnh UPDATE SoDu = SoDu - 500000 WHERE SoTK = '123456' AND SoDu >= 500000 để đảm bảo số dư không bị âm." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Quên mệnh đề WHERE khi viết lệnh UPDATE hoặc DELETE.",
                            "consequence": "Gây thảm họa dữ liệu, làm biến đổi hoặc xóa sạch hàng triệu bản ghi trong CSDL sản xuất.",
                            "howToFix": "Luôn luôn kiểm tra kỹ mệnh đề WHERE trước khi nhấn Execute (hoặc bao bọc trong khối TRANSACTION để ROLLBACK nếu cần)."
                        }
                    ],
                    "summary": [
                        "INSERT thêm dòng mới, nên liệt kê rõ danh sách cột.",
                        "UPDATE sửa đổi giá trị cột, bắt buộc phải có điều kiện WHERE.",
                        "DELETE xóa bản ghi, cần kiểm tra kỹ trước khi chạy."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Nếu chạy lệnh: UPDATE SinhVien SET HocBong = 1000000; (không có WHERE), điều gì sẽ xảy ra?",
                            "options": [
                                "Hệ thống báo lỗi thiếu WHERE",
                                "Chỉ dòng đầu tiên được cập nhật",
                                "Tất cả các sinh viên trong bảng đều có mức học bổng là 1.000.000",
                                "Không có sinh viên nào bị ảnh hưởng"
                            ],
                            "answer": "Tất cả các sinh viên trong bảng đều có mức học bổng là 1.000.000",
                            "explanation": "Khi không có mệnh đề WHERE, lệnh UPDATE sẽ tác động lên toàn bộ 100% các dòng dữ liệu trong bảng."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch9",
                "chapterId": "chuong-9",
                "title": "Dự án tổng hợp Chương 9: Xây dựng và quản lý CSDL Đào tạo hoàn chỉnh bằng DDL & DML",
                "scenario": "Khởi tạo hệ thống quản lý học tập: Tạo bảng Khoa, Lop, SinhVien với các khóa và ràng buộc toàn vẹn. Thực hiện chèn dữ liệu mẫu và tiến hành các cập nhật học bổng, chuyển lớp.",
                "database": "qlsv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Viết mã DDL tạo bảng và ràng buộc",
                        "instruction": "Tạo bảng SinhVien có ràng buộc FK tới Lop, GioiTinh chỉ nhận 'Nam' hoặc 'Nữ', HocBong >= 0.",
                        "solution": "CREATE TABLE SinhVien (\n  MaSV VARCHAR(10) PRIMARY KEY,\n  HoTen NVARCHAR(100) NOT NULL,\n  GioiTinh NVARCHAR(5) CHECK (GioiTinh IN ('Nam', 'Nữ')),\n  HocBong DECIMAL(10,2) DEFAULT 0 CHECK (HocBong >= 0),\n  MaLop VARCHAR(10) NOT NULL,\n  FOREIGN KEY (MaLop) REFERENCES Lop(MaLop)\n);",
                        "explanation": "Bảo đảm toàn vẹn thực thể, miền giá trị và tham chiếu."
                    },
                    {
                        "id": "t2",
                        "title": "Thao tác cập nhật và xóa an toàn",
                        "instruction": "Viết lệnh chuyển toàn bộ sinh viên lớp 'CNTT02' sang lớp 'CNTT01', sau đó xóa lớp 'CNTT02'.",
                        "solution": "UPDATE SinhVien SET MaLop = 'CNTT01' WHERE MaLop = 'CNTT02';\nDELETE FROM Lop WHERE MaLop = 'CNTT02';",
                        "explanation": "Phải chuyển hết sinh viên trước để giải phóng ràng buộc khóa ngoại, sau đó mới xóa lớp thành công."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch9",
                "chapterId": "chuong-9",
                "title": "Kiểm tra kiến thức Chương 9: DDL & DML trong SQL",
                "description": "Câu hỏi trắc nghiệm về lệnh CREATE TABLE, ALTER TABLE, INSERT, UPDATE, DELETE và các ràng buộc.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q9-1",
                        "type": "single_choice",
                        "question": "Ràng buộc nào sau đây cho phép giá trị NULL xuất hiện tối đa một lần trong bảng (trên SQL Server)?",
                        "options": ["PRIMARY KEY", "FOREIGN KEY", "UNIQUE", "NOT NULL"],
                        "correctAnswer": "UNIQUE",
                        "explanation": "Trong SQL Server, UNIQUE đảm bảo tính duy nhất và chỉ cho phép tối đa 1 dòng mang giá trị NULL (khác với chuẩn ANSI/PostgreSQL cho phép nhiều NULL)."
                    },
                    {
                        "id": "q9-2",
                        "type": "single_choice",
                        "question": "Lệnh ALTER TABLE SinhVien ADD CONSTRAINT CK_Luong CHECK (Luong > 0); thuộc nhóm ngôn ngữ nào?",
                        "options": ["DML", "DDL", "DCL", "TCL"],
                        "correctAnswer": "DDL",
                        "explanation": "ALTER TABLE là lệnh thay đổi lược đồ cấu trúc CSDL nên thuộc nhóm Data Definition Language (DDL)."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 10
        # =========================================================
        {
            "id": "chuong-10",
            "chapterNumber": 10,
            "title": "Chương 10: Truy Vấn Dữ Liệu Nâng Cao & Khung Nhìn (Advanced SQL & Views)",
            "shortTitle": "Truy Vấn Nâng Cao & Views",
            "pdfFilename": "BaiGiang10.pdf",
            "totalPages": 58,
            "badge": "Trọng tâm bài thi & Kỹ năng SQL cốt lõi",
            "description": "Nghiên cứu toàn diện câu lệnh SELECT: Thứ tự thực thi logic, Các loại JOINs (INNER, LEFT, RIGHT, FULL, CROSS), Thống kê gom nhóm GROUP BY & HAVING, Truy vấn con Subqueries (IN, EXISTS, ALL, ANY), Phép toán tập hợp UNION và Khung nhìn (VIEW).",
            "lessons": [
                {
                    "id": "bai-10-1",
                    "chapterId": "chuong-10",
                    "title": "Bài 1: Thứ Tự Thực Thi Logic, Lọc & Kết Nối Dữ Liệu Nhiều Bảng (JOINs)",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang10.pdf",
                        "chapter": "Chương 10: Truy vấn dữ liệu",
                        "slides": "Slide 2 - 25"
                    },
                    "objectives": [
                        "Nắm vững Thứ tự thực thi logic chuẩn của một câu lệnh SQL: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> TOP/LIMIT.",
                        "Làm chủ tất cả các phép kết nối bảng: INNER JOIN, LEFT OUTER JOIN, RIGHT OUTER JOIN, FULL OUTER JOIN, CROSS JOIN, SELF JOIN.",
                        "Phân biệt chính xác điều kiện đặt trong mệnh đề ON của JOIN so với điều kiện đặt trong mệnh đề WHERE.",
                        "Viết các truy vấn kết nối từ 3 đến 5 bảng để trích xuất báo cáo kinh doanh tổng hợp."
                    ],
                    "prerequisites": [
                        "Ngôn ngữ DML cơ bản (Chương 9).",
                        "Các phép kết nối trong đại số quan hệ (Chương 3)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Thứ tự thực thi logic của câu truy vấn SQL",
                            "content": "Một trong những sai lầm phổ biến nhất của người học là nghĩ rằng SQL thực thi từ trên xuống dưới theo thứ tự viết code. Trên thực tế, Database Engine thực thi theo thứ tự logic nghiêm ngặt:",
                            "subsections": [
                                {
                                    "title": "8 Bước thực thi logic",
                                    "body": "1. FROM (chọn bảng và thực hiện các phép JOIN);\n2. WHERE (lọc các dòng thô trước khi gom nhóm);\n3. GROUP BY (gom các dòng thành các nhóm);\n4. HAVING (lọc các nhóm theo điều kiện tổng hợp);\n5. SELECT (tính toán biểu thức và chọn cột hiển thị);\n6. DISTINCT (loại bỏ các dòng trùng lặp);\n7. ORDER BY (sắp xếp kết quả cuối cùng);\n8. TOP / LIMIT / OFFSET (cắt lấy số lượng dòng theo yêu cầu)."
                                },
                                {
                                    "title": "Ý nghĩa sống còn",
                                    "body": "Vì mệnh đề WHERE chạy TRƯỚC mệnh đề SELECT, bạn KHÔNG THỂ sử dụng bí danh cột (Column Alias) đã đặt trong SELECT để làm điều kiện lọc trong WHERE!"
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Bản chất các phép JOIN nhiều bảng",
                            "content": "Kết nối dữ liệu là kỹ năng SQL quan trọng nhất trong doanh nghiệp:",
                            "subsections": [
                                {
                                    "title": "INNER JOIN vs OUTER JOIN",
                                    "body": "INNER JOIN chỉ trả về các dòng có sự trùng khớp ở CẢ HAI BẢNG. LEFT JOIN trả về toàn bộ dòng của bảng bên trái; nếu bảng bên phải không có dòng khớp tương ứng thì các cột của bảng phải sẽ nhận giá trị NULL. FULL JOIN trả về toàn bộ dòng của cả hai bảng."
                                },
                                {
                                    "title": "SELF JOIN (Tự kết nối)",
                                    "body": "Một bảng kết nối với chính nó thông qua hai bí danh khác nhau (Alias). Thường dùng trong cấu trúc cây phân cấp như: Tìm nhân viên và họ tên người quản lý trực tiếp của nhân viên đó (NhanVien e1 JOIN NhanVien e2 ON e1.MaNQL = e2.MaNV)."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Thứ tự thực thi logic", "definition": "Trình tự các giai đoạn xử lý dữ liệu bên trong bộ tối ưu truy vấn của DBMS.", "note": "FROM -> WHERE -> GROUP BY -> SELECT." },
                        { "term": "INNER JOIN", "definition": "Phép kết nối chỉ giữ lại các dòng có khóa đối sánh thành công ở cả 2 bảng.", "note": "Giao nhau của 2 tập dữ liệu." },
                        { "term": "LEFT JOIN", "definition": "Bảo toàn 100% dữ liệu bảng trái, điền NULL cho bên phải nếu thiếu.", "note": "Phát hiện bản ghi không có liên kết." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Kỹ thuật Anti-Join tìm phần tử không xuất hiện",
                            "formula": "SELECT A.* FROM A LEFT JOIN B ON A.id = B.id WHERE B.id IS NULL",
                            "explanation": "Cách nhanh và tối ưu nhất để tìm các bản ghi trong A chưa từng có bản ghi tương ứng trong B (ví dụ: Tìm sinh viên chưa đăng ký môn nào)."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Truy vấn danh sách sinh viên kèm tên lớp và tên khoa",
                            "problem": "Lấy thông tin MaSV, HoTen, TenLop, TenKhoa của tất cả sinh viên.",
                            "solution": "SELECT sv.MaSV, sv.HoTen, l.TenLop, k.TenKhoa\nFROM SinhVien sv\nINNER JOIN Lop l ON sv.MaLop = l.MaLop\nINNER JOIN Khoa k ON l.MaKhoa = k.MaKhoa;",
                            "explanation": "Kết nối tuần tự: SinhVien nối với Lop qua MaLop, sau đó Lop nối với Khoa qua MaKhoa."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Báo cáo doanh thu bán hàng đa kênh", "details": "Kết nối bảng DonHang, ChiTietDonHang, SanPham, KhachHang và NhanVienGiaoHang để hiển thị đơn hàng hoàn chỉnh trên trang quản trị." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Đặt điều kiện lọc bảng phải vào mệnh đề WHERE khi đang dùng LEFT JOIN.",
                            "consequence": "Vô tình biến LEFT JOIN thành INNER JOIN vì điều kiện WHERE loại bỏ hết các dòng NULL!",
                            "howToFix": "Nếu muốn lọc dữ liệu của bảng bên phải mà vẫn giữ lại toàn bộ bảng trái, hãy đưa điều kiện đó vào mệnh đề ON của phép LEFT JOIN."
                        }
                    ],
                    "summary": [
                        "Thứ tự logic: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.",
                        "INNER JOIN lấy phần chung, LEFT JOIN giữ toàn bộ bảng trái.",
                        "Dùng LEFT JOIN kết hợp WHERE col IS NULL để tìm dữ liệu mồ côi."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Vì sao câu lệnh: SELECT HoTen, Luong * 12 AS ThuNhapNam FROM NhanVien WHERE ThuNhapNam > 200000000; bị báo lỗi không tìm thấy cột ThuNhapNam?",
                            "options": [
                                "Vì không được phép nhân lương với 12",
                                "Vì mệnh đề WHERE được thực thi trước mệnh đề SELECT, nên tại thời điểm lọc WHERE, bí danh ThuNhapNam chưa hề tồn tại",
                                "Vì thiếu dấu nháy đơn quanh bí danh",
                                "Vì SQL Server không hỗ trợ AS"
                            ],
                            "answer": "Vì mệnh đề WHERE được thực thi trước mệnh đề SELECT, nên tại thời điểm lọc WHERE, bí danh ThuNhapNam chưa hề tồn tại",
                            "explanation": "Thứ tự logic: WHERE chạy trước SELECT. Muốn lọc ta phải viết: WHERE Luong * 12 > 200000000."
                        }
                    ]
                },
                {
                    "id": "bai-10-2",
                    "chapterId": "chuong-10",
                    "title": "Bài 2: Thống Kê Gom Nhóm (GROUP BY, HAVING) & Truy Vấn Con (Subqueries)",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang10.pdf",
                        "chapter": "Chương 10: Truy vấn dữ liệu",
                        "slides": "Slide 26 - 45"
                    },
                    "objectives": [
                        "Nắm vững các hàm tổng hợp: COUNT(*), COUNT(cột), SUM, AVG, MIN, MAX và cách chúng xử lý giá trị NULL.",
                        "Phân biệt sâu sắc và triệt để giữa mệnh đề WHERE (lọc dòng thô) và HAVING (lọc nhóm tổng hợp).",
                        "Làm chủ kỹ thuật Truy vấn con (Subquery): Truy vấn con vô hướng, Truy vấn con tập hợp với IN, NOT IN, ANY, ALL.",
                        "Nắm vững Truy vấn con tương quan (Correlated Subquery) và hai toán tử mạnh mẽ EXISTS, NOT EXISTS."
                    ],
                    "prerequisites": [
                        "Thứ tự thực thi logic và các phép JOIN (Bài 1 Chương 10).",
                        "Các toán tử so sánh logic."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Gom nhóm với GROUP BY và Điều kiện nhóm HAVING",
                            "content": "Gom nhóm dữ liệu biến hàng nghìn dòng chi tiết thành các chỉ số tóm tắt:",
                            "subsections": [
                                {
                                    "title": "Quy tắc vàng của mệnh đề GROUP BY",
                                    "body": "Nếu một câu truy vấn có mệnh đề GROUP BY, thì trong danh sách SELECT CHỈ ĐƯỢC PHÉP chứa: 1) Các cột được liệt kê trong mệnh đề GROUP BY; HOẶC 2) Các cột nằm bên trong một hàm tổng hợp (Aggregate function như SUM, AVG, COUNT, MIN, MAX)."
                                },
                                {
                                    "title": "WHERE vs HAVING",
                                    "body": "WHERE lọc từng dòng đơn lẻ TRƯỚC KHI gom nhóm (không thể chứa hàm tổng hợp). HAVING lọc các nhóm kết quả SAU KHI đã gom nhóm và tính toán hàm tổng hợp (ví dụ: HAVING AVG(Diem) >= 8.0)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Truy vấn con (Subqueries) & Toán tử EXISTS",
                            "content": "Truy vấn con là một câu lệnh SELECT được lồng bên trong một câu lệnh SQL khác:",
                            "subsections": [
                                {
                                    "title": "Subquery với IN và NOT IN",
                                    "body": "Dùng để kiểm tra xem một giá trị có nằm trong danh sách kết quả của subquery hay không. LƯU Ý NGUY HIỂM: Nếu tập kết quả của subquery chứa dù chỉ một giá trị NULL, toán tử NOT IN sẽ luôn luôn trả về rỗng (Unknown)!"
                                },
                                {
                                    "title": "Correlated Subquery & EXISTS",
                                    "body": "Truy vấn con tương quan tham chiếu tới cột của câu truy vấn cha bên ngoài. Toán tử EXISTS trả về TRUE ngay khi tìm thấy ít nhất 1 dòng thỏa mãn (dừng tìm kiếm ngay, tối ưu hiệu năng vượt trội so với IN/COUNT)."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Hàm tổng hợp (Aggregate Function)", "definition": "Hàm tính toán trên một tập hợp các giá trị và trả về đúng một giá trị duy nhất (bỏ qua NULL trừ COUNT(*)).", "note": "COUNT, SUM, AVG, MIN, MAX." },
                        { "term": "Mệnh đề HAVING", "definition": "Mệnh đề lọc các nhóm sau khi thực hiện GROUP BY.", "note": "Có thể chứa hàm tổng hợp." },
                        { "term": "EXISTS", "definition": "Toán tử kiểm tra sự tồn tại của ít nhất một bản ghi trong truy vấn con.", "note": "Hiệu năng cực cao." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Cách xử lý giá trị NULL trong các hàm tổng hợp",
                            "formula": "COUNT(*) đếm cả NULL; COUNT(Cot) và AVG(Cot) BỎ QUA giá trị NULL",
                            "explanation": "AVG(Cot) = SUM(Cot) / COUNT(Cot), không chia cho tổng số dòng nếu có dòng bị NULL."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tìm các lớp có điểm trung bình CSDL lớn hơn 7.0",
                            "problem": "Tính điểm trung bình môn 'CSDL' theo từng lớp, chỉ lấy các lớp có ĐTB > 7.0.",
                            "solution": "SELECT sv.MaLop, l.TenLop, AVG(kq.DiemThi) AS DiemTrungBinh\nFROM SinhVien sv\nJOIN Lop l ON sv.MaLop = l.MaLop\nJOIN KetQua kq ON sv.MaSV = kq.MaSV\nWHERE kq.MaMH = 'CSDL'\nGROUP BY sv.MaLop, l.TenLop\nHAVING AVG(kq.DiemThi) > 7.0;",
                            "explanation": "WHERE lọc môn CSDL trước, sau đó GROUP BY theo mã lớp, cuối cùng HAVING lọc các lớp có ĐTB > 7.0."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Phát hiện gian lận tài chính ngân hàng", "details": "Tìm các tài khoản có tổng số tiền rút vượt quá 500 triệu trong cùng một ngày: GROUP BY SoTK, NgayGD HAVING SUM(SoTienRut) > 500000000." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Viết: WHERE COUNT(kq.MaMH) > 5 trong câu truy vấn.",
                            "consequence": "Báo lỗi cú pháp 'An aggregate may not appear in the WHERE clause'.",
                            "howToFix": "Chuyển điều kiện chứa hàm tổng hợp sang mệnh đề HAVING sau GROUP BY."
                        }
                    ],
                    "summary": [
                        "GROUP BY gom nhóm bản ghi; SELECT chỉ chứa cột trong GROUP BY hoặc hàm tổng hợp.",
                        "WHERE lọc trước gom nhóm, HAVING lọc sau gom nhóm.",
                        "EXISTS kiểm tra tồn tại nhanh và an toàn với giá trị NULL hơn NOT IN."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Mệnh đề nào sau đây ĐƯỢC PHÉP chứa hàm tổng hợp như SUM, COUNT, AVG?",
                            "options": ["WHERE", "FROM", "HAVING", "ON trong INNER JOIN"],
                            "answer": "HAVING",
                            "explanation": "HAVING được thiết kế chuyên biệt để lọc dữ liệu ở mức nhóm dựa trên kết quả của các hàm tổng hợp."
                        }
                    ]
                },
                {
                    "id": "bai-10-3",
                    "chapterId": "chuong-10",
                    "title": "Bài 3: Phép Toán Tập Hợp (UNION) & Khung Nhìn (VIEW)",
                    "order": 3,
                    "source": {
                        "pdf": "BaiGiang10.pdf",
                        "chapter": "Chương 10: Truy vấn dữ liệu",
                        "slides": "Slide 46 - 58"
                    },
                    "objectives": [
                        "Nắm vững các phép toán tập hợp trong SQL: UNION, UNION ALL, INTERSECT, EXCEPT.",
                        "Phân biệt rõ ràng giữa UNION (khử dòng trùng) và UNION ALL (giữ nguyên, tốc độ nhanh hơn).",
                        "Hiểu bản chất của Khung nhìn (VIEW): Bảng ảo không tốn dung lượng đĩa, cơ chế lưu trữ câu truy vấn.",
                        "Tạo, sửa đổi, xóa VIEW và nhận diện các giới hạn khi cập nhật dữ liệu qua VIEW."
                    ],
                    "prerequisites": [
                        "Thành thạo câu lệnh SELECT ở Bài 1 và Bài 2.",
                        "Khái niệm khả hợp trong đại số quan hệ."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Các phép toán tập hợp trong SQL",
                            "content": "Dùng để kết hợp kết quả từ hai hay nhiều câu lệnh SELECT độc lập:",
                            "subsections": [
                                {
                                    "title": "UNION vs UNION ALL",
                                    "body": "UNION gộp kết quả của 2 truy vấn và tự động thực hiện thao tác SORT để loại bỏ tất cả các dòng trùng lặp. UNION ALL gộp toàn bộ kết quả mà không khử trùng lặp. Khuyến nghị: Nếu bạn chắc chắn dữ liệu 2 bên không trùng hoặc chấp nhận trùng, luôn dùng UNION ALL để đạt hiệu năng tối đa."
                                },
                                {
                                    "title": "Điều kiện thực hiện",
                                    "body": "Các câu lệnh SELECT tham gia phép tập hợp phải có cùng số lượng cột và các cột tương ứng phải có kiểu dữ liệu tương thích."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Khung nhìn (VIEW) trong SQL",
                            "content": "Khung nhìn là một bảng ảo (Virtual Table) dựa trên tập kết quả của một câu lệnh SQL:",
                            "subsections": [
                                {
                                    "title": "Lợi ích cốt lõi của VIEW",
                                    "body": "1) Bảo mật dữ liệu: Ẩn đi các cột nhạy cảm (như Mật khẩu, Lương); 2) Đơn giản hóa truy vấn phức tạp: Đóng gói các câu lệnh JOIN 5-6 bảng thành một view đơn giản cho lập trình viên FE gọi; 3) Tính độc lập logic: Che chắn ứng dụng khi lược đồ bảng thay đổi."
                                },
                                {
                                    "title": "Cú pháp và Giới hạn cập nhật",
                                    "body": "CREATE VIEW vw_SinhVienXuatSac AS\nSELECT MaSV, HoTen, MaLop FROM SinhVien WHERE HocBong >= 1500000;\nGiới hạn: Một VIEW chỉ có thể cập nhật (INSERT/UPDATE/DELETE) được nếu nó tham chiếu đến DUY NHẤT một bảng cơ sở và không chứa GROUP BY, DISTINCT, hàm tổng hợp."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Khung nhìn (VIEW)", "definition": "Bảng ảo định nghĩa bằng một câu truy vấn SELECT, không lưu trữ dữ liệu thực trên đĩa (trừ Indexed View).", "note": "CREATE VIEW." },
                        { "term": "UNION ALL", "definition": "Phép toán hợp hai tập kết quả mà không cần sắp xếp khử dòng trùng, tốc độ tối ưu.", "note": "Nhanh hơn UNION." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Cú pháp tạo View an toàn",
                            "formula": "CREATE OR ALTER VIEW [Ten_View] AS SELECT ... [WITH CHECK OPTION]",
                            "explanation": "WITH CHECK OPTION bảo đảm mọi thao tác INSERT/UPDATE qua View đều phải thỏa mãn điều kiện WHERE của View."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tạo View báo cáo kết quả thi của sinh viên",
                            "problem": "Tạo view vw_BangDiem gồm: MaSV, HoTen, TenMH, DiemThi, LanThi.",
                            "solution": "CREATE VIEW vw_BangDiem AS\nSELECT sv.MaSV, sv.HoTen, mh.TenMH, kq.DiemThi, kq.LanThi\nFROM SinhVien sv\nJOIN KetQua kq ON sv.MaSV = kq.MaSV\nJOIN MonHoc mh ON kq.MaMH = mh.MaMH;",
                            "explanation": "Giờ đây chỉ cần gõ 'SELECT * FROM vw_BangDiem WHERE DiemThi >= 8.0' là có báo cáo ngay lập tức."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Phân quyền giao diện Bác sĩ và Thu ngân", "details": "Bác sĩ xem View chứa Bệnh án và Triệu chứng; Thu ngân xem View chứa Mã hóa đơn và Số tiền, không nhìn thấy bệnh lý cá nhân của bệnh nhân." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Lạm dụng UNION thay vì UNION ALL cho các bảng lớn.",
                            "consequence": "Hệ thống bị nghẽn CPU và bộ nhớ đệm vì phải thực hiện thuật toán Sort khử trùng trên hàng triệu bản ghi.",
                            "howToFix": "Luôn dùng UNION ALL trừ khi nghiệp vụ bắt buộc phải loại bỏ dòng trùng lặp."
                        }
                    ],
                    "summary": [
                        "UNION ALL nối bảng nhanh hơn UNION vì không cần sắp xếp lọc trùng.",
                        "VIEW là bảng ảo lưu câu lệnh truy vấn, giúp bảo mật và che giấu độ phức tạp.",
                        "Chỉ các VIEW đơn giản tham chiếu 1 bảng mới có thể cập nhật trực tiếp."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Sự khác biệt chính giữa UNION và UNION ALL là gì?",
                            "options": [
                                "UNION chỉ nối 2 bảng, UNION ALL nối nhiều bảng",
                                "UNION tự động loại bỏ các dòng trùng lặp, UNION ALL giữ nguyên toàn bộ các dòng",
                                "UNION ALL bắt buộc hai câu truy vấn phải cùng kiểu dữ liệu, UNION thì không",
                                "UNION chạy nhanh hơn UNION ALL"
                            ],
                            "answer": "UNION tự động loại bỏ các dòng trùng lặp, UNION ALL giữ nguyên toàn bộ các dòng",
                            "explanation": "UNION thực hiện phép hợp tập hợp thuần túy (khử trùng lặp), trong khi UNION ALL ghép cơ học cả hai kết quả nên có tốc độ thực thi nhanh hơn nhiều."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch10",
                "chapterId": "chuong-10",
                "title": "Dự án tổng hợp Chương 10: Xây dựng hệ thống báo cáo KPI & Bảng xếp hạng học vụ",
                "scenario": "Phòng Đào tạo yêu cầu các báo cáo học vụ: 1) Top 3 sinh viên có điểm trung bình cao nhất trường; 2) Thống kê số lượng sinh viên theo từng khoa; 3) Danh sách sinh viên chưa từng thi trượt môn nào (DiemThi >= 5.0).",
                "database": "qlsv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Báo cáo Điểm trung bình và Xếp loại sinh viên",
                        "instruction": "Viết câu truy vấn SELECT JOIN nhiều bảng, tính ĐTB làm tròn 2 chữ số thập phân.",
                        "solution": "SELECT sv.MaSV, sv.HoTen, ROUND(AVG(kq.DiemThi), 2) AS DTB\nFROM SinhVien sv\nJOIN KetQua kq ON sv.MaSV = kq.MaSV\nGROUP BY sv.MaSV, sv.HoTen\nORDER BY DTB DESC\nLIMIT 3;",
                        "explanation": "Sử dụng GROUP BY tính điểm trung bình và ORDER BY DESC LIMIT 3 để lấy top 3."
                    },
                    {
                        "id": "t2",
                        "title": "Đóng gói báo cáo vào View",
                        "instruction": "Tạo view vw_ThongKeKhoa đếm số lượng sinh viên của từng khoa.",
                        "solution": "CREATE VIEW vw_ThongKeKhoa AS\nSELECT k.MaKhoa, k.TenKhoa, COUNT(sv.MaSV) AS TongSoSinhVien\nFROM Khoa k\nLEFT JOIN Lop l ON k.MaKhoa = l.MaKhoa\nLEFT JOIN SinhVien sv ON l.MaLop = sv.MaLop\nGROUP BY k.MaKhoa, k.TenKhoa;",
                        "explanation": "Dùng LEFT JOIN để bảo đảm khoa chưa có sinh viên nào vẫn hiển thị số lượng 0."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch10",
                "chapterId": "chuong-10",
                "title": "Kiểm tra kiến thức Chương 10: Truy vấn nâng cao & Views",
                "description": "Câu hỏi đánh giá thứ tự thực thi SQL, các loại JOIN, GROUP BY/HAVING và VIEW.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q10-1",
                        "type": "single_choice",
                        "question": "Trong câu lệnh SELECT đầy đủ, mệnh đề nào được Database Engine thực thi đầu tiên?",
                        "options": ["SELECT", "WHERE", "FROM", "ORDER BY"],
                        "correctAnswer": "FROM",
                        "explanation": "Mệnh đề FROM được thực thi đầu tiên để xác định nguồn bảng dữ liệu và thực hiện các phép kết nối."
                    },
                    {
                        "id": "q10-2",
                        "type": "single_choice",
                        "question": "Dữ liệu thực tế của một Standard View (Khung nhìn chuẩn) được lưu trữ ở đâu?",
                        "options": [
                            "Lưu trên tệp riêng biệt .vw trên ổ cứng",
                            "Lưu trong bộ nhớ cache vĩnh viễn",
                            "Không lưu trữ dữ liệu thực trên đĩa, chỉ lưu câu lệnh truy vấn định nghĩa trong từ điển hệ thống",
                            "Tự động nhân đôi dữ liệu của bảng gốc"
                        ],
                        "correctAnswer": "Không lưu trữ dữ liệu thực trên đĩa, chỉ lưu câu lệnh truy vấn định nghĩa trong từ điển hệ thống",
                        "explanation": "Standard View là bảng ảo, chỉ lưu định nghĩa truy vấn; mỗi khi gọi view, DBMS sẽ thực thi câu truy vấn nền."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 11
        # =========================================================
        {
            "id": "chuong-11",
            "chapterNumber": 11,
            "title": "Chương 11: Lập Trình Thủ Tục T-SQL & Kỹ Thuật Con Trỏ (Cursor)",
            "shortTitle": "Lập Trình T-SQL & Cursors",
            "pdfFilename": "BaiGiang11.pdf",
            "totalPages": 43,
            "badge": "Lập trình khối lệnh trên CSDL",
            "description": "Nghiên cứu phần mở rộng thủ tục Transact-SQL (T-SQL): Biến, Khối lệnh BEGIN...END, Cấu trúc rẽ nhánh IF...ELSE, Vòng lặp WHILE, Biểu thức CASE và Kỹ thuật duyệt từng dòng với Con trỏ (Cursor).",
            "lessons": [
                {
                    "id": "bai-11-1",
                    "chapterId": "chuong-11",
                    "title": "Bài 1: Cấu Trúc Điều Khiển & Biến Trong T-SQL",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang11.pdf",
                        "chapter": "Chương 11: Lập trình T-SQL",
                        "slides": "Slide 2 - 25"
                    },
                    "objectives": [
                        "Khai báo và gán giá trị cho biến cục bộ bằng lệnh DECLARE, SET và SELECT.",
                        "Sử dụng khối lệnh BEGIN...END để nhóm các phát biểu T-SQL.",
                        "Làm chủ cấu trúc rẽ nhánh IF...ELSE và biểu thức CASE...WHEN trong truy vấn.",
                        "Viết vòng lặp WHILE kèm lệnh BREAK và CONTINUE để giải quyết các bài toán lặp."
                    ],
                    "prerequisites": [
                        "Kiến thức SQL cơ bản (Chương 9, 10).",
                        "Tư duy lập trình cơ bản (biến, rẽ nhánh, vòng lặp)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khai báo biến và Gán giá trị",
                            "content": "T-SQL bổ sung khả năng lập trình thủ tục mạnh mẽ cho SQL chuẩn:",
                            "subsections": [
                                {
                                    "title": "Biến cục bộ (Local Variables)",
                                    "body": "Tên biến luôn bắt đầu bằng ký tự @ (ví dụ: @TongTien, @MaSV). Khai báo: DECLARE @MaSV VARCHAR(10), @Diem FLOAT;\nGán giá trị: Có thể dùng lệnh SET @Diem = 8.5 hoặc dùng lệnh SELECT @Diem = MAX(DiemThi) FROM KetQua."
                                },
                                {
                                    "title": "Sự khác biệt giữa SET và SELECT gán biến",
                                    "body": "SET chỉ gán được 1 biến từ biểu thức đơn. SELECT có thể gán đồng thời nhiều biến và gán dữ liệu trực tiếp từ các cột của bảng dữ liệu."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Cấu trúc rẽ nhánh và Vòng lặp",
                            "content": "Điều khiển luồng thực thi chương trình trong Database Engine:",
                            "subsections": [
                                {
                                    "title": "Cấu trúc IF ... ELSE",
                                    "body": "IF (Biểu thức điều kiện)\nBEGIN\n  -- Các câu lệnh khi ĐÚNG\nEND\nELSE\nBEGIN\n  -- Các câu lệnh khi SAI\nEND"
                                },
                                {
                                    "title": "Vòng lặp WHILE",
                                    "body": "WHILE (Điều kiện lặp)\nBEGIN\n  -- Thực hiện công việc\n  IF (Thỏa mãn thoát) BREAK;\nEND"
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Transact-SQL (T-SQL)", "definition": "Phần mở rộng độc quyền của Microsoft cho SQL, bổ sung biến, điều khiển luồng và xử lý lỗi.", "note": "Chạy trên SQL Server." },
                        { "term": "Biến cục bộ", "definition": "Vùng nhớ tạm thời bắt đầu bằng ký tự @, chỉ tồn tại trong phạm vi batch hiện tại.", "note": "DECLARE @var Type." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Cú pháp CASE WHEN trong câu lệnh SELECT",
                            "formula": "CASE WHEN DieuKien THEN KetQua1 ELSE KetQua2 END",
                            "explanation": "Chuyển đổi dữ liệu linh hoạt ngay trong câu truy vấn hiển thị (ví dụ: phân loại học lực Xuất sắc, Giỏi, Khá, Yếu)."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tính tổng từ 1 đến 1000 bằng vòng lặp WHILE (Slide 42)",
                            "problem": "Viết đoạn code T-SQL tính tổng các số từ 1 đến 1000 và in kết quả ra màn hình.",
                            "solution": "DECLARE @i INT = 1, @tong BIGINT = 0;\nWHILE (@i <= 1000)\nBEGIN\n  SET @tong = @tong + @i;\n  SET @i = @i + 1;\nEND;\nPRINT 'Tổng là: ' + CAST(@tong AS VARCHAR(20));",
                            "explanation": "Vòng lặp chạy 1000 lần tích lũy giá trị vào biến @tong."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Quy đổi phân loại khách hàng VIP tự động", "details": "Sử dụng CASE WHEN TongChiTieu > 50000000 THEN 'Kim Cương' WHEN TongChiTieu > 20000000 THEN 'Vàng' ELSE 'Bạc' END trong báo cáo CRM." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Quên cặp từ khóa BEGIN...END khi khối lệnh sau IF hoặc WHILE có từ 2 câu lệnh trở lên.",
                            "consequence": "Chỉ có đúng câu lệnh đầu tiên thuộc về khối IF/WHILE, các lệnh sau luôn bị thực thi ngoài ý muốn.",
                            "howToFix": "Luôn có thói quen viết sẵn BEGIN...END sau IF và WHILE."
                        }
                    ],
                    "summary": [
                        "Biến bắt đầu bằng dấu @, khai báo bằng DECLARE, gán bằng SET hoặc SELECT.",
                        "Khối lệnh bao bọc trong BEGIN...END.",
                        "Hỗ trợ IF...ELSE, WHILE, BREAK, CONTINUE và biểu thức CASE."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Trong T-SQL, để in một thông báo chuỗi văn bản ra cửa sổ Messages, ta dùng lệnh nào?",
                            "options": ["ECHO", "PRINT", "OUTPUT", "SYSTEM.OUT"],
                            "answer": "PRINT",
                            "explanation": "Lệnh PRINT dùng để xuất chuỗi thông báo ra tab Messages trong SQL Server Management Studio."
                        }
                    ]
                },
                {
                    "id": "bai-11-2",
                    "chapterId": "chuong-11",
                    "title": "Bài 2: Kỹ Thuật Con Trỏ (Cursors) Trong T-SQL",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang11.pdf",
                        "chapter": "Chương 11: Lập trình T-SQL",
                        "slides": "Slide 26 - 43"
                    },
                    "objectives": [
                        "Hiểu bản chất xử lý theo dòng (Row-by-Row / RBAR) của Con trỏ so với xử lý theo tập hợp (Set-based).",
                        "Nắm vững trọn vẹn Vòng đời 5 bước của Con trỏ: DECLARE CURSOR -> OPEN -> FETCH NEXT -> CLOSE -> DEALLOCATE.",
                        "Sử dụng biến hệ thống @@FETCH_STATUS để kiểm soát điều kiện dừng duyệt dòng.",
                        "Hiểu rõ nhược điểm về hiệu năng của Cursor và cách thay thế bằng câu lệnh Set-based."
                    ],
                    "prerequisites": [
                        "Cấu trúc vòng lặp WHILE (Bài 1 Chương 11).",
                        "Câu lệnh truy vấn SELECT."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm và Vòng đời 5 bước của Cursor",
                            "content": "Thông thường SQL thao tác trên cả một tập hợp dòng. Con trỏ (Cursor) cho phép lập trình viên duyệt qua từng dòng một cách tuần tự:",
                            "subsections": [
                                {
                                    "title": "5 Bước vận hành chuẩn",
                                    "body": "1. DECLARE: Khai báo con trỏ gắn liền với một câu lệnh SELECT;\n2. OPEN: Mở con trỏ và nạp dữ liệu vào bộ nhớ;\n3. FETCH NEXT: Đọc dữ liệu của dòng hiện tại vào các biến và di chuyển con trỏ sang dòng tiếp theo;\n4. CLOSE: Đóng con trỏ, giải phóng khóa dữ liệu;\n5. DEALLOCATE: Xóa bỏ định nghĩa con trỏ, giải phóng hoàn toàn bộ nhớ RAM."
                                },
                                {
                                    "title": "Biến hệ thống @@FETCH_STATUS",
                                    "body": "@@FETCH_STATUS = 0 nghĩa là lệnh FETCH thành công và có dữ liệu; @@FETCH_STATUS = -1 nghĩa là con trỏ đã duyệt hết các dòng (cuối tập dữ liệu)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Cân nhắc hiệu năng: Cursor vs Set-based",
                            "content": "Cursor tiêu tốn rất nhiều tài nguyên CPU và bộ nhớ:",
                            "subsections": [
                                {
                                    "title": "Khi nào nên và không nên dùng",
                                    "body": "KHÔNG NÊN: Dùng cursor để tính tổng hoặc cập nhật đơn giản (chậm hơn câu lệnh UPDATE hàng trăm lần). NÊN DÙNG: Khi cần gọi một Stored Procedure bên ngoài hoặc gửi email thông báo cho từng người dùng một cách tuần tự."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Con trỏ (Cursor)", "definition": "Cơ chế duyệt từng dòng tuần tự trong tập kết quả của câu truy vấn SELECT.", "note": "RBAR - Row By Agonizing Row." },
                        { "term": "@@FETCH_STATUS", "definition": "Biến toàn cục trả về trạng thái của lệnh FETCH cuối cùng (0 là thành công).", "note": "Điều kiện của WHILE." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Mẫu lập trình Cursor chuẩn",
                            "formula": "OPEN cur; FETCH NEXT FROM cur INTO @vars; WHILE @@FETCH_STATUS = 0 BEGIN ... FETCH NEXT ... END; CLOSE cur; DEALLOCATE cur;",
                            "explanation": "Khuôn mẫu bắt buộc phải nhớ khi làm việc với con trỏ."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Duyệt danh sách sinh viên bằng Cursor",
                            "problem": "Viết đoạn mã T-SQL duyệt qua từng sinh viên và in ra: 'Xin chào [HoTen]'.",
                            "solution": "DECLARE @Ten NVARCHAR(100);\nDECLARE sv_cursor CURSOR FOR SELECT HoTen FROM SinhVien;\nOPEN sv_cursor;\nFETCH NEXT FROM sv_cursor INTO @Ten;\nWHILE @@FETCH_STATUS = 0\nBEGIN\n  PRINT N'Xin chào: ' + @Ten;\n  FETCH NEXT FROM sv_cursor INTO @Ten;\nEND;\nCLOSE sv_cursor;\nDEALLOCATE sv_cursor;",
                            "explanation": "Đoạn mã tuân thủ đầy đủ 5 bước của vòng đời con trỏ."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Gửi thông báo sao kê tài khoản ngân hàng định kỳ", "details": "Dùng con trỏ duyệt danh sách khách hàng để tạo tệp PDF sao kê và kích hoạt dịch vụ gửi email cho từng người." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Quên lệnh FETCH NEXT ở cuối thân vòng lặp WHILE.",
                            "consequence": "Con trỏ bị kẹt tại dòng đầu tiên và chương trình rơi vào vòng lặp vô tận (Infinite Loop) làm treo CSDL.",
                            "howToFix": "Luôn nhớ viết lệnh FETCH NEXT thứ hai ở ngay trước từ khóa END của vòng lặp."
                        }
                    ],
                    "summary": [
                        "Cursor xử lý dữ liệu theo từng dòng tuần tự.",
                        "Quy trình 5 bước: DECLARE -> OPEN -> FETCH -> CLOSE -> DEALLOCATE.",
                        "@@FETCH_STATUS = 0 là điều kiện tiếp tục vòng lặp."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Bước nào sau đây dùng để giải phóng hoàn toàn vùng nhớ đã cấp phát cho con trỏ trong SQL Server?",
                            "options": ["CLOSE", "DROP CURSOR", "DEALLOCATE", "CLEAR"],
                            "answer": "DEALLOCATE",
                            "explanation": "CLOSE chỉ đóng con trỏ nhưng cấu trúc vẫn còn trong bộ nhớ. Lệnh DEALLOCATE mới giải phóng triệt để định nghĩa và tài nguyên của con trỏ."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch11",
                "chapterId": "chuong-11",
                "title": "Dự án tổng hợp Chương 11: Thuật toán xếp loại học lực và cấp học bổng bằng T-SQL",
                "scenario": "Viết script T-SQL duyệt danh sách sinh viên, tính điểm trung bình của từng sinh viên. Nếu ĐTB >= 9.0 và không có môn nào dưới 7.0 thì gán học bổng 2.000.000đ; Nếu ĐTB >= 8.0 thì gán 1.200.000đ; ngược lại gán 0.",
                "database": "qlsv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Viết biểu thức CASE WHEN cập nhật học bổng theo Set-based",
                        "instruction": "Tối ưu hóa bài toán bằng 1 câu lệnh UPDATE duy nhất kết hợp subquery.",
                        "solution": "UPDATE SinhVien\nSET HocBong = CASE \n  WHEN (SELECT AVG(DiemThi) FROM KetQua WHERE MaSV = SinhVien.MaSV) >= 9.0 THEN 2000000\n  WHEN (SELECT AVG(DiemThi) FROM KetQua WHERE MaSV = SinhVien.MaSV) >= 8.0 THEN 1200000\n  ELSE 0\nEND;",
                        "explanation": "Cách tiếp cận Set-based chạy tức thì trên toàn bộ bảng mà không cần dùng Cursor."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch11",
                "chapterId": "chuong-11",
                "title": "Kiểm tra kiến thức Chương 11: Lập trình T-SQL & Cursors",
                "description": "Câu hỏi đánh giá cú pháp biến, cấu trúc WHILE, @@FETCH_STATUS và vòng đời con trỏ.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q11-1",
                        "type": "single_choice",
                        "question": "Biến hệ thống @@FETCH_STATUS trả về giá trị bao nhiêu khi con trỏ đọc dữ liệu thành công?",
                        "options": ["1", "0", "-1", "TRUE"],
                        "correctAnswer": "0",
                        "explanation": "@@FETCH_STATUS = 0 biểu thị lệnh FETCH thành công."
                    },
                    {
                        "id": "q11-2",
                        "type": "single_choice",
                        "question": "Khi nào thì phương pháp tiếp cận theo tập hợp (Set-based) được ưu tiên hơn so với con trỏ (Cursor)?",
                        "options": [
                            "Chỉ khi bảng có dưới 10 dòng",
                            "Hầu như luôn luôn được ưu tiên vì Set-based tận dụng tối đa bộ tối ưu hóa truy vấn và xử lý song song của DBMS",
                            "Chỉ khi cần gửi email",
                            "Hai phương pháp tốc độ như nhau"
                        ],
                        "correctAnswer": "Hầu như luôn luôn được ưu tiên vì Set-based tận dụng tối đa bộ tối ưu hóa truy vấn và xử lý song song của DBMS",
                        "explanation": "Set-based là triết lý cốt lõi của RDBMS, nhanh hơn duyệt Cursor từ hàng chục đến hàng nghìn lần."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 12
        # =========================================================
        {
            "id": "chuong-12",
            "chapterNumber": 12,
            "title": "Chương 12: Thủ Tục Lưu Trữ (Stored Procedures) & Hàm Tự Định Nghĩa (UDF)",
            "shortTitle": "Thủ Tục Lưu Trữ & Hàm",
            "pdfFilename": "BaiGiang12.pdf",
            "totalPages": 26,
            "badge": "Mô đun hóa & Logic nghiệp vụ",
            "description": "Nghiên cứu Stored Procedures (Khái niệm, Tham số IN/OUT, Kế hoạch thực thi biên dịch sẵn, Lợi ích an toàn mạng) và User-Defined Functions (Hàm vô hướng Scalar và Hàm trả về bảng Table-Valued Functions).",
            "lessons": [
                {
                    "id": "bai-12-1",
                    "chapterId": "chuong-12",
                    "title": "Bài 1: Thủ Tục Lưu Trữ (Stored Procedures) Trong SQL Server",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang12.pdf",
                        "chapter": "Chương 12: Procedure - Function",
                        "slides": "Slide 2 - 10"
                    },
                    "objectives": [
                        "Hiểu bản chất và cơ chế tiền biên dịch (Precompiled Execution Plan) của Stored Procedure.",
                        "Chỉ ra 4 ưu điểm vượt trội: Tối ưu hiệu năng, Giảm lưu lượng mạng, Tái sử dụng mã và Tăng cường bảo mật chống SQL Injection.",
                        "Viết thành thạo CREATE PROCEDURE với tham số đầu vào và tham số đầu ra (OUTPUT).",
                        "Gọi thực thi thủ tục bằng lệnh EXECUTE / EXEC và xử lý mã trả về RETURN."
                    ],
                    "prerequisites": [
                        "Lập trình T-SQL cơ bản (Chương 11).",
                        "Các câu lệnh DDL và DML (Chương 9)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm và Ưu thế của Stored Procedure",
                            "content": "Stored Procedure là một tập hợp các câu lệnh T-SQL được biên dịch sẵn và lưu trữ trực tiếp bên trong CSDL:",
                            "subsections": [
                                {
                                    "title": "Cơ chế biên dịch sẵn",
                                    "body": "Khi thủ tục được gọi lần đầu tiên, SQL Server sẽ tối ưu và lưu Kế hoạch thực thi (Execution Plan) vào bộ nhớ đệm Plan Cache. Các lần gọi tiếp theo sẽ tái sử dụng ngay kế hoạch này mà không cần phân tích cú pháp lại, giúp tăng tốc độ vượt trội."
                                },
                                {
                                    "title": "Giảm tải băng thông mạng & Chống SQL Injection",
                                    "body": "Thay vì gửi cả câu truy vấn SQL dài hàng trăm dòng qua mạng, ứng dụng chỉ cần gửi lệnh ngắn 'EXEC sp_GetStudents'. Ngoài ra, Stored Procedure tách biệt hoàn toàn tham số với mã lệnh nên ngăn chặn triệt để tấn công SQL Injection."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Cú pháp và Tham số OUTPUT",
                            "content": "Thủ tục hỗ trợ truyền dữ liệu linh hoạt theo cả hai chiều:",
                            "subsections": [
                                {
                                    "title": "Cú pháp tạo thủ tục",
                                    "body": "CREATE PROC [dbo].[sp_ThemSinhVien]\n  @MaSV VARCHAR(10),\n  @HoTen NVARCHAR(100),\n  @MaLop VARCHAR(10)\nAS\nBEGIN\n  SET NOCOUNT ON;\n  INSERT INTO SinhVien(MaSV, HoTen, MaLop) VALUES (@MaSV, @HoTen, @MaLop);\nEND;"
                                },
                                {
                                    "title": "Tham số đầu ra OUTPUT",
                                    "body": "Từ khóa OUTPUT cho phép thủ tục trả dữ liệu ngược lại cho chương trình gọi (ví dụ: trả về số lượng sinh viên vừa thêm hoặc tổng số tiền)."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Stored Procedure", "definition": "Khối mã T-SQL được biên dịch sẵn và lưu trữ trong CSDL, thực thi bằng lệnh EXEC.", "note": "CREATE PROCEDURE." },
                        { "term": "SET NOCOUNT ON", "definition": "Lệnh ngăn SQL Server gửi thông báo 'x rows affected' về client, giúp giảm tắc nghẽn mạng.", "note": "Khuyến nghị chuẩn." },
                        { "term": "OUTPUT Parameter", "definition": "Tham số cho phép truyền giá trị từ bên trong thủ tục ra ngoài phạm vi gọi.", "note": "@param Type OUTPUT." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Thực thi thủ tục có tham số OUTPUT",
                            "formula": "EXEC sp_Name @in_val, @out_var OUTPUT",
                            "explanation": "Bắt buộc phải có từ khóa OUTPUT ở cả phần định nghĩa thủ tục VÀ lúc gọi EXEC."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Thủ tục tính tổng số sinh viên của một lớp có tham số OUTPUT",
                            "problem": "Viết Stored Procedure nhận vào Mã lớp và trả về tổng số lượng sinh viên trong lớp đó.",
                            "solution": "CREATE PROC sp_DemSinhVienLop\n  @MaLop VARCHAR(10),\n  @TongSo INT OUTPUT\nAS\nBEGIN\n  SET NOCOUNT ON;\n  SELECT @TongSo = COUNT(*) FROM SinhVien WHERE MaLop = @MaLop;\nEND;\n\n-- Cách gọi:\nDECLARE @SoLuong INT;\nEXEC sp_DemSinhVienLop 'CNTT01', @SoLuong OUTPUT;\nPRINT N'Sĩ số là: ' + CAST(@SoLuong AS VARCHAR(10));",
                            "explanation": "Biến @SoLuong hứng giá trị trả về từ tham số OUTPUT của thủ tục."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Giao dịch thanh toán mua hàng an toàn", "details": "Toàn bộ chu trình kiểm tra số dư, trừ tiền, trừ tồn kho và ghi nhật ký được gói trọn vẹn trong một Stored Procedure `sp_CheckoutCart` bảo đảm tính nguyên vẹn dữ liệu." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Quên ghi từ khóa OUTPUT khi gọi lệnh EXEC.",
                            "consequence": "Biến ngoài nhận giá trị NULL dù trong thủ tục đã tính toán đúng.",
                            "howToFix": "Luôn kèm từ khóa OUTPUT ở cả lời gọi hàm: `EXEC proc_name @var OUTPUT`."
                        }
                    ],
                    "summary": [
                        "Stored Procedure được biên dịch sẵn, tăng tốc độ và bảo mật chống SQL Injection.",
                        "Dùng SET NOCOUNT ON để tối ưu băng thông mạng.",
                        "Hỗ trợ tham số đầu vào IN và tham số đầu ra OUTPUT."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Mục đích chính của câu lệnh 'SET NOCOUNT ON;' đặt ở đầu Stored Procedure là gì?",
                            "options": [
                                "Tắt tính năng đếm số lượng dòng trong câu lệnh SELECT",
                                "Ngăn máy chủ gửi các thông báo 'x dòng bị ảnh hưởng' về client, giúp giảm tải lưu lượng mạng",
                                "Không cho phép sử dụng vòng lặp trong thủ tục",
                                "Bảo vệ thủ tục không bị chỉnh sửa"
                            ],
                            "answer": "Ngăn máy chủ gửi các thông báo 'x dòng bị ảnh hưởng' về client, giúp giảm tải lưu lượng mạng",
                            "explanation": "SET NOCOUNT ON ngăn việc gửi các gói tin thông báo số dòng bị ảnh hưởng về ứng dụng sau mỗi phát biểu DML, giảm đáng kể độ trễ mạng."
                        }
                    ]
                },
                {
                    "id": "bai-12-2",
                    "chapterId": "chuong-12",
                    "title": "Bài 2: Hàm Do Người Dùng Định Nghĩa (User-Defined Functions - UDF)",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang12.pdf",
                        "chapter": "Chương 12: Procedure - Function",
                        "slides": "Slide 11 - 26"
                    },
                    "objectives": [
                        "Nắm vững các nhóm hàm hệ thống: Hàm chuỗi, Hàm ngày tháng, Hàm toán học, Hàm tập hợp.",
                        "Phân biệt rõ ràng giữa Hàm vô hướng (Scalar Function) và Hàm trả về bảng (Table-Valued Function).",
                        "So sánh toàn diện sự khác biệt giữa Stored Procedure và Function (Slide 7, 11).",
                        "Viết và nhúng thành thạo Function vào các câu lệnh SELECT và WHERE."
                    ],
                    "prerequisites": [
                        "Stored Procedures ở Bài 1.",
                        "Các kiểu dữ liệu và bảng trong SQL."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm và Phân loại Function",
                            "content": "Khác với Stored Procedure, Function được thiết kế chuyên biệt để tính toán và trả về giá trị:",
                            "subsections": [
                                {
                                    "title": "Hàm vô hướng (Scalar Functions)",
                                    "body": "Trả về đúng MỘT giá trị đơn lẻ (ví dụ: INT, VARCHAR, DECIMAL). Cú pháp: CREATE FUNCTION fn_TenHam(@thamSo Kieu) RETURNS KieuTraVe AS BEGIN ... RETURN @GiaTri; END. Có thể dùng trực tiếp trong biểu thức SELECT hoặc WHERE."
                                },
                                {
                                    "title": "Hàm trả về bảng (Table-Valued Functions - TVF)",
                                    "body": "Trả về một bảng dữ liệu hoàn chỉnh. Có thể sử dụng hàm này trong mệnh đề FROM giống như một bảng thực sự (ví dụ: SELECT * FROM fn_DSSinhVien('CNTT01'))."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Bảng so sánh Stored Procedure vs Function",
                            "content": "Sự khác biệt cốt lõi giữa hai đối tượng lập trình:",
                            "subsections": [
                                {
                                    "title": "Các tiêu chí phân biệt quan trọng",
                                    "body": "1) Giá trị trả về: Function BẮT BUỘC phải trả về giá trị (vô hướng hoặc bảng); Procedure không bắt buộc trả về;\n2) Lệnh gọi: Function dùng trực tiếp trong SELECT/WHERE/HAVING; Procedure phải gọi bằng lệnh riêng biệt EXEC;\n3) Thay đổi trạng thái CSDL: Function TUYỆT ĐỐI KHÔNG ĐƯỢC thay đổi trạng thái CSDL (không được INSERT/UPDATE/DELETE bảng cơ sở); Procedure được phép toàn quyền thay đổi dữ liệu."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Scalar Function", "definition": "Hàm người dùng định nghĩa trả về một giá trị vô hướng đơn nhất.", "note": "RETURNS DataType." },
                        { "term": "Table-Valued Function", "definition": "Hàm trả về một bảng dữ liệu, có thể JOIN và SELECT trong mệnh đề FROM.", "note": "RETURNS TABLE." },
                        { "term": "Deterministic Function", "definition": "Hàm xác định luôn trả về cùng một kết quả với cùng một tập tham số đầu vào.", "note": "Ví dụ: SQUARE(), LEN()." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Quy tắc gọi Hàm vô hướng trong SQL Server",
                            "formula": "Bắt buộc phải có tên Schema đi kèm khi gọi hàm vô hướng: SELECT dbo.fn_Name(param)",
                            "explanation": "Nếu bỏ quên tiền tố 'dbo.' thì SQL Server sẽ báo lỗi không tìm thấy hàm."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Hàm trả về danh sách sinh viên theo lớp (Slide 23)",
                            "problem": "Tạo Table-Valued Function nhận vào Mã lớp và trả về MaSV, HoTen, NgaySinh.",
                            "solution": "CREATE FUNCTION fncDSSV(@MaLop CHAR(10))\nRETURNS TABLE\nAS\nRETURN (\n  SELECT MaSV, HoTen, NgaySinh\n  FROM SinhVien\n  WHERE MaLop = @MaLop\n);\n\n-- Lời gọi hàm:\nSELECT * FROM dbo.fncDSSV('CNTT01');",
                            "explanation": "Hàm nội tuyến Inline Table-Valued Function có hiệu năng tối ưu tương đương một View có tham số."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Hàm tính thuế thu nhập cá nhân lũy tiến", "details": "Viết hàm vô hướng `fn_TinhThueTNCN(@ThuNhap)` và nhúng trực tiếp vào câu lệnh bảng lương: `SELECT HoTen, dbo.fn_TinhThueTNCN(Luong) FROM NhanVien`." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Cố gắng viết lệnh INSERT, UPDATE hoặc DELETE bên trong thân một User-Defined Function.",
                            "consequence": "Gặp lỗi biên dịch nghiêm trọng: 'Side-effecting operators cannot be used within a function'.",
                            "howToFix": "Function là hàm thuần túy tính toán (read-only), nếu cần thay đổi dữ liệu bảng, bắt buộc phải dùng Stored Procedure."
                        }
                    ],
                    "summary": [
                        "Function bắt buộc trả về giá trị (Scalar hoặc Table).",
                        "Function có thể nhúng trực tiếp vào biểu thức SELECT và WHERE.",
                        "Function không được phép làm thay đổi trạng thái CSDL (không INSERT/UPDATE/DELETE)."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Khẳng định nào sau đây là ĐÚNG khi so sánh giữa Stored Procedure và Function?",
                            "options": [
                                "Function có thể gọi được trong mệnh đề SELECT, còn Stored Procedure thì không",
                                "Function có thể chạy các lệnh INSERT/UPDATE bảng cơ sở",
                                "Stored Procedure bắt buộc phải có giá trị trả về",
                                "Hai khái niệm hoàn toàn tương đương nhau"
                            ],
                            "answer": "Function có thể gọi được trong mệnh đề SELECT, còn Stored Procedure thì không",
                            "explanation": "Function được dùng trực tiếp trong biểu thức của SELECT/WHERE, trong khi Stored Procedure phải được kích hoạt độc lập bằng lệnh EXEC."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch12",
                "chapterId": "chuong-12",
                "title": "Dự án tổng hợp Chương 12: Đóng gói nghiệp vụ Thư viện thành Thủ tục và Hàm",
                "scenario": "Xây dựng hệ thống quản lý mượn trả: 1) Hàm `fn_KiemTraSoSachDangMuon(@MaDG)` kiểm tra độc giả đang mượn bao nhiêu cuốn; 2) Thủ tục `sp_MuonSach` kiểm tra nếu độc giả đang mượn < 5 cuốn thì cho phép mượn và tạo phiếu mượn mới.",
                "database": "qltv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Viết Hàm fn_KiemTraSoSachDangMuon",
                        "instruction": "Hàm nhận MaDG và trả về số lượng sách có TrangThai = 'Đang mượn'.",
                        "solution": "CREATE FUNCTION fn_KiemTraSoSachDangMuon(@MaDG VARCHAR(10))\nRETURNS INT\nAS\nBEGIN\n  DECLARE @sl INT;\n  SELECT @sl = COUNT(*) FROM PhieuMuon WHERE MaDG = @MaDG AND TrangThai = 'Đang mượn';\n  RETURN ISNULL(@sl, 0);\nEND;",
                        "explanation": "Hàm vô hướng trả về số nguyên."
                    },
                    {
                        "id": "t2",
                        "title": "Viết Thủ tục sp_MuonSach có kiểm tra điều kiện",
                        "instruction": "Thủ tục gọi hàm fn_KiemTraSoSachDangMuon, nếu < 5 thì thực hiện chèn bản ghi vào PhieuMuon.",
                        "solution": "CREATE PROC sp_MuonSach\n  @MaPM VARCHAR(10), @MaDG VARCHAR(10), @MaSach VARCHAR(10)\nAS\nBEGIN\n  IF (dbo.fn_KiemTraSoSachDangMuon(@MaDG) >= 5)\n  BEGIN\n    RAISERROR(N'Độc giả đã mượn tối đa 5 cuốn, không thể mượn thêm!', 16, 1);\n    RETURN;\n  END;\n  INSERT INTO PhieuMuon(MaPM, MaDG, MaSach, NgayMuon, TrangThai)\n  VALUES (@MaPM, @MaDG, @MaSach, CURRENT_DATE, 'Đang mượn');\nEND;",
                        "explanation": "Kết hợp hài hòa giữa Function kiểm tra logic và Stored Procedure ghi dữ liệu."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch12",
                "chapterId": "chuong-12",
                "title": "Kiểm tra kiến thức Chương 12: Stored Procedures & Functions",
                "description": "Câu hỏi đánh giá ưu điểm tiền biên dịch, tham số OUTPUT, phân biệt Function vs Procedure.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q12-1",
                        "type": "single_choice",
                        "question": "Khi gọi một hàm vô hướng (Scalar Function) do người dùng tự định nghĩa trong SQL Server, cú pháp nào sau đây là hợp lệ?",
                        "options": [
                            "SELECT fn_TinhDiem(8.5);",
                            "SELECT dbo.fn_TinhDiem(8.5);",
                            "EXEC fn_TinhDiem 8.5;",
                            "CALL fn_TinhDiem(8.5);"
                        ],
                        "correctAnswer": "SELECT dbo.fn_TinhDiem(8.5);",
                        "explanation": "SQL Server bắt buộc phải có tên tiền tố schema (thường là dbo.) khi gọi một Scalar Function."
                    },
                    {
                        "id": "q12-2",
                        "type": "single_choice",
                        "question": "Hành động nào sau đây BỊ CẤM bên trong thân một User-Defined Function?",
                        "options": [
                            "Khai báo biến bằng DECLARE",
                            "Sử dụng biểu thức CASE WHEN",
                            "Thực hiện lệnh UPDATE làm thay đổi dữ liệu của bảng trong cơ sở dữ liệu",
                            "Tính toán toán học bằng hàm SQRT"
                        ],
                        "correctAnswer": "Thực hiện lệnh UPDATE làm thay đổi dữ liệu của bảng trong cơ sở dữ liệu",
                        "explanation": "Function không được phép tạo ra tác dụng phụ (side-effects) làm thay đổi dữ liệu bảng cơ sở."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 13
        # =========================================================
        {
            "id": "chuong-13",
            "chapterNumber": 13,
            "title": "Chương 13: Triggers, Giao Dịch ACID & Mở Rộng CSDL Hiện Đại",
            "shortTitle": "Triggers, Giao Dịch & AI",
            "pdfFilename": "BaiGiang13.pdf",
            "totalPages": 32,
            "badge": "Ràng buộc nâng cao & Công nghệ tương lai",
            "description": "Nghiên cứu Triggers (Bảng logic ảo INSERTED và DELETED, AFTER Triggers, INSTEAD OF Triggers, DDL Triggers), Quản lý Giao dịch với 4 tính chất ACID và Khai thác Machine Learning / AI trực tiếp trong CSDL với sp_execute_external_script.",
            "lessons": [
                {
                    "id": "bai-13-1",
                    "chapterId": "chuong-13",
                    "title": "Bài 1: Bẫy Lỗi Tự Động (Triggers) & Bảng Ảo INSERTED / DELETED",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang13.pdf",
                        "chapter": "Chương 13: Triggers - Mở rộng",
                        "slides": "Slide 2 - 15"
                    },
                    "objectives": [
                        "Hiểu bản chất Trigger là một Stored Procedure đặc biệt tự động kích nổ khi xảy ra sự kiện thay đổi dữ liệu.",
                        "Nắm vững nguyên lý hoạt động của hai bảng ảo tạm thời: INSERTED và DELETED.",
                        "Phân biệt rõ ràng giữa AFTER Trigger (kích nổ sau thao tác) và INSTEAD OF Trigger (thay thế thao tác).",
                        "Cài đặt Trigger kiểm soát các ràng buộc nghiệp vụ phức tạp liên quan nhiều bảng."
                    ],
                    "prerequisites": [
                        "Ngôn ngữ DML INSERT, UPDATE, DELETE (Chương 9).",
                        "Kỹ thuật viết Stored Procedure (Chương 12)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm Trigger và Bảng ảo tạm thời",
                            "content": "Trigger là công cụ tối thượng để bảo đảm toàn vẹn dữ liệu khi các ràng buộc CHECK thông thường không thể đáp ứng:",
                            "subsections": [
                                {
                                    "title": "Cơ chế bảng INSERTED và DELETED",
                                    "body": "Khi một thao tác DML diễn ra, SQL Server tự động tạo ra hai bảng tạm trong RAM:\n- Bảng INSERTED: Lưu trữ các bản ghi MỚI được thêm vào (đối với INSERT) hoặc các giá trị MỚI sau khi sửa (đối với UPDATE);\n- Bảng DELETED: Lưu trữ các bản ghi CŨ bị xóa (đối với DELETE) hoặc các giá trị CŨ trước khi sửa (đối với UPDATE)."
                                },
                                {
                                    "title": "Lệnh UPDATE dưới góc nhìn của Trigger",
                                    "body": "Một thao tác UPDATE bản chất là xóa bản ghi cũ (đưa vào DELETED) và chèn bản ghi mới (đưa vào INSERTED) tại cùng một thời điểm."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Phân loại Trigger: AFTER vs INSTEAD OF",
                            "content": "Thời điểm kích hoạt quyết định hành vi của Trigger:",
                            "subsections": [
                                {
                                    "title": "AFTER Trigger",
                                    "body": "Kích nổ SAU KHI câu lệnh DML đã thực thi và các ràng buộc cơ bản đã kiểm tra xong. Nếu phát hiện vi phạm nghiệp vụ phức tạp, Trigger có thể phát lệnh ROLLBACK TRANSACTION để hủy bỏ toàn bộ thao tác."
                                },
                                {
                                    "title": "INSTEAD OF Trigger",
                                    "body": "Kích nổ THAY THẾ cho câu lệnh DML ban đầu. Thường dùng để cập nhật dữ liệu trên các VIEW phức tạp kết nối nhiều bảng."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Trigger", "definition": "Thủ tục đặc biệt tự động thực thi khi xảy ra sự kiện INSERT, UPDATE, DELETE hoặc DDL.", "note": "Không thể gọi trực tiếp bằng EXEC." },
                        { "term": "Bảng INSERTED", "definition": "Bảng logic tạm chứa bản sao các dòng dữ liệu mới được chèn hoặc vừa sửa đổi.", "note": "Chỉ đọc trong Trigger." },
                        { "term": "Bảng DELETED", "definition": "Bảng logic tạm chứa bản sao các dòng dữ liệu vừa bị xóa hoặc giá trị trước khi sửa.", "note": "Chỉ đọc trong Trigger." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Bảng chân trị của bảng tạm trong các sự kiện Trigger",
                            "formula": "INSERT: có INSERTED, DELETED rỗng; DELETE: có DELETED, INSERTED rỗng; UPDATE: có CẢ HAI",
                            "explanation": "Quy tắc cốt tử để viết logic kiểm tra trong Trigger."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Trigger tự động trừ số lượng tồn kho khi xuất bán sản phẩm",
                            "problem": "Khi chèn một dòng vào CTHoaDon, tự động giảm SoLuongTon của SanPham tương ứng.",
                            "solution": "CREATE TRIGGER trg_CapNhatTonKho ON CTHoaDon\nAFTER INSERT\nAS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE SanPham\n  SET SoLuongTon = SanPham.SoLuongTon - ins.SoLuong\n  FROM SanPham\n  JOIN inserted ins ON SanPham.MaSP = ins.MaSP;\nEND;",
                            "explanation": "Trigger lấy số lượng từ bảng tạm `inserted` và trừ trực tiếp vào kho hàng."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Ghi nhật ký kiểm toán (Audit Trail) tài chính", "details": "Mỗi khi có ai sửa đổi số dư tài khoản của khách hàng, Trigger tự động ghi lại ai sửa, sửa lúc mấy giờ, giá trị cũ là bao nhiêu và giá trị mới là bao nhiêu vào bảng LichSuThayDoi." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Viết Trigger với giả định câu lệnh INSERT/UPDATE chỉ tác động lên đúng 1 dòng (dùng `SELECT @var = col FROM inserted`).",
                            "consequence": "Khi người dùng chạy lệnh chèn hàng loạt (INSERT INTO ... SELECT), Trigger chỉ xử lý dòng cuối cùng và bỏ qua toàn bộ các dòng khác!",
                            "howToFix": "Luôn viết logic Trigger theo tập hợp bằng cách JOIN bảng đích với bảng tạm `inserted`/`deleted`."
                        }
                    ],
                    "summary": [
                        "Trigger kích hoạt tự động theo sự kiện DML/DDL.",
                        "Bảng tạm INSERTED giữ dữ liệu mới, DELETED giữ dữ liệu cũ.",
                        "AFTER Trigger kích hoạt sau, INSTEAD OF Trigger chạy thay thế."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Khi thực hiện câu lệnh UPDATE trên bảng có Trigger, dữ liệu trong hai bảng tạm INSERTED và DELETED sẽ như thế nào?",
                            "options": [
                                "Chỉ có bảng INSERTED có dữ liệu",
                                "Chỉ có bảng DELETED có dữ liệu",
                                "Cả hai bảng INSERTED và DELETED đều có dữ liệu (DELETED chứa giá trị cũ, INSERTED chứa giá trị mới)",
                                "Cả hai bảng đều rỗng"
                            ],
                            "answer": "Cả hai bảng INSERTED và DELETED đều có dữ liệu (DELETED chứa giá trị cũ, INSERTED chứa giá trị mới)",
                            "explanation": "Lệnh UPDATE là sự kết hợp của xóa dữ liệu cũ (lưu vào DELETED) và nạp dữ liệu mới (lưu vào INSERTED)."
                        }
                    ]
                },
                {
                    "id": "bai-13-2",
                    "chapterId": "chuong-13",
                    "title": "Bài 2: Giao Dịch (Transactions), 4 Tính Chất ACID & Tích Hợp AI",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang13.pdf",
                        "chapter": "Chương 13: Triggers - Mở rộng",
                        "slides": "Slide 16 - 32"
                    },
                    "objectives": [
                        "Nắm vững định nghĩa Giao dịch (Transaction) và 4 tính chất vàng ACID (Atomicity, Consistency, Isolation, Durability).",
                        "Sử dụng thành thạo các phát biểu điều khiển giao dịch: BEGIN TRANSACTION, COMMIT, ROLLBACK.",
                        "Hiểu các hiện tượng tương tranh (Dirty Read, Non-repeatable Read, Phantom Read) và các mức cô lập (Isolation Levels).",
                        "Khám phá khả năng tích hợp Machine Learning / AI trực tiếp trong SQL Server với thủ tục `sp_execute_external_script`."
                    ],
                    "prerequisites": [
                        "Khái niệm hệ quản trị CSDL (Chương 1, 7).",
                        "Các câu lệnh DML cập nhật dữ liệu (Chương 9)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. 4 Tính chất ACID của Giao dịch",
                            "content": "Giao dịch là một đơn vị xử lý logic gồm nhiều thao tác CSDL, bắt buộc phải thỏa mãn 4 tính chất:",
                            "subsections": [
                                {
                                    "title": "4 Trụ cột ACID",
                                    "body": "1. Atomicity (Tính nguyên tố): 'Tất cả hoặc không gì cả'. Toàn bộ các câu lệnh trong giao dịch phải thành công trọn vẹn, nếu có một lệnh lỗi thì toàn bộ phải hoàn nguyên (ROLLBACK) về trạng thái ban đầu;\n2. Consistency (Tính nhất quán): Giao dịch đưa CSDL từ trạng thái nhất quán này sang trạng thái nhất quán khác, không vi phạm bất kỳ ràng buộc nào;\n3. Isolation (Tính cô lập): Các giao dịch chạy đồng thời không được can thiệp lẫn nhau;\n4. Durability (Tính bền vững): Một khi giao dịch đã COMMIT thành công, dữ liệu sẽ được lưu vĩnh viễn trên đĩa ngay cả khi máy chủ mất điện đột ngột."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Khai thác Machine Learning & AI trong CSDL",
                            "content": "SQL Server Machine Learning Services cho phép nhúng Python và R trực tiếp vào câu lệnh SQL:",
                            "subsections": [
                                {
                                    "title": "Thủ tục sp_execute_external_script",
                                    "body": "Cho phép truyền dữ liệu từ bảng SQL vào đoạn mã Python để thực hiện huấn luyện mô hình (Model Training), phân cụm khách hàng hoặc dự đoán chấm điểm tín dụng (Customer Scoring) ngay tại chỗ mà không cần xuất dữ liệu ra ngoài."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Giao dịch (Transaction)", "definition": "Chuỗi các thao tác CSDL được thực thi như một đơn vị công việc logic duy nhất.", "note": "BEGIN TRAN ... COMMIT." },
                        { "term": "ACID", "definition": "4 đặc tính tiêu chuẩn của hệ thống CSDL: Atomicity, Consistency, Isolation, Durability.", "note": "Nền tảng RDBMS." },
                        { "term": "sp_execute_external_script", "definition": "Thủ tục hệ thống thực thi mã kịch bản ngoài như Python hoặc R trong SQL Server.", "note": "Slide 17-22." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Khuôn mẫu Transaction an toàn với TRY...CATCH",
                            "formula": "BEGIN TRY BEGIN TRAN ... COMMIT TRAN END TRY BEGIN CATCH ROLLBACK TRAN END CATCH",
                            "explanation": "Kỹ thuật phòng vệ chuẩn bảo đảm mọi ngoại lệ phát sinh đều tự động ROLLBACK hoàn nguyên dữ liệu."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Chuyển tiền ngân hàng an toàn bằng Transaction",
                            "problem": "Chuyển 1.000.000đ từ tài khoản A sang tài khoản B.",
                            "solution": "BEGIN TRY\n  BEGIN TRANSACTION;\n  UPDATE TaiKhoan SET SoDu = SoDu - 1000000 WHERE SoTK = 'TK_A';\n  UPDATE TaiKhoan SET SoDu = SoDu + 1000000 WHERE SoTK = 'TK_B';\n  COMMIT TRANSACTION;\n  PRINT N'Giao dịch chuyển tiền thành công!';\nEND TRY\nBEGIN CATCH\n  ROLLBACK TRANSACTION;\n  PRINT N'Gặp sự cố, đã hủy giao dịch và hoàn tiền!';\nEND CATCH;",
                            "explanation": "Đảm bảo tiền trừ ở A thì chắc chắn phải cộng vào B, nếu máy chủ sập giữa chừng thì tiền sẽ tự động hoàn lại cho A."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Hệ thống mua vé máy bay trực tuyến", "details": "Giữ chỗ ghế ngồi và trừ tiền thẻ tín dụng trong cùng một Transaction để tránh việc khách đã bị trừ tiền nhưng ghế đã bị người khác đặt mất." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Để một Transaction mở quá lâu (ví dụ chờ người dùng nhập form trên giao diện web).",
                            "consequence": "Transaction giữ các khóa (Locks) tài nguyên khiến tất cả các người dùng khác truy cập bảng bị treo (Deadlock hoặc Timeout).",
                            "howToFix": "Giao dịch phải càng ngắn càng tốt: Thu thập mọi thông tin người dùng xong xuôi rồi mới mở Transaction và COMMIT ngay lập tức."
                        }
                    ],
                    "summary": [
                        "Giao dịch đảm bảo 4 thuộc tính ACID: Nguyên tố, Nhất quán, Cô lập, Bền vững.",
                        "COMMIT lưu thay đổi vĩnh viễn, ROLLBACK hủy bỏ hoàn toàn.",
                        "SQL Server hỗ trợ chạy Python/R trực tiếp bằng `sp_execute_external_script`."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Tính chất nào trong ACID quy định rằng: 'Tất cả các câu lệnh trong giao dịch phải thành công trọn vẹn, nếu một lệnh thất bại thì toàn bộ giao dịch bị hủy bỏ'?",
                            "options": [
                                "Atomicity (Tính nguyên tố)",
                                "Consistency (Tính nhất quán)",
                                "Isolation (Tính cô lập)",
                                "Durability (Tính bền vững)"
                            ],
                            "answer": "Atomicity (Tính nguyên tố)",
                            "explanation": "Atomicity xuất phát từ khái niệm nguyên tử không thể phân chia ('All or Nothing')."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch13",
                "chapterId": "chuong-13",
                "title": "Dự án tổng hợp Chương 13: Xây dựng hệ thống Kiểm toán & Đặt hàng an toàn bằng Trigger và Transaction",
                "scenario": "Một hệ thống thương mại điện tử yêu cầu: 1) Trigger tự động ngăn chặn xóa hóa đơn đã thanh toán; 2) Transaction xử lý tạo hóa đơn và chi tiết hóa đơn đồng thời bảo đảm trừ kho thành công.",
                "database": "qlbh",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Viết Trigger ngăn xóa hóa đơn đã thanh toán",
                        "instruction": "Tạo trigger trên bảng HoaDon kiểm tra cột TrangThai trong bảng deleted.",
                        "solution": "CREATE TRIGGER trg_ChanXoaHoaDon ON HoaDon\nAFTER DELETE\nAS\nBEGIN\n  IF EXISTS (SELECT 1 FROM deleted WHERE TrangThai = 'Đã thanh toán')\n  BEGIN\n    RAISERROR(N'Không được phép xóa hóa đơn đã thanh toán!', 16, 1);\n    ROLLBACK TRANSACTION;\n  END;\nEND;",
                        "explanation": "Sử dụng ROLLBACK TRANSACTION bên trong AFTER DELETE để hủy thao tác xóa."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch13",
                "chapterId": "chuong-13",
                "title": "Kiểm tra kiến thức Chương 13: Triggers, ACID & Mở rộng",
                "description": "Câu hỏi đánh giá về bảng ảo Trigger, tính chất ACID và tích hợp Python Machine Learning.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q13-1",
                        "type": "single_choice",
                        "question": "Bảng ảo DELETED trong Trigger lưu trữ thông tin gì?",
                        "options": [
                            "Danh sách các bảng đã bị xóa khỏi cơ sở dữ liệu",
                            "Các dòng dữ liệu bị xóa hoặc giá trị của các dòng trước khi cập nhật",
                            "Các tài khoản người dùng bị khóa",
                            "Dữ liệu nhật ký sao lưu"
                        ],
                        "correctAnswer": "Các dòng dữ liệu bị xóa hoặc giá trị của các dòng trước khi cập nhật",
                        "explanation": "DELETED lưu ảnh chụp dữ liệu cũ trước khi xảy ra lệnh DELETE hoặc UPDATE."
                    },
                    {
                        "id": "q13-2",
                        "type": "single_choice",
                        "question": "Thủ tục hệ thống nào trong SQL Server cho phép thực thi trực tiếp các đoạn mã Python và R?",
                        "options": [
                            "sp_run_python_code",
                            "sp_execute_external_script",
                            "sp_machine_learning_call",
                            "sp_ai_predict"
                        ],
                        "correctAnswer": "sp_execute_external_script",
                        "explanation": "SQL Server sử dụng thủ tục `sp_execute_external_script` với tham số `@language = N'Python'` hoặc `N'R'`."
                    }
                ]
            }
        }
    ]

if __name__ == '__main__':
    data = get_chapters_9_to_13()
    print("Chapters 9-13 loaded. Count:", len(data))

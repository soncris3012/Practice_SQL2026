# -*- coding: utf-8 -*-
"""Chapters 1 to 4 Course Data"""

def get_chapters_1_to_4():
    return [
        # =========================================================
        # CHƯƠNG 1
        # =========================================================
        {
            "id": "chuong-1",
            "chapterNumber": 1,
            "title": "Chương 1: Các Khái Niệm Cơ Bản Về CSDL & Mô Hình Thực Thể Liên Kết (ER)",
            "shortTitle": "Khái Niệm CSDL & Mô Hình ER",
            "pdfFilename": "BaiGiang1.pdf",
            "totalPages": 78,
            "badge": "Lý thuyết nền tảng & Thiết kế khái niệm",
            "description": "Nghiên cứu bản chất của dữ liệu, cơ sở dữ liệu, hệ quản trị CSDL, kiến trúc 3 mức ANSI-SPARC và phương pháp thiết kế mô hình thực thể liên kết (ER Diagram).",
            "lessons": [
                {
                    "id": "bai-1-1",
                    "chapterId": "chuong-1",
                    "title": "Bài 1: Khái Niệm CSDL, Hệ Quản Trị CSDL & Kiến Trúc Hệ Thống",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang1.pdf",
                        "chapter": "Chương 1: Các khái niệm cơ bản về CSDL",
                        "slides": "Slide 2 - 28"
                    },
                    "objectives": [
                        "Phân biệt chính xác giữa Dữ liệu (Data), Thông tin (Information) và Cơ sở dữ liệu (Database).",
                        "Nắm vững các tính chất cốt lõi của CSDL: giảm trùng lặp, chia sẻ dữ liệu, toàn vẹn và độc lập dữ liệu.",
                        "Hiểu rõ vai trò, chức năng và kiến trúc của Hệ quản trị CSDL (DBMS, RDBMS).",
                        "Giải thích được kiến trúc 3 mức ANSI-SPARC và hai mức độc lập dữ liệu (vật lý và logic)."
                    ],
                    "prerequisites": [
                        "Kiến thức nhập môn tin học đại cương và tổ chức tệp tin trên máy tính.",
                        "Khái niệm về phần cứng lưu trữ và hệ điều hành cơ bản."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Dữ liệu, Thông tin và Cơ sở dữ liệu",
                            "content": "Trong kỷ nguyên số, dữ liệu là tài sản quý giá nhất của mọi tổ chức. Để xử lý hiệu quả, chúng ta cần phân biệt rõ ràng các khái niệm:",
                            "subsections": [
                                {
                                    "title": "Dữ liệu (Data) vs Thông tin (Information)",
                                    "body": "Dữ liệu là các sự kiện thô, chưa qua xử lý, có thể là các con số, chuỗi ký tự, hình ảnh hoặc âm thanh phản ánh thế giới thực. Thông tin là dữ liệu đã được xử lý, tổ chức, có ngữ cảnh và mang lại ý nghĩa phục vụ việc ra quyết định của con người."
                                },
                                {
                                    "title": "Định nghĩa Cơ sở dữ liệu (Database - DB)",
                                    "body": "Cơ sở dữ liệu là một tập hợp các dữ liệu có liên quan logic với nhau, được tổ chức có cấu trúc và được lưu trữ trên các thiết bị nhớ ngoài nhằm phục vụ nhu cầu khai thác đồng thời của nhiều người dùng và ứng dụng khác nhau.",
                                    "alert": {
                                        "type": "important",
                                        "content": "Tính chất quan trọng nhất của CSDL là giảm thiểu tối đa sự dư thừa dữ liệu (Redundancy), tránh mâu thuẫn dữ liệu và đảm bảo tính toàn vẹn (Integrity)."
                                    }
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Hệ Quản Trị Cơ Sở Dữ Liệu (DBMS) & Kiến Trúc",
                            "content": "Hệ quản trị CSDL là hệ thống phần mềm trung gian giúp người dùng tương tác với dữ liệu lưu trên đĩa mà không cần can thiệp trực tiếp vào mã máy hay tệp tin vật lý.",
                            "subsections": [
                                {
                                    "title": "Các chức năng cốt lõi của DBMS",
                                    "body": "Một DBMS hiện đại cung cấp: 1) Định nghĩa dữ liệu (DDL); 2) Thao tác dữ liệu (DML); 3) Kiểm soát an toàn và bảo mật; 4) Đảm bảo tính toàn vẹn; 5) Kiểm soát tương tranh (Concurrency Control); 6) Sao lưu và phục hồi khi xảy ra sự cố (Recovery)."
                                },
                                {
                                    "title": "Kiến trúc 3 mức ANSI-SPARC",
                                    "body": "Mô hình kiến trúc chuẩn gồm 3 mức: Mức trong (Internal/Physical Level) mô tả cách dữ liệu được lưu thực sự trên đĩa; Mức quan niệm (Conceptual Level) mô tả toàn bộ cấu trúc dữ liệu của tổ chức gồm thực thể, thuộc tính và mối quan hệ; Mức ngoài (External/View Level) mô tả khung nhìn tùy biến dành riêng cho từng nhóm người dùng."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Dữ liệu (Data)", "definition": "Mô tả hình thức về thông tin, sự kiện phản ánh thế giới thực.", "note": "Chưa có ngữ cảnh." },
                        { "term": "Cơ sở dữ liệu (Database)", "definition": "Tập hợp dữ liệu có cấu trúc, lưu trữ bền vững, phục vụ nhiều ứng dụng.", "note": "Được quản lý bởi DBMS." },
                        { "term": "DBMS", "definition": "Database Management System - Hệ thống phần mềm điều khiển việc tạo lập, truy xuất và quản trị CSDL.", "note": "Ví dụ: SQL Server, Oracle, PostgreSQL." },
                        { "term": "Tính độc lập dữ liệu (Data Independence)", "definition": "Khả năng thay đổi định nghĩa ở một mức kiến trúc mà không làm thay đổi các mức cao hơn.", "note": "Gồm độc lập dữ liệu vật lý và độc lập dữ liệu logic." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Quy tắc độc lập dữ liệu vật lý",
                            "formula": "Internal Level Change !=> Conceptual Level Change",
                            "explanation": "Thay đổi cách lưu trữ vật lý (như tạo thêm index, đổi ổ đĩa lưu trữ) không làm thay đổi lược đồ quan niệm hay ứng dụng người dùng."
                        },
                        {
                            "name": "Quy tắc độc lập dữ liệu logic",
                            "formula": "Conceptual Level Change !=> External View Change",
                            "explanation": "Thêm một bảng mới hoặc thêm thuộc tính mới vào CSDL không làm ảnh hưởng đến các khung nhìn hiện có của người dùng."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Ví dụ về Dư thừa dữ liệu và Mâu thuẫn dữ liệu trong hệ thống tệp",
                            "problem": "Khi thông tin sinh viên được lưu ở 2 file Excel riêng biệt: Phòng Đào tạo và Phòng Kế toán. Khi sinh viên đổi số điện thoại, nếu chỉ cập nhật ở một nơi thì chuyện gì xảy ra?",
                            "solution": "Hệ thống rơi vào trạng thái mất nhất quán (Inconsistency). Cùng một sinh viên nhưng hai phòng ban có hai số điện thoại khác nhau.",
                            "explanation": "CSDL giải quyết triệt để vấn đề này bằng cách lưu trữ tập trung dữ liệu một lần duy nhất và cấp quyền truy cập chung."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Hệ thống Đăng ký Tín chỉ Đại học", "details": "Đảm bảo hàng nghìn sinh viên đăng ký cùng một môn học tại cùng một giây không bị vượt quá sĩ số tối đa nhờ cơ chế kiểm soát tương tranh của DBMS." },
                        { "scenario": "Hệ thống Ngân hàng Core Banking", "details": "Ghi nhận giao dịch chuyển tiền đảm bảo tính nguyên tố (Atomicity), tiền trừ tài khoản A phải đồng thời cộng vào tài khoản B." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Đồng nhất khái niệm CSDL (Database) với Hệ quản trị CSDL (DBMS).",
                            "consequence": "Sinh viên nhầm lẫn MySQL hay SQL Server là CSDL.",
                            "howToFix": "Nhớ rằng SQL Server là phần mềm (DBMS), còn dữ liệu Quản lý sinh viên lưu bên trong mới là CSDL."
                        }
                    ],
                    "summary": [
                        "CSDL là tập hợp dữ liệu có cấu trúc, lưu trữ lâu dài và chia sẻ cho nhiều người.",
                        "DBMS là phần mềm quản lý CSDL, cung cấp ngôn ngữ DDL và DML.",
                        "Kiến trúc 3 mức (Trong, Quan niệm, Ngoài) đem lại tính độc lập dữ liệu vật lý và logic."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Tính độc lập dữ liệu logic có nghĩa là gì?",
                            "options": [
                                "Thay đổi phần cứng lưu trữ không ảnh hưởng ứng dụng",
                                "Thay đổi lược đồ quan niệm không ảnh hưởng đến khung nhìn mức ngoài",
                                "Mọi người dùng đều thấy dữ liệu giống hệt nhau",
                                "Dữ liệu được mã hóa an toàn"
                            ],
                            "answer": "Thay đổi lược đồ quan niệm không ảnh hưởng đến khung nhìn mức ngoài",
                            "explanation": "Độc lập dữ liệu logic bảo vệ các ứng dụng ngoài khỏi các thay đổi mở rộng trong cấu trúc bảng quan niệm."
                        }
                    ]
                },
                {
                    "id": "bai-1-2",
                    "chapterId": "chuong-1",
                    "title": "Bài 2: Mô Hình Thực Thể Liên Kết (Entity - Relationship Model)",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang1.pdf",
                        "chapter": "Chương 1: Các khái niệm cơ bản về CSDL",
                        "slides": "Slide 29 - 78"
                    },
                    "objectives": [
                        "Định nghĩa chính xác Thực thể (Entity), Tập thực thể (Entity Set), Thuộc tính (Attribute).",
                        "Phân loại các loại thuộc tính: Đơn, Hợp thành, Đơn trị, Đa trị, Lưu trữ, Dẫn xuất, Thuộc tính khóa.",
                        "Hiểu rõ Mối liên kết (Relationship), Bậc liên kết và Bản số liên kết (1:1, 1:N, N:N).",
                        "Xây dựng thành thạo sơ đồ ERD cho các bài toán thực tế: Công ty, Trường học, Thư viện."
                    ],
                    "prerequisites": [
                        "Hiểu khái niệm đối tượng trong đời sống thực tế.",
                        "Kỹ năng mô hình hóa trừu tượng hóa thế giới thực."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Các thành phần của mô hình ER",
                            "content": "Mô hình ER do Peter Chen đề xuất năm 1976, là công cụ trực quan mạnh mẽ nhất để thiết kế CSDL ở mức quan niệm.",
                            "subsections": [
                                {
                                    "title": "Thực thể và Thuộc tính",
                                    "body": "Thực thể (Entity) là một đối tượng cụ thể hoặc trừu tượng trong thế giới thực có thể phân biệt được với các đối tượng khác. Tập thực thể (Entity Set) là tập các thực thể cùng loại. Thuộc tính là các đặc trưng mô tả thực thể."
                                },
                                {
                                    "title": "Phân loại thuộc tính",
                                    "body": "1) Thuộc tính đơn vs Thuộc tính hợp thành; 2) Thuộc tính đơn trị vs Thuộc tính đa trị (ký hiệu hình elip nét đôi); 3) Thuộc tính lưu trữ vs Thuộc tính dẫn xuất (ký hiệu nét đứt); 4) Thuộc tính khóa (gạch chân tên thuộc tính)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Mối liên kết và Bản số liên kết (Cardinality)",
                            "content": "Mối liên kết biểu diễn sự tương tác hoặc gắn kết ngữ nghĩa giữa hai hay nhiều tập thực thể.",
                            "subsections": [
                                {
                                    "title": "Lực lượng liên kết (Tỷ số bản số)",
                                    "body": "Gồm 3 loại chính: 1) Một - Một (1:1); 2) Một - Nhiều (1:N); 3) Nhiều - Nhiều (N:N)."
                                },
                                {
                                    "title": "Thực thể yếu (Weak Entity)",
                                    "body": "Là thực thể không có đủ thuộc tính để tạo thành khóa chính của riêng mình và sự tồn tại của nó phụ thuộc vào một thực thể khác (thực thể chủ/mạnh). Khóa của nó là khóa bộ phận (Partial Key), biểu diễn bằng nét đứt dưới thuộc tính."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Tập thực thể (Entity Set)", "definition": "Tập hợp các thực thể có cùng kiểu và chia sẻ chung các thuộc tính.", "note": "Ký hiệu hình chữ nhật trong ERD." },
                        { "term": "Mối liên kết (Relationship)", "definition": "Mối quan hệ kết hợp giữa các thực thể.", "note": "Ký hiệu hình thoi trong ERD." },
                        { "term": "Bản số liên kết (Cardinality)", "definition": "Số lượng thực thể tối thiểu và tối đa mà một thực thể khác có thể liên kết tới.", "note": "Ví dụ (min, max) hoặc 1..N." },
                        { "term": "Thực thể yếu (Weak Entity)", "definition": "Thực thể phụ thuộc sự tồn tại vào thực thể chủ, ký hiệu hình chữ nhật đôi.", "note": "Ví dụ: THANNHAN phụ thuộc NHANVIEN." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Quy tắc xác định khóa bộ phận của thực thể yếu",
                            "formula": "PK(Weak Entity) = PK(Owner Entity) + Partial_Key",
                            "explanation": "Để định danh duy nhất một bản ghi thực thể yếu, ta phải ghép khóa chính của thực thể chủ với khóa bộ phận của chính nó."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Xác định bản số bài toán Quản lý Đề án (Slide 77-78)",
                            "problem": "Một nhân viên làm việc cho 1 phòng ban. Một phòng ban có nhiều nhân viên. Xác định loại liên kết.",
                            "solution": "Đây là mối liên kết 1:N giữa PHONGBAN và NHANVIEN. Bên PHONGBAN là 1, bên NHANVIEN là N.",
                            "explanation": "Nhân viên bắt buộc phải thuộc về đúng 1 phòng ban (bản số (1,1)), còn phòng ban có thể có từ 1 đến nhiều nhân viên (bản số (1,N))."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Thiết kế CSDL mạng xã hội", "details": "Người dùng kết bạn với Người dùng (Mối liên kết đệ quy N:N). Người dùng đăng Bài viết (Liên kết 1:N)." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Đưa thuộc tính của mối liên kết N:N vào một trong hai bảng thực thể tham gia.",
                            "consequence": "Gây dư thừa dữ liệu hoặc không thể lưu trữ nhiều giá trị tương ứng.",
                            "howToFix": "Thuộc tính của mối liên kết N:N (như SoGio làm việc trong đề án) phải gắn vào hình thoi của mối liên kết, sau này sẽ tạo thành bảng trung gian."
                        }
                    ],
                    "summary": [
                        "Mô hình ER mô tả thế giới thực bằng Thực thể, Thuộc tính và Liên kết.",
                        "Các loại liên kết phổ biến: 1:1, 1:N, N:N.",
                        "Thực thể yếu dựa vào thực thể mạnh để tồn tại và định danh."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Thuộc tính Tuổi được tính từ Ngày sinh thuộc loại thuộc tính nào?",
                            "options": ["Thuộc tính đa trị", "Thuộc tính dẫn xuất", "Thuộc tính phức hợp", "Thuộc tính khóa"],
                            "answer": "Thuộc tính dẫn xuất",
                            "explanation": "Thuộc tính dẫn xuất là thuộc tính có giá trị được suy ra từ thuộc tính khác (ở đây là Ngày sinh so với ngày hiện tại)."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch1",
                "chapterId": "chuong-1",
                "title": "Dự án tổng hợp Chương 1: Thiết kế Lược đồ ER cho Hệ thống Quản lý Bệnh viện",
                "scenario": "Một bệnh viện cần quản lý Bác sĩ, Bệnh nhân, Bệnh án và Thuốc. Mỗi Bác sĩ thuộc một Khoa khám bệnh. Một Bệnh nhân có thể khám nhiều lần, mỗi lần khám tạo ra một Bệnh án do 1 Bác sĩ phụ trách. Bệnh án kê nhiều loại Thuốc với số lượng và liều dùng cụ thể.",
                "database": "qlsv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Xác định các tập thực thể và thuộc tính",
                        "instruction": "Liệt kê danh sách các tập thực thể mạnh, thực thể yếu (nếu có) và thuộc tính khóa của từng thực thể.",
                        "solution": "Thực thể: KHOA(MaKhoa, TenKhoa), BACSI(MaBS, HoTen, ChuyenMon), BENHNHAN(MaBN, HoTen, NgaySinh, DiaChi), BENHAN(MaBA, NgayKham, ChanDoan), THUOC(MaThuoc, TenThuoc, DonGia).",
                        "explanation": "Tất cả các thực thể trên đều có khóa định danh riêng nên là các thực thể mạnh."
                    },
                    {
                        "id": "t2",
                        "title": "Xác định các mối liên kết và bản số",
                        "instruction": "Xác định liên kết giữa BACSI - KHOA (1:N), BACSI - BENHAN (1:N), BENHAN - THUOC (N:N với thuộc tính SoLuong, LieuDung).",
                        "solution": "1) ThuocKhoa(BACSI, KHOA): N-1; 2) KhamBenh(BACSI, BENHAN): 1-N; 3) KeDon(BENHAN, THUOC): N-N có thuộc tính SoLuong, CachDung.",
                        "explanation": "Mối liên kết Kê đơn là N:N vì 1 bệnh án kê nhiều thuốc, và 1 loại thuốc có thể xuất hiện trong nhiều bệnh án khác nhau."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch1",
                "chapterId": "chuong-1",
                "title": "Kiểm tra kiến thức Chương 1: CSDL & Mô hình ER",
                "description": "10 câu hỏi trắc nghiệm đánh giá khả năng nắm bắt khái niệm CSDL, kiến trúc ANSI-SPARC và kỹ năng phân tích ERD.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q1-1",
                        "type": "single_choice",
                        "question": "Kiến trúc 3 mức ANSI-SPARC gồm những mức nào?",
                        "options": [
                            "Mức lưu trữ, Mức mạng, Mức người dùng",
                            "Mức trong (vật lý), Mức quan niệm (logic), Mức ngoài (khung nhìn)",
                            "Mức ứng dụng, Mức dịch vụ, Mức cơ sở hạ tầng",
                            "Mức dữ liệu, Mức xử lý, Mức hiển thị"
                        ],
                        "correctAnswer": "Mức trong (vật lý), Mức quan niệm (logic), Mức ngoài (khung nhìn)",
                        "explanation": "Theo chuẩn ANSI-SPARC, kiến trúc hệ CSDL gồm Internal level, Conceptual level và External level."
                    },
                    {
                        "id": "q1-2",
                        "type": "single_choice",
                        "question": "Ký hiệu hình elip nét đôi trong sơ đồ ER biểu diễn điều gì?",
                        "options": [
                            "Thuộc tính khóa",
                            "Thuộc tính đa trị",
                            "Thuộc tính dẫn xuất",
                            "Thuộc tính hợp thành"
                        ],
                        "correctAnswer": "Thuộc tính đa trị",
                        "explanation": "Elip nét đôi là thuộc tính đa trị (có thể chứa nhiều giá trị cho một thực thể, ví dụ SoDienThoai)."
                    },
                    {
                        "id": "q1-3",
                        "type": "true_false",
                        "question": "Thực thể yếu bắt buộc phải có thuộc tính khóa chính độc lập trước khi liên kết với thực thể chủ.",
                        "correctAnswer": "Sai",
                        "explanation": "Sai. Thực thể yếu không thể tự mình có khóa chính, nó chỉ có khóa bộ phận và phải mượn khóa chính của thực thể chủ."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 2
        # =========================================================
        {
            "id": "chuong-2",
            "chapterNumber": 2,
            "title": "Chương 2: Mô Hình Dữ Liệu Quan Hệ & Chuyển Đổi ER Sang Quan Hệ",
            "shortTitle": "Mô Hình Quan Hệ & Ánh Xạ ER",
            "pdfFilename": "BaiGiang2.pdf",
            "totalPages": 45,
            "badge": "Mô hình logic cốt lõi",
            "description": "Nghiên cứu mô hình dữ liệu quan hệ của E.F. Codd: Quan hệ, Bộ, Thuộc tính, Miền giá trị, Các loại khóa, Các ràng buộc toàn vẹn và 7 quy tắc chuyển đổi từ ER sang Lược đồ quan hệ.",
            "lessons": [
                {
                    "id": "bai-2-1",
                    "chapterId": "chuong-2",
                    "title": "Bài 1: Cấu Trúc Mô Hình Quan Hệ & Các Ràng Buộc Toàn Vẹn",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang2.pdf",
                        "chapter": "Chương 2: Mô hình quan hệ",
                        "slides": "Slide 2 - 22"
                    },
                    "objectives": [
                        "Nắm vững các khái niệm toán học: Miền giá trị (Domain), Tích Đề-các, Quan hệ (Relation), Bộ (Tuple) và Thuộc tính (Attribute).",
                        "Phân biệt rõ ràng các loại khóa: Siêu khóa (Superkey), Khóa ứng viên (Candidate Key), Khóa chính (Primary Key), Khóa ngoại (Foreign Key).",
                        "Hiểu sâu sắc các ràng buộc toàn vẹn: Toàn vẹn thực thể (Entity Integrity), Toàn vẹn tham chiếu (Referential Integrity), Toàn vẹn miền.",
                        "Hiểu ý nghĩa và ứng xử của giá trị NULL trong quan hệ."
                    ],
                    "prerequisites": [
                        "Kiến thức lý thuyết tập hợp cơ bản: tập con, tích Đề-các.",
                        "Nắm được mô hình ER ở Chương 1."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm Mô hình dữ liệu quan hệ",
                            "content": "Được E.F. Codd đề xuất năm 1970 tại IBM, mô hình quan hệ dựa trên nền tảng toán học của lý thuyết tập hợp và logic vị từ cấp 1.",
                            "subsections": [
                                {
                                    "title": "Domain, Thuộc tính và Quan hệ",
                                    "body": "Miền giá trị (Domain D) là tập hợp không rỗng các giá trị nguyên tố. Quan hệ R trên các miền D1, D2, ..., Dn là một tập con của tích Đề-các D1 x D2 x ... x Dn. Bảng hai chiều biểu diễn quan hệ: Mỗi cột là một Thuộc tính (Attribute), mỗi dòng là một Bộ giá trị (Tuple)."
                                },
                                {
                                    "title": "Các đặc trưng của Quan hệ",
                                    "body": "1) Không có thứ tự ưu tiên giữa các dòng (tính chất tập hợp); 2) Không có thứ tự giữa các cột; 3) Mọi giá trị tại giao điểm dòng-cột đều là nguyên tố (Atomic - tính chất 1NF); 4) Không được phép có hai dòng giống hệt nhau trong một quan hệ."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Các loại khóa và Ràng buộc toàn vẹn",
                            "content": "Ràng buộc toàn vẹn là các quy tắc ngữ nghĩa mà dữ liệu trong CSDL phải thỏa mãn tại mọi thời điểm.",
                            "subsections": [
                                {
                                    "title": "Phân loại Khóa",
                                    "body": "Siêu khóa (Superkey) là tập thuộc tính định danh duy nhất mỗi bộ trong quan hệ. Khóa ứng viên (Candidate Key) là siêu khóa tối thiểu (bỏ bất kỳ thuộc tính nào thì không còn là siêu khóa). Khóa chính (Primary Key) là khóa ứng viên được chọn làm định danh chính thức. Khóa ngoại (Foreign Key) là tập thuộc tính trong quan hệ này tham chiếu tới khóa chính của quan hệ khác."
                                },
                                {
                                    "title": "Hai ràng buộc toàn vẹn cốt lõi",
                                    "body": "1) Ràng buộc toàn vẹn thực thể (Entity Integrity): Giá trị của khóa chính không bao giờ được phép nhận giá trị NULL; 2) Ràng buộc toàn vẹn tham chiếu (Referential Integrity): Giá trị khóa ngoại phải bằng với một giá trị khóa chính hiện có của bảng được tham chiếu hoặc mang giá trị NULL."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Quan hệ (Relation)", "definition": "Tập con của tích Đề-các các miền dữ liệu, biểu diễn trực quan dưới dạng bảng.", "note": "Ký hiệu r(R)." },
                        { "term": "Bộ giá trị (Tuple)", "definition": "Một phần tử của quan hệ, tương ứng một dòng dữ liệu trong bảng.", "note": "Ký hiệu t." },
                        { "term": "Khóa chính (Primary Key - PK)", "definition": "Khóa ứng viên được chọn để phân biệt duy nhất từng bản ghi, không được NULL.", "note": "Gạch chân tên thuộc tính." },
                        { "term": "Khóa ngoại (Foreign Key - FK)", "definition": "Thuộc tính tham chiếu tới khóa chính của bảng khác để thiết lập mối liên kết.", "note": "Tạo liên kết giữa các bảng." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Điều kiện Khóa ứng viên (Candidate Key)",
                            "formula": "K là khóa <=> (K định danh duy nhất t) AND (Không tồn tại K' c K sao cho K' định danh duy nhất t)",
                            "explanation": "Khóa phải thỏa mãn 2 tính chất: Tính duy nhất (Uniqueness) và Tính tối thiểu (Minimality)."
                        },
                        {
                            "name": "Ràng buộc toàn vẹn thực thể",
                            "formula": "Với mọi t thuộc r, t[PK] != NULL",
                            "explanation": "Không cho phép bất kỳ thành phần nào của khóa chính mang giá trị NULL."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Xác định khóa và kiểm tra ràng buộc tham chiếu",
                            "problem": "Bảng SinhVien(MaSV, HoTen, MaLop) có MaLop là khóa ngoại tham chiếu Lop(MaLop). Nếu bảng Lop chỉ có các lớp CNTT01, CNTT02 thì chèn SinhVien('SV01', 'An', 'HTTT01') có hợp lệ không?",
                            "solution": "Không hợp lệ, vi phạm ràng buộc toàn vẹn tham chiếu (Referential Integrity Violation).",
                            "explanation": "Mã lớp 'HTTT01' chưa tồn tại trong bảng Lop, DBMS sẽ từ chối thao tác INSERT này."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Bảo vệ dữ liệu đơn hàng trong E-Commerce", "details": "Khi khách hàng đặt hàng, mã khách hàng MaKH trong bảng HoaDon bắt buộc phải tồn tại trong bảng KhachHang, tránh tình trạng đơn hàng vô chủ." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Cho rằng khóa ngoại phải trùng tên với khóa chính được tham chiếu.",
                            "consequence": "Sinh viên lúng túng khi gặp các bảng có tên cột khác nhau nhưng cùng miền dữ liệu (ví dụ: MaNQL tham chiếu MaNV).",
                            "howToFix": "Khóa ngoại và khóa chính có thể khác tên, chỉ cần cùng miền giá trị và kiểu dữ liệu tương thích."
                        }
                    ],
                    "summary": [
                        "Mô hình quan hệ tổ chức dữ liệu thành các bảng 2 chiều gồm thuộc tính và bộ giá trị.",
                        "Khóa chính định danh dòng duy nhất và không được phép NULL.",
                        "Khóa ngoại liên kết các bảng và bảo vệ toàn vẹn tham chiếu."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Ràng buộc toàn vẹn thực thể quy định điều gì đối với khóa chính?",
                            "options": [
                                "Khóa chính phải là số nguyên",
                                "Không một thành phần nào của khóa chính được mang giá trị NULL",
                                "Khóa chính phải tham chiếu đến bảng khác",
                                "Khóa chính có thể trùng lặp nếu khác ngày sinh"
                            ],
                            "answer": "Không một thành phần nào của khóa chính được mang giá trị NULL",
                            "explanation": "Toàn vẹn thực thể đảm bảo mỗi bản ghi đều có định danh xác định, do đó PK tuyệt đối không được mang giá trị NULL."
                        }
                    ]
                },
                {
                    "id": "bai-2-2",
                    "chapterId": "chuong-2",
                    "title": "Bài 2: Quy Trình 7 Bước Chuyển Đổi Từ Mô Hình ER Sang Mô Hình Quan Hệ",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang2.pdf",
                        "chapter": "Chương 2: Mô hình quan hệ",
                        "slides": "Slide 23 - 45"
                    },
                    "objectives": [
                        "Làm chủ quy trình chuẩn 7 bước chuyển đổi từ lược đồ ERD sang các quan hệ bảng.",
                        "Xử lý thành thạo chuyển đổi: Thực thể mạnh, Thực thể yếu, Liên kết 1:1, Liên kết 1:N, Liên kết N:N.",
                        "Xử lý thuộc tính đa trị và mối liên kết n-ngôi (n > 2).",
                        "Ánh xạ thành công toàn bộ mô hình bài toán Quản lý Nhân viên - Đề án (Slide 36-39)."
                    ],
                    "prerequisites": [
                        "Nắm vững các thành phần ERD (Bài 2 Chương 1).",
                        "Nắm vững các khái niệm quan hệ và khóa (Bài 1 Chương 2)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Thuật toán chuyển đổi từ ER sang Mô hình quan hệ",
                            "content": "Để chuyển từ thiết kế mức quan niệm sang mức logic, chúng ta áp dụng 7 quy tắc chuẩn hóa có tính thuật toán:",
                            "subsections": [
                                {
                                    "title": "Bước 1 & 2: Chuyển thực thể mạnh và thực thể yếu",
                                    "body": "Bước 1: Mỗi thực thể mạnh tạo thành một quan hệ R, gồm tất cả các thuộc tính đơn. Khóa chính của thực thể là PK của R. Bước 2: Mỗi thực thể yếu tạo thành một quan hệ, khóa chính gồm PK của thực thể chủ kết hợp với khóa bộ phận của thực thể yếu."
                                },
                                {
                                    "title": "Bước 3, 4, 5: Chuyển các loại mối liên kết",
                                    "body": "Bước 3 (Liên kết 1:1): Đưa PK của một bên sang làm FK của bên kia (ưu tiên đưa vào bên tham gia toàn bộ). Bước 4 (Liên kết 1:N): Đưa PK của bên 1 sang làm FK của bên N kèm theo các thuộc tính của liên kết. Bước 5 (Liên kết N:N): Tạo một quan hệ mới, PK là tập hợp các PK của 2 thực thể tham gia, đồng thời là các FK tham chiếu tới 2 bảng đó."
                                },
                                {
                                    "title": "Bước 6: Chuyển thuộc tính đa trị",
                                    "body": "Với mỗi thuộc tính đa trị (ví dụ: DiaDiem của PhongBan), tạo một quan hệ mới gồm thuộc tính đó và PK của thực thể chủ. Khóa chính của bảng mới là tổ hợp cả 2 thuộc tính."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Ánh xạ ER sang Quan hệ (ER-to-Relational Mapping)", "definition": "Quá trình biến đổi hình thức các thực thể và liên kết thành các bảng, cột và khóa ngoại.", "note": "Cơ sở xây dựng DDL." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Quy tắc chuyển liên kết 1:N",
                            "formula": "FK đặt tại bên 'N', trỏ về PK của bên '1'",
                            "explanation": "Ví dụ: SinhVien (bên N) chứa MaLop (FK) trỏ về Lop (bên 1)."
                        },
                        {
                            "name": "Quy tắc chuyển liên kết N:N",
                            "formula": "Tạo quan hệ trung gian R_link(PK_A, PK_B, link_attributes)",
                            "explanation": "Ví dụ: PhanCong(MaNV, MaDA, SoGio) với PK là (MaNV, MaDA)."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Chuyển đổi bài toán Quản lý Công ty (Slide 37 - 39)",
                            "problem": "Ánh xạ thực thể NHANVIEN, PHONGBAN, DEAN và mối liên kết LàmViệcTrên (N:N có thuộc tính SoGio).",
                            "solution": "1) NHANVIEN(MaNV, HoTen, NgaySinh, Luong, MaPB); 2) PHONGBAN(MaPB, TenPB, TrPhong, NgayNhanChuc); 3) DEAN(MaDA, TenDA, PhongChuTri); 4) PHANCONG(MaNV, MaDA, SoGio).",
                            "explanation": "PHANCONG là bảng trung gian cho liên kết N:N, có PK là (MaNV, MaDA)."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Phát triển phần mềm quản lý kho hàng", "details": "Ánh xạ liên kết N:N giữa DonDatHang và SanPham thành bảng ChiTietDonHang(MaDH, MaSP, SoLuong, DonGia)." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Đặt khóa ngoại ở bên 1 thay vì bên N trong mối liên kết 1:N.",
                            "consequence": "Một phòng ban có nhiều nhân viên, nếu đưa MaNV vào bảng PhongBan thì cột MaNV sẽ phải chứa mảng dữ liệu, vi phạm 1NF.",
                            "howToFix": "Luôn đưa khóa của bên '1' sang làm khóa ngoại ở bên 'N'."
                        }
                    ],
                    "summary": [
                        "7 bước chuyển đổi từ ER sang quan hệ là quy chuẩn thiết kế CSDL logic.",
                        "Liên kết 1:N chuyển bằng cách đưa khóa ngoại sang bên N.",
                        "Liên kết N:N bắt buộc phải tách thành bảng quan hệ trung gian mới."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Mối liên kết nhiều - nhiều (N:N) giữa hai thực thể A và B được ánh xạ sang mô hình quan hệ như thế nào?",
                            "options": [
                                "Thêm khóa ngoại của A vào bảng B",
                                "Thêm khóa ngoại của B vào bảng A",
                                "Tạo một bảng mới có khóa chính gồm tổ hợp khóa của A và B",
                                "Gộp A và B thành một bảng duy nhất"
                            ],
                            "answer": "Tạo một bảng mới có khóa chính gồm tổ hợp khóa của A và B",
                            "explanation": "Liên kết N:N phải tạo một bảng riêng (bảng giao) để lưu các cặp khóa và các thuộc tính liên kết."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch2",
                "chapterId": "chuong-2",
                "title": "Dự án tổng hợp Chương 2: Chuyển đổi toàn diện ERD Thư Viện sang Mô hình Quan hệ",
                "scenario": "Dựa trên mô tả bài toán Thư viện (Slide 41): Thư viện lưu trữ Sách, Độc giả, Tác giả, Nhà xuất bản và Phiếu mượn. Hãy hoàn thiện lược đồ quan hệ và xác định toàn bộ khóa chính, khóa ngoại.",
                "database": "qltv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Ánh xạ Sách, Tác giả và NXB",
                        "instruction": "Xác định các bảng, thuộc tính và khóa ngoại cho các mối quan hệ Tác giả viết sách và NXB xuất bản sách.",
                        "solution": "TACGIA(MaTG, TenTG, QueQuan), NHAXUATBAN(MaNXB, TenNXB, DiaChi), SACH(MaSach, TenSach, GiaBan, MaCD, MaNXB, MaTG).",
                        "explanation": "MaNXB và MaTG là khóa ngoại trong bảng SACH."
                    },
                    {
                        "id": "t2",
                        "title": "Ánh xạ Phiếu mượn giữa Độc giả và Sách",
                        "instruction": "Độc giả mượn Sách có thuộc tính NgayMuon, NgayTra. Hãy tạo bảng PHIEUMUON.",
                        "solution": "PHIEUMUON(MaPM, MaDG, MaSach, NgayMuon, NgayTra, TrangThai) với FK MaDG -> DOCGIA(MaDG), FK MaSach -> SACH(MaSach).",
                        "explanation": "Mỗi lần mượn được cấp 1 mã phiếu mượn riêng biệt, liên kết với độc giả và cuốn sách tương ứng."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch2",
                "chapterId": "chuong-2",
                "title": "Kiểm tra kiến thức Chương 2: Mô hình quan hệ",
                "description": "Các câu hỏi về khóa, ràng buộc toàn vẹn và kỹ thuật ánh xạ ER sang quan hệ.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q2-1",
                        "type": "single_choice",
                        "question": "Thuộc tính đa trị (Multi-valued Attribute) khi chuyển sang mô hình quan hệ được xử lý như thế nào?",
                        "options": [
                            "Lưu thành một chuỗi phân cách bởi dấu phẩy trong bảng ban đầu",
                            "Tạo bảng riêng gồm thuộc tính đa trị đó và khóa chính của thực thể chủ",
                            "Tạo thêm nhiều cột như Diachi1, Diachi2",
                            "Bỏ qua không cần chuyển"
                        ],
                        "correctAnswer": "Tạo bảng riêng gồm thuộc tính đa trị đó và khóa chính của thực thể chủ",
                        "explanation": "Thuộc tính đa trị phải được tách thành bảng riêng để đảm bảo tính nguyên tố (1NF)."
                    },
                    {
                        "id": "q2-2",
                        "type": "single_choice",
                        "question": "Một quan hệ có 3 khóa ứng viên K1, K2, K3. Khẳng định nào sau đây là đúng?",
                        "options": [
                            "Cả 3 khóa đều là khóa chính",
                            "Chỉ chọn 1 khóa làm khóa chính, các khóa còn lại gọi là khóa thay thế (Alternate Keys)",
                            "Bắt buộc phải ghép cả 3 khóa thành 1 khóa chính phức hợp",
                            "Quan hệ này vi phạm chuẩn dữ liệu"
                        ],
                        "correctAnswer": "Chỉ chọn 1 khóa làm khóa chính, các khóa còn lại gọi là khóa thay thế (Alternate Keys)",
                        "explanation": "Người thiết kế chọn 1 trong các khóa ứng viên làm Primary Key, các ứng viên còn lại là Alternate Keys."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 3
        # =========================================================
        {
            "id": "chuong-3",
            "chapterNumber": 3,
            "title": "Chương 3: Đại Số Quan Hệ (Relational Algebra)",
            "shortTitle": "Đại Số Quan Hệ",
            "pdfFilename": "BaiGiang3.pdf",
            "totalPages": 75,
            "badge": "Ngôn ngữ hình thức & Nền tảng truy vấn",
            "description": "Ngôn ngữ thủ tục hình thức nền tảng của mô hình quan hệ: Các phép toán cơ bản (Chọn, Chiếu, Hợp, Trừ, Tích Đề-các) và nâng cao (Nối tự nhiên, Theta Join, Phép chia, Nối ngoài Outer Joins).",
            "lessons": [
                {
                    "id": "bai-3-1",
                    "chapterId": "chuong-3",
                    "title": "Bài 1: Các Phép Toán Cơ Bản Trong Đại Số Quan Hệ",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang3.pdf",
                        "chapter": "Chương 3: Đại số quan hệ",
                        "slides": "Slide 2 - 40"
                    },
                    "objectives": [
                        "Nắm vững định nghĩa và tính chất của 5 phép toán cơ bản: Chọn (sigma), Chiếu (pi), Hợp (union), Trừ (difference), Tích Đề-các (Cartesian product).",
                        "Hiểu điều kiện khả hợp (Union-compatibility) đối với các phép toán tập hợp.",
                        "Viết được biểu thức đại số quan hệ cho các truy vấn đơn giản và kết hợp."
                    ],
                    "prerequisites": [
                        "Cấu trúc bảng và bộ dữ liệu quan hệ (Chương 2).",
                        "Lý thuyết tập hợp toán học."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm Đại số quan hệ",
                            "content": "Đại số quan hệ là một ngôn ngữ truy vấn hình thức mang tính thủ tục (Procedural Query Language). Đầu vào là một hoặc hai quan hệ và kết quả trả về là một quan hệ mới.",
                            "subsections": [
                                {
                                    "title": "Phép Chọn (Selection - sigma)",
                                    "body": "Cú pháp: sigma_{điều_kiện}(R). Phép chọn lọc ra các dòng (bộ giá trị) thỏa mãn biểu thức điều kiện logic. Điều kiện là sự kết hợp của các toán tử so sánh (=, !=, <, <=, >, >=) và toán tử logic (AND, OR, NOT)."
                                },
                                {
                                    "title": "Phép Chiếu (Projection - pi)",
                                    "body": "Cú pháp: pi_{danh_sách_cột}(R). Phép chiếu lọc ra các cột theo danh sách chỉ định và tự động loại bỏ các dòng trùng lặp (Duplicate Elimination) do kết quả là một tập hợp."
                                },
                                {
                                    "title": "Các phép toán tập hợp: Hợp, Trừ, Tích Đề-các",
                                    "body": "Phép Hợp (R U S) và Phép Trừ (R - S) yêu cầu R và S phải khả hợp (cùng số thuộc tính và các miền giá trị tương ứng tương thích). Phép tích Đề-các (R x S) ghép từng dòng của R với mọi dòng của S."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Phép Chọn (Selection)", "definition": "Toán tử một ngôi lọc các bộ thỏa mãn điều kiện vị từ P.", "note": "Ký hiệu sigma_P(R)." },
                        { "term": "Phép Chiếu (Projection)", "definition": "Toán tử một ngôi trích xuất một tập con các thuộc tính từ quan hệ.", "note": "Ký hiệu pi_A(R)." },
                        { "term": "Khả hợp (Union Compatibility)", "definition": "Hai quan hệ cùng bậc (số thuộc tính) và các cặp thuộc tính cùng kiểu dữ liệu.", "note": "Điều kiện của Hợp, Giao, Trừ." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Kích thước kết quả Phép Chọn và Chiếu",
                            "formula": "|sigma_P(R)| <= |R|;  |pi_A(R)| <= |R|",
                            "explanation": "Phép chọn giảm số dòng, phép chiếu giảm số cột và có thể giảm số dòng nếu có trùng lặp."
                        },
                        {
                            "name": "Kích thước kết quả Tích Đề-các",
                            "formula": "|R x S| = |R| * |S|; deg(R x S) = deg(R) + deg(S)",
                            "explanation": "Số dòng bằng tích số dòng, số cột bằng tổng số cột."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Truy vấn tìm họ tên sinh viên lớp CNTT01 có học bổng > 1 triệu",
                            "problem": "Viết biểu thức đại số quan hệ trên quan hệ SinhVien(MaSV, HoTen, HocBong, MaLop).",
                            "solution": "pi_{HoTen}(sigma_{MaLop = 'CNTT01' AND HocBong > 1000000}(SinhVien))",
                            "explanation": "Thực hiện phép chọn trước để lọc đúng các sinh viên thỏa mãn điều kiện, sau đó chiếu lấy cột HoTen."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Tối ưu hóa bộ xử lý truy vấn trong DBMS", "details": "Khi bạn gõ câu lệnh SQL SELECT, DBMS sẽ dịch câu SQL sang cây đại số quan hệ và tối ưu (đẩy phép chọn xuống trước phép nối) để giảm chi phí I/O." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Quên loại bỏ dòng trùng lặp khi thực hiện phép chiếu trên lý thuyết.",
                            "consequence": "Tính sai lực lượng của quan hệ kết quả.",
                            "howToFix": "Trong đại số quan hệ thuần túy, kết quả là tập hợp nên không bao giờ có dòng trùng lặp (khác với SQL mặc định giữ lại duplicate trừ khi có DISTINCT)."
                        }
                    ],
                    "summary": [
                        "5 phép toán cơ bản: Chọn, Chiếu, Hợp, Trừ, Tích Đề-các.",
                        "Phép chọn tác động lên dòng, phép chiếu tác động lên cột.",
                        "Biểu thức đại số quan hệ là nền tảng cho câu lệnh SELECT trong SQL."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Phép toán nào trong đại số quan hệ làm giảm số lượng thuộc tính (cột) của quan hệ?",
                            "options": ["Phép chọn (sigma)", "Phép chiếu (pi)", "Phép hợp (U)", "Phép tích Đề-các (x)"],
                            "answer": "Phép chiếu (pi)",
                            "explanation": "Phép chiếu trích xuất một danh sách thuộc tính cụ thể, loại bỏ các thuộc tính không được liệt kê."
                        }
                    ]
                },
                {
                    "id": "bai-3-2",
                    "chapterId": "chuong-3",
                    "title": "Bài 2: Các Phép Toán Bổ Sung: Kết Nối, Phép Chia & Kết Nối Ngoài",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang3.pdf",
                        "chapter": "Chương 3: Đại số quan hệ",
                        "slides": "Slide 41 - 75"
                    },
                    "objectives": [
                        "Nắm vững bản chất Phép kết nối Theta (Theta-Join), Phép nối bằng (Equi-Join) và Phép nối tự nhiên (Natural Join).",
                        "Hiểu sâu sắc Phép chia quan hệ (Division Operator) và ứng dụng trả lời câu hỏi 'cho tất cả' (for all).",
                        "Nắm vững các phép nối ngoài: Left Outer Join, Right Outer Join, Full Outer Join.",
                        "Chuyển đổi thành thạo các câu hỏi phức tạp sang biểu thức đại số quan hệ."
                    ],
                    "prerequisites": [
                        "Nắm vững 5 phép toán cơ bản ở Bài 1.",
                        "Khái niệm khóa ngoại và liên kết bảng."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Các phép kết nối (Joins)",
                            "content": "Phép kết nối kết hợp các bộ có liên quan logic từ hai quan hệ thành một quan hệ kết quả phong phú.",
                            "subsections": [
                                {
                                    "title": "Theta-Join và Natural Join (Nối tự nhiên)",
                                    "body": "Theta-Join là tích Đề-các đi kèm điều kiện chọn: R |><|_theta S = sigma_theta(R x S). Nối tự nhiên (ký hiệu |><|) là nối bằng trên các thuộc tính cùng tên của 2 quan hệ, sau đó loại bỏ thuộc tính trùng lặp."
                                },
                                {
                                    "title": "Nối ngoài (Outer Joins)",
                                    "body": "Phép nối thông thường (Inner Join) loại bỏ các bộ không có cặp tương ứng. Nối ngoài bảo toàn các bộ bị loại bằng cách điền giá trị NULL: Left Outer Join giữ lại mọi bộ bên trái; Right Outer Join giữ lại mọi bộ bên phải; Full Outer Join giữ lại cả hai bên."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Phép chia quan hệ (Division)",
                            "content": "Phép chia R / S áp dụng cho quan hệ R có tập thuộc tính A và S có tập thuộc tính B (với B là tập con thực sự của A). Kết quả là tập các bộ t trên (A - B) sao cho với mọi bộ s trong S, bộ (t, s) đều xuất hiện trong R.",
                            "subsections": [
                                {
                                    "title": "Ứng dụng giải câu hỏi 'Tất cả'",
                                    "body": "Phép chia là công cụ toán học duy nhất diễn đạt câu hỏi: 'Tìm các sinh viên đã học TẤT CẢ các môn học của Khoa CNTT'."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Nối tự nhiên (Natural Join)", "definition": "Nối bằng trên các cột cùng tên và tự động khử cột trùng lặp.", "note": "Ký hiệu R |><| S." },
                        { "term": "Phép chia (Division)", "definition": "Phép toán tìm các bộ trong R xuất hiện cùng với TẤT CẢ các bộ trong S.", "note": "Ký hiệu R / S." },
                        { "term": "Left Outer Join", "definition": "Phép nối giữ lại toàn bộ các dòng của bảng bên trái, điền NULL cho bên phải nếu không khớp.", "note": "Ký hiệu R =|>< S." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Công thức định nghĩa phép chia qua các phép toán cơ bản",
                            "formula": "R / S = pi_{A-B}(R) - pi_{A-B}((pi_{A-B}(R) x S) - R)",
                            "explanation": "Lấy tất cả các ứng viên trừ đi các ứng viên thiếu ít nhất một phần tử của S."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tìm nhân viên làm việc cho tất cả các đề án do phòng 'PB01' chủ trì",
                            "problem": "Cho quan hệ PhanCong(MaNV, MaDA) và DeAn(MaDA, PhongChuTri).",
                            "solution": "PhanCong[MaNV, MaDA] / (pi_{MaDA}(sigma_{PhongChuTri = 'PB01'}(DeAn)))",
                            "explanation": "Tập chia S là danh sách MaDA của phòng PB01. Quan hệ bị chia R là PhanCong. Phép chia trả về các MaNV thỏa mãn."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Kiểm tra điều kiện tốt nghiệp", "details": "Tìm sinh viên đã hoàn thành tất cả các học phần bắt buộc của khung chương trình đào tạo." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Nhầm lẫn giữa Phép chia và Phép trừ trong đại số quan hệ.",
                            "consequence": "Không giải quyết được bài toán chứa từ khóa 'Tất cả' (For all).",
                            "howToFix": "Khi đề bài hỏi 'tất cả', luôn nghĩ ngay đến Phép chia (hoặc 2 lần NOT EXISTS trong SQL)."
                        }
                    ],
                    "summary": [
                        "Nối tự nhiên là tích Đề-các + lọc bằng các cột cùng tên + loại cột trùng.",
                        "Nối ngoài (Outer join) giải quyết vấn đề mất mát thông tin khi không có dữ liệu đối sánh.",
                        "Phép chia dùng để giải các bài toán bao phủ toàn bộ."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Phép toán nào sau đây dùng để tìm sinh viên đã tham gia TẤT CẢ các đề án của công ty?",
                            "options": ["Phép chọn (sigma)", "Phép tích Đề-các (x)", "Phép chia (/)", "Phép nối tự nhiên (|><|)"],
                            "answer": "Phép chia (/)",
                            "explanation": "Phép chia là phép toán đại số quan hệ đặc trưng để trả lời truy vấn bao hàm toàn bộ (Universal Quantifier)."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch3",
                "chapterId": "chuong-3",
                "title": "Dự án tổng hợp Chương 3: Phân tích và biểu diễn truy vấn Quản lý đề án bằng ĐSQH",
                "scenario": "Sử dụng CSDL Công ty: NhanVien(MaNV, HoTen, Luong, MaPB), PhongBan(MaPB, TenPB), DeAn(MaDA, TenDA, PhongChuTri), PhanCong(MaNV, MaDA, SoGio).",
                "database": "qlda",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Truy vấn danh sách nhân viên phòng 'Nghiên cứu'",
                        "instruction": "Biểu diễn bằng biểu thức ĐSQH tìm Mã NV và Họ tên nhân viên thuộc phòng ban có tên 'Nghiên cứu & Phát triển'.",
                        "solution": "pi_{MaNV, HoTen}(NhanVien |><|_{NhanVien.MaPB = PhongBan.MaPB} (sigma_{TenPB = 'Nghiên cứu & Phát triển'}(PhongBan)))",
                        "explanation": "Lọc phòng ban trước để tối ưu, sau đó kết nối với NhanVien và chiếu các cột cần thiết."
                    },
                    {
                        "id": "t2",
                        "title": "Tìm nhân viên không có thân nhân nào",
                        "instruction": "Biểu diễn bằng biểu thức ĐSQH.",
                        "solution": "pi_{MaNV}(NhanVien) - pi_{MaNV}(ThanNhan)",
                        "explanation": "Tập tất cả mã nhân viên trừ đi tập mã nhân viên đã có thân nhân."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch3",
                "chapterId": "chuong-3",
                "title": "Kiểm tra kiến thức Chương 3: Đại số quan hệ",
                "description": "Kiểm tra độ hiểu về các phép toán đại số quan hệ, cú pháp biểu thức và kết nối ngoài.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q3-1",
                        "type": "single_choice",
                        "question": "Nếu quan hệ R có 10 dòng và S có 5 dòng, phép tích Đề-các R x S có bao nhiêu dòng?",
                        "options": ["15 dòng", "50 dòng", "5 dòng", "2 dòng"],
                        "correctAnswer": "50 dòng",
                        "explanation": "Số dòng của tích Đề-các bằng tích số dòng của hai quan hệ: 10 * 5 = 50 dòng."
                    },
                    {
                        "id": "q3-2",
                        "type": "single_choice",
                        "question": "Phép Left Outer Join giữa bảng R và S sẽ giữ lại những dòng nào?",
                        "options": [
                            "Chỉ các dòng thỏa mãn điều kiện nối ở cả 2 bảng",
                            "Tất cả các dòng của bảng R, các dòng không khớp bên S được điền NULL",
                            "Tất cả các dòng của bảng S",
                            "Chỉ các dòng không khớp nhau"
                        ],
                        "correctAnswer": "Tất cả các dòng của bảng R, các dòng không khớp bên S được điền NULL",
                        "explanation": "Left Outer Join bảo toàn toàn bộ bản ghi bảng bên trái (R), các cột từ S không khớp sẽ mang giá trị NULL."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 4
        # =========================================================
        {
            "id": "chuong-4",
            "chapterNumber": 4,
            "title": "Chương 4: Lý Thuyết Chuẩn Hóa I - Phụ Thuộc Hàm & Thuật Toán Tìm Bao Đóng",
            "shortTitle": "Phụ Thuộc Hàm & Bao Đóng",
            "pdfFilename": "BaiGiang4.pdf",
            "totalPages": 42,
            "badge": "Lý thuyết thiết kế quan hệ hình thức",
            "description": "Nghiên cứu nguyên nhân dư thừa dữ liệu và dị thường cập nhật, định nghĩa hình thức Phụ thuộc hàm (FD), Hệ tiên đề Armstrong, các quy tắc dẫn xuất và thuật toán tìm bao đóng X+.",
            "lessons": [
                {
                    "id": "bai-4-1",
                    "chapterId": "chuong-4",
                    "title": "Bài 1: Sự Dư Thừa Dữ Liệu, Dị Thường Cập Nhật & Khái Niệm Phụ Thuộc Hàm",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang4.pdf",
                        "chapter": "Chương 4: Lý thuyết chuẩn hóa",
                        "slides": "Slide 2 - 20"
                    },
                    "objectives": [
                        "Chỉ ra 3 loại dị thường dữ liệu nguy hiểm: Dị thường thêm (Insertion Anomaly), Dị thường xóa (Deletion Anomaly), Dị thường sửa (Update Anomaly).",
                        "Nắm vững định nghĩa hình thức toán học của Phụ thuộc hàm (Functional Dependency - FD).",
                        "Phân loại: Phụ thuộc hàm hiển nhiên, Phụ thuộc hàm đầy đủ, Phụ thuộc hàm bộ phận, Phụ thuộc hàm bắc cầu."
                    ],
                    "prerequisites": [
                        "Khái niệm bảng, thuộc tính, bộ giá trị trong mô hình quan hệ."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Vấn đề thiết kế CSDL tồi và Dị thường cập nhật",
                            "content": "Một CSDL thiết kế kém khi gộp quá nhiều thông tin không liên quan vào cùng một bảng, dẫn đến dư thừa dữ liệu và các dị thường nghiêm trọng:",
                            "subsections": [
                                {
                                    "title": "3 Dị thường kinh điển (Anomalies)",
                                    "body": "1) Dị thường thêm: Không thể thêm một khoa mới nếu chưa có sinh viên nào nhập học (vì MaSV là khóa chính không được NULL); 2) Dị thường xóa: Khi xóa sinh viên duy nhất của một lớp, thông tin về lớp đó cũng bị mất vĩnh viễn; 3) Dị thường sửa: Khi đổi tên khoa, phải sửa ở hàng trăm dòng sinh viên, nếu sửa thiếu sẽ gây mâu thuẫn dữ liệu."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Khái niệm Phụ thuộc hàm (Functional Dependency)",
                            "content": "Phụ thuộc hàm là mối quan hệ ràng buộc giữa hai tập thuộc tính trong cùng một lược đồ quan hệ.",
                            "subsections": [
                                {
                                    "title": "Định nghĩa hình thức",
                                    "body": "Cho lược đồ quan hệ R và hai tập con thuộc tính X, Y c R. Ta nói X xác định hàm Y (hoặc Y phụ thuộc hàm vào X), ký hiệu X -> Y, nếu trong mọi quan hệ hợp lệ r(R), hễ hai bộ t1, t2 có t1[X] = t2[X] thì bắt buộc t1[Y] = t2[Y]."
                                },
                                {
                                    "title": "Phụ thuộc hàm hiển nhiên (Trivial FD)",
                                    "body": "Phụ thuộc hàm X -> Y được gọi là hiển nhiên nếu Y c X (tập Y là tập con của tập X). Ví dụ: (MaSV, HoTen) -> MaSV luôn luôn đúng với mọi bảng."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Phụ thuộc hàm (Functional Dependency - FD)", "definition": "Mối ràng buộc X -> Y: Giá trị của X quyết định duy nhất giá trị của Y.", "note": "Ký hiệu X -> Y." },
                        { "term": "Dị thường cập nhật (Update Anomaly)", "definition": "Hiện tượng mâu thuẫn hoặc mất mát dữ liệu không mong muốn khi thực hiện INSERT, UPDATE, DELETE.", "note": "Nguyên nhân do dư thừa thông tin." },
                        { "term": "Phụ thuộc hàm đầy đủ", "definition": "Y phụ thuộc vào X nhưng không phụ thuộc vào bất kỳ tập con thực sự nào của X.", "note": "Điều kiện của dạng chuẩn 2 (2NF)." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Định nghĩa toán học của Phụ thuộc hàm",
                            "formula": "X -> Y <=> (V t1, t2 thuộc r: t1[X] = t2[X] => t1[Y] = t2[Y])",
                            "explanation": "Biết giá trị X thì xác định được duy nhất một giá trị Y."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Xác định phụ thuộc hàm trong thực tế",
                            "problem": "Trong bài toán Quản lý sinh viên, xét các phụ thuộc hàm: MaSV -> HoTen; MaSV -> MaLop; MaLop -> TenLop; MaLop -> MaKhoa.",
                            "solution": "Các phụ thuộc hàm trên đều đúng về mặt ngữ nghĩa thế giới thực.",
                            "explanation": "Mỗi mã sinh viên ứng với 1 họ tên và 1 lớp. Mỗi mã lớp ứng với 1 tên lớp và 1 khoa."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Thiết kế chuẩn hóa form đăng ký khám bệnh", "details": "Số CCCD xác định Họ tên, Ngày sinh. Mã thẻ BHYT xác định Tỷ lệ hưởng bảo hiểm." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Căn cứ vào dữ liệu mẫu hiện thời trong bảng để khẳng định phụ thuộc hàm luôn đúng.",
                            "consequence": "Khẳng định HoTen -> NgaySinh chỉ vì trong bảng mẫu không có ai trùng tên.",
                            "howToFix": "Phụ thuộc hàm là ràng buộc ngữ nghĩa của toàn bộ thế giới thực, không phải là tính chất ngẫu nhiên của một vài dòng dữ liệu mẫu."
                        }
                    ],
                    "summary": [
                        "Dư thừa dữ liệu sinh ra dị thường thêm, xóa, sửa.",
                        "Phụ thuộc hàm X -> Y là công cụ hình thức mô tả mối quan hệ giữa các thuộc tính.",
                        "Chuẩn hóa CSDL là quá trình phân rã bảng để loại bỏ các phụ thuộc hàm xấu."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Phụ thuộc hàm nào sau đây là phụ thuộc hàm hiển nhiên (Trivial FD)?",
                            "options": ["MaSV -> HoTen", "AB -> A", "MaLop -> MaKhoa", "MaSV -> NgaySinh"],
                            "answer": "AB -> A",
                            "explanation": "AB -> A là phụ thuộc hàm hiển nhiên vì thuộc tính vế phải (A) là tập con của tập thuộc tính vế trái (AB)."
                        }
                    ]
                },
                {
                    "id": "bai-4-2",
                    "chapterId": "chuong-4",
                    "title": "Bài 2: Hệ Tiên Đề Armstrong & Thuật Toán Tìm Bao Đóng Tập Thuộc Tính",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang4.pdf",
                        "chapter": "Chương 4: Lý thuyết chuẩn hóa",
                        "slides": "Slide 21 - 42"
                    },
                    "objectives": [
                        "Nắm vững 3 tiên đề Armstrong cơ bản: Phản xạ, Tăng trưởng, Bắc cầu.",
                        "Hiểu và áp dụng các quy tắc dẫn xuất: Quy tắc Hợp (Union), Quy tắc Phân rã (Decomposition), Quy tắc Tựa bắc cầu (Pseudo-transitivity).",
                        "Hiểu rõ khái niệm Bao đóng của tập thuộc tính (X+) đối với tập phụ thuộc hàm F.",
                        "Thực hiện thành thạo từng bước Thuật toán tìm bao đóng X+ với độ phức tạp hiệu quả."
                    ],
                    "prerequisites": [
                        "Định nghĩa phụ thuộc hàm ở Bài 1.",
                        "Tư duy thuật toán lặp tìm kiếm tập cố định (Fixed-point)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Hệ tiên đề Armstrong (Armstrong's Axioms)",
                            "content": "Năm 1974, William Armstrong đưa ra hệ tiên đề hoàn chỉnh và đúng đắn để suy dẫn ra tất cả các phụ thuộc hàm logic từ tập F ban đầu:",
                            "subsections": [
                                {
                                    "title": "3 Tiên đề nguyên bản",
                                    "body": "1) Tính phản xạ (Reflexivity): Nếu Y c X thì X -> Y; 2) Tính tăng trưởng (Augmentation): Nếu X -> Y thì XZ -> YZ với mọi Z; 3) Tính bắc cầu (Transitivity): Nếu X -> Y và Y -> Z thì X -> Z."
                                },
                                {
                                    "title": "Các quy tắc dẫn xuất thông dụng",
                                    "body": "1) Luật hợp: Nếu X -> Y và X -> Z thì X -> YZ; 2) Luật phân rã: Nếu X -> YZ thì X -> Y và X -> Z; 3) Luật tựa bắc cầu: Nếu X -> Y và WY -> Z thì WX -> Z."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Khái niệm và Thuật toán tìm Bao đóng tập thuộc tính",
                            "content": "Bao đóng của tập thuộc tính X đối với tập phụ thuộc hàm F (ký hiệu X+) là tập hợp tất cả các thuộc tính A sao cho phụ thuộc hàm X -> A được suy dẫn logic từ F.",
                            "subsections": [
                                {
                                    "title": "Thuật toán tìm X+",
                                    "body": "Bước 1: Khởi tạo X+ = X. Bước 2: Lặp qua từng phụ thuộc hàm Y -> Z trong F, nếu Y c X+ thì bổ sung Z vào X+ (X+ = X+ U Z). Bước 3: Lặp lại Bước 2 cho đến khi X+ không thể nạp thêm thuộc tính nào nữa (điểm dừng)."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Hệ tiên đề Armstrong", "definition": "Tập các quy tắc suy dẫn phụ thuộc hàm đảm bảo tính đúng đắn (Sound) và tính đầy đủ (Complete).", "note": "Armstrong 1974." },
                        { "term": "Bao đóng của tập thuộc tính (X+)", "definition": "Tập tất cả các thuộc tính có thể xác định được từ X dựa trên tập phụ thuộc hàm F.", "note": "Ký hiệu X+." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Kiểm tra X -> Y có thuộc F+ hay không",
                            "formula": "X -> Y thuộc F+ <=> Y c X+",
                            "explanation": "Để kiểm tra một phụ thuộc hàm X -> Y có đúng hay không, chỉ cần tính bao đóng X+ và xem Y có phải tập con của X+ hay không."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Thuật toán tính bao đóng từng bước (Slide 37)",
                            "problem": "Cho lược đồ quan hệ R(A, B, C, D, E) và tập phụ thuộc hàm F = { A -> B, BC -> D, E -> C }. Hãy tính bao đóng (AE)+.",
                            "solution": "Bước 0: X(0) = {A, E}\nBước 1: Xét A -> B, do A thuộc X(0) nên nạp thêm B => X(1) = {A, E, B}\nBước 2: Xét E -> C, do E thuộc X(1) nên nạp thêm C => X(2) = {A, E, B, C}\nBước 3: Xét BC -> D, do BC c X(2) nên nạp thêm D => X(3) = {A, E, B, C, D}\nBước 4: X(4) = {A, B, C, D, E} = R. Dừng lại.",
                            "explanation": "Kết luận: (AE)+ = ABCDE. Do bao đóng chứa toàn bộ thuộc tính của R nên AE là một siêu khóa!"
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Kiểm tra tính hợp lệ của khóa ứng viên", "details": "Phần mềm thiết kế CSDL tự động chạy thuật toán bao đóng để xác minh xem một tổ hợp cột người dùng chọn có thực sự định danh được toàn bộ bảng hay không." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Nạp vế trái của phụ thuộc hàm vào bao đóng thay vì nạp vế phải.",
                            "consequence": "Kết quả bao đóng bị sai hoàn toàn.",
                            "howToFix": "Quy tắc: Khi vế trái ĐÃ NẰM TRONG bao đóng thì mới được nạp VẾ PHẢI vào bao đóng."
                        }
                    ],
                    "summary": [
                        "Hệ tiên đề Armstrong gồm Phản xạ, Tăng trưởng, Bắc cầu.",
                        "Bao đóng X+ chứa tất cả các thuộc tính được xác định từ X.",
                        "X -> Y đúng khi và chỉ khi Y là tập con của X+."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Cho R(A, B, C) và F = { A -> B, B -> C }. Bao đóng A+ là tập nào?",
                            "options": ["{A}", "{A, B}", "{A, B, C}", "{B, C}"],
                            "answer": "{A, B, C}",
                            "explanation": "Khởi đầu {A}, A -> B nạp B thành {A, B}, B -> C nạp C thành {A, B, C}."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch4",
                "chapterId": "chuong-4",
                "title": "Dự án tổng hợp Chương 4: Tính toán bao đóng và kiểm tra tương đương tập phụ thuộc hàm",
                "scenario": "Cho lược đồ quan hệ Quản lý Đào tạo: R(MaSV, MaLop, MaKhoa, TenLop, TenKhoa) với tập F = { MaSV -> MaLop; MaLop -> MaKhoa, TenLop; MaKhoa -> TenKhoa }.",
                "database": "qlsv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Tính bao đóng MaSV+",
                        "instruction": "Tính toán từng bước bao đóng của thuộc tính MaSV.",
                        "solution": "1) X0 = {MaSV}; 2) MaSV -> MaLop => X1 = {MaSV, MaLop}; 3) MaLop -> MaKhoa, TenLop => X2 = {MaSV, MaLop, MaKhoa, TenLop}; 4) MaKhoa -> TenKhoa => X3 = {MaSV, MaLop, MaKhoa, TenLop, TenKhoa}. MaSV+ = R.",
                        "explanation": "MaSV xác định được toàn bộ thông tin của lớp và khoa, do đó MaSV là một siêu khóa."
                    },
                    {
                        "id": "t2",
                        "title": "Kiểm tra phụ thuộc hàm MaSV -> TenKhoa",
                        "instruction": "Phụ thuộc hàm MaSV -> TenKhoa có được suy dẫn logic từ F không?",
                        "solution": "Có, vì TenKhoa nằm trong MaSV+.",
                        "explanation": "Theo hệ tiên đề Armstrong và định lý bao đóng, X -> Y thuộc F+ khi và chỉ khi Y là con của X+."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch4",
                "chapterId": "chuong-4",
                "title": "Kiểm tra kiến thức Chương 4: Phụ thuộc hàm & Bao đóng",
                "description": "Câu hỏi tính toán bao đóng, nhận diện tiên đề Armstrong và kiểm tra phụ thuộc hàm.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q4-1",
                        "type": "single_choice",
                        "question": "Quy tắc suy dẫn nào sau đây khẳng định: 'Nếu X -> Y và X -> Z thì X -> YZ'?",
                        "options": ["Quy tắc phản xạ", "Quy tắc tăng trưởng", "Quy tắc hợp (Union)", "Quy tắc phân rã"],
                        "correctAnswer": "Quy tắc hợp (Union)",
                        "explanation": "Quy tắc hợp cho phép gộp các vế phải có cùng vế trái: X -> Y và X -> Z suy ra X -> YZ."
                    },
                    {
                        "id": "q4-2",
                        "type": "single_choice",
                        "question": "Để chứng minh tập thuộc tính K là một siêu khóa của quan hệ R, ta cần chứng minh điều gì?",
                        "options": ["K+ = K", "K+ = R", "R+ = K", "K là tập con của R"],
                        "correctAnswer": "K+ = R",
                        "explanation": "Siêu khóa là tập thuộc tính xác định hàm toàn bộ quan hệ, tức là bao đóng K+ phải chứa đầy đủ mọi thuộc tính của R."
                    }
                ]
            }
        }
    ]

if __name__ == '__main__':
    data = get_chapters_1_to_4()
    print("Chapters 1-4 loaded. Count:", len(data))

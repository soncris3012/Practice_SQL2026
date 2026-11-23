# -*- coding: utf-8 -*-
"""Chapters 5 to 8 Course Data"""

def get_chapters_5_to_8():
    return [
        # =========================================================
        # CHƯƠNG 5
        # =========================================================
        {
            "id": "chuong-5",
            "chapterNumber": 5,
            "title": "Chương 5: Lý Thuyết Chuẩn Hóa II - Khóa & Các Dạng Chuẩn (1NF, 2NF, 3NF, BCNF)",
            "shortTitle": "Khóa & Các Dạng Chuẩn",
            "pdfFilename": "BaiGiang5.pdf",
            "totalPages": 52,
            "badge": "Tiêu chuẩn đánh giá thiết kế quan hệ",
            "description": "Nghiên cứu bản chất toán học của Khóa, thuật toán tìm một khóa và tất cả các khóa (nguồn L, trung gian D, đích R, cô lập O), và 4 dạng chuẩn cốt lõi: 1NF, 2NF, 3NF, BCNF.",
            "lessons": [
                {
                    "id": "bai-5-1",
                    "chapterId": "chuong-5",
                    "title": "Bài 1: Khái Niệm Khóa & Thuật Toán Tìm Tất Cả Các Khóa",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang5.pdf",
                        "chapter": "Chương 5: Lý thuyết chuẩn hóa",
                        "slides": "Slide 2 - 25"
                    },
                    "objectives": [
                        "Nắm vững định nghĩa hình thức về Siêu khóa (Superkey) và Khóa (Candidate Key) qua bao đóng.",
                        "Phân loại các tập thuộc tính: Tập nguồn L (chỉ ở vế trái), Tập trung gian D (ở cả 2 vế), Tập đích R (chỉ ở vế phải), Tập cô lập O (không ở vế nào).",
                        "Nắm vững quy tắc vàng: Tập nguồn L và tập cô lập O BẮT BUỘC phải nằm trong mọi khóa của quan hệ.",
                        "Thực hiện thành thạo Thuật toán tìm một khóa và Thuật toán tìm tất cả các khóa của quan hệ."
                    ],
                    "prerequisites": [
                        "Thuật toán tìm bao đóng X+ (Bài 2 Chương 4).",
                        "Khái niệm khóa ứng viên và khóa chính (Chương 2)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Bản chất hình thức của Khóa",
                            "content": "Trong lý thuyết thiết kế quan hệ, khóa không phải là sự phỏng đoán mà được chứng minh chặt chẽ qua bao đóng:",
                            "subsections": [
                                {
                                    "title": "Định nghĩa Khóa qua Bao đóng",
                                    "body": "Cho lược đồ quan hệ R và tập phụ thuộc hàm F. Tập thuộc tính K c R được gọi là một khóa của R nếu: 1) K+ = R (K là siêu khóa); 2) Không tồn tại K' c K sao cho (K')+ = R (tính tối thiểu - không thừa bất kỳ thuộc tính nào)."
                                },
                                {
                                    "title": "Thuộc tính khóa vs Thuộc tính không khóa",
                                    "body": "Thuộc tính khóa (Prime Attribute) là thuộc tính tham gia vào ÍT NHẤT MỘT khóa nào đó của quan hệ. Thuộc tính không khóa (Non-prime Attribute) là thuộc tính không xuất hiện trong bất kỳ khóa nào."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Thuật toán phân vùng thuộc tính & Tìm tất cả các khóa",
                            "content": "Để tìm tất cả các khóa mà không cần duyệt vét cạn 2^n tập con, ta phân hoạch tập thuộc tính R thành 4 tập con:",
                            "subsections": [
                                {
                                    "title": "4 Tập thuộc tính L, R, D, O",
                                    "body": "L (Left): Tập các thuộc tính chỉ xuất hiện ở vế trái của các PTH trong F. R (Right): Tập các thuộc tính chỉ xuất hiện ở vế phải. D (Both): Tập các thuộc tính xuất hiện ở cả hai vế. O (Other): Tập các thuộc tính không xuất hiện ở vế nào."
                                },
                                {
                                    "title": "Quy tắc vàng & Các bước tìm tất cả các khóa",
                                    "body": "Bước 1: Tính tập ban đầu K0 = L U O. Nếu K0+ = R thì K0 là KHÓA DUY NHẤT của quan hệ! Bước 2: Nếu K0+ != R, ta lần lượt kết hợp K0 với từng tổ hợp thuộc tính của tập trung gian D (từ 1 phần tử, 2 phần tử...) và tính bao đóng. Tổ hợp nào có bao đóng bằng R và không chứa bất kỳ khóa nào đã tìm thấy trước đó thì đó là một khóa mới."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Siêu khóa (Superkey)", "definition": "Tập thuộc tính K thỏa mãn K+ = R.", "note": "Có thể chứa thuộc tính dư thừa." },
                        { "term": "Khóa (Candidate Key)", "definition": "Siêu khóa tối thiểu, bỏ bất kỳ thuộc tính nào thì bao đóng không còn bằng R.", "note": "K+ = R và không tối thiểu hóa được." },
                        { "term": "Thuộc tính khóa (Prime Attribute)", "definition": "Thuộc tính là thành viên của ít nhất một khóa ứng viên.", "note": "Rất quan trọng trong định nghĩa 3NF." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Định lý về tập nguồn L và cô lập O",
                            "formula": "V Key K của R: (L U O) c K",
                            "explanation": "Vì các thuộc tính trong L và O không bao giờ được xác định bởi thuộc tính nào khác (không xuất hiện ở vế phải), nên chúng bắt buộc phải có mặt trong mọi khóa!"
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tìm tất cả các khóa của lược đồ R(A, B, C, D, E, G)",
                            "problem": "Cho F = { AB -> C, C -> A, BC -> D, ACD -> B, D -> EG, BE -> C, CG -> BD }. Tìm tất cả các khóa của R.",
                            "solution": "Phân tích vế:\n- Xuất hiện vế trái: A, B, C, D, E, G\n- Xuất hiện vế phải: C, A, D, B, E, G\n=> L = rỗng; O = rỗng; R_right = rỗng; D = {A, B, C, D, E, G}\nThử các cặp 2 thuộc tính:\n- (AB)+: AB -> C => ABC -> D => ABCD -> EG => (AB)+ = ABCDEG = R => AB là một khóa!\n- Tương tự tính được các khóa: {AB, BC, CD, BE, CG...}",
                            "explanation": "Bằng cách kiểm tra bao đóng các tổ hợp kích thước tăng dần, ta tìm được đầy đủ danh sách các khóa ứng viên."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Xác định khóa bảng hóa đơn bán lẻ", "details": "Bảng ChiTietHoaDon(MaHD, MaSP, SoLuong, DonGia) có khóa chính là cặp (MaHD, MaSP) vì mỗi sản phẩm trong một hóa đơn chỉ xuất hiện một dòng duy nhất." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Đưa các thuộc tính thuộc tập đích R (chỉ ở vế phải) vào thử làm khóa.",
                            "consequence": "Lãng phí thời gian tính toán và có thể tạo ra siêu khóa không tối thiểu.",
                            "howToFix": "Thuộc tính chỉ xuất hiện ở vế phải (tập R) KHÔNG BAO GIỜ nằm trong bất kỳ khóa tối thiểu nào. Hãy loại bỏ chúng ngay từ đầu!"
                        }
                    ],
                    "summary": [
                        "Khóa là siêu khóa tối thiểu có bao đóng bằng toàn bộ thuộc tính R.",
                        "Phân loại L, R, D, O giúp thu hẹp không gian tìm kiếm khóa tối đa.",
                        "L và O luôn có mặt trong mọi khóa; R không bao giờ có mặt trong khóa."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Cho quan hệ R(A, B, C, D) và F = { A -> B, B -> C }. Tập thuộc tính nào chắc chắn phải có mặt trong mọi khóa của R?",
                            "options": ["{A}", "{B}", "{C}", "{A, D}"],
                            "answer": "{A, D}",
                            "explanation": "A thuộc vế trái (tập L), D không xuất hiện trong F (tập O). Theo định lý, mọi khóa bắt buộc phải chứa (L U O) = {A, D}."
                        }
                    ]
                },
                {
                    "id": "bai-5-2",
                    "chapterId": "chuong-5",
                    "title": "Bài 2: Các Dạng Chuẩn Cốt Lõi: 1NF, 2NF, 3NF & Boyce-Codd (BCNF)",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang5.pdf",
                        "chapter": "Chương 5: Lý thuyết chuẩn hóa",
                        "slides": "Slide 26 - 52"
                    },
                    "objectives": [
                        "Nắm vững định nghĩa và điều kiện thỏa mãn của 4 dạng chuẩn: 1NF, 2NF, 3NF, BCNF.",
                        "Hiểu bản chất của dị thường ở từng cấp độ chuẩn hóa và cách khắc phục.",
                        "Nắm vững 2 cách định nghĩa tương đương của Dạng chuẩn 3 (3NF).",
                        "Phân tích, chứng minh và kết luận dạng chuẩn cao nhất của một lược đồ quan hệ bất kỳ."
                    ],
                    "prerequisites": [
                        "Khái niệm khóa và thuộc tính khóa (Bài 1 Chương 5).",
                        "Phụ thuộc hàm đầy đủ, bộ phận, bắc cầu (Chương 4)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Dạng chuẩn 1 (1NF) và Dạng chuẩn 2 (2NF)",
                            "content": "Các dạng chuẩn đặt ra tiêu chuẩn tăng dần về mức độ 'sạch' và giảm thiểu dư thừa dữ liệu:",
                            "subsections": [
                                {
                                    "title": "Dạng chuẩn 1 (1NF - First Normal Form)",
                                    "body": "Một quan hệ đạt 1NF nếu và chỉ nếu tất cả các miền giá trị của các thuộc tính đều chỉ chứa các giá trị nguyên tố (Atomic values), không chứa thuộc tính đa trị hoặc thuộc tính phức hợp."
                                },
                                {
                                    "title": "Dạng chuẩn 2 (2NF - Second Normal Form)",
                                    "body": "Một quan hệ đạt 2NF nếu: 1) Đạt 1NF; 2) Mọi thuộc tính không khóa đều phụ thuộc hàm ĐẦY ĐỦ vào khóa chính (không có thuộc tính không khóa nào phụ thuộc vào một bộ phận của bất kỳ khóa nào)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Dạng chuẩn 3 (3NF) và Dạng chuẩn Boyce-Codd (BCNF)",
                            "content": "3NF và BCNF là hai dạng chuẩn then chốt trong thiết kế CSDL thương mại:",
                            "subsections": [
                                {
                                    "title": "Dạng chuẩn 3 (3NF - Third Normal Form)",
                                    "body": "Định nghĩa tổng quát: Lược đồ quan hệ R đạt 3NF nếu với mọi phụ thuộc hàm X -> A trong F (với A không thuộc X), thỏa mãn ít nhất một trong hai điều kiện: 1) X là một siêu khóa của R; HOẶC 2) A là một thuộc tính khóa (Prime Attribute). Nói cách khác: Không có thuộc tính không khóa nào phụ thuộc bắc cầu vào khóa chính."
                                },
                                {
                                    "title": "Dạng chuẩn Boyce-Codd (BCNF)",
                                    "body": "Lược đồ R đạt BCNF nếu với mọi phụ thuộc hàm không hiển nhiên X -> A trong F, X BẮT BUỘC phải là một siêu khóa của R. BCNF chặt chẽ hơn 3NF vì nó loại bỏ hoàn toàn khả năng vế trái không phải là siêu khóa ngay cả khi vế phải là thuộc tính khóa."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Dạng chuẩn 1 (1NF)", "definition": "Mọi thuộc tính đều mang giá trị đơn nhất (nguyên tố).", "note": "Yêu cầu tiên quyết của mô hình quan hệ." },
                        { "term": "Dạng chuẩn 2 (2NF)", "definition": "Đạt 1NF và không tồn tại phụ thuộc hàm bộ phận vào khóa.", "note": "Chỉ xét khi khóa có >= 2 thuộc tính." },
                        { "term": "Dạng chuẩn 3 (3NF)", "definition": "Mọi X -> A thì X là siêu khóa hoặc A là thuộc tính khóa.", "note": "Dạng chuẩn công nghiệp phổ biến nhất." },
                        { "term": "Dạng chuẩn BCNF", "definition": "Mọi phụ thuộc hàm không hiển nhiên X -> A thì X phải là siêu khóa.", "note": "Chuẩn hóa triệt để không dư thừa." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Bậc bao hàm của các dạng chuẩn",
                            "formula": "BCNF c 3NF c 2NF c 1NF",
                            "explanation": "Một quan hệ đạt BCNF thì chắc chắn đạt 3NF, 2NF và 1NF."
                        },
                        {
                            "name": "Quy tắc kiểm tra nhanh 2NF",
                            "formula": "Nếu mọi khóa của R đều chỉ gồm 1 thuộc tính đơn lẻ => R tự động đạt 2NF!",
                            "explanation": "Vì khóa đơn thì không thể có tập con thực sự, do đó không thể tồn tại phụ thuộc hàm bộ phận vào khóa."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Nhận diện dạng chuẩn của quan hệ Quản lý Điểm",
                            "problem": "Cho R(MaSV, MaMH, Diem, TenMH). Khóa chính là (MaSV, MaMH). F = { (MaSV, MaMH) -> Diem; MaMH -> TenMH }. Hỏi R đạt dạng chuẩn nào?",
                            "solution": "1) R đạt 1NF vì các giá trị nguyên tố.\n2) Khóa chính là (MaSV, MaMH). Thuộc tính không khóa là Diem, TenMH.\n3) Xét MaMH -> TenMH: MaMH là con thực sự của khóa chính (MaSV, MaMH), mà TenMH lại là thuộc tính không khóa.\n=> TenMH phụ thuộc bộ phận vào khóa chính => R vi phạm 2NF!\nKết luận: Dạng chuẩn cao nhất của R là 1NF.",
                            "explanation": "Để đưa về 2NF, ta phải tách thành 2 bảng: KetQua(MaSV, MaMH, Diem) và MonHoc(MaMH, TenMH)."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Thiết kế CSDL thương mại điện tử chuẩn 3NF", "details": "Tách riêng DonHang(MaDH, NgayDat, MaKH) và KhachHang(MaKH, TenKH, DiaChi) thay vì gộp chung, tránh việc lặp lại tên và địa chỉ khách hàng trên mỗi hóa đơn." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Bỏ qua điều kiện 'A là thuộc tính khóa' khi kiểm tra 3NF.",
                            "consequence": "Kết luận nhầm quan hệ vi phạm 3NF trong khi nó hoàn toàn thỏa mãn 3NF.",
                            "howToFix": "Nhớ rằng 3NF cho phép vế trái X không là siêu khóa, MIỄN LÀ vế phải A là thuộc tính khóa (tham gia vào một khóa nào đó)."
                        }
                    ],
                    "summary": [
                        "1NF: Giá trị nguyên tố.",
                        "2NF: Không có phụ thuộc bộ phận vào khóa.",
                        "3NF: Không có phụ thuộc bắc cầu (X là siêu khóa HOẶC A là thuộc tính khóa).",
                        "BCNF: Mọi vế trái X đều phải là siêu khóa."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Lược đồ quan hệ R có khóa chính chỉ gồm 1 thuộc tính duy nhất MaNV. Khẳng định nào sau đây là chắc chắn đúng?",
                            "options": [
                                "R tự động đạt 2NF",
                                "R tự động đạt 3NF",
                                "R tự động đạt BCNF",
                                "R không thể chuẩn hóa được nữa"
                            ],
                            "answer": "R tự động đạt 2NF",
                            "explanation": "Khi mọi khóa đều chỉ có 1 thuộc tính, không tồn tại tập con thực sự của khóa, do đó không thể vi phạm phụ thuộc hàm bộ phận => Chắc chắn đạt 2NF."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch5",
                "chapterId": "chuong-5",
                "title": "Dự án tổng hợp Chương 5: Đánh giá và chuẩn hóa hệ thống Bán hàng",
                "scenario": "Cho quan hệ bán hàng: QLBH(MaHD, MaSP, TenSP, MaKH, TenKH, SoLuong, DonGia, NgayLap). F = { (MaHD, MaSP) -> SoLuong; MaHD -> MaKH, NgayLap; MaKH -> TenKH; MaSP -> TenSP, DonGia }.",
                "database": "qlbh",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Tìm khóa chính của quan hệ",
                        "instruction": "Tính toán và chỉ ra khóa chính tối thiểu của QLBH.",
                        "solution": "Khóa chính duy nhất là (MaHD, MaSP) vì (MaHD, MaSP)+ = toàn bộ thuộc tính.",
                        "explanation": "MaSP xác định thông tin sản phẩm, MaHD xác định thông tin hóa đơn và khách hàng."
                    },
                    {
                        "id": "t2",
                        "title": "Xác định dạng chuẩn cao nhất và chỉ ra các PTH vi phạm",
                        "instruction": "Kiểm tra 2NF và 3NF.",
                        "solution": "Quan hệ chỉ đạt 1NF. Vi phạm 2NF vì MaSP -> TenSP, DonGia và MaHD -> MaKH, NgayLap là các phụ thuộc bộ phận của khóa (MaHD, MaSP).",
                        "explanation": "Để đạt 3NF/BCNF cần tách thành 4 bảng: CTHoaDon, HoaDon, KhachHang, SanPham."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch5",
                "chapterId": "chuong-5",
                "title": "Kiểm tra kiến thức Chương 5: Khóa & Các dạng chuẩn",
                "description": "Các bài toán xác định khóa, phân loại thuộc tính và nhận diện dạng chuẩn 1NF, 2NF, 3NF, BCNF.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q5-1",
                        "type": "single_choice",
                        "question": "Điểm khác biệt căn bản giữa 3NF và BCNF là gì?",
                        "options": [
                            "3NF áp dụng cho bảng có khóa đơn, BCNF cho khóa kép",
                            "BCNF yêu cầu mọi vế trái X đều phải là siêu khóa, không chấp nhận ngoại lệ A là thuộc tính khóa như 3NF",
                            "BCNF cho phép thuộc tính đa trị",
                            "3NF chặt chẽ hơn BCNF"
                        ],
                        "correctAnswer": "BCNF yêu cầu mọi vế trái X đều phải là siêu khóa, không chấp nhận ngoại lệ A là thuộc tính khóa như 3NF",
                        "explanation": "BCNF là phiên bản chặt chẽ hơn của 3NF vì xóa bỏ điều kiện miễn trừ 'A là thuộc tính khóa'."
                    },
                    {
                        "id": "q5-2",
                        "type": "single_choice",
                        "question": "Một quan hệ có phụ thuộc hàm X -> Y bị coi là phụ thuộc bắc cầu nếu thỏa mãn điều kiện gì?",
                        "options": [
                            "X là khóa chính",
                            "X không là siêu khóa và Y là thuộc tính không khóa",
                            "Y là khóa chính",
                            "X và Y cùng là thuộc tính khóa"
                        ],
                        "correctAnswer": "X không là siêu khóa và Y là thuộc tính không khóa",
                        "explanation": "Phụ thuộc bắc cầu xảy ra giữa các thuộc tính không khóa (Khóa -> X -> Y với X, Y không khóa)."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 6
        # =========================================================
        {
            "id": "chuong-6",
            "chapterNumber": 6,
            "title": "Chương 6: Lý Thuyết Chuẩn Hóa III - Phép Tách & Các Thuật Toán Chuẩn Hóa",
            "shortTitle": "Phép Tách & Thuật Toán Chuẩn Hóa",
            "pdfFilename": "BaiGiang6.pdf",
            "totalPages": 69,
            "badge": "Thuật toán thiết kế CSDL tự động",
            "description": "Nghiên cứu phép tách lược đồ quan hệ, tính chất nối không mất thông tin (Lossless Join), bảo toàn phụ thuộc hàm (Dependency Preservation), thuật toán Chase kiểm tra ma trận và thuật toán chuẩn hóa về 3NF, BCNF.",
            "lessons": [
                {
                    "id": "bai-6-1",
                    "chapterId": "chuong-6",
                    "title": "Bài 1: Phép Tách Lược Đồ Quan Hệ, Nối Không Mất Thông Tin & Bảo Toàn PTH",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang6.pdf",
                        "chapter": "Chương 6: Lý thuyết chuẩn hóa",
                        "slides": "Slide 2 - 35"
                    },
                    "objectives": [
                        "Hiểu bản chất phép tách (phân rã) lược đồ quan hệ rho = (R1, R2, ..., Rk).",
                        "Nắm vững định nghĩa và tầm quan trọng của phép tách bảo toàn thông tin (Lossless Join Decomposition).",
                        "Áp dụng thành thạo Định lý tách 2 quan hệ: R1 giao R2 -> R1 trừ R2 HOẶC R1 giao R2 -> R2 trừ R1.",
                        "Làm chủ Thuật toán ma trận bảng (Chase Algorithm) kiểm tra tính nối không mất thông tin cho k quan hệ (k >= 3)."
                    ],
                    "prerequisites": [
                        "Bao đóng tập thuộc tính (Chương 4).",
                        "Khái niệm phép kết nối tự nhiên trong ĐSQH (Chương 3)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm Phép tách và Mất mát thông tin",
                            "content": "Chuẩn hóa là quá trình thay thế một quan hệ 'xấu' R bằng một tập các quan hệ 'tốt' rho = (R1, R2, ..., Rk). Tuy nhiên, phép tách phải thỏa mãn hai tiêu chí an toàn:",
                            "subsections": [
                                {
                                    "title": "Nối không mất thông tin (Lossless Join)",
                                    "body": "Phép tách rho = (R1, R2) là nối không mất thông tin nếu với mọi thể hiện quan hệ hợp lệ r(R), khi ta thực hiện phép kết nối tự nhiên R1 |><| R2, ta thu lại ĐÚNG CHÍNH XÁC quan hệ ban đầu r (không xuất hiện các bộ bóng ma ma/Spurious Tuples)."
                                },
                                {
                                    "title": "Định lý kiểm tra phép tách 2 quan hệ",
                                    "body": "Phép tách R thành (R1, R2) là nối không mất thông tin khi và chỉ khi phần giao của chúng xác định hàm ít nhất một trong hai phần bù: (R1 n R2) -> (R1 - R2) thuộc F+ HOẶC (R1 n R2) -> (R2 - R1) thuộc F+."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Thuật toán kiểm tra nối không mất thông tin tổng quát (Bảng Chase)",
                            "content": "Đối với phép tách thành k quan hệ (k >= 3), ta sử dụng bảng ma trận kích thước k x n (với n là số thuộc tính của R):",
                            "subsections": [
                                {
                                    "title": "Các bước thực hiện bảng Chase",
                                    "body": "1) Khởi tạo: Ô (i, j) điền a_j nếu thuộc tính A_j nằm trong Ri; ngược lại điền b_ij. 2) Lặp qua từng PTH X -> Y trong F: Với các dòng có cùng giá trị trên các cột X, ta đồng nhất các giá trị trên các cột Y (ưu tiên giữ lại ký hiệu a nếu có). 3) Điểm dừng: Nếu xuất hiện ít nhất một dòng chứa toàn bộ ký hiệu a (a1, a2, ..., an) thì phép tách NỐI KHÔNG MẤT THÔNG TIN!"
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Phép tách bảo toàn thông tin (Lossless Join)", "definition": "Phép tách đảm bảo kết nối lại các bảng con luôn thu được đúng dữ liệu gốc ban đầu.", "note": "Tiêu chí bắt buộc số 1." },
                        { "term": "Bảo toàn phụ thuộc hàm (Dependency Preservation)", "definition": "Mọi phụ thuộc hàm trong F đều có thể được kiểm tra trên từng bảng con mà không cần join lại.", "note": "Tiêu chí bảo đảm hiệu năng." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Định lý tách 2 quan hệ Lossless",
                            "formula": "R1 |><| R2 = R <=> (R1 n R2 -> R1 - R2) V (R1 n R2 -> R2 - R1)",
                            "explanation": "Giao của hai bảng phải là siêu khóa của ít nhất một trong hai bảng con."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Kiểm tra phép tách 2 quan hệ (Slide 15)",
                            "problem": "Cho R(A, B, C) và F = { A -> B }. Tách R thành R1(A, B) và R2(A, C). Phép tách có mất thông tin không?",
                            "solution": "1) Giao R1 n R2 = {A}.\n2) Hiệu R1 - R2 = {B}.\n3) Xét PTH: A -> B có thuộc F+ không? Rõ ràng A -> B thuộc F!\n=> Thỏa mãn định lý.\nKết luận: Phép tách nối không mất thông tin.",
                            "explanation": "Cột A chung là khóa chính của R1, khi join lại bằng A sẽ không sinh ra dòng ma."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Phân rã bảng lớn trong thiết kế Microservices", "details": "Khi tách database monolithic thành các database dịch vụ nhỏ hơn, kiến trúc sư phải bảo đảm các bảng sau khi chia có thể tái lập thông tin đơn hàng đầy đủ mà không bị sai sót số liệu." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Nối lại hai bảng con bằng phép tích Đề-các thay vì phép nối tự nhiên qua khóa ngoại.",
                            "consequence": "Sinh ra hàng loạt dòng dữ liệu rác (Spurious tuples).",
                            "howToFix": "Hai bảng con bắt buộc phải có thuộc tính chung và thuộc tính chung đó phải là khóa của ít nhất một bên."
                        }
                    ],
                    "summary": [
                        "Phép tách tốt phải nối không mất thông tin và bảo toàn phụ thuộc hàm.",
                        "Định lý 2 quan hệ: Giao phải suy ra được ít nhất một vế hiệu.",
                        "Bảng Chase kiểm tra cho trường hợp tách nhiều hơn 2 quan hệ."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Điều kiện cần và đủ để phép tách R thành (R1, R2) nối không mất thông tin là gì?",
                            "options": [
                                "R1 và R2 không có thuộc tính nào chung",
                                "Giao (R1 n R2) phải là siêu khóa của R1 hoặc siêu khóa của R2",
                                "R1 và R2 phải có cùng số lượng thuộc tính",
                                "F phải rỗng"
                            ],
                            "answer": "Giao (R1 n R2) phải là siêu khóa của R1 hoặc siêu khóa của R2",
                            "explanation": "Theo định lý, (R1 n R2) -> (R1 - R2) tương đương với việc (R1 n R2) là siêu khóa của R1."
                        }
                    ]
                },
                {
                    "id": "bai-6-2",
                    "chapterId": "chuong-6",
                    "title": "Bài 2: Các Thuật Toán Chuẩn Hóa Về 3NF & BCNF",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang6.pdf",
                        "chapter": "Chương 6: Lý thuyết chuẩn hóa",
                        "slides": "Slide 36 - 69"
                    },
                    "objectives": [
                        "Hiểu khái niệm Phủ tối thiểu của tập phụ thuộc hàm (Minimal Cover / Canonical Cover).",
                        "Làm chủ Thuật toán chuẩn hóa về 3NF bảo đảm VỪA NỐI KHÔNG MẤT THÔNG TIN VỪA BẢO TOÀN PHỤ THUỘC HÀM.",
                        "Làm chủ Thuật toán chuẩn hóa về BCNF bảo đảm NỐI KHÔNG MẤT THÔNG TIN.",
                        "Hiểu vì sao chuẩn hóa về BCNF đôi khi phải đánh đổi không bảo toàn được phụ thuộc hàm."
                    ],
                    "prerequisites": [
                        "Tính chất nối không mất thông tin (Bài 1 Chương 6).",
                        "Định nghĩa 3NF và BCNF (Bài 2 Chương 5)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm Phủ tối thiểu (Minimal Cover Fc)",
                            "content": "Trước khi chuẩn hóa về 3NF, ta phải tối giản tập phụ thuộc hàm F thành phủ tối thiểu Fc:",
                            "subsections": [
                                {
                                    "title": "3 Điều kiện của Phủ tối thiểu",
                                    "body": "1) Vế phải của mọi PTH chỉ chứa đúng 1 thuộc tính (dùng luật phân rã); 2) Không có thuộc tính dư thừa ở vế trái (loại bỏ thuộc tính thừa bằng bao đóng); 3) Không có phụ thuộc hàm dư thừa trong tập (loại bỏ PTH có thể suy dẫn từ các PTH còn lại)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Thuật toán chuẩn hóa về 3NF (Thuật toán Bernstein)",
                            "content": "Thuật toán chuẩn hóa 3NF là thuật toán hoàn hảo nhất vì nó bảo đảm cả hai tiêu chuẩn vàng:",
                            "subsections": [
                                {
                                    "title": "Các bước chuẩn hóa về 3NF",
                                    "body": "Bước 1: Tìm phủ tối thiểu Fc của F. Bước 2: Với mỗi PTH X -> A trong Fc, tạo một lược đồ quan hệ Ri = X U {A}. Nếu có các PTH cùng vế trái X -> A1, X -> A2... thì gộp thành Ri = X U {A1, A2, ...}. Bước 3: Kiểm tra xem có quan hệ Ri nào chứa một KHÓA của R hay không. Nếu chưa có, tạo thêm một quan hệ R_key = K (với K là một khóa bất kỳ của R). Bước 4: Loại bỏ các quan hệ con bị bao hàm trong quan hệ khác."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Phủ tối thiểu (Minimal Cover)", "definition": "Tập phụ thuộc hàm tương đương với F ban đầu nhưng không chứa thuộc tính thừa hay PTH thừa.", "note": "Ký hiệu Fc." },
                        { "term": "Thuật toán tổng hợp 3NF", "definition": "Thuật toán đảm bảo phân rã đạt 3NF, Lossless Join và Dependency Preservation.", "note": "Bernstein Algorithm." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Định lý về chuẩn hóa 3NF",
                            "formula": "Luôn luôn tồn tại phép tách đạt 3NF vừa Lossless Join vừa Dependency Preserving",
                            "explanation": "Đây là lý do vì sao trong thực tế sản xuất phần mềm, 3NF là mục tiêu chuẩn hóa lý tưởng nhất."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Chuẩn hóa quan hệ R(A, B, C, D, E) về 3NF (Slide 55)",
                            "problem": "Cho R(A, B, C, D, E) với F = { A -> B, C -> D, D -> E }. Hãy chuẩn hóa R về 3NF.",
                            "solution": "1) Fc đã tối thiểu.\n2) Tạo các bảng từ Fc: R1(A, B), R2(C, D), R3(D, E).\n3) Tìm khóa của R: L = {A, C}; O = rỗng => (AC)+ = ABCDE = R. Khóa duy nhất là AC.\n4) Trong R1, R2, R3 chưa có bảng nào chứa khóa AC => Tạo thêm bảng R4(A, C).\nKết quả phân rã 3NF: rho = { R1(A, B), R2(C, D), R3(D, E), R4(A, C) }.",
                            "explanation": "Phép tách vừa bảo toàn mọi phụ thuộc hàm, vừa nối không mất thông tin nhờ có bảng khóa R4."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Refactoring CSDL kế toán doanh nghiệp", "details": "Tách bảng hóa đơn khổng lồ thành HoaDon, ChiTietHoaDon, SanPham, KhachHang bảo đảm mọi quy tắc kiểm tra ràng buộc được thực thi độc lập trên từng bảng." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Quên bước kiểm tra khóa và không bổ sung bảng chứa khóa (Bước 3).",
                            "consequence": "Phép tách bị mất thông tin khi nối lại (không đạt Lossless Join).",
                            "howToFix": "Luôn tính khóa của quan hệ gốc R và kiểm tra xem có bảng con nào chứa trọn vẹn một khóa hay chưa!"
                        }
                    ],
                    "summary": [
                        "Phủ tối thiểu là bước chuẩn bị bắt buộc trước khi chuẩn hóa 3NF.",
                        "Thuật toán 3NF cam kết vừa Lossless Join vừa bảo toàn PTH.",
                        "BCNF chỉ cam kết Lossless Join, có thể làm mất phụ thuộc hàm."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Ưu điểm vượt trội của thuật toán chuẩn hóa về 3NF so với chuẩn hóa về BCNF là gì?",
                            "options": [
                                "3NF luôn loại bỏ hoàn toàn dư thừa dữ liệu",
                                "3NF luôn đảm bảo bảo toàn phụ thuộc hàm, trong khi BCNF có thể không bảo toàn được",
                                "3NF tạo ra ít bảng hơn BCNF",
                                "3NF không cần tìm khóa"
                            ],
                            "answer": "3NF luôn đảm bảo bảo toàn phụ thuộc hàm, trong khi BCNF có thể không bảo toàn được",
                            "explanation": "Một số tập phụ thuộc hàm không thể phân rã về BCNF mà vẫn giữ được tính bảo toàn PTH, trong khi 3NF luôn luôn bảo toàn được."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch6",
                "chapterId": "chuong-6",
                "title": "Dự án tổng hợp Chương 6: Thực thi quy trình chuẩn hóa CSDL Đào tạo từ 1NF lên 3NF",
                "scenario": "Cho lược đồ R(MaSV, MaMH, TenSV, TenMH, Diem, TenKhoa, MaKhoa) với F = { MaSV -> TenSV, MaKhoa; MaKhoa -> TenKhoa; MaMH -> TenMH; (MaSV, MaMH) -> Diem }.",
                "database": "qlsv",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Tìm phủ tối thiểu và xác định khóa",
                        "instruction": "Xác định Fc và tính khóa của R.",
                        "solution": "Khóa duy nhất là (MaSV, MaMH). Fc gồm các PTH vế phải 1 thuộc tính.",
                        "explanation": "(MaSV, MaMH)+ chứa toàn bộ thuộc tính của R."
                    },
                    {
                        "id": "t2",
                        "title": "Phân rã lược đồ đạt 3NF",
                        "instruction": "Áp dụng thuật toán tổng hợp 3NF để đưa ra danh sách các bảng con.",
                        "solution": "1) SinhVien(MaSV, TenSV, MaKhoa);\n2) Khoa(MaKhoa, TenKhoa);\n3) MonHoc(MaMH, TenMH);\n4) KetQua(MaSV, MaMH, Diem).",
                        "explanation": "Bảng KetQua chứa khóa (MaSV, MaMH), do đó phép tách thỏa mãn trọn vẹn cả Lossless Join và Dependency Preservation."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch6",
                "chapterId": "chuong-6",
                "title": "Kiểm tra kiến thức Chương 6: Phép tách & Chuẩn hóa CSDL",
                "description": "Câu hỏi về điều kiện Lossless Join, bảng Chase, phủ tối thiểu và thuật toán chuẩn hóa 3NF/BCNF.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q6-1",
                        "type": "single_choice",
                        "question": "Trong thuật toán bảng Chase kiểm tra Lossless Join, khi nào ta kết luận phép tách bảo toàn thông tin?",
                        "options": [
                            "Khi tất cả các ô trong bảng đều là a",
                            "Khi xuất hiện ít nhất một dòng chứa toàn bộ ký hiệu a (a1, a2, ..., an)",
                            "Khi bảng không còn ký hiệu b nào",
                            "Khi số dòng bằng số cột"
                        ],
                        "correctAnswer": "Khi xuất hiện ít nhất một dòng chứa toàn bộ ký hiệu a (a1, a2, ..., an)",
                        "explanation": "Chỉ cần 1 dòng toàn ký hiệu a là đủ để chứng minh khi join lại sẽ thu được toàn bộ bộ giá trị gốc mà không sinh ra bộ ma."
                    },
                    {
                        "id": "q6-2",
                        "type": "single_choice",
                        "question": "Bước cuối cùng trong thuật toán chuẩn hóa 3NF nếu chưa có bảng nào chứa khóa của quan hệ gốc là gì?",
                        "options": [
                            "Hủy bỏ quá trình phân rã",
                            "Tạo thêm một bảng quan hệ mới chứa một khóa bất kỳ của quan hệ gốc",
                            "Xóa bớt thuộc tính",
                            "Tự động nâng lên BCNF"
                        ],
                        "correctAnswer": "Tạo thêm một bảng quan hệ mới chứa một khóa bất kỳ của quan hệ gốc",
                        "explanation": "Bổ sung một bảng chứa khóa của R để đảm bảo tính nối không mất thông tin (Lossless Join)."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 7
        # =========================================================
        {
            "id": "chuong-7",
            "chapterNumber": 7,
            "title": "Chương 7: Hệ Quản Trị CSDL SQL Server & Cấu Trúc Lưu Trữ Dữ Liệu",
            "shortTitle": "HQT CSDL & Cấu Trúc Lưu Trữ",
            "pdfFilename": "BaiGiang7.pdf",
            "totalPages": 68,
            "badge": "Kiến trúc hệ thống & Quản lý tệp",
            "description": "Nghiên cứu kiến trúc hệ quản trị SQL Server, cấu trúc lưu trữ vật lý (Data Files .mdf, .ndf, Log File .ldf), đơn vị lưu trữ Trang (Page 8KB) và Khối (Extent 64KB), nhóm tệp Filegroup và công cụ thiết kế CSDL.",
            "lessons": [
                {
                    "id": "bai-7-1",
                    "chapterId": "chuong-7",
                    "title": "Bài 1: Kiến Trúc SQL Server & Cấu Trúc Tệp Vật Lý",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang7.pdf",
                        "chapter": "Chương 7: Hệ quản trị CSDL",
                        "slides": "Slide 2 - 35"
                    },
                    "objectives": [
                        "Nắm rõ kiến trúc tổng thể của SQL Server (Relational Engine và Storage Engine).",
                        "Phân biệt 3 loại tệp cơ sở dữ liệu: Tệp dữ liệu chính (.mdf), Tệp dữ liệu phụ (.ndf) và Tệp nhật ký giao dịch (.ldf).",
                        "Hiểu cấu trúc Đơn vị lưu trữ cơ bản: Trang dữ liệu (Data Page 8KB) và Khối trang (Extent 64KB).",
                        "Phân biệt Uniform Extent (Khối đồng nhất) và Mixed Extent (Khối hỗn hợp)."
                    ],
                    "prerequisites": [
                        "Khái niệm hệ quản trị CSDL (Chương 1).",
                        "Kiến thức tổ chức bộ nhớ đĩa từ và hệ thống tệp tin HĐH."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Kiến trúc phân tầng của SQL Server",
                            "content": "Microsoft SQL Server là một RDBMS cấp doanh nghiệp, hoạt động theo mô hình Client/Server với hai thành phần cốt lõi:",
                            "subsections": [
                                {
                                    "title": "Relational Engine vs Storage Engine",
                                    "body": "Relational Engine (Query Processor) nhận truy vấn từ ứng dụng, phân tích cú pháp (Parser), tối ưu hóa cây đại số quan hệ (Optimizer) và tạo kế hoạch thực thi (Execution Plan). Storage Engine quản lý việc đọc/ghi tài nguyên trên đĩa, quản lý bộ đệm Buffer Pool, kiểm soát khóa (Lock Manager) và ghi nhật ký giao dịch (Transaction Log)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Cấu trúc lưu trữ vật lý: Tệp, Trang và Khối",
                            "content": "Một CSDL SQL Server được phân rã vật lý thành các tệp tin trên hệ điều hành:",
                            "subsections": [
                                {
                                    "title": "3 Loại tệp tin CSDL",
                                    "body": "1) Primary Data File (.mdf): Tệp dữ liệu chính chứa thông tin khởi động và con trỏ trỏ tới các tệp khác, mỗi CSDL có DUY NHẤT 1 tệp .mdf; 2) Secondary Data File (.ndf): Tệp dữ liệu phụ, tùy chọn mở rộng khi CSDL vượt quá dung lượng một ổ đĩa; 3) Transaction Log File (.ldf): Tệp nhật ký giao dịch ghi lại toàn bộ thay đổi phục vụ khôi phục (Recovery)."
                                },
                                {
                                    "title": "Page (8KB) và Extent (64KB)",
                                    "body": "Trang dữ liệu (Page) có kích thước cố định 8KB (8192 bytes), gồm Page Header (96 bytes), Data Rows và Row Offset Table. 1 MB chứa đúng 128 trang. Khối trang (Extent) là tập hợp 8 trang dữ liệu liên tiếp (64KB). Khối đồng nhất (Uniform Extent) được sở hữu bởi 1 đối tượng duy nhất; Khối hỗn hợp (Mixed Extent) chia sẻ cho tối đa 8 đối tượng nhỏ."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Primary Data File (.mdf)", "definition": "Tệp dữ liệu chính của SQL Server, chứa lược đồ và hệ thống bảng danh mục.", "note": "Bắt buộc phải có." },
                        { "term": "Transaction Log (.ldf)", "definition": "Tệp lưu nhật ký thay đổi theo cơ chế Write-Ahead Logging (WAL).", "note": "Tối thiểu 1 tệp." },
                        { "term": "Data Page (8KB)", "definition": "Đơn vị I/O cơ bản nhỏ nhất mà SQL Server đọc/ghi từ đĩa vào RAM.", "note": "8192 bytes." },
                        { "term": "Extent (64KB)", "definition": "Tập hợp 8 trang dữ liệu liên tiếp dùng để phân bổ không gian bảng.", "note": "Uniform hoặc Mixed." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Kích thước tối đa một dòng dữ liệu trong 1 Page",
                            "formula": "Max_Row_Size = 8060 bytes",
                            "explanation": "Tổng 8192 bytes trừ đi 96 bytes Header và 36 bytes quản lý con trỏ dòng, tối đa một bản ghi không thể vượt quá 8060 bytes (ngoại trừ kiểu LOB/VARCHAR(MAX))."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tính số trang và khối cần cấp phát cho bảng",
                            "problem": "Một bảng chứa 1.000 bản ghi, mỗi bản ghi trung bình 400 bytes. Cần bao nhiêu Data Pages để lưu trữ?",
                            "solution": "Số bản ghi trên 1 trang = floor(8060 / 400) = 20 bản ghi/trang.\nSố trang cần thiết = ceil(1000 / 20) = 50 trang dữ liệu.\n50 trang sẽ được cấp phát thành 6 Extents và 2 Pages lẻ.",
                            "explanation": "Hiểu rõ cơ chế trang giúp DBA ước lượng chính xác dung lượng đĩa và tối ưu hóa I/O."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Phân chia tệp tin trên hệ thống lưu trữ SAN/NVMe", "details": "DBA đặt tệp .mdf/.ndf trên ổ cứng SSD tốc độ đọc cao, còn tệp nhật ký .ldf được đặt riêng trên cụm RAID 10 tốc độ ghi tuần tự tối đa để tránh nghẽn I/O." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Để tệp dữ liệu và tệp nhật ký trên cùng một ổ đĩa vật lý của server sản xuất.",
                            "consequence": "Đầu đọc đĩa phải nhảy liên tục giữa việc đọc dữ liệu ngẫu nhiên và ghi nhật ký tuần tự, gây sụt giảm nghiêm trọng hiệu năng.",
                            "howToFix": "Luôn phân chia Data files và Log files trên hai ổ đĩa vật lý riêng biệt."
                        }
                    ],
                    "summary": [
                        "SQL Server gồm Relational Engine và Storage Engine.",
                        "Tệp CSDL gồm: .mdf (chính), .ndf (phụ), .ldf (nhật ký giao dịch).",
                        "Đơn vị lưu trữ cơ bản là Page 8KB và Extent 64KB (8 trang)."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Kích thước tiêu chuẩn của một trang dữ liệu (Data Page) trong SQL Server là bao nhiêu?",
                            "options": ["4 KB", "8 KB", "16 KB", "64 KB"],
                            "answer": "8 KB",
                            "explanation": "Trong SQL Server, mọi trang dữ liệu đều có kích thước cố định là 8 KB (8192 bytes)."
                        }
                    ]
                },
                {
                    "id": "bai-7-2",
                    "chapterId": "chuong-7",
                    "title": "Bài 2: Nhóm Tệp (Filegroups) & Tạo Lập CSDL Bằng T-SQL",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang7.pdf",
                        "chapter": "Chương 7: Hệ quản trị CSDL",
                        "slides": "Slide 36 - 68"
                    },
                    "objectives": [
                        "Hiểu khái niệm Nhóm tệp (Filegroups) và nhóm tệp mặc định PRIMARY.",
                        "Nắm vững cú pháp lệnh T-SQL CREATE DATABASE với đầy đủ tham số kích thước (SIZE, MAXSIZE, FILEGROWTH).",
                        "Biết cách tạo bảng bằng Table Designer trong SSMS và bằng lệnh DDL.",
                        "Cấu hình tự động tăng trưởng tệp tin (Autogrowth) an toàn cho hệ thống."
                    ],
                    "prerequisites": [
                        "Cấu trúc tệp vật lý ở Bài 1.",
                        "Kiến thức hệ quản trị SQL Server."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Khái niệm Nhóm tệp (Filegroups)",
                            "content": "Filegroups là đơn vị logic nhóm các tệp dữ liệu lại với nhau nhằm mục đích quản trị và phân bổ hiệu năng I/O:",
                            "subsections": [
                                {
                                    "title": "PRIMARY Filegroup vs User-defined Filegroup",
                                    "body": "PRIMARY Filegroup chứa tệp dữ liệu chính (.mdf) và tất cả các bảng hệ thống. User-defined Filegroups cho phép DBA chỉ định các bảng hoặc index quan trọng lưu trên các tệp phụ thuộc ổ cứng siêu tốc (SSD/NVMe)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Cú pháp CREATE DATABASE chuyên nghiệp",
                            "content": "Cú pháp DDL tạo CSDL với các tham số dung lượng chuẩn kỹ thuật:",
                            "subsections": [
                                {
                                    "title": "Cấu trúc lệnh CREATE DATABASE",
                                    "body": "CREATE DATABASE QL_SinhVien\nON PRIMARY (\n  NAME = 'QLSV_Data',\n  FILENAME = 'D:\\Data\\QLSV.mdf',\n  SIZE = 50MB,\n  MAXSIZE = 500MB,\n  FILEGROWTH = 10MB\n)\nLOG ON (\n  NAME = 'QLSV_Log',\n  FILENAME = 'E:\\Log\\QLSV.ldf',\n  SIZE = 20MB,\n  MAXSIZE = 200MB,\n  FILEGROWTH = 10%\n);"
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Filegroup", "definition": "Tập hợp logic một hoặc nhiều data files dùng để quản lý vị trí đặt các đối tượng bảng và chỉ mục.", "note": "Không áp dụng cho log file." },
                        { "term": "FILEGROWTH", "definition": "Kích thước mỗi lần tệp tin tự động phình to khi hết dung lượng trống.", "note": "Theo MB hoặc phần trăm %." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Khuyến nghị cấu hình FILEGROWTH trong sản xuất",
                            "formula": "FILEGROWTH nên đặt theo số MB cố định (ví dụ: 64MB hoặc 128MB), KHÔNG NÊN đặt theo %",
                            "explanation": "Đặt theo % khi dung lượng tệp lớn (hàng trăm GB) sẽ khiến mỗi lần cấp phát mất quá nhiều thời gian gây treo hệ thống (timeout)."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Tạo CSDL với nhóm tệp tùy biến cho dữ liệu lịch sử",
                            "problem": "Viết lệnh tạo CSDL StoreDB có 2 filegroup: PRIMARY và FG_Archive lưu trên 2 ổ đĩa khác nhau.",
                            "solution": "CREATE DATABASE StoreDB\nON PRIMARY (\n  NAME = 'Store_Pri', FILENAME = 'C:\\DB\\Store.mdf'\n),\nFILEGROUP FG_Archive (\n  NAME = 'Store_Arc', FILENAME = 'D:\\DB\\Store_Arc.ndf'\n)\nLOG ON (\n  NAME = 'Store_Log', FILENAME = 'E:\\DB\\Store.ldf'\n);",
                            "explanation": "Dữ liệu mới lưu tại PRIMARY (ổ C), dữ liệu cũ lưu trữ sang FG_Archive (ổ D)."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Phân vùng bảng (Table Partitioning)", "details": "Phân vùng bảng giao dịch theo năm (2022, 2023, 2024), mỗi năm gắn vào một Filegroup riêng biệt để bảo trì và sao lưu độc lập." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Để FILEGROWTH mặc định là 1MB của SQL Server đời cũ.",
                            "consequence": "Gây phân mảnh tệp đĩa cực kỳ nghiêm trọng vì tệp phải phình to liên tục hàng nghìn lần.",
                            "howToFix": "Cấu hình kích thước ban đầu (SIZE) sát với nhu cầu thực tế và đặt FILEGROWTH tối thiểu từ 64MB trở lên."
                        }
                    ],
                    "summary": [
                        "Filegroups nhóm các data files lại để phân chia I/O lên nhiều ổ đĩa.",
                        "Lệnh CREATE DATABASE cần khai báo rõ SIZE, MAXSIZE, FILEGROWTH cho data và log.",
                        "Tách biệt ổ đĩa lưu trữ Data và Log là chuẩn mực tối ưu hiệu năng."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Log file (.ldf) trong SQL Server có thể thuộc về Filegroup nào?",
                            "options": [
                                "Luôn thuộc về PRIMARY Filegroup",
                                "Có thể tạo Filegroup riêng cho Log file",
                                "Log file không bao giờ thuộc về bất kỳ Filegroup nào",
                                "Thuộc về SYSTEM Filegroup"
                            ],
                            "answer": "Log file không bao giờ thuộc về bất kỳ Filegroup nào",
                            "explanation": "Filegroup chỉ áp dụng để gom nhóm các tệp dữ liệu (Data files .mdf, .ndf). Tệp nhật ký giao dịch (.ldf) được quản trị độc lập."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch7",
                "chapterId": "chuong-7",
                "title": "Dự án tổng hợp Chương 7: Thiết kế kiến trúc vật lý cho CSDL Thương mại điện tử",
                "scenario": "Một sàn thương mại điện tử dự kiến mỗi năm phát sinh 50GB dữ liệu đơn hàng và 10GB dữ liệu nhật ký giao dịch. Hãy thiết kế kịch bản tệp và viết mã DDL khởi tạo CSDL.",
                "database": "qlbh",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Xây dựng phương án nhóm tệp",
                        "instruction": "Đề xuất cấu trúc Filegroups: PRIMARY cho bảng danh mục, FG_Orders cho hóa đơn chi tiết.",
                        "solution": "PRIMARY: ECommerce.mdf (10GB); FG_Orders: Orders_2024.ndf (50GB); LOG: ECommerce_log.ldf (15GB).",
                        "explanation": "Tách riêng bảng danh mục ít thay đổi và bảng giao dịch ghi tần suất cao."
                    },
                    {
                        "id": "t2",
                        "title": "Viết mã T-SQL tạo CSDL",
                        "instruction": "Soạn thảo câu lệnh CREATE DATABASE với các tham số đề xuất.",
                        "solution": "CREATE DATABASE ECommerceDB\nON PRIMARY (\n  NAME = 'ECom_Pri', FILENAME = 'D:\\Data\\ECom.mdf', SIZE = 10GB, FILEGROWTH = 512MB\n),\nFILEGROUP FG_Orders (\n  NAME = 'ECom_Orders', FILENAME = 'E:\\Data\\ECom_Orders.ndf', SIZE = 50GB, FILEGROWTH = 1GB\n)\nLOG ON (\n  NAME = 'ECom_Log', FILENAME = 'L:\\Log\\ECom.ldf', SIZE = 15GB, FILEGROWTH = 512MB\n);",
                        "explanation": "Mã DDL khai báo đầy đủ đường dẫn vật lý và cơ chế tăng trưởng."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch7",
                "chapterId": "chuong-7",
                "title": "Kiểm tra kiến thức Chương 7: HQT CSDL & Cấu trúc lưu trữ",
                "description": "Câu hỏi về Page, Extent, Filegroups, tham số lệnh CREATE DATABASE.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q7-1",
                        "type": "single_choice",
                        "question": "Khối trang (Extent) trong SQL Server chứa bao nhiêu Data Pages liên tiếp?",
                        "options": ["4 trang", "8 trang", "16 trang", "64 trang"],
                        "correctAnswer": "8 trang",
                        "explanation": "1 Extent = 8 Pages = 8 * 8 KB = 64 KB liên tiếp."
                    },
                    {
                        "id": "q7-2",
                        "type": "single_choice",
                        "question": "Mỗi cơ sở dữ liệu SQL Server có thể có tối đa bao nhiêu Primary Data File (.mdf)?",
                        "options": ["Chỉ đúng 1 tệp", "Tối đa 2 tệp", "Tùy thuộc số lượng Filegroup", "Không giới hạn"],
                        "correctAnswer": "Chỉ đúng 1 tệp",
                        "explanation": "Mỗi CSDL SQL Server bắt buộc và chỉ có duy nhất 1 tệp dữ liệu chính (.mdf)."
                    }
                ]
            }
        },

        # =========================================================
        # CHƯƠNG 8
        # =========================================================
        {
            "id": "chuong-8",
            "chapterNumber": 8,
            "title": "Chương 8: Quản Trị Cơ Sở Dữ Liệu: Xác Thực, Phân Quyền & Sao Lưu Phục Hồi",
            "shortTitle": "Quản Trị, Bảo Mật & Sao Lưu",
            "pdfFilename": "BaiGiang8.pdf",
            "totalPages": 34,
            "badge": "An toàn dữ liệu & Vận hành hệ thống",
            "description": "Nghiên cứu cơ chế bảo mật phân tầng: Chế độ xác thực (Windows/Mixed Mode), Server Logins vs Database Users, Phân quyền GRANT/REVOKE/DENY và Chiến lược sao lưu Backup & Restore.",
            "lessons": [
                {
                    "id": "bai-8-1",
                    "chapterId": "chuong-8",
                    "title": "Bài 1: Cơ Chế Xác Thực, Logins, Users & Phân Quyền Bảo Mật",
                    "order": 1,
                    "source": {
                        "pdf": "BaiGiang8.pdf",
                        "chapter": "Chương 8: Quản trị CSDL",
                        "slides": "Slide 2 - 22"
                    },
                    "objectives": [
                        "Phân biệt rõ ràng 2 chế độ xác thực: Windows Authentication Mode và Mixed Mode (SQL Server and Windows).",
                        "Phân biệt giữa Tài khoản máy chủ (Server Login) và Người dùng CSDL (Database User).",
                        "Nắm vững các Server Roles và Database Roles có sẵn (sysadmin, db_owner, db_datareader, db_datawriter...).",
                        "Thực hiện thành thạo các câu lệnh phân quyền: GRANT (Cấp quyền), REVOKE (Thu hồi quyền), DENY (Cấm tuyệt đối)."
                    ],
                    "prerequisites": [
                        "Kiến thức hệ điều hành mạng và bảo mật cơ bản.",
                        "Cấu trúc đối tượng CSDL (bảng, view, proc)."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Mô hình bảo mật 2 lớp trong SQL Server",
                            "content": "Để bảo vệ dữ liệu, SQL Server áp dụng cơ chế bảo mật 2 cánh cổng nghiêm ngặt:",
                            "subsections": [
                                {
                                    "title": "Cánh cổng 1: Server Authentication & Logins",
                                    "body": "Xác thực danh tính người dùng khi kết nối vào máy chủ SQL Server. Windows Authentication Mode dựa vào tài khoản Windows/Active Directory an toàn cao. Mixed Mode cho phép xác thực thêm tài khoản nội bộ SQL Server (như tài khoản sa)."
                                },
                                {
                                    "title": "Cánh cổng 2: Database Authorization & Users",
                                    "body": "Sau khi vượt qua cổng Server, một Login muốn truy cập vào CSDL cụ thể (ví dụ QL_SinhVien) thì phải được ánh xạ (Mapped) tới một Database User trong CSDL đó."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Cơ chế phân quyền: GRANT, REVOKE và DENY",
                            "content": "Quyền hạn thao tác trên các đối tượng bảng, view được kiểm soát bằng 3 phát biểu:",
                            "subsections": [
                                {
                                    "title": "Cú pháp và Nguyên tắc ưu tiên",
                                    "body": "GRANT <Quyền> ON <Đối_tượng> TO <User/Role>: Trao quyền truy cập.\nREVOKE <Quyền> ON <Đối_tượng> FROM <User/Role>: Rút lại quyền đã cấp.\nDENY <Quyền> ON <Đối_tượng> TO <User/Role>: Cấm tuyệt đối."
                                },
                                {
                                    "title": "Quy tắc vàng DENY",
                                    "body": "DENY luôn có quyền ưu tiên cao nhất! Nếu một User nhận quyền SELECT qua một nhóm (Role) nhưng lại bị lệnh DENY SELECT trực tiếp, User đó sẽ KHÔNG THỂ đọc bảng."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Server Login", "definition": "Tài khoản định danh để đăng nhập vào Server SQL.", "note": "Mức Instance." },
                        { "term": "Database User", "definition": "Danh tính của Login bên trong một cơ sở dữ liệu cụ thể.", "note": "Mức Database." },
                        { "term": "DENY", "definition": "Lệnh từ chối quyền tuyệt đối, ghi đè lên mọi quyền GRANT nhận từ các Roles.", "note": "Ưu tiên số 1." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Thứ tự giải quyết quyền",
                            "formula": "DENY > GRANT > Không có quyền (Implicit Deny)",
                            "explanation": "Bất kỳ lệnh DENY nào xuất hiện sẽ vô hiệu hóa tất cả các quyền GRANT khác."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Phân quyền cho nhân viên tập sự",
                            "problem": "Tạo user NhanVienMoi, chỉ cho phép đọc dữ liệu bảng SinhVien, cấm tuyệt đối xem cột HocBong.",
                            "solution": "GRANT SELECT ON SinhVien TO NhanVienMoi;\nDENY SELECT ON SinhVien(HocBong) TO NhanVienMoi;",
                            "explanation": "Nhân viên mới có thể truy vấn mọi thông tin trừ cột điểm nhạy cảm HocBong."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Tuân thủ tiêu chuẩn an toàn bảo mật ngân hàng (PCI-DSS)", "details": "Phân quyền chi tiết (Column-level security) để lập trình viên chỉ xem được 4 số cuối của thẻ tín dụng, ẩn toàn bộ số CVV/CVC." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Nghĩ rằng tạo Login xong là tự động truy cập được mọi CSDL trên server.",
                            "consequence": "Người dùng đăng nhập thành công nhưng báo lỗi 'The database is not accessible'.",
                            "howToFix": "Phải ánh xạ Login sang một Database User bên trong CSDL đó."
                        }
                    ],
                    "summary": [
                        "Bảo mật 2 lớp: Login (máy chủ) -> User (cơ sở dữ liệu).",
                        "Các lệnh phân quyền: GRANT, REVOKE, DENY.",
                        "DENY luôn ghi đè và có hiệu lực cao nhất."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Nếu User A được gán vào Role có quyền GRANT SELECT, nhưng tài khoản của A lại bị gán lệnh DENY SELECT, kết quả truy vấn của A sẽ ra sao?",
                            "options": [
                                "A vẫn đọc được dữ liệu bình thường",
                                "A bị từ chối truy cập vì DENY luôn có quyền ưu tiên cao nhất",
                                "Hệ thống báo lỗi xung đột quyền",
                                "A chỉ đọc được 50% số dòng"
                            ],
                            "answer": "A bị từ chối truy cập vì DENY luôn có quyền ưu tiên cao nhất",
                            "explanation": "Theo quy tắc bảo mật của SQL Server, lệnh DENY luôn phủ quyết mọi quyền cấp phép GRANT."
                        }
                    ]
                },
                {
                    "id": "bai-8-2",
                    "chapterId": "chuong-8",
                    "title": "Bài 2: Chiến Lược Sao Lưu (Backup) & Phục Hồi Dữ Liệu (Restore)",
                    "order": 2,
                    "source": {
                        "pdf": "BaiGiang8.pdf",
                        "chapter": "Chương 8: Quản trị CSDL",
                        "slides": "Slide 23 - 34"
                    },
                    "objectives": [
                        "Nắm vững 3 Recovery Models: Simple, Full, Bulk-Logged.",
                        "Phân biệt 3 loại sao lưu cơ bản: Full Backup, Differential Backup và Transaction Log Backup.",
                        "Xây dựng chiến lược sao lưu toàn diện cho hệ thống doanh nghiệp hoạt động 24/7.",
                        "Thực hiện thành thạo quy trình phục hồi dữ liệu Point-in-time Restore khi gặp sự cố."
                    ],
                    "prerequisites": [
                        "Hiểu vai trò của tệp dữ liệu .mdf và tệp nhật ký .ldf (Chương 7).",
                        "Cơ chế giao dịch ACID."
                    ],
                    "theorySections": [
                        {
                            "sectionTitle": "1. Các loại hình sao lưu trong SQL Server",
                            "content": "Sao lưu là biện pháp duy nhất bảo vệ tổ chức khỏi thảm họa mất dữ liệu:",
                            "subsections": [
                                {
                                    "title": "3 Loại Backup chính",
                                    "body": "1) Full Backup: Sao lưu toàn bộ tệp dữ liệu và một phần nhật ký, là nền tảng cho mọi loại sao lưu khác; 2) Differential Backup (Vi sai): Chỉ sao lưu các thay đổi kể từ bản Full Backup gần nhất (dung lượng nhỏ, thời gian nhanh); 3) Transaction Log Backup: Sao lưu toàn bộ nhật ký giao dịch, cho phép phục hồi đến đúng thời điểm từng giây (Point-in-time recovery)."
                                }
                            ]
                        },
                        {
                            "sectionTitle": "2. Chiến lược sao lưu và Kịch bản phục hồi sự cố",
                            "content": "Quy trình thiết kế lịch sao lưu doanh nghiệp chuẩn quốc tế:",
                            "subsections": [
                                {
                                    "title": "Lịch trình sao lưu mẫu",
                                    "body": "Chủ nhật 00:00: Full Backup. Mỗi đêm 00:00 (Thứ 2 đến Thứ 7): Differential Backup. Mỗi 15 phút: Transaction Log Backup."
                                },
                                {
                                    "title": "Quy trình phục hồi chuẩn (Restore Sequence)",
                                    "body": "Khi máy chủ bị hỏng lúc 10:10 sáng Thứ Tư: 1) Restore bản Full Backup đêm Chủ nhật (WITH NORECOVERY); 2) Restore bản Differential Backup đêm Thứ Ba (WITH NORECOVERY); 3) Lần lượt Restore các bản Log Backup sáng Thứ Tư từ 00:15 đến 10:00; 4) Bản cuối cùng phục hồi WITH RECOVERY."
                                }
                            ]
                        }
                    ],
                    "definitions": [
                        { "term": "Full Backup", "definition": "Bản sao lưu hoàn chỉnh toàn bộ cơ sở dữ liệu.", "note": "Cơ sở bắt buộc." },
                        { "term": "Differential Backup", "definition": "Bản sao lưu chỉ ghi lại dữ liệu thay đổi kể từ bản Full gần nhất.", "note": "Cần bản Full đi kèm." },
                        { "term": "Point-in-time Restore", "definition": "Khả năng khôi phục CSDL về đúng một thời điểm chính xác trong quá khứ.", "note": "Cần Full Recovery Model." }
                    ],
                    "formulasAndRules": [
                        {
                            "name": "Công thức phục hồi sự cố",
                            "formula": "Restore = Last_Full + Last_Diff + All_Subsequent_Logs",
                            "explanation": "Chỉ cần bản Diff mới nhất, không cần restore các bản Diff cũ hơn."
                        }
                    ],
                    "examples": [
                        {
                            "title": "Lệnh Backup và Restore bằng mã T-SQL",
                            "problem": "Viết lệnh sao lưu toàn phần CSDL QLSV vào tệp D:\\Backup\\QLSV.bak.",
                            "solution": "BACKUP DATABASE QL_SinhVien\nTO DISK = 'D:\\Backup\\QLSV.bak'\nWITH FORMAT, INIT, NAME = 'Full Backup QLSV';\n\nRESTORE DATABASE QL_SinhVien\nFROM DISK = 'D:\\Backup\\QLSV.bak'\nWITH REPLACE;",
                            "explanation": "Lệnh T-SQL giúp tự động hóa quá trình sao lưu thông qua SQL Server Agent Jobs."
                        }
                    ],
                    "realWorldApplications": [
                        { "scenario": "Phục hồi dữ liệu sau cuộc tấn công Ransomware mã hóa đĩa", "details": "Khôi phục lại toàn bộ dữ liệu giao dịch ngân hàng từ kho lưu trữ sao lưu cô lập (Air-gapped Cold Storage) mà không làm mất thông tin số dư của khách hàng." }
                    ],
                    "commonMistakes": [
                        {
                            "mistake": "Restore đè bản Full Backup với tùy chọn mặc định RECOVERY khi cần phục hồi thêm tệp Log.",
                            "consequence": "CSDL mở trực tiếp sang trạng thái ONLINE, không thể nạp thêm các bản Log Backup tiếp theo được nữa.",
                            "howToFix": "Luôn dùng tùy chọn WITH NORECOVERY cho các bước trung gian, chỉ dùng WITH RECOVERY ở bước cuối cùng."
                        }
                    ],
                    "summary": [
                        "3 loại sao lưu: Full, Differential và Transaction Log.",
                        "Phục hồi: 1 bản Full gần nhất + 1 bản Diff gần nhất + toàn bộ bản Log kế tiếp.",
                        "WITH NORECOVERY cho phép tiếp tục chuỗi phục hồi."
                    ],
                    "selfCheckQuestions": [
                        {
                            "question": "Loại sao lưu nào cho phép phục hồi CSDL về một thời điểm cụ thể (Point-in-time) trước khi sự cố xảy ra?",
                            "options": [
                                "Full Backup",
                                "Differential Backup",
                                "Transaction Log Backup",
                                "Filegroup Backup"
                            ],
                            "answer": "Transaction Log Backup",
                            "explanation": "Chỉ Transaction Log Backup lưu trữ chi tiết từng giao dịch kèm mốc thời gian (LSN), cho phép dừng lại ở đúng giây mong muốn."
                        }
                    ]
                }
            ],
            "comprehensiveProject": {
                "id": "proj-ch8",
                "chapterId": "chuong-8",
                "title": "Dự án tổng hợp Chương 8: Thiết lập ma trận bảo mật và kế hoạch khôi phục thảm họa",
                "scenario": "Thiết kế chính sách bảo mật cho công ty: Kế toán trưởng có quyền toàn quyền trên bảng HoaDon, Nhân viên thu ngân chỉ được INSERT và SELECT, Cấm tuyệt đối quyền DELETE.",
                "database": "qlbh",
                "tasks": [
                    {
                        "id": "t1",
                        "title": "Phân quyền cho Kế toán và Thu ngân",
                        "instruction": "Viết các lệnh GRANT và DENY trên bảng HoaDon.",
                        "solution": "GRANT ALL ON HoaDon TO KeToanTruong;\nGRANT SELECT, INSERT ON HoaDon TO ThuNgan;\nDENY DELETE ON HoaDon TO ThuNgan;",
                        "explanation": "Đảm bảo nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege)."
                    },
                    {
                        "id": "t2",
                        "title": "Lập lịch trình sao lưu giảm thiểu RPO < 15 phút",
                        "instruction": "Đưa ra kế hoạch sao lưu bảo đảm nếu máy chủ cháy ổ cứng thì dữ liệu bị mất không quá 15 phút.",
                        "solution": "Cấu hình Full Recovery Model; Hàng tuần Full Backup; Hàng ngày Diff Backup; Cứ mỗi 10 phút sao lưu Transaction Log Backup.",
                        "explanation": "Log Backup chạy mỗi 10 phút đảm bảo RPO luôn dưới 15 phút theo đúng yêu cầu."
                    }
                ]
            },
            "quiz": {
                "id": "quiz-ch8",
                "chapterId": "chuong-8",
                "title": "Kiểm tra kiến thức Chương 8: Quản trị CSDL & Bảo mật",
                "description": "Câu hỏi phân biệt Login vs User, lệnh GRANT/REVOKE/DENY và chiến lược Backup & Restore.",
                "timeMinutes": 15,
                "questions": [
                    {
                        "id": "q8-1",
                        "type": "single_choice",
                        "question": "Lệnh nào sau đây dùng để rút lại một quyền đã được cấp trước đó mà không cấm quyền nhận được từ Role khác?",
                        "options": ["DENY", "REVOKE", "DROP PERMISSION", "REMOVE"],
                        "correctAnswer": "REVOKE",
                        "explanation": "REVOKE chỉ hủy bỏ quyền đã cấp trực tiếp bằng GRANT, nếu user là thành viên của role khác có quyền thì vẫn có thể hưởng quyền."
                    },
                    {
                        "id": "q8-2",
                        "type": "single_choice",
                        "question": "Differential Backup ghi lại những dữ liệu nào?",
                        "options": [
                            "Mọi dữ liệu của cơ sở dữ liệu",
                            "Các thay đổi kể từ bản Full Backup gần nhất",
                            "Các thay đổi kể từ bản Differential Backup gần nhất",
                            "Chỉ các bảng hệ thống"
                        ],
                        "correctAnswer": "Các thay đổi kể từ bản Full Backup gần nhất",
                        "explanation": "Differential Backup là bản sao lưu vi sai, lưu trữ tất cả các trang dữ liệu đã bị sửa đổi tính từ bản Full Backup gần nhất."
                    }
                ]
            }
        }
    ]

if __name__ == '__main__':
    data = get_chapters_5_to_8()
    print("Chapters 5-8 loaded. Count:", len(data))

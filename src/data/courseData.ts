import { Chapter } from '@/types';

export const courseChapters: Chapter[] = [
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
          },
          {
            "sectionTitle": "3. Phân loại CSDL, Mô hình dữ liệu & Lược đồ vs Thể hiện",
            "content": "Từ Slide 11–47 của Bài giảng 1, các hệ CSDL được phân chia theo kiến trúc lưu trữ và mô hình biểu diễn cấu trúc dữ liệu:",
            "subsections": [
              {
                "title": "Phân loại các hệ CSDL phổ biến (Slide 11 – 15)",
                "body": "Mỗi loại hình CSDL tối ưu cho một bài toán lưu trữ và truy xuất riêng biệt: giao dịch trực tuyến (OLTP), phân tích kho dữ liệu (Data Warehouse) hay dữ liệu phi cấu trúc/đồ thị.",
                "table": {
                  "headers": [
                    "Loại CSDL",
                    "Đặc trưng cấu trúc",
                    "Ứng dụng điển hình"
                  ],
                  "rows": [
                    [
                      "CSDL Quan hệ (Relational / OLTP)",
                      "Tổ chức thành bảng (hàng, cột) với ràng buộc toàn vẹn chặt chẽ",
                      "Ngân hàng, đào tạo, bán hàng, ERP"
                    ],
                    [
                      "CSDL Phân tán (Distributed)",
                      "Dữ liệu đặt tại nhiều trạm vật lý kết nối qua mạng máy tính",
                      "Hệ thống chi nhánh đa quốc gia"
                    ],
                    [
                      "Kho dữ liệu (Data Warehouse)",
                      "Lưu trữ lịch sử trung tâm, tối ưu cho truy vấn tổng hợp và báo cáo lớn",
                      "Phân tích kinh doanh (BI), dự báo"
                    ],
                    [
                      "NoSQL / Document / Graph",
                      "Linh hoạt lược đồ (JSON, cặp khóa-giá trị, đỉnh và cạnh đồ thị)",
                      "Mạng xã hội, gợi ý, log thời gian thực"
                    ]
                  ]
                }
              },
              {
                "title": "5 Mô hình dữ liệu & Lược đồ (Schema) vs Thể hiện (Instance) (Slide 32 – 47)",
                "body": "Năm mô hình dữ liệu tiêu biểu gồm: Mô hình Phân cấp (Hierarchical), Mô hình Mạng (Network), Mô hình Quan hệ (Relational), Mô hình Thực thể - Liên kết (ER) và Mô hình Hướng đối tượng (Object-Oriented). Trong đó cần phân biệt rõ: Lược đồ (Schema) là thiết kế khung cấu trúc ổn định theo thời gian, còn Thể hiện (Instance) là tập dữ liệu thực tế lưu trong CSDL tại một thời điểm xác định. Ba nhóm người dùng chính gồm Quản trị viên CSDL (DBA), Người thiết kế/phát triển và Người dùng cuối (End Users)."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Dữ liệu (Data)",
            "definition": "Mô tả hình thức về thông tin, sự kiện phản ánh thế giới thực.",
            "note": "Chưa có ngữ cảnh."
          },
          {
            "term": "Cơ sở dữ liệu (Database)",
            "definition": "Tập hợp dữ liệu có cấu trúc, lưu trữ bền vững, phục vụ nhiều ứng dụng.",
            "note": "Được quản lý bởi DBMS."
          },
          {
            "term": "DBMS",
            "definition": "Database Management System - Hệ thống phần mềm điều khiển việc tạo lập, truy xuất và quản trị CSDL.",
            "note": "Ví dụ: SQL Server, Oracle, PostgreSQL."
          },
          {
            "term": "Tính độc lập dữ liệu (Data Independence)",
            "definition": "Khả năng thay đổi định nghĩa ở một mức kiến trúc mà không làm thay đổi các mức cao hơn.",
            "note": "Gồm độc lập dữ liệu vật lý và độc lập dữ liệu logic."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Quy tắc độc lập dữ liệu vật lý",
            "formula": "Internal Level Change ⇏ Conceptual Level Change",
            "explanation": "Thay đổi cách lưu trữ vật lý (như tạo thêm index, đổi ổ đĩa lưu trữ) không làm thay đổi lược đồ quan niệm hay ứng dụng người dùng."
          },
          {
            "name": "Quy tắc độc lập dữ liệu logic",
            "formula": "Conceptual Level Change ⇏ External View Change",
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
          {
            "scenario": "Hệ thống Đăng ký Tín chỉ Đại học",
            "details": "Đảm bảo hàng nghìn sinh viên đăng ký cùng một môn học tại cùng một giây không bị vượt quá sĩ số tối đa nhờ cơ chế kiểm soát tương tranh của DBMS."
          },
          {
            "scenario": "Hệ thống Ngân hàng Core Banking",
            "details": "Ghi nhận giao dịch chuyển tiền đảm bảo tính nguyên tố (Atomicity), tiền trừ tài khoản A phải đồng thời cộng vào tài khoản B."
          }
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
          {
            "term": "Tập thực thể (Entity Set)",
            "definition": "Tập hợp các thực thể có cùng kiểu và chia sẻ chung các thuộc tính.",
            "note": "Ký hiệu hình chữ nhật trong ERD."
          },
          {
            "term": "Mối liên kết (Relationship)",
            "definition": "Mối quan hệ kết hợp giữa các thực thể.",
            "note": "Ký hiệu hình thoi trong ERD."
          },
          {
            "term": "Bản số liên kết (Cardinality)",
            "definition": "Số lượng thực thể tối thiểu và tối đa mà một thực thể khác có thể liên kết tới.",
            "note": "Ví dụ (min, max) hoặc 1..N."
          },
          {
            "term": "Thực thể yếu (Weak Entity)",
            "definition": "Thực thể phụ thuộc sự tồn tại vào thực thể chủ, ký hiệu hình chữ nhật đôi.",
            "note": "Ví dụ: THANNHAN phụ thuộc NHANVIEN."
          }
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
          {
            "scenario": "Thiết kế CSDL mạng xã hội",
            "details": "Người dùng kết bạn với Người dùng (Mối liên kết đệ quy N:N). Người dùng đăng Bài viết (Liên kết 1:N)."
          }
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
            "options": [
              "Thuộc tính đa trị",
              "Thuộc tính dẫn xuất",
              "Thuộc tính phức hợp",
              "Thuộc tính khóa"
            ],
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
          {
            "term": "Quan hệ (Relation)",
            "definition": "Tập con của tích Đề-các các miền dữ liệu, biểu diễn trực quan dưới dạng bảng.",
            "note": "Ký hiệu r(R)."
          },
          {
            "term": "Bộ giá trị (Tuple)",
            "definition": "Một phần tử của quan hệ, tương ứng một dòng dữ liệu trong bảng.",
            "note": "Ký hiệu t."
          },
          {
            "term": "Khóa chính (Primary Key - PK)",
            "definition": "Khóa ứng viên được chọn để phân biệt duy nhất từng bản ghi, không được NULL.",
            "note": "Gạch chân tên thuộc tính."
          },
          {
            "term": "Khóa ngoại (Foreign Key - FK)",
            "definition": "Thuộc tính tham chiếu tới khóa chính của bảng khác để thiết lập mối liên kết.",
            "note": "Tạo liên kết giữa các bảng."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Điều kiện Khóa ứng viên (Candidate Key)",
            "formula": "K là khóa ⇔ (K định danh duy nhất t) AND (Không tồn tại K' ⊂ K sao cho K' định danh duy nhất t)",
            "explanation": "Khóa phải thỏa mãn 2 tính chất: Tính duy nhất (Uniqueness) và Tính tối thiểu (Minimality)."
          },
          {
            "name": "Ràng buộc toàn vẹn thực thể",
            "formula": "Với mọi t thuộc r, t[PK] ≠ NULL",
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
          {
            "scenario": "Bảo vệ dữ liệu đơn hàng trong E-Commerce",
            "details": "Khi khách hàng đặt hàng, mã khách hàng MaKH trong bảng HoaDon bắt buộc phải tồn tại trong bảng KhachHang, tránh tình trạng đơn hàng vô chủ."
          }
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
          },
          {
            "sectionTitle": "2. Áp dụng thực tế trên Bài toán Quản lý Công ty & Thư viện",
            "content": "Tổng hợp quy tắc ánh xạ các cấu trúc ER đặc thù từ bài tập thảo luận Slide 36–41:",
            "subsections": [
              {
                "title": "Bảng quy tắc ánh xạ nhanh theo bản số và loại thực thể",
                "body": "Khi chuyển sơ đồ ER sang lược đồ quan hệ, số lượng bảng sinh ra và vị trí đặt khóa ngoại phụ thuộc trực tiếp vào bản số liên kết:",
                "table": {
                  "headers": [
                    "Cấu trúc trên sơ đồ ER",
                    "Lược đồ quan hệ thu được",
                    "Khóa chính (PK) & Khóa ngoại (FK)"
                  ],
                  "rows": [
                    [
                      "Thực thể yếu CON phụ thuộc NHANVIEN",
                      "CON(MaNV, HoTenCon, NgaySinh)",
                      "PK = (MaNV, HoTenCon); FK MaNV → NHANVIEN"
                    ],
                    [
                      "Liên kết 1:N (PHONGBAN — NHANVIEN)",
                      "Đặt khóa ngoại bên phía N (NHANVIEN)",
                      "Thêm cột MaPB vào NHANVIEN tham chiếu PHONGBAN"
                    ],
                    [
                      "Liên kết phản thân 1:N (Quản lý)",
                      "Thêm cột tự tham chiếu ngay trên NHANVIEN",
                      "FK MaNQL → NHANVIEN(MaNV)"
                    ],
                    [
                      "Liên kết M:N (NHANVIEN — DUAN)",
                      "Tạo bảng mới PHANCONG(MaNV, MaDA, SoGio)",
                      "PK = (MaNV, MaDA); 2 FK trỏ về 2 bảng gốc"
                    ],
                    [
                      "Thuộc tính đa trị (DiaDiemPB)",
                      "Tách bảng riêng DIADIEM_PB(MaPB, DiaDiem)",
                      "PK = (MaPB, DiaDiem); FK MaPB → PHONGBAN"
                    ]
                  ]
                }
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Ánh xạ ER sang Quan hệ (ER-to-Relational Mapping)",
            "definition": "Quá trình biến đổi hình thức các thực thể và liên kết thành các bảng, cột và khóa ngoại.",
            "note": "Cơ sở xây dựng DDL."
          }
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
          {
            "scenario": "Phát triển phần mềm quản lý kho hàng",
            "details": "Ánh xạ liên kết N:N giữa DonDatHang và SanPham thành bảng ChiTietDonHang(MaDH, MaSP, SoLuong, DonGia)."
          }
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
          "solution": "PHIEUMUON(MaPM, MaDG, MaSach, NgayMuon, NgayTra, TrangThai) với FK MaDG → DOCGIA(MaDG), FK MaSach → SACH(MaSach).",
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
          "question": "Một quan hệ có 3 khóa ứng viên K_{1}, K_{2}, K_{3}. Khẳng định nào sau đây là đúng?",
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
          "Nắm vững định nghĩa và tính chất của 5 phép toán cơ bản: Chọn (σ), Chiếu (π), Hợp (∪), Trừ (−), Tích Đề-các (×).",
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
                "title": "Phép Chọn (Selection − σ)",
                "body": "Cú pháp: σ_{điều_kiện}(R). Phép chọn lọc ra các dòng (bộ giá trị) thỏa mãn biểu thức điều kiện logic. Điều kiện là sự kết hợp của các toán tử so sánh (=, ≠, <, ≤, >, ≥) và toán tử logic (AND, OR, NOT)."
              },
              {
                "title": "Phép Chiếu (Projection − π)",
                "body": "Cú pháp: π_{danh_sách_cột}(R). Phép chiếu lọc ra các cột theo danh sách chỉ định và tự động loại bỏ các dòng trùng lặp (Duplicate Elimination) do kết quả là một tập hợp."
              },
              {
                "title": "Các phép toán tập hợp: Hợp, Trừ, Tích Đề-các",
                "body": "Phép Hợp (R ∪ S) và Phép Trừ (R − S) yêu cầu R và S phải khả hợp (cùng số thuộc tính và các miền giá trị tương ứng tương thích). Phép tích Đề-các (R × S) ghép từng dòng của R với mọi dòng của S."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Phép Chọn (Selection)",
            "definition": "Toán tử một ngôi lọc các bộ thỏa mãn điều kiện vị từ P.",
            "note": "Ký hiệu σ_{P}(R)."
          },
          {
            "term": "Phép Chiếu (Projection)",
            "definition": "Toán tử một ngôi trích xuất một tập con các thuộc tính từ quan hệ.",
            "note": "Ký hiệu π_{A}(R)."
          },
          {
            "term": "Khả hợp (Union Compatibility)",
            "definition": "Hai quan hệ cùng bậc (số thuộc tính) và các cặp thuộc tính cùng kiểu dữ liệu.",
            "note": "Điều kiện của Hợp, Giao, Trừ."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Kích thước kết quả Phép Chọn và Chiếu",
            "formula": "|σ_{P}(R)| ≤ |R|;  |π_{A}(R)| ≤ |R|",
            "explanation": "Phép chọn giảm số dòng, phép chiếu giảm số cột và có thể giảm số dòng nếu có trùng lặp."
          },
          {
            "name": "Kích thước kết quả Tích Đề-các",
            "formula": "|R × S| = |R| * |S|; deg(R × S) = deg(R) + deg(S)",
            "explanation": "Số dòng bằng tích số dòng, số cột bằng tổng số cột."
          }
        ],
        "examples": [
          {
            "title": "Truy vấn tìm họ tên sinh viên lớp CNTT01 có học bổng > 1 triệu",
            "problem": "Viết biểu thức đại số quan hệ trên quan hệ SinhVien(MaSV, HoTen, HocBong, MaLop).",
            "solution": "π_{HoTen}(σ_{MaLop = 'CNTT01' AND HocBong > 1000000}(SinhVien))",
            "explanation": "Thực hiện phép chọn trước để lọc đúng các sinh viên thỏa mãn điều kiện, sau đó chiếu lấy cột HoTen."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Tối ưu hóa bộ xử lý truy vấn trong DBMS",
            "details": "Khi bạn gõ câu lệnh SQL SELECT, DBMS sẽ dịch câu SQL sang cây đại số quan hệ và tối ưu (đẩy phép chọn xuống trước phép nối) để giảm chi phí I/O."
          }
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
            "options": [
              "Phép chọn (σ)",
              "Phép chiếu (π)",
              "Phép hợp (∪)",
              "Phép tích Đề-các (×)"
            ],
            "answer": "Phép chiếu (π)",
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
                "body": "Theta-Join là tích Đề-các đi kèm điều kiện chọn: R ⋈_{θ} S = σ_{θ}(R × S). Nối tự nhiên (ký hiệu ⋈) là nối bằng trên các thuộc tính cùng tên của 2 quan hệ, sau đó loại bỏ thuộc tính trùng lặp."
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
          },
          {
            "sectionTitle": "3. Phép nối nửa (Semijoin), Nối ngoài & Gom nhóm thống kê (ℑ)",
            "content": "Các phép toán đại số quan hệ mở rộng trong Slide 55–73 giúp biểu diễn trọn vẹn các truy vấn lọc tồn tại, bảo toàn dữ liệu khuyết và thống kê nhóm:",
            "subsections": [
              {
                "title": "Phép nối nửa — Semijoin (r ⋉ s) (Slide 55 – 57)",
                "body": "Cho hai quan hệ r(R) và s(S). Phép nối nửa r ⋉ s trả về các bộ của r có ít nhất một bộ khớp trong s, tức r ⋉ s = π_{R}(r ⋈ s). Khác với phép nối tự nhiên, lược đồ kết quả chỉ giữ các thuộc tính của R (tương ứng trực tiếp với truy vấn WHERE EXISTS hoặc WHERE MaH IN (...) trong SQL).",
                "code": "-- Biểu diễn phép nối nửa SINHVIEN ⋉ KETQUA: Sinh viên đã từng dự thi\nSELECT DISTINCT sv.MaSV, sv.HoTen, sv.MaLop\nFROM SinhVien sv\nWHERE EXISTS (\n  SELECT 1 FROM KetQua kq WHERE kq.MaSV = sv.MaSV\n);"
              },
              {
                "title": "Ba phép nối ngoài: Trái (⟕), Phải (⟖) và Đầy đủ (⟗) (Slide 58 – 67)",
                "body": "Phép nối ngoài giữ lại cả các bộ không thỏa mãn điều kiện khớp và điền giá trị rỗng (NULL) cho các thuộc tính của quan hệ phía đối diện: r ⟕ s giữ toàn bộ r (LEFT OUTER JOIN); r ⟖ s giữ toàn bộ s (RIGHT OUTER JOIN); r ⟗ s giữ toàn bộ cả r lẫn s (FULL OUTER JOIN)."
              },
              {
                "title": "Hàm thống kê và Toán tử gom nhóm ℑ (Slide 68 – 73)",
                "body": "Đại số quan hệ cơ sở được mở rộng bằng toán tử gom nhóm G_{1}, G_{2} ℑ_{F_{1}(A_{1}), F_{2}(A_{2})}(r), trong đó vế trái ℑ là danh sách thuộc tính phân nhóm (nếu để trống thì gom toàn bảng) và vế phải là các hàm tập hợp COUNT, SUM, AVG, MAX, MIN. Ví dụ trên Slide 73: MaH, TenH ℑ_{COUNT(MaSP), SUM(SoLg)}(SANPHAM).",
                "code": "-- Tương ứng phép gom nhóm theo MaLop: COUNT(MaSV), AVG(HocBong)\nSELECT MaLop, COUNT(MaSV) AS SoSV, AVG(HocBong) AS HocBongTB\nFROM SinhVien\nGROUP BY MaLop;"
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Nối tự nhiên (Natural Join)",
            "definition": "Nối bằng trên các cột cùng tên và tự động khử cột trùng lặp.",
            "note": "Ký hiệu R ⋈ S."
          },
          {
            "term": "Phép chia (Division)",
            "definition": "Phép toán tìm các bộ trong R xuất hiện cùng với TẤT CẢ các bộ trong S.",
            "note": "Ký hiệu R / S."
          },
          {
            "term": "Left Outer Join",
            "definition": "Phép nối giữ lại toàn bộ các dòng của bảng bên trái, điền NULL cho bên phải nếu không khớp.",
            "note": "Ký hiệu R ⟕ S."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Công thức định nghĩa phép chia qua các phép toán cơ bản",
            "formula": "R ÷ S = π_{A−B}(R) − π_{A−B}((π_{A−B}(R) × S) − R)",
            "explanation": "Lấy tất cả các ứng viên trừ đi các ứng viên thiếu ít nhất một phần tử của S."
          },
          {
            "name": "Định nghĩa Phép nối nửa (Semijoin)",
            "formula": "r ⋉ s = π_{R}(r ⋈ s)",
            "explanation": "Trích ra các bộ của r kết nối được với ít nhất một bộ bên s mà không ghép thêm cột của s."
          }
        ],
        "examples": [
          {
            "title": "Tìm nhân viên làm việc cho tất cả các đề án do phòng 'PB01' chủ trì",
            "problem": "Cho quan hệ PhanCong(MaNV, MaDA) và DeAn(MaDA, PhongChuTri).",
            "solution": "PhanCong[MaNV, MaDA] ÷ (π_{MaDA}(σ_{PhongChuTri = 'PB01'}(DeAn)))",
            "explanation": "Tập chia S là danh sách MaDA của phòng PB01. Quan hệ bị chia R là PhanCong. Phép chia trả về các MaNV thỏa mãn."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Kiểm tra điều kiện tốt nghiệp",
            "details": "Tìm sinh viên đã hoàn thành tất cả các học phần bắt buộc của khung chương trình đào tạo."
          }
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
            "options": [
              "Phép chọn (σ)",
              "Phép tích Đề-các (×)",
              "Phép chia (/)",
              "Phép nối tự nhiên (⋈)"
            ],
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
          "solution": "π_{MaNV, HoTen}(NhanVien ⋈_{NhanVien.MaPB = PhongBan.MaPB} (σ_{TenPB = 'Nghiên cứu & Phát triển'}(PhongBan)))",
          "explanation": "Lọc phòng ban trước để tối ưu, sau đó kết nối với NhanVien và chiếu các cột cần thiết."
        },
        {
          "id": "t2",
          "title": "Tìm nhân viên không có thân nhân nào",
          "instruction": "Biểu diễn bằng biểu thức ĐSQH.",
          "solution": "π_{MaNV}(NhanVien) − π_{MaNV}(ThanNhan)",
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
          "question": "Nếu quan hệ R có 10 dòng và S có 5 dòng, phép tích Đề-các R × S có bao nhiêu dòng?",
          "options": [
            "15 dòng",
            "50 dòng",
            "5 dòng",
            "2 dòng"
          ],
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
  {
    "id": "chuong-4",
    "chapterNumber": 4,
    "title": "Chương 4: Lý Thuyết Chuẩn Hóa I - Phụ Thuộc Hàm & Thuật Toán Tìm Bao Đóng",
    "shortTitle": "Phụ Thuộc Hàm & Bao Đóng",
    "pdfFilename": "BaiGiang4.pdf",
    "totalPages": 42,
    "badge": "Lý thuyết thiết kế quan hệ hình thức",
    "description": "Nghiên cứu nguyên nhân dư thừa dữ liệu và dị thường cập nhật, định nghĩa hình thức Phụ thuộc hàm (FD), Hệ tiên đề Armstrong, các quy tắc dẫn xuất và thuật toán tìm bao đóng X^{+}.",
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
                "body": "Cho lược đồ quan hệ R và hai tập con thuộc tính X, Y ⊆ R. Ta nói X xác định hàm Y (hoặc Y phụ thuộc hàm vào X), ký hiệu X → Y, nếu trong mọi quan hệ hợp lệ r(R), hễ hai bộ t_{1}, t_{2} có t_{1}[X] = t_{2}[X] thì bắt buộc t_{1}[Y] = t_{2}[Y]."
              },
              {
                "title": "Phụ thuộc hàm hiển nhiên (Trivial FD)",
                "body": "Phụ thuộc hàm X → Y được gọi là hiển nhiên nếu Y ⊆ X (tập Y là tập con của tập X). Ví dụ: (MaSV, HoTen) → MaSV luôn luôn đúng với mọi bảng."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Phụ thuộc hàm (Functional Dependency - FD)",
            "definition": "Mối ràng buộc X → Y: Giá trị của X quyết định duy nhất giá trị của Y.",
            "note": "Ký hiệu X → Y."
          },
          {
            "term": "Dị thường cập nhật (Update Anomaly)",
            "definition": "Hiện tượng mâu thuẫn hoặc mất mát dữ liệu không mong muốn khi thực hiện INSERT, UPDATE, DELETE.",
            "note": "Nguyên nhân do dư thừa thông tin."
          },
          {
            "term": "Phụ thuộc hàm đầy đủ",
            "definition": "Y phụ thuộc vào X nhưng không phụ thuộc vào bất kỳ tập con thực sự nào của X.",
            "note": "Điều kiện của dạng chuẩn 2 (2NF)."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Định nghĩa toán học của Phụ thuộc hàm",
            "formula": "X → Y ⇔ (∀ t_{1}, t_{2} thuộc r: t_{1}[X] = t_{2}[X] ⇒ t_{1}[Y] = t_{2}[Y])",
            "explanation": "Biết giá trị X thì xác định được duy nhất một giá trị Y."
          }
        ],
        "examples": [
          {
            "title": "Xác định phụ thuộc hàm trong thực tế",
            "problem": "Trong bài toán Quản lý sinh viên, xét các phụ thuộc hàm: MaSV → HoTen; MaSV → MaLop; MaLop → TenLop; MaLop → MaKhoa.",
            "solution": "Các phụ thuộc hàm trên đều đúng về mặt ngữ nghĩa thế giới thực.",
            "explanation": "Mỗi mã sinh viên ứng với 1 họ tên và 1 lớp. Mỗi mã lớp ứng với 1 tên lớp và 1 khoa."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Thiết kế chuẩn hóa form đăng ký khám bệnh",
            "details": "Số CCCD xác định Họ tên, Ngày sinh. Mã thẻ BHYT xác định Tỷ lệ hưởng bảo hiểm."
          }
        ],
        "commonMistakes": [
          {
            "mistake": "Căn cứ vào dữ liệu mẫu hiện thời trong bảng để khẳng định phụ thuộc hàm luôn đúng.",
            "consequence": "Khẳng định HoTen → NgaySinh chỉ vì trong bảng mẫu không có ai trùng tên.",
            "howToFix": "Phụ thuộc hàm là ràng buộc ngữ nghĩa của toàn bộ thế giới thực, không phải là tính chất ngẫu nhiên của một vài dòng dữ liệu mẫu."
          }
        ],
        "summary": [
          "Dư thừa dữ liệu sinh ra dị thường thêm, xóa, sửa.",
          "Phụ thuộc hàm X → Y là công cụ hình thức mô tả mối quan hệ giữa các thuộc tính.",
          "Chuẩn hóa CSDL là quá trình phân rã bảng để loại bỏ các phụ thuộc hàm xấu."
        ],
        "selfCheckQuestions": [
          {
            "question": "Phụ thuộc hàm nào sau đây là phụ thuộc hàm hiển nhiên (Trivial FD)?",
            "options": [
              "MaSV → HoTen",
              "AB → A",
              "MaLop → MaKhoa",
              "MaSV → NgaySinh"
            ],
            "answer": "AB → A",
            "explanation": "AB → A là phụ thuộc hàm hiển nhiên vì thuộc tính vế phải (A) là tập con của tập thuộc tính vế trái (AB)."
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
          "Hiểu rõ khái niệm Bao đóng của tập thuộc tính (X^{+}) đối với tập phụ thuộc hàm F.",
          "Thực hiện thành thạo từng bước Thuật toán tìm bao đóng X^{+} với độ phức tạp hiệu quả."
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
                "body": "1) Tính phản xạ (Reflexivity): Nếu Y ⊆ X thì X → Y; 2) Tính tăng trưởng (Augmentation): Nếu X → Y thì XZ → YZ với mọi Z; 3) Tính bắc cầu (Transitivity): Nếu X → Y và Y → Z thì X → Z."
              },
              {
                "title": "Các quy tắc dẫn xuất thông dụng",
                "body": "1) Luật hợp: Nếu X → Y và X → Z thì X → YZ; 2) Luật phân rã: Nếu X → YZ thì X → Y và X → Z; 3) Luật tựa bắc cầu: Nếu X → Y và WY → Z thì WX → Z."
              }
            ]
          },
          {
            "sectionTitle": "2. Khái niệm và Thuật toán tìm Bao đóng tập thuộc tính",
            "content": "Bao đóng của tập thuộc tính X đối với tập phụ thuộc hàm F (ký hiệu X^{+}) là tập hợp tất cả các thuộc tính A sao cho phụ thuộc hàm X → A được suy dẫn logic từ F.",
            "subsections": [
              {
                "title": "Thuật toán tìm X^{+}",
                "body": "Bước 1: Khởi tạo X^{+} = X. Bước 2: Lặp qua từng phụ thuộc hàm Y → Z trong F, nếu Y ⊆ X^{+} thì bổ sung Z vào X^{+} (X^{+} = X^{+} ∪ Z). Bước 3: Lặp lại Bước 2 cho đến khi X^{+} không thể nạp thêm thuộc tính nào nữa (điểm dừng)."
              }
            ]
          },
          {
            "sectionTitle": "3. Suy dẫn (⊢ vs ⊨), Tương đương tập PTH & Phủ tối thiểu",
            "content": "Slide 26–40 thiết lập cầu nối chặt chẽ giữa chứng minh bằng tiên đề, suy dẫn ngữ nghĩa và tối giản tập phụ thuộc hàm:",
            "subsections": [
              {
                "title": "Phép suy dẫn tiên đề (F ⊢ X → Y) và Suy dẫn logic (F ⊨ X → Y) (Slide 26 – 34)",
                "body": "F ⊢ X → Y nghĩa là X → Y chứng minh được từ F qua hữu hạn bước áp dụng tiên đề Armstrong. F ⊨ X → Y nghĩa là mọi thể hiện quan hệ r thỏa F đều thỏa X → Y. Định lý hoàn chỉnh khẳng định hai khái niệm này hoàn toàn tương đương với việc kiểm tra Y ⊆ X_{F}^{+}. Bao đóng tập thuộc tính thỏa 3 tính chất: Phản xạ (X ⊆ X^{+}), Đơn điệu (X ⊆ Y ⇒ X^{+} ⊆ Y^{+}) và Lũy đẳng ((X^{+})^{+} = X^{+})."
              },
              {
                "title": "Hai tập PTH tương đương (F ≡ G) & Phủ tối thiểu C (Slide 35 – 40)",
                "body": "Tập G phủ F nếu mọi PTH trong F đều thuộc G^{+}. Hai tập F và G tương đương (F ≡ G) khi F^{+} = G^{+} (kiểm tra bằng cách tính bao đóng từng vế trái của F dưới G và ngược lại). Phủ tối thiểu C của F được tìm qua 3 bước: (1) Tách vế phải thành từng thuộc tính đơn X → A; (2) Loại bỏ thuộc tính thừa ở vế trái (nếu A ∈ (X − {B})_{C}^{+} thì thay X → A bởi (X − {B}) → A); (3) Loại bỏ PTH dư thừa (nếu A ∈ X_{C − {X → A}}^{+} thì xóa X → A)."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Hệ tiên đề Armstrong",
            "definition": "Tập các quy tắc suy dẫn phụ thuộc hàm đảm bảo tính đúng đắn (Sound) và tính đầy đủ (Complete).",
            "note": "Armstrong 1974."
          },
          {
            "term": "Bao đóng của tập thuộc tính (X^{+})",
            "definition": "Tập tất cả các thuộc tính có thể xác định được từ X dựa trên tập phụ thuộc hàm F.",
            "note": "Ký hiệu X^{+}."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Kiểm tra X → Y có thuộc F^{+} hay không",
            "formula": "X → Y thuộc F^{+} ⇔ Y ⊆ X^{+}",
            "explanation": "Để kiểm tra một phụ thuộc hàm X → Y có đúng hay không, chỉ cần tính bao đóng X^{+} và xem Y có phải tập con của X^{+} hay không."
          },
          {
            "name": "Định lý hoàn chỉnh Armstrong",
            "formula": "F ⊢ X → Y ⇔ F ⊨ X → Y ⇔ Y ⊆ X_{F}^{+}",
            "explanation": "Suy dẫn bằng tiên đề, suy dẫn trên mọi thể hiện quan hệ và kiểm tra bao đóng là ba phép kiểm chứng tương đương."
          }
        ],
        "examples": [
          {
            "title": "Thuật toán tính bao đóng từng bước (Slide 37)",
            "problem": "Cho lược đồ quan hệ R(A, B, C, D, E) và tập phụ thuộc hàm F = { A → B, BC → D, E → C }. Hãy tính bao đóng (AE)^{+}.",
            "solution": "Bước 0: X^{(0)} = {A, E}\nBước 1: Xét A → B, do A thuộc X^{(0)} nên nạp thêm B ⇒ X^{(1)} = {A, E, B}\nBước 2: Xét E → C, do E thuộc X^{(1)} nên nạp thêm C ⇒ X^{(2)} = {A, E, B, C}\nBước 3: Xét BC → D, do BC ⊆ X^{(2)} nên nạp thêm D ⇒ X^{(3)} = {A, E, B, C, D}\nBước 4: X^{(4)} = {A, B, C, D, E} = R. Dừng lại.",
            "explanation": "Kết luận: (AE)^{+} = ABCDE. Do bao đóng chứa toàn bộ thuộc tính của R nên AE là một siêu khóa!"
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Kiểm tra tính hợp lệ của khóa ứng viên",
            "details": "Phần mềm thiết kế CSDL tự động chạy thuật toán bao đóng để xác minh xem một tổ hợp cột người dùng chọn có thực sự định danh được toàn bộ bảng hay không."
          }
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
          "Bao đóng X^{+} chứa tất cả các thuộc tính được xác định từ X.",
          "X → Y đúng khi và chỉ khi Y là tập con của X^{+}."
        ],
        "selfCheckQuestions": [
          {
            "question": "Cho R(A, B, C) và F = { A → B, B → C }. Bao đóng A^{+} là tập nào?",
            "options": [
              "{A}",
              "{A, B}",
              "{A, B, C}",
              "{B, C}"
            ],
            "answer": "{A, B, C}",
            "explanation": "Khởi đầu {A}, A → B nạp B thành {A, B}, B → C nạp C thành {A, B, C}."
          }
        ]
      }
    ],
    "comprehensiveProject": {
      "id": "proj-ch4",
      "chapterId": "chuong-4",
      "title": "Dự án tổng hợp Chương 4: Tính toán bao đóng và kiểm tra tương đương tập phụ thuộc hàm",
      "scenario": "Cho lược đồ quan hệ Quản lý Đào tạo: R(MaSV, MaLop, MaKhoa, TenLop, TenKhoa) với tập F = { MaSV → MaLop; MaLop → MaKhoa, TenLop; MaKhoa → TenKhoa }.",
      "database": "qlsv",
      "tasks": [
        {
          "id": "t1",
          "title": "Tính bao đóng MaSV^{+}",
          "instruction": "Tính toán từng bước bao đóng của thuộc tính MaSV.",
          "solution": "1) X^{(0)} = {MaSV}; 2) MaSV → MaLop ⇒ X^{(1)} = {MaSV, MaLop}; 3) MaLop → MaKhoa, TenLop ⇒ X^{(2)} = {MaSV, MaLop, MaKhoa, TenLop}; 4) MaKhoa → TenKhoa ⇒ X^{(3)} = {MaSV, MaLop, MaKhoa, TenLop, TenKhoa}. MaSV^{+} = R.",
          "explanation": "MaSV xác định được toàn bộ thông tin của lớp và khoa, do đó MaSV là một siêu khóa."
        },
        {
          "id": "t2",
          "title": "Kiểm tra phụ thuộc hàm MaSV → TenKhoa",
          "instruction": "Phụ thuộc hàm MaSV → TenKhoa có được suy dẫn logic từ F không?",
          "solution": "Có, vì TenKhoa nằm trong MaSV^{+}.",
          "explanation": "Theo hệ tiên đề Armstrong và định lý bao đóng, X → Y thuộc F^{+} khi và chỉ khi Y là con của X^{+}."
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
          "question": "Quy tắc suy dẫn nào sau đây khẳng định: 'Nếu X → Y và X → Z thì X → YZ'?",
          "options": [
            "Quy tắc phản xạ",
            "Quy tắc tăng trưởng",
            "Quy tắc hợp (Union)",
            "Quy tắc phân rã"
          ],
          "correctAnswer": "Quy tắc hợp (Union)",
          "explanation": "Quy tắc hợp cho phép gộp các vế phải có cùng vế trái: X → Y và X → Z suy ra X → YZ."
        },
        {
          "id": "q4-2",
          "type": "single_choice",
          "question": "Để chứng minh tập thuộc tính K là một siêu khóa của quan hệ R, ta cần chứng minh điều gì?",
          "options": [
            "K^{+} = K",
            "K^{+} = R",
            "R+ = K",
            "K là tập con của R"
          ],
          "correctAnswer": "K^{+} = R",
          "explanation": "Siêu khóa là tập thuộc tính xác định hàm toàn bộ quan hệ, tức là bao đóng K^{+} phải chứa đầy đủ mọi thuộc tính của R."
        }
      ]
    }
  },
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
          "Thuật toán tìm bao đóng X^{+} (Bài 2 Chương 4).",
          "Khái niệm khóa ứng viên và khóa chính (Chương 2)."
        ],
        "theorySections": [
          {
            "sectionTitle": "1. Bản chất hình thức của Khóa",
            "content": "Trong lý thuyết thiết kế quan hệ, khóa không phải là sự phỏng đoán mà được chứng minh chặt chẽ qua bao đóng:",
            "subsections": [
              {
                "title": "Định nghĩa Khóa qua Bao đóng",
                "body": "Cho lược đồ quan hệ R và tập phụ thuộc hàm F. Tập thuộc tính K ⊆ R được gọi là một khóa của R nếu: 1) K^{+} = R (K là siêu khóa); 2) Không tồn tại K' ⊂ K sao cho (K')^{+} = R (tính tối thiểu - không thừa bất kỳ thuộc tính nào)."
              },
              {
                "title": "Thuộc tính khóa vs Thuộc tính không khóa",
                "body": "Thuộc tính khóa (Prime Attribute) là thuộc tính tham gia vào ÍT NHẤT MỘT khóa nào đó của quan hệ. Thuộc tính không khóa (Non-prime Attribute) là thuộc tính không xuất hiện trong bất kỳ khóa nào."
              }
            ]
          },
          {
            "sectionTitle": "2. Thuật toán phân vùng thuộc tính & Tìm tất cả các khóa",
            "content": "Để tìm tất cả các khóa mà không cần duyệt vét cạn 2^{n} tập con, ta phân hoạch tập thuộc tính R thành 4 tập con:",
            "subsections": [
              {
                "title": "4 Tập thuộc tính L, R, D, O",
                "body": "L (Left): Tập các thuộc tính chỉ xuất hiện ở vế trái của các PTH trong F. R (Right): Tập các thuộc tính chỉ xuất hiện ở vế phải. D (Both): Tập các thuộc tính xuất hiện ở cả hai vế. O (Other): Tập các thuộc tính không xuất hiện ở vế nào."
              },
              {
                "title": "Quy tắc vàng & Các bước tìm tất cả các khóa",
                "body": "Bước 1: Tính tập ban đầu K_{0} = L ∪ O. Nếu K_{0}^{+} = R thì K_{0} là KHÓA DUY NHẤT của quan hệ! Bước 2: Nếu K_{0}^{+} ≠ R, ta lần lượt kết hợp K_{0} với từng tổ hợp thuộc tính của tập trung gian D (từ 1 phần tử, 2 phần tử...) và tính bao đóng. Tổ hợp nào có bao đóng bằng R và không chứa bất kỳ khóa nào đã tìm thấy trước đó thì đó là một khóa mới."
              }
            ]
          },
          {
            "sectionTitle": "3. Sơ đồ quan hệ Ω = <R, F> & Hệ thống 4 Thuật toán tìm khóa (T, P, B)",
            "content": "Theo đúng ký hiệu trên Slide 3–25 của Bài giảng 5, một sơ đồ quan hệ được đặc trưng bởi cặp Ω = <R, F>, với 4 thuật toán tìm khóa từ cơ bản đến cắt tỉa tối ưu:",
            "subsections": [
              {
                "title": "Phân hoạch 3 tập thuộc tính T, P, B và 3 Bổ đề cốt lõi (Slide 16 – 18)",
                "body": "Tập thuộc tính R được chia thành 3 tập rời nhau: Tập T gồm các thuộc tính không xuất hiện trong F và các thuộc tính chỉ xuất hiện ở vế trái; Tập P gồm các thuộc tính chỉ xuất hiện ở vế phải; Tập B gồm các thuộc tính xuất hiện ở cả hai vế. Bổ đề 1: Mọi khóa đều chứa T. Bổ đề 2: Nếu T_{F}^{+} = R thì T là khóa duy nhất. Bổ đề 3: Các thuộc tính thuộc P không bao giờ nằm trong bất kỳ khóa nào.",
                "table": {
                  "headers": [
                    "Thuật toán trên Slide",
                    "Ý tưởng thực hiện",
                    "Kết quả trả về"
                  ],
                  "rows": [
                    [
                      "Thuật toán 1 (Slide 13)",
                      "Khởi tạo K = R; duyệt từng A ∈ K, nếu (K − {A})^{+} = R thì loại A khỏi K",
                      "Trả về 1 khóa (phụ thuộc thứ tự duyệt)"
                    ],
                    [
                      "Thuật toán 2 (Slide 19)",
                      "Khởi tạo K = T ∪ B (bỏ hẳn tập P ngay từ đầu) rồi loại dần từng thuộc tính thuộc B",
                      "Trả về 1 khóa nhanh hơn Thuật toán 1"
                    ],
                    [
                      "Thuật toán 3 (Slide 21)",
                      "Xét mọi tập con X_{i} ⊆ B để lập siêu khóa (X_{i} ∪ T)^{+} = R rồi chọn các tập tối tiểu",
                      "Trả về tất cả các khóa của Ω"
                    ],
                    [
                      "Thuật toán 4 (Slide 24)",
                      "Duyệt X_{i} ⊆ B theo số phần tử tăng dần; hễ (X_{i} ∪ T)^{+} = R thì cắt tỉa mọi tập cha X_{j} ⊃ X_{i}",
                      "Trả về tất cả khóa với chi phí thấp nhất"
                    ]
                  ]
                }
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Siêu khóa (Superkey)",
            "definition": "Tập thuộc tính K thỏa mãn K^{+} = R.",
            "note": "Có thể chứa thuộc tính dư thừa."
          },
          {
            "term": "Khóa (Candidate Key)",
            "definition": "Siêu khóa tối thiểu, bỏ bất kỳ thuộc tính nào thì bao đóng không còn bằng R.",
            "note": "K^{+} = R và không tối thiểu hóa được."
          },
          {
            "term": "Thuộc tính khóa (Prime Attribute)",
            "definition": "Thuộc tính là thành viên của ít nhất một khóa ứng viên.",
            "note": "Rất quan trọng trong định nghĩa 3NF."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Định lý về tập nguồn L và cô lập O",
            "formula": "∀ Key K của R: (L ∪ O) ⊆ K",
            "explanation": "Vì các thuộc tính trong L và O không bao giờ được xác định bởi thuộc tính nào khác (không xuất hiện ở vế phải), nên chúng bắt buộc phải có mặt trong mọi khóa!"
          }
        ],
        "examples": [
          {
            "title": "Tìm tất cả các khóa của lược đồ R(A, B, C, D, E, G)",
            "problem": "Cho F = { AB → C, C → A, BC → D, ACD → B, D → EG, BE → C, CG → BD }. Tìm tất cả các khóa của R.",
            "solution": "Phân tích vế:\n- Xuất hiện vế trái: A, B, C, D, E, G\n- Xuất hiện vế phải: C, A, D, B, E, G\n⇒ L = rỗng; O = rỗng; R_{right} = rỗng; D = {A, B, C, D, E, G}\nThử các cặp 2 thuộc tính:\n- (AB)^{+}: AB → C ⇒ ABC → D ⇒ ABCD → EG ⇒ (AB)^{+} = ABCDEG = R ⇒ AB là một khóa!\n- Tương tự tính được các khóa: {AB, BC, CD, BE, CG...}",
            "explanation": "Bằng cách kiểm tra bao đóng các tổ hợp kích thước tăng dần, ta tìm được đầy đủ danh sách các khóa ứng viên."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Xác định khóa bảng hóa đơn bán lẻ",
            "details": "Bảng ChiTietHoaDon(MaHD, MaSP, SoLuong, DonGia) có khóa chính là cặp (MaHD, MaSP) vì mỗi sản phẩm trong một hóa đơn chỉ xuất hiện một dòng duy nhất."
          }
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
            "question": "Cho quan hệ R(A, B, C, D) và F = { A → B, B → C }. Tập thuộc tính nào chắc chắn phải có mặt trong mọi khóa của R?",
            "options": [
              "{A}",
              "{B}",
              "{C}",
              "{A, D}"
            ],
            "answer": "{A, D}",
            "explanation": "A thuộc vế trái (tập L), D không xuất hiện trong F (tập O). Theo định lý, mọi khóa bắt buộc phải chứa (L ∪ O) = {A, D}."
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
                "body": "Định nghĩa tổng quát: Lược đồ quan hệ R đạt 3NF nếu với mọi phụ thuộc hàm X → A trong F (với A không thuộc X), thỏa mãn ít nhất một trong hai điều kiện: 1) X là một siêu khóa của R; HOẶC 2) A là một thuộc tính khóa (Prime Attribute). Nói cách khác: Không có thuộc tính không khóa nào phụ thuộc bắc cầu vào khóa chính."
              },
              {
                "title": "Dạng chuẩn Boyce-Codd (BCNF)",
                "body": "Lược đồ R đạt BCNF nếu với mọi phụ thuộc hàm không hiển nhiên X → A trong F, X BẮT BUỘC phải là một siêu khóa của R. BCNF chặt chẽ hơn 3NF vì nó loại bỏ hoàn toàn khả năng vế trái không phải là siêu khóa ngay cả khi vế phải là thuộc tính khóa."
              }
            ]
          },
          {
            "sectionTitle": "3. Kiểm chứng 2NF, 3NF, BCNF bằng bao đóng tập con",
            "content": "Slide 31, 40–49 cung cấp các tiêu chuẩn thuật toán kiểm tra trực tiếp dạng chuẩn của Ω = <R, F> thông qua phép tính bao đóng:",
            "subsections": [
              {
                "title": "Công thức kiểm tra bằng tập thuộc tính không khóa N (Slide 31, 40 – 49)",
                "body": "Gọi N là tập các thuộc tính không khóa của Ω = <R, F>. (1) Đạt 2NF khi với mọi khóa K và mọi tập con thực sự khác rỗng X' ⊂ K ta luôn có (X')^{+} ∩ N = ∅. (2) Đạt 3NF khi không tồn tại tập con X ⊂ R sao cho X^{+} ≠ R mà (X^{+} − X) ∩ N ≠ ∅. (3) Đạt BCNF khi với mọi tập con khác rỗng X ⊂ R: nếu X^{+} ≠ R thì bắt buộc X^{+} = X (không sinh thêm bất kỳ thuộc tính mới nào ngoài X). Khi Ω chỉ có duy nhất 1 khóa ứng viên, mọi lược đồ đạt 3NF đều đồng thời đạt BCNF."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Dạng chuẩn 1 (1NF)",
            "definition": "Mọi thuộc tính đều mang giá trị đơn nhất (nguyên tố).",
            "note": "Yêu cầu tiên quyết của mô hình quan hệ."
          },
          {
            "term": "Dạng chuẩn 2 (2NF)",
            "definition": "Đạt 1NF và không tồn tại phụ thuộc hàm bộ phận vào khóa.",
            "note": "Chỉ xét khi khóa có ≥ 2 thuộc tính."
          },
          {
            "term": "Dạng chuẩn 3 (3NF)",
            "definition": "Mọi X → A thì X là siêu khóa hoặc A là thuộc tính khóa.",
            "note": "Dạng chuẩn công nghiệp phổ biến nhất."
          },
          {
            "term": "Dạng chuẩn BCNF",
            "definition": "Mọi phụ thuộc hàm không hiển nhiên X → A thì X phải là siêu khóa.",
            "note": "Chuẩn hóa triệt để không dư thừa."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Bậc bao hàm của các dạng chuẩn",
            "formula": "BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF",
            "explanation": "Một quan hệ đạt BCNF thì chắc chắn đạt 3NF, 2NF và 1NF."
          },
          {
            "name": "Quy tắc kiểm tra nhanh 2NF",
            "formula": "Nếu mọi khóa của R đều chỉ gồm 1 thuộc tính đơn lẻ ⇒ R tự động đạt 2NF!",
            "explanation": "Vì khóa đơn thì không thể có tập con thực sự, do đó không thể tồn tại phụ thuộc hàm bộ phận vào khóa."
          }
        ],
        "examples": [
          {
            "title": "Nhận diện dạng chuẩn của quan hệ Quản lý Điểm",
            "problem": "Cho R(MaSV, MaMH, Diem, TenMH). Khóa chính là (MaSV, MaMH). F = { (MaSV, MaMH) → Diem; MaMH → TenMH }. Hỏi R đạt dạng chuẩn nào?",
            "solution": "1) R đạt 1NF vì các giá trị nguyên tố.\n2) Khóa chính là (MaSV, MaMH). Thuộc tính không khóa là Diem, TenMH.\n3) Xét MaMH → TenMH: MaMH là con thực sự của khóa chính (MaSV, MaMH), mà TenMH lại là thuộc tính không khóa.\n⇒ TenMH phụ thuộc bộ phận vào khóa chính ⇒ R vi phạm 2NF!\nKết luận: Dạng chuẩn cao nhất của R là 1NF.",
            "explanation": "Để đưa về 2NF, ta phải tách thành 2 bảng: KetQua(MaSV, MaMH, Diem) và MonHoc(MaMH, TenMH)."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Thiết kế CSDL thương mại điện tử chuẩn 3NF",
            "details": "Tách riêng DonHang(MaDH, NgayDat, MaKH) và KhachHang(MaKH, TenKH, DiaChi) thay vì gộp chung, tránh việc lặp lại tên và địa chỉ khách hàng trên mỗi hóa đơn."
          }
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
            "explanation": "Khi mọi khóa đều chỉ có 1 thuộc tính, không tồn tại tập con thực sự của khóa, do đó không thể vi phạm phụ thuộc hàm bộ phận ⇒ Chắc chắn đạt 2NF."
          }
        ]
      }
    ],
    "comprehensiveProject": {
      "id": "proj-ch5",
      "chapterId": "chuong-5",
      "title": "Dự án tổng hợp Chương 5: Đánh giá và chuẩn hóa hệ thống Bán hàng",
      "scenario": "Cho quan hệ bán hàng: QLBH(MaHD, MaSP, TenSP, MaKH, TenKH, SoLuong, DonGia, NgayLap). F = { (MaHD, MaSP) → SoLuong; MaHD → MaKH, NgayLap; MaKH → TenKH; MaSP → TenSP, DonGia }.",
      "database": "qlbh",
      "tasks": [
        {
          "id": "t1",
          "title": "Tìm khóa chính của quan hệ",
          "instruction": "Tính toán và chỉ ra khóa chính tối thiểu của QLBH.",
          "solution": "Khóa chính duy nhất là (MaHD, MaSP) vì (MaHD, MaSP)^{+} = toàn bộ thuộc tính.",
          "explanation": "MaSP xác định thông tin sản phẩm, MaHD xác định thông tin hóa đơn và khách hàng."
        },
        {
          "id": "t2",
          "title": "Xác định dạng chuẩn cao nhất và chỉ ra các PTH vi phạm",
          "instruction": "Kiểm tra 2NF và 3NF.",
          "solution": "Quan hệ chỉ đạt 1NF. Vi phạm 2NF vì MaSP → TenSP, DonGia và MaHD → MaKH, NgayLap là các phụ thuộc bộ phận của khóa (MaHD, MaSP).",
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
          "question": "Một quan hệ có phụ thuộc hàm X → Y bị coi là phụ thuộc bắc cầu nếu thỏa mãn điều kiện gì?",
          "options": [
            "X là khóa chính",
            "X không là siêu khóa và Y là thuộc tính không khóa",
            "Y là khóa chính",
            "X và Y cùng là thuộc tính khóa"
          ],
          "correctAnswer": "X không là siêu khóa và Y là thuộc tính không khóa",
          "explanation": "Phụ thuộc bắc cầu xảy ra giữa các thuộc tính không khóa (Khóa → X → Y với X, Y không khóa)."
        }
      ]
    }
  },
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
          "Hiểu bản chất phép tách (phân rã) lược đồ quan hệ ρ = (R_{1}, R_{2}, ..., R_{k}).",
          "Nắm vững định nghĩa và tầm quan trọng của phép tách bảo toàn thông tin (Lossless Join Decomposition).",
          "Áp dụng thành thạo Định lý tách 2 quan hệ: R_{1} ∩ R_{2} → R_{1} − R_{2} HOẶC R_{1} ∩ R_{2} → R_{2} − R_{1}.",
          "Làm chủ Thuật toán ma trận bảng (Chase Algorithm) kiểm tra tính nối không mất thông tin cho k quan hệ (k ≥ 3)."
        ],
        "prerequisites": [
          "Bao đóng tập thuộc tính (Chương 4).",
          "Khái niệm phép kết nối tự nhiên trong ĐSQH (Chương 3)."
        ],
        "theorySections": [
          {
            "sectionTitle": "1. Khái niệm Phép tách và Mất mát thông tin",
            "content": "Chuẩn hóa là quá trình thay thế một quan hệ 'xấu' R bằng một tập các quan hệ 'tốt' ρ = (R_{1}, R_{2}, ..., R_{k}). Tuy nhiên, phép tách phải thỏa mãn hai tiêu chí an toàn:",
            "subsections": [
              {
                "title": "Nối không mất thông tin (Lossless Join)",
                "body": "Phép tách ρ = (R_{1}, R_{2}) là nối không mất thông tin nếu với mọi thể hiện quan hệ hợp lệ r(R), khi ta thực hiện phép kết nối tự nhiên R_{1} ⋈ R_{2}, ta thu lại ĐÚNG CHÍNH XÁC quan hệ ban đầu r (không xuất hiện các bộ bóng ma ma/Spurious Tuples)."
              },
              {
                "title": "Định lý kiểm tra phép tách 2 quan hệ",
                "body": "Phép tách R thành (R_{1}, R_{2}) là nối không mất thông tin khi và chỉ khi phần giao của chúng xác định hàm ít nhất một trong hai phần bù: (R_{1} ∩ R_{2}) → (R_{1} − R_{2}) thuộc F^{+} HOẶC (R_{1} ∩ R_{2}) → (R_{2} − R_{1}) thuộc F^{+}."
              }
            ]
          },
          {
            "sectionTitle": "2. Thuật toán kiểm tra nối không mất thông tin tổng quát (Bảng Chase)",
            "content": "Đối với phép tách thành k quan hệ (k ≥ 3), ta sử dụng bảng ma trận kích thước k × n (với n là số thuộc tính của R):",
            "subsections": [
              {
                "title": "Các bước thực hiện bảng Chase",
                "body": "1) Khởi tạo: Ô (i, j) điền a_{j} nếu thuộc tính A_{j} nằm trong R_{i}; ngược lại điền b_{ij}. 2) Lặp qua từng PTH X → Y trong F: Với các dòng có cùng giá trị trên các cột X, ta đồng nhất các giá trị trên các cột Y (ưu tiên giữ lại ký hiệu a nếu có). 3) Điểm dừng: Nếu xuất hiện ít nhất một dòng chứa toàn bộ ký hiệu a (a_{1}, a_{2}, ..., a_{n}) thì phép tách NỐI KHÔNG MẤT THÔNG TIN!"
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Phép tách bảo toàn thông tin (Lossless Join)",
            "definition": "Phép tách đảm bảo kết nối lại các bảng con luôn thu được đúng dữ liệu gốc ban đầu.",
            "note": "Tiêu chí bắt buộc số 1."
          },
          {
            "term": "Bảo toàn phụ thuộc hàm (Dependency Preservation)",
            "definition": "Mọi phụ thuộc hàm trong F đều có thể được kiểm tra trên từng bảng con mà không cần join lại.",
            "note": "Tiêu chí bảo đảm hiệu năng."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Định lý tách 2 quan hệ Lossless",
            "formula": "R_{1} ⋈ R_{2} = R ⇔ (R_{1} ∩ R_{2} → R_{1} − R_{2}) ∨ (R_{1} ∩ R_{2} → R_{2} − R_{1})",
            "explanation": "Giao của hai bảng phải là siêu khóa của ít nhất một trong hai bảng con."
          }
        ],
        "examples": [
          {
            "title": "Kiểm tra phép tách 2 quan hệ (Slide 15)",
            "problem": "Cho R(A, B, C) và F = { A → B }. Tách R thành R_{1}(A, B) và R_{2}(A, C). Phép tách có mất thông tin không?",
            "solution": "1) Giao R_{1} ∩ R_{2} = {A}.\n2) Hiệu R_{1} − R_{2} = {B}.\n3) Xét PTH: A → B có thuộc F^{+} không? Rõ ràng A → B thuộc F!\n⇒ Thỏa mãn định lý.\nKết luận: Phép tách nối không mất thông tin.",
            "explanation": "Cột A chung là khóa chính của R_{1}, khi join lại bằng A sẽ không sinh ra dòng ma."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Phân rã bảng lớn trong thiết kế Microservices",
            "details": "Khi tách database monolithic thành các database dịch vụ nhỏ hơn, kiến trúc sư phải bảo đảm các bảng sau khi chia có thể tái lập thông tin đơn hàng đầy đủ mà không bị sai sót số liệu."
          }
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
            "question": "Điều kiện cần và đủ để phép tách R thành (R_{1}, R_{2}) nối không mất thông tin là gì?",
            "options": [
              "R_{1} và R_{2} không có thuộc tính nào chung",
              "Giao (R_{1} ∩ R_{2}) phải là siêu khóa của R_{1} hoặc siêu khóa của R_{2}",
              "R_{1} và R_{2} phải có cùng số lượng thuộc tính",
              "F phải rỗng"
            ],
            "answer": "Giao (R_{1} ∩ R_{2}) phải là siêu khóa của R_{1} hoặc siêu khóa của R_{2}",
            "explanation": "Theo định lý, (R_{1} ∩ R_{2}) → (R_{1} − R_{2}) tương đương với việc (R_{1} ∩ R_{2}) là siêu khóa của R_{1}."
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
            "sectionTitle": "1. Khái niệm Phủ tối thiểu (Minimal Cover F_{c})",
            "content": "Trước khi chuẩn hóa về 3NF, ta phải tối giản tập phụ thuộc hàm F thành phủ tối thiểu F_{c}:",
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
                "body": "Bước 1: Tìm phủ tối thiểu F_{c} của F. Bước 2: Với mỗi PTH X → A trong F_{c}, tạo một lược đồ quan hệ R_{i} = X ∪ {A}. Nếu có các PTH cùng vế trái X → A_{1}, X → A_{2}... thì gộp thành R_{i} = X ∪ {A_{1}, A_{2}, ...}. Bước 3: Kiểm tra xem có quan hệ R_{i} nào chứa một KHÓA của R hay không. Nếu chưa có, tạo thêm một quan hệ R_{key} = K (với K là một khóa bất kỳ của R). Bước 4: Loại bỏ các quan hệ con bị bao hàm trong quan hệ khác."
              }
            ]
          },
          {
            "sectionTitle": "3. Thuật toán tách về BCNF & Kỹ thuật Hạ chuẩn (Denormalization)",
            "content": "Bên cạnh chuẩn hóa 3NF, Bài giảng 6 (Slide 18–26 & 53–65) trình bày thuật toán phân rã BCNF và góc nhìn thực tế về hạ chuẩn:",
            "subsections": [
              {
                "title": "Thuật toán tách sơ đồ về BCNF kết nối không mất thông tin (Slide 18 – 22)",
                "body": "Xuất phát từ D = {R}. Chừng nào còn lược đồ con Q ∈ D chưa đạt BCNF do tồn tại PTH không tầm thường X → Y trên Q mà X không là siêu khóa của Q, ta thay Q bởi hai lược đồ Q_{1} = X ∪ Y và Q_{2} = Q − Y. Phép tách luôn đảm bảo kết nối không mất thông tin (do Q_{1} ∩ Q_{2} = X → Y = Q_{1} − Q_{2}), nhưng có thể làm mất một số phụ thuộc hàm liên bảng — ví dụ TEACH(Student, Course, Instructor) với {Student, Course} → Instructor và Instructor → Course tách thành R_{1}(Instructor, Course) và R_{2}(Instructor, Student)."
              },
              {
                "title": "Hạ chuẩn có kiểm soát — Denormalization (Slide 53 – 56)",
                "body": "Chuẩn hóa bậc cao giúp triệt tiêu dị thường cập nhật nhưng làm tăng số lượng bảng và chi phí phép nối (JOIN) cho các truy vấn đọc phức tạp. Hạ chuẩn là kỹ thuật chủ động gộp hoặc giữ lại cột tính sẵn một cách có kiểm soát nhằm tăng tốc độ đọc, đổi lại ứng dụng hoặc Trigger phải đảm nhận việc đồng bộ dữ liệu khi cập nhật."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Phủ tối thiểu (Minimal Cover)",
            "definition": "Tập phụ thuộc hàm tương đương với F ban đầu nhưng không chứa thuộc tính thừa hay PTH thừa.",
            "note": "Ký hiệu F_{c}."
          },
          {
            "term": "Thuật toán tổng hợp 3NF",
            "definition": "Thuật toán đảm bảo phân rã đạt 3NF, Lossless Join và Dependency Preservation.",
            "note": "Bernstein Algorithm."
          }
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
            "problem": "Cho R(A, B, C, D, E) với F = { A → B, C → D, D → E }. Hãy chuẩn hóa R về 3NF.",
            "solution": "1) F_{c} đã tối thiểu.\n2) Tạo các bảng từ F_{c}: R_{1}(A, B), R_{2}(C, D), R_{3}(D, E).\n3) Tìm khóa của R: L = {A, C}; O = rỗng ⇒ (AC)^{+} = ABCDE = R. Khóa duy nhất là AC.\n4) Trong R_{1}, R_{2}, R_{3} chưa có bảng nào chứa khóa AC ⇒ Tạo thêm bảng R_{4}(A, C).\nKết quả phân rã 3NF: ρ = { R_{1}(A, B), R_{2}(C, D), R_{3}(D, E), R_{4}(A, C) }.",
            "explanation": "Phép tách vừa bảo toàn mọi phụ thuộc hàm, vừa nối không mất thông tin nhờ có bảng khóa R_{4}."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Refactoring CSDL kế toán doanh nghiệp",
            "details": "Tách bảng hóa đơn khổng lồ thành HoaDon, ChiTietHoaDon, SanPham, KhachHang bảo đảm mọi quy tắc kiểm tra ràng buộc được thực thi độc lập trên từng bảng."
          }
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
      "scenario": "Cho lược đồ R(MaSV, MaMH, TenSV, TenMH, Diem, TenKhoa, MaKhoa) với F = { MaSV → TenSV, MaKhoa; MaKhoa → TenKhoa; MaMH → TenMH; (MaSV, MaMH) → Diem }.",
      "database": "qlsv",
      "tasks": [
        {
          "id": "t1",
          "title": "Tìm phủ tối thiểu và xác định khóa",
          "instruction": "Xác định F_{c} và tính khóa của R.",
          "solution": "Khóa duy nhất là (MaSV, MaMH). F_{c} gồm các PTH vế phải 1 thuộc tính.",
          "explanation": "(MaSV, MaMH)^{+} chứa toàn bộ thuộc tính của R."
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
            "Khi xuất hiện ít nhất một dòng chứa toàn bộ ký hiệu a (a_{1}, a_{2}, ..., a_{n})",
            "Khi bảng không còn ký hiệu b nào",
            "Khi số dòng bằng số cột"
          ],
          "correctAnswer": "Khi xuất hiện ít nhất một dòng chứa toàn bộ ký hiệu a (a_{1}, a_{2}, ..., a_{n})",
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
          },
          {
            "sectionTitle": "3. Bốn CSDL Hệ thống & Phân nhóm Kiểu dữ liệu SQL Server",
            "content": "Theo Slide 19–20 và 30–37 của Bài giảng 7, SQL Server vận hành dựa trên các System Databases và hệ thống kiểu dữ liệu chặt chẽ:",
            "subsections": [
              {
                "title": "Các System Databases cốt lõi (Slide 19 – 20)",
                "body": "Bốn cơ sở dữ liệu hệ thống được khởi tạo tự động khi cài đặt SQL Server:",
                "table": {
                  "headers": [
                    "System DB",
                    "Vai trò trong SQL Server"
                  ],
                  "rows": [
                    [
                      "master",
                      "Lưu siêu dữ liệu cấp toàn máy chủ: tài khoản Login, cấu hình hệ thống, danh mục các Database và vị trí tệp vật lý"
                    ],
                    [
                      "model",
                      "Khuôn mẫu chuẩn dùng để sao chép cấu trúc mỗi khi lệnh CREATE DATABASE tạo một CSDL người dùng mới"
                    ],
                    [
                      "msdb",
                      "Phục vụ SQL Server Agent lưu lịch chạy Job tự động, cảnh báo (Alerts) và lịch sử Backup / Restore"
                    ],
                    [
                      "tempdb",
                      "Vùng làm việc tạm thời lưu bảng tạm (#Temp), biến bảng, kết quả trung gian của ORDER BY / GROUP BY; được tạo mới mỗi lần khởi động lại dịch vụ"
                    ]
                  ]
                }
              },
              {
                "title": "Hệ thống kiểu dữ liệu T-SQL (Slide 30 – 37)",
                "body": "Gồm 5 nhóm chính: Số nguyên & thập phân chính xác (INT, BIGINT, SMALLINT, BIT, DECIMAL(p,s), NUMERIC), Số thực xấp xỉ (FLOAT, REAL), Ngày giờ (DATE, TIME, DATETIME, DATETIME2), Chuỗi ký tự ANSI (CHAR, VARCHAR) và Chuỗi ký tự đa ngôn ngữ Unicode (NCHAR, NVARCHAR — bắt buộc kèm tiền tố N'...' cho tiếng Việt). Chuyển đổi kiểu bằng CAST(expr AS type) hoặc CONVERT(type, expr, style)."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Primary Data File (.mdf)",
            "definition": "Tệp dữ liệu chính của SQL Server, chứa lược đồ và hệ thống bảng danh mục.",
            "note": "Bắt buộc phải có."
          },
          {
            "term": "Transaction Log (.ldf)",
            "definition": "Tệp lưu nhật ký thay đổi theo cơ chế Write-Ahead Logging (WAL).",
            "note": "Tối thiểu 1 tệp."
          },
          {
            "term": "Data Page (8KB)",
            "definition": "Đơn vị I/O cơ bản nhỏ nhất mà SQL Server đọc/ghi từ đĩa vào RAM.",
            "note": "8192 bytes."
          },
          {
            "term": "Extent (64KB)",
            "definition": "Tập hợp 8 trang dữ liệu liên tiếp dùng để phân bổ không gian bảng.",
            "note": "Uniform hoặc Mixed."
          }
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
          {
            "scenario": "Phân chia tệp tin trên hệ thống lưu trữ SAN/NVMe",
            "details": "DBA đặt tệp .mdf/.ndf trên ổ cứng SSD tốc độ đọc cao, còn tệp nhật ký .ldf được đặt riêng trên cụm RAID 10 tốc độ ghi tuần tự tối đa để tránh nghẽn I/O."
          }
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
            "options": [
              "4 KB",
              "8 KB",
              "16 KB",
              "64 KB"
            ],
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
          },
          {
            "sectionTitle": "3. Cấu trúc Chỉ mục (Clustered vs Nonclustered Index)",
            "content": "Slide 47–53 trình bày cấu trúc lưu trữ trên đĩa của Index giúp tăng tốc truy vấn tìm kiếm mà không phải quét toàn bảng (Table Scan):",
            "subsections": [
              {
                "title": "Đối chiếu Clustered Index và Nonclustered Index",
                "body": "Việc lựa chọn cột đánh chỉ mục quyết định trực tiếp tốc độ đọc (SELECT / JOIN) và chi phí ghi (INSERT / UPDATE / DELETE):",
                "table": {
                  "headers": [
                    "Tiêu chí",
                    "Clustered Index (Chỉ mục gom cụm)",
                    "Nonclustered Index (Chỉ mục phi cụm)"
                  ],
                  "rows": [
                    [
                      "Tổ chức vật lý",
                      "Sắp xếp trực tiếp thứ tự vật lý các dòng dữ liệu trong bảng theo khóa chỉ mục",
                      "Tạo cây chỉ mục riêng lưu giá trị khóa và con trỏ (Row Locator) trỏ về dòng dữ liệu"
                    ],
                    [
                      "Số lượng tối đa",
                      "Duy nhất 1 Clustered Index trên mỗi bảng (mặc định gắn với PRIMARY KEY)",
                      "Tạo được nhiều Nonclustered Index trên một bảng cho các cột hay lọc/nối"
                    ],
                    [
                      "Đánh đổi hiệu năng",
                      "Rất nhanh cho truy vấn khoảng (BETWEEN, >, <) và ORDER BY",
                      "Tăng tốc tìm kiếm điểm, nhưng tốn thêm dung lượng đĩa và chi phí cập nhật cây chỉ mục"
                    ]
                  ]
                },
                "code": "-- Tạo chỉ mục phi cụm tăng tốc lọc và kết nối sinh viên theo mã lớp\nCREATE INDEX IX_SinhVien_MaLop ON SinhVien(MaLop);\n\nSELECT MaSV, HoTen, HocBong\nFROM SinhVien\nWHERE MaLop = 'CNTT01';"
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Filegroup",
            "definition": "Tập hợp logic một hoặc nhiều data files dùng để quản lý vị trí đặt các đối tượng bảng và chỉ mục.",
            "note": "Không áp dụng cho log file."
          },
          {
            "term": "FILEGROWTH",
            "definition": "Kích thước mỗi lần tệp tin tự động phình to khi hết dung lượng trống.",
            "note": "Theo MB hoặc phần trăm %."
          }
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
          {
            "scenario": "Phân vùng bảng (Table Partitioning)",
            "details": "Phân vùng bảng giao dịch theo năm (2022, 2023, 2024), mỗi năm gắn vào một Filegroup riêng biệt để bảo trì và sao lưu độc lập."
          }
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
          "options": [
            "4 trang",
            "8 trang",
            "16 trang",
            "64 trang"
          ],
          "correctAnswer": "8 trang",
          "explanation": "1 Extent = 8 Pages = 8 * 8 KB = 64 KB liên tiếp."
        },
        {
          "id": "q7-2",
          "type": "single_choice",
          "question": "Mỗi cơ sở dữ liệu SQL Server có thể có tối đa bao nhiêu Primary Data File (.mdf)?",
          "options": [
            "Chỉ đúng 1 tệp",
            "Tối đa 2 tệp",
            "Tùy thuộc số lượng Filegroup",
            "Không giới hạn"
          ],
          "correctAnswer": "Chỉ đúng 1 tệp",
          "explanation": "Mỗi CSDL SQL Server bắt buộc và chỉ có duy nhất 1 tệp dữ liệu chính (.mdf)."
        }
      ]
    }
  },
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
          },
          {
            "sectionTitle": "3. Phân cấp Server Roles và Database Roles",
            "content": "Slide 11–22 phân tách rõ các nhóm quyền cố định ở mức toàn máy chủ (Server Roles) và ở mức từng cơ sở dữ liệu (Database Roles):",
            "subsections": [
              {
                "title": "Bảng đối chiếu các Role quản trị thông dụng",
                "body": "Thay vì cấp quyền lẻ tẻ cho từng tài khoản, DBA gom người dùng vào các Role phù hợp theo nguyên tắc quyền tối thiểu:",
                "table": {
                  "headers": [
                    "Phạm vi",
                    "Tên Role tiêu biểu",
                    "Quyền hạn chính"
                  ],
                  "rows": [
                    [
                      "Server Role",
                      "sysadmin / securityadmin / dbcreator",
                      "Toàn quyền máy chủ / Quản lý Logins / Tạo, sửa, xóa và phục hồi Database"
                    ],
                    [
                      "Database Role",
                      "db_owner",
                      "Toàn quyền cấu hình, bảo mật và thao tác dữ liệu trong phạm vi 1 Database"
                    ],
                    [
                      "Database Role",
                      "db_datareader / db_datawriter",
                      "Chỉ đọc (SELECT) trên mọi bảng / Chỉ ghi (INSERT, UPDATE, DELETE) trên mọi bảng"
                    ],
                    [
                      "Database Role",
                      "db_ddladmin",
                      "Thực thi các lệnh định nghĩa cấu trúc (CREATE, ALTER, DROP) nhưng không mặc định đọc dữ liệu nhạy cảm"
                    ]
                  ]
                }
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Server Login",
            "definition": "Tài khoản định danh để đăng nhập vào Server SQL.",
            "note": "Mức Instance."
          },
          {
            "term": "Database User",
            "definition": "Danh tính của Login bên trong một cơ sở dữ liệu cụ thể.",
            "note": "Mức Database."
          },
          {
            "term": "DENY",
            "definition": "Lệnh từ chối quyền tuyệt đối, ghi đè lên mọi quyền GRANT nhận từ các Roles.",
            "note": "Ưu tiên số 1."
          }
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
          {
            "scenario": "Tuân thủ tiêu chuẩn an toàn bảo mật ngân hàng (PCI-DSS)",
            "details": "Phân quyền chi tiết (Column-level security) để lập trình viên chỉ xem được 4 số cuối của thẻ tín dụng, ẩn toàn bộ số CVV/CVC."
          }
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
          {
            "term": "Full Backup",
            "definition": "Bản sao lưu hoàn chỉnh toàn bộ cơ sở dữ liệu.",
            "note": "Cơ sở bắt buộc."
          },
          {
            "term": "Differential Backup",
            "definition": "Bản sao lưu chỉ ghi lại dữ liệu thay đổi kể từ bản Full gần nhất.",
            "note": "Cần bản Full đi kèm."
          },
          {
            "term": "Point-in-time Restore",
            "definition": "Khả năng khôi phục CSDL về đúng một thời điểm chính xác trong quá khứ.",
            "note": "Cần Full Recovery Model."
          }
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
          {
            "scenario": "Phục hồi dữ liệu sau cuộc tấn công Ransomware mã hóa đĩa",
            "details": "Khôi phục lại toàn bộ dữ liệu giao dịch ngân hàng từ kho lưu trữ sao lưu cô lập (Air-gapped Cold Storage) mà không làm mất thông tin số dư của khách hàng."
          }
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
          "options": [
            "DENY",
            "REVOKE",
            "DROP PERMISSION",
            "REMOVE"
          ],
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
  },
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
          {
            "term": "DDL (Data Definition Language)",
            "definition": "Tập hợp các lệnh định nghĩa lược đồ CSDL gồm CREATE, ALTER, DROP, TRUNCATE.",
            "note": "Tự động COMMIT."
          },
          {
            "term": "Ràng buộc CHECK",
            "definition": "Quy tắc kiểm tra giá trị của cột phải thỏa mãn một điều kiện vị từ logic.",
            "note": "Bảo vệ toàn vẹn ngữ nghĩa."
          },
          {
            "term": "CASCADE",
            "definition": "Hành động tự động xóa/sửa các bản ghi con tương ứng khi bản ghi cha bị xóa/sửa.",
            "note": "ON DELETE CASCADE."
          }
        ],
        "formulasAndRules": [
          {
            "name": "Cú pháp khai báo Foreign Key ở mức bảng",
            "formula": "CONSTRAINT [Tên_FK] FOREIGN KEY (Cot_FK) REFERENCES Bang_Cha(Cot_PK) [ON DELETE CASCADE]",
            "explanation": "Nên đặt tên constraint rõ ràng để dễ dàng bật/tắt hoặc xóa bỏ khi cần."
          },
          {
            "name": "Quy ước đặt tên Constraint chuẩn Production (SQL Server)",
            "formula": "PK_<Bang> (Primary Key), FK_<BangCon>_<BangCha> (Foreign Key), UQ_<Bang>_<Cot> (Unique), CK_<Bang>_<Cot> (Check), DF_<Bang>_<Cot> (Default)",
            "explanation": "Slide cơ bản thường viết tắt PRIMARY KEY / DEFAULT trực tiếp sau kiểu dữ liệu để dễ đọc; trong dự án thực tế SQL Server luôn đặt tên tường minh bằng CONSTRAINT để dễ ALTER/DROP và đọc thông báo lỗi."
          }
        ],
        "examples": [
          {
            "title": "Tạo bảng Khách hàng có ràng buộc kiểm tra Email và Số điện thoại",
            "problem": "Tạo bảng KhachHang(MaKH, TenKH, Email, SoDT, NgayTao) với các ràng buộc chuẩn.",
            "solution": "CREATE TABLE KhachHang (\n  MaKH VARCHAR(10) PRIMARY KEY,\n  TenKH NVARCHAR(100) NOT NULL,\n  Email VARCHAR(100) UNIQUE NOT NULL,\n  SoDT VARCHAR(15) CHECK (LEN(SoDT) >= 10),\n  NgayTao DATE DEFAULT GETDATE()\n);",
            "explanation": "Đảm bảo Email không trùng lặp, Số điện thoại tối thiểu 10 ký tự, ngày tạo tự lấy ngày hiện tại."
          },
          {
            "title": "Tạo bảng chuẩn Production với dbo, IDENTITY(1,1) và CONSTRAINT đặt tên tường minh",
            "problem": "Tạo bảng dbo.LichDinhKy dùng IDENTITY(1,1), bit DEFAULT (1), time(0), date và đầy đủ CONSTRAINT PK_/FK_/UQ_/CK_/DF_.",
            "solution": "CREATE TABLE dbo.LichDinhKy (\n  MaLich INT IDENTITY(1,1) CONSTRAINT PK_LichDinhKy PRIMARY KEY,\n  ThuTrongTuan TINYINT NOT NULL,\n  GioBatDau TIME(0) NOT NULL,\n  GioKetThuc TIME(0) NOT NULL,\n  HoatDong BIT NOT NULL CONSTRAINT DF_Lich_HD DEFAULT (1),\n  CONSTRAINT CK_Lich_Thu CHECK (ThuTrongTuan BETWEEN 1 AND 7),\n  CONSTRAINT CK_Lich_Gio CHECK (GioBatDau < GioKetThuc)\n);\nCREATE INDEX IX_Lich_HD ON dbo.LichDinhKy (HoatDong, ThuTrongTuan);",
            "explanation": "Dạng viết chuẩn doanh nghiệp trong SQL Server: định danh rõ schema dbo, khóa tự tăng IDENTITY(1,1) đi kèm tên PK_, mọi DEFAULT/CHECK/UNIQUE/FK đều có tên CONSTRAINT riêng."
          }
        ],
        "realWorldApplications": [
          {
            "scenario": "Thiết kế bảng tài khoản người dùng an toàn",
            "details": "Sử dụng ràng buộc CHECK để bắt buộc mật khẩu mã hóa có độ dài tối thiểu và trạng thái tài khoản chỉ nằm trong tập ('ACTIVE', 'BANNED', 'PENDING')."
          }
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
            "options": [
              "DELETE FROM Table",
              "DROP TABLE Table",
              "TRUNCATE TABLE Table",
              "REMOVE TABLE Table"
            ],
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
          {
            "term": "DML (Data Manipulation Language)",
            "definition": "Tập hợp các lệnh thao tác trên các bản ghi dữ liệu gồm SELECT, INSERT, UPDATE, DELETE.",
            "note": "Có thể ROLLBACK trong Transaction."
          },
          {
            "term": "INSERT INTO ... SELECT",
            "definition": "Cú pháp chèn dữ liệu hàng loạt từ kết quả của một câu truy vấn SELECT vào bảng đích.",
            "note": "Hữu ích khi sao chép dữ liệu."
          }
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
          {
            "scenario": "Giao dịch trừ tiền tài khoản ngân hàng",
            "details": "Thực hiện lệnh UPDATE SoDu = SoDu - 500000 WHERE SoTK = '123456' AND SoDu >= 500000 để đảm bảo số dư không bị âm."
          }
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
          "options": [
            "PRIMARY KEY",
            "FOREIGN KEY",
            "UNIQUE",
            "NOT NULL"
          ],
          "correctAnswer": "UNIQUE",
          "explanation": "Trong SQL Server, UNIQUE đảm bảo tính duy nhất và chỉ cho phép tối đa 1 dòng mang giá trị NULL (khác với chuẩn ANSI/PostgreSQL cho phép nhiều NULL)."
        },
        {
          "id": "q9-2",
          "type": "single_choice",
          "question": "Lệnh ALTER TABLE SinhVien ADD CONSTRAINT CK_Luong CHECK (Luong > 0); thuộc nhóm ngôn ngữ nào?",
          "options": [
            "DML",
            "DDL",
            "DCL",
            "TCL"
          ],
          "correctAnswer": "DDL",
          "explanation": "ALTER TABLE là lệnh thay đổi lược đồ cấu trúc CSDL nên thuộc nhóm Data Definition Language (DDL)."
        }
      ]
    }
  },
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
          },
          {
            "sectionTitle": "3. Self JOIN và Các phép nối loại trừ (Excluding JOIN)",
            "content": "Slide 14–18 nhấn mạnh kỹ thuật tự kết nối một bảng với chính nó và lọc phần hiệu tập hợp bằng LEFT/FULL JOIN kết hợp kiểm tra IS NULL:",
            "subsections": [
              {
                "title": "Self JOIN và LEFT Excluding JOIN (Slide 14 – 17)",
                "body": "Self JOIN bắt buộc đặt hai bí danh (Alias) khác nhau cho cùng một bảng (ví dụ nối Nhân viên với Người quản lý trực tiếp). LEFT Excluding JOIN lấy các bản ghi thuộc bảng A hoàn toàn chưa xuất hiện ở bảng B thông qua điều kiện WHERE B.KhoaChinh IS NULL.",
                "code": "-- LEFT Excluding JOIN: Tìm sinh viên chưa có bất kỳ bản ghi điểm thi nào\nSELECT sv.MaSV, sv.HoTen, sv.MaLop\nFROM SinhVien sv\nLEFT JOIN KetQua kq ON sv.MaSV = kq.MaSV\nWHERE kq.MaSV IS NULL;"
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Thứ tự thực thi logic",
            "definition": "Trình tự các giai đoạn xử lý dữ liệu bên trong bộ tối ưu truy vấn của DBMS.",
            "note": "FROM -> WHERE -> GROUP BY -> SELECT."
          },
          {
            "term": "INNER JOIN",
            "definition": "Phép kết nối chỉ giữ lại các dòng có khóa đối sánh thành công ở cả 2 bảng.",
            "note": "Giao nhau của 2 tập dữ liệu."
          },
          {
            "term": "LEFT JOIN",
            "definition": "Bảo toàn 100% dữ liệu bảng trái, điền NULL cho bên phải nếu thiếu.",
            "note": "Phát hiện bản ghi không có liên kết."
          }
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
          {
            "scenario": "Báo cáo doanh thu bán hàng đa kênh",
            "details": "Kết nối bảng DonHang, ChiTietDonHang, SanPham, KhachHang và NhanVienGiaoHang để hiển thị đơn hàng hoàn chỉnh trên trang quản trị."
          }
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
          },
          {
            "sectionTitle": "3. CTE, Hàm xếp hạng (Ranking) & Tổng hợp đa chiều ROLLUP / CUBE",
            "content": "Slide 28–39 mở rộng truy vấn thống kê với bảng tạm định danh CTE, các hàm cửa sổ xếp hạng và báo cáo tổng trung gian:",
            "subsections": [
              {
                "title": "Common Table Expressions (WITH CTE) & Hàm Ranking OVER() (Slide 28 – 35)",
                "body": "CTE định nghĩa tập kết quả tạm ngay trước câu lệnh SELECT/UPDATE/DELETE, giúp tách nhỏ truy vấn phức tạp và hỗ trợ đệ quy. Kết hợp mệnh đề OVER(PARTITION BY ... ORDER BY ...): ROW_NUMBER() đánh số thứ tự liên tiếp không trùng (1, 2, 3, 4); RANK() giữ đồng hạng và nhảy bậc (1, 2, 2, 4); DENSE_RANK() giữ đồng hạng nhưng không tạo khoảng trống thứ hạng (1, 2, 2, 3).",
                "code": "WITH XepHangHocBong AS (\n  SELECT MaSV, HoTen, MaLop, HocBong,\n         DENSE_RANK() OVER (PARTITION BY MaLop ORDER BY HocBong DESC) AS HangTrongLop\n  FROM SinhVien\n)\nSELECT * FROM XepHangHocBong WHERE HangTrongLop <= 2;"
              },
              {
                "title": "Tổng trung gian với GROUP BY ROLLUP và CUBE (Slide 36 – 39)",
                "body": "GROUP BY ROLLUP(A, B) sinh các dòng tổng phân cấp theo thứ tự từ phải sang trái: (A, B), (A) và tổng toàn cục (). Ngược lại, GROUP BY CUBE(A, B) sinh đầy đủ mọi tổ hợp tổng chéo 2^{n}: (A, B), (A), (B) và ()."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Hàm tổng hợp (Aggregate Function)",
            "definition": "Hàm tính toán trên một tập hợp các giá trị và trả về đúng một giá trị duy nhất (bỏ qua NULL trừ COUNT(*)).",
            "note": "COUNT, SUM, AVG, MIN, MAX."
          },
          {
            "term": "Mệnh đề HAVING",
            "definition": "Mệnh đề lọc các nhóm sau khi thực hiện GROUP BY.",
            "note": "Có thể chứa hàm tổng hợp."
          },
          {
            "term": "EXISTS",
            "definition": "Toán tử kiểm tra sự tồn tại của ít nhất một bản ghi trong truy vấn con.",
            "note": "Hiệu năng cực cao."
          }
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
          {
            "scenario": "Phát hiện gian lận tài chính ngân hàng",
            "details": "Tìm các tài khoản có tổng số tiền rút vượt quá 500 triệu trong cùng một ngày: GROUP BY SoTK, NgayGD HAVING SUM(SoTienRut) > 500000000."
          }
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
            "options": [
              "WHERE",
              "FROM",
              "HAVING",
              "ON trong INNER JOIN"
            ],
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
          },
          {
            "sectionTitle": "3. Xoay bảng PIVOT / UNPIVOT & 5 Quy tắc SQL Code Practice",
            "content": "Slide 40–44 và 54–58 hướng dẫn kỹ thuật xoay trục dữ liệu báo cáo và chuẩn viết truy vấn hiệu năng cao:",
            "subsections": [
              {
                "title": "Toán tử PIVOT / UNPIVOT và kỹ thuật CASE WHEN tương đương (Slide 40 – 44)",
                "body": "PIVOT xoay các giá trị rời rạc của một cột thành nhiều tiêu đề cột kèm hàm tổng hợp (ví dụ xoay cột Tháng thành 12 cột Jan..Dec); UNPIVOT thực hiện phép biến đổi ngược từ nhiều cột về dạng dòng. Trong mọi hệ CSDL chuẩn và T-SQL, phép xoay bảng còn viết được tường minh bằng SUM(CASE WHEN ... END).",
                "code": "-- Thống kê chéo số lượng sinh viên Nam / Nữ theo từng lớp\nSELECT MaLop,\n       SUM(CASE WHEN GioiTinh = N'Nam' THEN 1 ELSE 0 END) AS SoNam,\n       SUM(CASE WHEN GioiTinh = N'Nữ' THEN 1 ELSE 0 END) AS SoNu,\n       COUNT(*) AS TongSo\nFROM SinhVien\nGROUP BY MaLop;"
              },
              {
                "title": "5 Quy tắc viết truy vấn chuẩn (Slide 54 – 58)",
                "body": "(1) Liệt kê tường minh danh sách cột trong SELECT thay vì dùng SELECT *; (2) Chỉ định rõ danh sách cột trong INSERT INTO để tránh lỗi khi bảng có cột IDENTITY hoặc thay đổi cấu trúc; (3) Ghi rõ tiền tố lược đồ dbo.TenBang; (4) Luôn đặt bí danh (Alias) ngắn gọn khi nối nhiều bảng; (5) Không bọc hàm lên cột nằm trong WHERE (viết WHERE HoTen LIKE N'Nguyễn%' thay vì WHERE LEFT(HoTen, 6) = N'Nguyễn') để bộ tối ưu tận dụng được Index."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Khung nhìn (VIEW)",
            "definition": "Bảng ảo định nghĩa bằng một câu truy vấn SELECT, không lưu trữ dữ liệu thực trên đĩa (trừ Indexed View).",
            "note": "CREATE VIEW."
          },
          {
            "term": "UNION ALL",
            "definition": "Phép toán hợp hai tập kết quả mà không cần sắp xếp khử dòng trùng, tốc độ tối ưu.",
            "note": "Nhanh hơn UNION."
          }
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
          {
            "scenario": "Phân quyền giao diện Bác sĩ và Thu ngân",
            "details": "Bác sĩ xem View chứa Bệnh án và Triệu chứng; Thu ngân xem View chứa Mã hóa đơn và Số tiền, không nhìn thấy bệnh lý cá nhân của bệnh nhân."
          }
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
          "options": [
            "SELECT",
            "WHERE",
            "FROM",
            "ORDER BY"
          ],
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
          },
          {
            "sectionTitle": "3. Nhãn nhảy GOTO & Bắt lỗi TRY...CATCH với Giao dịch",
            "content": "Slide 22–25 bổ sung cơ chế điều hướng nhãn GOTO và khối xử lý ngoại lệ an toàn trong lập trình T-SQL:",
            "subsections": [
              {
                "title": "Kết hợp BEGIN TRY...END TRY với BEGIN CATCH...END CATCH (Slide 24 – 25)",
                "body": "Khi một câu lệnh bên trong khối TRY phát sinh lỗi thời gian chạy, luồng thực thi lập tức chuyển sang khối CATCH thay vì dừng đột ngột giữa chừng. Đặt BEGIN TRANSACTION trong TRY và ROLLBACK TRANSACTION trong CATCH đảm bảo dữ liệu không rơi vào trạng thái cập nhật dở dang."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Transact-SQL (T-SQL)",
            "definition": "Phần mở rộng độc quyền của Microsoft cho SQL, bổ sung biến, điều khiển luồng và xử lý lỗi.",
            "note": "Chạy trên SQL Server."
          },
          {
            "term": "Biến cục bộ",
            "definition": "Vùng nhớ tạm thời bắt đầu bằng ký tự @, chỉ tồn tại trong phạm vi batch hiện tại.",
            "note": "DECLARE @var Type."
          }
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
          {
            "scenario": "Quy đổi phân loại khách hàng VIP tự động",
            "details": "Sử dụng CASE WHEN TongChiTieu > 50000000 THEN 'Kim Cương' WHEN TongChiTieu > 20000000 THEN 'Vàng' ELSE 'Bạc' END trong báo cáo CRM."
          }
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
            "options": [
              "ECHO",
              "PRINT",
              "OUTPUT",
              "SYSTEM.OUT"
            ],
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
          },
          {
            "sectionTitle": "3. Tham số khai báo Cursor & Các chế độ duyệt FETCH",
            "content": "Slide 26–32 quy định chi tiết phạm vi, hướng di chuyển và biến trạng thái khi làm việc với Con trỏ:",
            "subsections": [
              {
                "title": "Bảng tùy chọn Cursor và 6 hướng lệnh FETCH",
                "body": "Cú pháp đầy đủ cho phép kiểm soát phạm vi biến con trỏ và khả năng cuộn qua tập kết quả:",
                "table": {
                  "headers": [
                    "Nhóm tùy chọn",
                    "Các từ khóa chuẩn",
                    "Ý nghĩa vận hành"
                  ],
                  "rows": [
                    [
                      "Phạm vi",
                      "LOCAL | GLOBAL",
                      "LOCAL chỉ hiệu lực trong batch/thủ tục hiện tại; GLOBAL dùng chung trên kết nối"
                    ],
                    [
                      "Chiều đọc",
                      "FORWARD_ONLY | SCROLL",
                      "FORWARD_ONLY chỉ đi tới (FETCH NEXT); SCROLL cho phép cuộn tiến/lùi tự do"
                    ],
                    [
                      "Lệnh duyệt",
                      "FIRST, NEXT, PRIOR, LAST, ABSOLUTE n, RELATIVE n",
                      "Đọc dòng đầu, kế tiếp, liền trước, dòng cuối, dòng thứ n, hoặc dịch n dòng"
                    ],
                    [
                      "Biến hệ thống",
                      "@@FETCH_STATUS / @@CURSOR_ROWS",
                      "@@FETCH_STATUS = 0 khi đọc thành công (-1 khi hết dòng); @@CURSOR_ROWS trả tổng số hàng"
                    ]
                  ]
                }
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Con trỏ (Cursor)",
            "definition": "Cơ chế duyệt từng dòng tuần tự trong tập kết quả của câu truy vấn SELECT.",
            "note": "RBAR - Row By Agonizing Row."
          },
          {
            "term": "@@FETCH_STATUS",
            "definition": "Biến toàn cục trả về trạng thái của lệnh FETCH cuối cùng (0 là thành công).",
            "note": "Điều kiện của WHILE."
          }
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
          {
            "scenario": "Gửi thông báo sao kê tài khoản ngân hàng định kỳ",
            "details": "Dùng con trỏ duyệt danh sách khách hàng để tạo tệp PDF sao kê và kích hoạt dịch vụ gửi email cho từng người."
          }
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
            "options": [
              "CLOSE",
              "DROP CURSOR",
              "DEALLOCATE",
              "CLEAR"
            ],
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
          "options": [
            "1",
            "0",
            "-1",
            "TRUE"
          ],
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
          },
          {
            "sectionTitle": "3. Bốn cơ chế trả dữ liệu & Bộ nhớ đệm Execution Plan",
            "content": "Theo Slide 4–10 của Bài giảng 12, Stored Procedure tối ưu hóa giao tiếp Client–Server nhờ kế hoạch thực thi biên dịch sẵn:",
            "subsections": [
              {
                "title": "4 cách trả dữ liệu từ Stored Procedure & SCOPE_IDENTITY() (Slide 4, 7 – 10)",
                "body": "Một thủ tục lưu trữ có thể trả dữ liệu ra ngoài theo 4 cơ chế: (1) Tham số đầu ra OUTPUT (trả giá trị vô hướng hoặc biến con trỏ); (2) Lệnh RETURN trả về mã trạng thái kiểu số nguyên INT (thường dùng báo thành công/mã lỗi); (3) Một hoặc nhiều tập kết quả Result Sets từ các lệnh SELECT bên trong; (4) Con trỏ toàn cục (Global Cursor). Ở lần gọi đầu tiên, SQL Server kiểm tra cú pháp, biên dịch và lưu Execution Plan vào bộ nhớ cache để các lần gọi tiếp theo thực thi ngay mà không cần biên dịch lại. Khi chèn dòng mới có cột tự tăng, dùng SCOPE_IDENTITY() để lấy ID vừa sinh trong đúng phạm vi thủ tục hiện tại."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Stored Procedure",
            "definition": "Khối mã T-SQL được biên dịch sẵn và lưu trữ trong CSDL, thực thi bằng lệnh EXEC.",
            "note": "CREATE PROCEDURE."
          },
          {
            "term": "SET NOCOUNT ON",
            "definition": "Lệnh ngăn SQL Server gửi thông báo 'x rows affected' về client, giúp giảm tắc nghẽn mạng.",
            "note": "Khuyến nghị chuẩn."
          },
          {
            "term": "OUTPUT Parameter",
            "definition": "Tham số cho phép truyền giá trị từ bên trong thủ tục ra ngoài phạm vi gọi.",
            "note": "@param Type OUTPUT."
          }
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
          {
            "scenario": "Giao dịch thanh toán mua hàng an toàn",
            "details": "Toàn bộ chu trình kiểm tra số dư, trừ tiền, trừ tồn kho và ghi nhật ký được gói trọn vẹn trong một Stored Procedure `sp_CheckoutCart` bảo đảm tính nguyên vẹn dữ liệu."
          }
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
          },
          {
            "sectionTitle": "3. Năm nhóm Hàm hệ thống & Hai dạng Table-Valued Function",
            "content": "Slide 12–23 hệ thống hóa thư viện hàm có sẵn của SQL Server và phân biệt cú pháp hai loại hàm trả về bảng:",
            "subsections": [
              {
                "title": "5 Nhóm hàm hệ thống & Ký hiệu Datepart (Slide 12 – 17)",
                "body": "(1) String: LEN, LEFT, RIGHT, SUBSTRING, LTRIM, RTRIM, CHARINDEX, STUFF; (2) Date & Time (với datepart: yy/yyyy = năm, qq/q = quý, mm/m = tháng, dd/d = ngày): GETDATE, YEAR, MONTH, DAY, DATEADD, DATEDIFF, DATEPART; (3) Mathematical: ABS, CEILING, FLOOR, ROUND, SQRT; (4) Aggregate: COUNT, SUM, AVG, MAX, MIN (đều bỏ qua NULL trừ COUNT(*)); (5) System: CAST, CONVERT, DATALENGTH, CURRENT_USER."
              },
              {
                "title": "Inline Table-Valued Function vs Multi-Statement TVF (Slide 19 – 23)",
                "body": "Inline TVF khai báo RETURNS TABLE AS RETURN (SELECT ...) không có cặp BEGIN...END, cho phép bộ tối ưu SQL Server nhúng trực tiếp như một View có tham số với hiệu năng rất cao. Multi-Statement TVF khai báo cấu trúc bảng trả về RETURNS @TableVar TABLE (...) AS BEGIN ... INSERT INTO @TableVar ... RETURN END, phù hợp khi cần xử lý logic nhiều bước trước khi xuất bảng."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Scalar Function",
            "definition": "Hàm người dùng định nghĩa trả về một giá trị vô hướng đơn nhất.",
            "note": "RETURNS DataType."
          },
          {
            "term": "Table-Valued Function",
            "definition": "Hàm trả về một bảng dữ liệu, có thể JOIN và SELECT trong mệnh đề FROM.",
            "note": "RETURNS TABLE."
          },
          {
            "term": "Deterministic Function",
            "definition": "Hàm xác định luôn trả về cùng một kết quả với cùng một tập tham số đầu vào.",
            "note": "Ví dụ: SQUARE(), LEN()."
          }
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
          {
            "scenario": "Hàm tính thuế thu nhập cá nhân lũy tiến",
            "details": "Viết hàm vô hướng `fn_TinhThueTNCN(@ThuNhap)` và nhúng trực tiếp vào câu lệnh bảng lương: `SELECT HoTen, dbo.fn_TinhThueTNCN(Luong) FROM NhanVien`."
          }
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
          "solution": "CREATE PROC sp_MuonSach\n  @MaPM VARCHAR(10), @MaDG VARCHAR(10), @MaSach VARCHAR(10)\nAS\nBEGIN\n  IF (dbo.fn_KiemTraSoSachDangMuon(@MaDG) >= 5)\n  BEGIN\n    RAISERROR(N'Độc giả đã mượn tối đa 5 cuốn, không thể mượn thêm!', 16, 1);\n    RETURN;\n  END;\n  INSERT INTO PhieuMuon(MaPM, MaDG, MaSach, NgayMuon, TrangThai)\n  VALUES (@MaPM, @MaDG, @MaSach, GETDATE(), N'Đang mượn');\nEND;",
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
          },
          {
            "sectionTitle": "3. DDL Triggers (Database / Server) & Bật tắt Trigger",
            "content": "Ngoài DML Trigger gắn trên bảng/khung nhìn, Slide 6–9 và 14 trình bày nhóm DDL Trigger giám sát thay đổi cấu trúc lược đồ:",
            "subsections": [
              {
                "title": "Phạm vi DDL Trigger & Lệnh DISABLE / ENABLE TRIGGER (Slide 7 – 9, 14)",
                "body": "DDL Trigger kích hoạt khi chạy các lệnh định nghĩa cấu trúc (CREATE, ALTER, DROP) trên hai phạm vi: ON DATABASE (giám sát các bảng/đối tượng trong 1 CSDL, ví dụ FOR CREATE_TABLE, DROP_TABLE) hoặc ON ALL SERVER (giám sát toàn máy chủ như tạo/xóa Database, Login). Khi cần nhập liệu hàng loạt mà tạm dừng kiểm tra tự động, quản trị viên dùng lệnh DISABLE TRIGGER TenTrigger ON TenBang và bật lại bằng ENABLE TRIGGER TenTrigger ON TenBang."
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Trigger",
            "definition": "Thủ tục đặc biệt tự động thực thi khi xảy ra sự kiện INSERT, UPDATE, DELETE hoặc DDL.",
            "note": "Không thể gọi trực tiếp bằng EXEC."
          },
          {
            "term": "Bảng INSERTED",
            "definition": "Bảng logic tạm chứa bản sao các dòng dữ liệu mới được chèn hoặc vừa sửa đổi.",
            "note": "Chỉ đọc trong Trigger."
          },
          {
            "term": "Bảng DELETED",
            "definition": "Bảng logic tạm chứa bản sao các dòng dữ liệu vừa bị xóa hoặc giá trị trước khi sửa.",
            "note": "Chỉ đọc trong Trigger."
          }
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
          {
            "scenario": "Ghi nhật ký kiểm toán (Audit Trail) tài chính",
            "details": "Mỗi khi có ai sửa đổi số dư tài khoản của khách hàng, Trigger tự động ghi lại ai sửa, sửa lúc mấy giờ, giá trị cũ là bao nhiêu và giá trị mới là bao nhiêu vào bảng LichSuThayDoi."
          }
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
          },
          {
            "sectionTitle": "3. Quy tắc tối ưu mã T-SQL thực chiến (SQL Coding Best Practices)",
            "content": "Phần tổng kết học phần ở Slide 23–30 của Bài giảng 13 đúc kết các quy tắc viết mã T-SQL an toàn và tối ưu hiệu năng:",
            "subsections": [
              {
                "title": "Chuẩn tối ưu Stored Procedure, HAVING và biểu thức SARGable (Slide 25 – 30)",
                "body": "Các nguyên tắc bắt buộc khi triển khai thực tế: (1) Bọc nhóm lệnh INSERT/UPDATE/DELETE liên quan trong Transaction để bảo toàn 4 tính chất ACID; (2) Đặt SET NOCOUNT ON và khai báo toàn bộ biến ở đầu Stored Procedure để giảm lưu lượng gói tin DONE_IN_PROC qua mạng và tránh biên dịch lại; (3) Lọc dòng đơn lẻ ngay tại mệnh đề WHERE trước khi GROUP BY, tuyệt đối không đẩy điều kiện lọc cột thường xuống HAVING; (4) Giữ cột độc lập ở một vế của phép so sánh (viết WHERE HocBong < 2500000 thay vì WHERE HocBong + 1000000 < 3500000) để câu lệnh đạt chuẩn SARGable và khai thác được chỉ mục Index.",
                "code": "-- Viết điều kiện chuẩn SARGable và lọc sớm tại WHERE trước khi GROUP BY\nSELECT MaLop, COUNT(*) AS SoSinhVien, AVG(HocBong) AS TrungBinhHB\nFROM SinhVien\nWHERE HocBong >= 500000 AND MaLop <> 'QTKD01'\nGROUP BY MaLop\nHAVING COUNT(*) >= 1;"
              }
            ]
          }
        ],
        "definitions": [
          {
            "term": "Giao dịch (Transaction)",
            "definition": "Chuỗi các thao tác CSDL được thực thi như một đơn vị công việc logic duy nhất.",
            "note": "BEGIN TRAN ... COMMIT."
          },
          {
            "term": "ACID",
            "definition": "4 đặc tính tiêu chuẩn của hệ thống CSDL: Atomicity, Consistency, Isolation, Durability.",
            "note": "Nền tảng RDBMS."
          },
          {
            "term": "sp_execute_external_script",
            "definition": "Thủ tục hệ thống thực thi mã kịch bản ngoài như Python hoặc R trong SQL Server.",
            "note": "Slide 17-22."
          }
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
          {
            "scenario": "Hệ thống mua vé máy bay trực tuyến",
            "details": "Giữ chỗ ghế ngồi và trừ tiền thẻ tín dụng trong cùng một Transaction để tránh việc khách đã bị trừ tiền nhưng ghế đã bị người khác đặt mất."
          }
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
];

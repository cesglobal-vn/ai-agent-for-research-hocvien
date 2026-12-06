/*
 * Dữ liệu trang "Prompt trên lớp" cho học viên khóa AI Agent for Research.
 * Nguồn: các prompt giảng viên gõ trực tiếp trên nhóm Zalo lớp CESK7 (12/11 - 30/11/2026),
 * đã bỏ phần trả lời học viên, link/file gửi riêng lẻ và tin đã thu hồi.
 *
 * Mỗi mục trong items:
 *   id          số thứ tự hiển thị (buổi.thứ tự), đúng trình tự gõ trên lớp
 *   time        giờ gõ trên lớp (giờ Việt Nam)
 *   title       tiêu đề ngắn để học viên tìm nhanh
 *   prompt      nội dung chép vào Claude; chỗ [ ... ] là chỗ học viên tự điền
 *   type        "note" = ghi chú hướng dẫn, không có nút sao chép
 *   hint        (tùy chọn) mẹo dùng prompt
 *   attachments (tùy chọn) file mẫu trong repo (kind "file") hoặc link ngoài (kind "link")
 *
 * Đường dẫn file mẫu là đường dẫn tương đối trong repo, chạy được cả khi mở file trên máy
 * lẫn khi xem qua GitHub Pages.
 */
(function () {
  const REPO_URL = "https://github.com/cesglobal-vn/ai-agent-for-research-hocvien";
  const docUrl = (path) => `${REPO_URL}/blob/main/${path}`;

  const B1 = "01-buoi-01-thiet-lap-du-an-luan-an";
  const B2 = "02-buoi-02-tong-quan-tai-lieu-va-skill";
  const B3 = "03-buoi-03-phan-tich-du-lieu-va-bao-cao";
  const B4 = "04-buoi-04-he-thong-hoa-va-portfolio";
  const PDF_DIR = `${B4}/demo/01-bai-bao-pdf`;

  window.PROMPT_LIBRARY = {
    repoUrl: REPO_URL,
    classLabel: "Lớp CESK7",
    classRange: "12/11 - 30/11/2026",
    sessions: [
      {
        id: "buoi-1",
        number: 1,
        date: "12/11/2026",
        title: "Thiết lập dự án luận án",
        summary: "Viết CLAUDE.md cho riêng mình, dựng cây thư mục có index.md và cài bộ skill của khóa.",
        docs: [
          { label: "Tài liệu Buổi 1", href: docUrl(`${B1}/buoi-01-thiet-lap-du-an-luan-an.md`) },
          { label: "Slide Buổi 1", href: `${B1}/buoi-01-slide-thiet-lap-du-an-luan-an.html` }
        ],
        items: [
          {
            id: "1.1", time: "20:59", title: "Hiểu CLAUDE.md là gì",
            prompt: `Tôi chưa biết claude.md là gì, bạn giải thích đơn giản và dễ hiểu cho tôi`
          },
          {
            id: "1.2", time: "21:03", title: "Tạo CLAUDE.md bằng câu hỏi trắc nghiệm",
            prompt: `Tôi tên là: [tên của bạn]
Tôi đang công tác ở: [đơn vị công tác]
Công việc hằng ngày của tôi là: [mô tả công việc hằng ngày]
Bạn hãy hỏi tôi 1 số câu hỏi cần thiết, dạng trắc nghiệm có gợi ý, để thiết lập file claude.md trong thư mục dự án hiện tại để phục vụ cho công việc của tôi`,
            hint: "Điền 3 dòng đầu trước khi gửi. Claude sẽ hỏi lại vài câu trắc nghiệm, bạn chỉ cần chọn."
          },
          {
            id: "1.3", time: "21:13", title: "Dựng cây thư mục và file index.md",
            prompt: `Đọc lại file claude.md cho tôi, sau đó bạn đề xuất cây thư mục phù hợp với vị trí vai trò công việc cho tôi, tạo giúp tôi file index.md để AI tiện tìm kiếm thư mục, file sau này, nhớ quy định nguyên tắc khi có file mới, thư mục mới thì tự động cập nhật vào index cho tôi`
          },
          {
            id: "1.4", time: "21:23", title: "Bổ sung nội dung vào CLAUDE.md",
            prompt: `Tôi muốn bạn sửa file claude.md, bổ sung [nội dung cần bổ sung]`
          },
          {
            id: "1.5", time: "21:25", title: "Đổi tên thư mục cho dễ nhìn",
            prompt: `Tôi thấy cây thư mục chưa hợp lý, bạn đổi tên có viết hoa chữ cái đầu cho tôi`
          },
          {
            id: "1.6", time: "21:30", title: "Mở thư mục vừa tạo",
            prompt: `Bạn mở thư mục có cây thư mục bạn vừa tạo cho tôi`
          },
          {
            id: "1.7", time: "21:37", title: "Cài bộ skill của khóa",
            prompt: `https://github.com/cesglobal-vn/ai-agent-for-research-hocvien

Đọc repo này cho tôi, trong repo có bộ skill, bạn cài đặt bộ skill vào thư mục này cho tôi, đúng chuẩn thư mục skill claude`,
            hint: "Cài xong, hỏi Claude \"Hãy liệt kê các skill bạn đang có\" để kiểm tra đủ 10 skill."
          }
        ]
      },
      {
        id: "buoi-2",
        number: 2,
        date: "16/11/2026",
        title: "Tổng quan tài liệu và skill",
        summary: "Bóc tách bài báo qua 5 lượt hỏi, đóng gói thành skill riêng, kiểm tra an toàn skill và làm slide đề cương.",
        docs: [
          { label: "Tài liệu Buổi 2", href: docUrl(`${B2}/buoi-02-lam-theo-tung-buoc.md`) },
          { label: "Slide Buổi 2", href: `${B2}/buoi-02-slide-tong-quan-tai-lieu-va-skill.html` }
        ],
        items: [
          {
            id: "2.1", time: "20:02", title: "Kiểm tra an toàn một skill",
            prompt: `Đọc skill này, kiểm tra từng dòng, tất cả các file, tất cả các thư mục
Check giúp tôi vấn đề về bảo mật và an toàn`
          },
          {
            id: "2.2", time: "20:11", title: "Tạo skill research gap",
            prompt: `Tôi muốn bạn tạo giúp tôi 1 skill research gap cho đề tài nghiên cứu khoa học, luận án của tôi trong 4 năm tới`
          },
          {
            id: "2.3", time: "20:38", title: "Tóm tắt bài báo",
            prompt: `Tóm tắt giúp tôi bài báo nghiên cứu này`,
            hint: "Kéo file bài báo vào khung chat cùng lúc với prompt.",
            attachments: [
              { kind: "file", label: "Bài báo 01 (.docx)", href: `${B2}/demo/bai-bao-toan-van/bai-bao-01-chuyen-doi-so-ai-dnnvv-2026.docx` }
            ]
          },
          {
            id: "2.4", time: "20:42", title: "Bóc tách theo bố cục học thuật",
            prompt: `Chưa đủ. Hãy bóc tách theo các mục: Bối cảnh, Cơ sở lý thuyết, Phương pháp & Cỡ mẫu, Phát hiện chính, Hạn chế.`
          },
          {
            id: "2.5", time: "20:44", title: "Bóc mọi con số thống kê",
            prompt: `Bóc ra mọi con số thống kê, cỡ mẫu N, hệ số tin cậy Cronbach's Alpha, p-value và R-squared trong bài.`
          },
          {
            id: "2.6", time: "20:46", title: "Tìm hạn chế và kết quả trái chiều",
            prompt: `Tác giả tự thừa nhận hạn chế gì? Có chỗ nào kết quả trái ngược với các nghiên cứu trước đây không?`
          },
          {
            id: "2.7", time: "20:49", title: "Chống bịa, rút 3 ý cốt lõi",
            prompt: `Trong những gì bạn vừa trả lời, có chỗ nào bạn tự suy đoán mà bài báo không nói không? Từ giờ chỉ dùng thông tin có trong tài liệu, chỗ nào bài báo không nói thì ghi rõ "Tài liệu không đề cập", KHÔNG được tự đoán. Tóm tắt lại 3 gạch đầu dòng cốt lõi nhất để tôi dùng vào đề cương.`
          },
          {
            id: "2.8", time: "20:54", title: "Đóng gói thành skill phan-tich-bai-bao",
            prompt: `Tôi thấy kết quả bóc tách rất tốt. Hãy đóng gói toàn bộ quy trình 5 bước vừa rồi thành một Skill tên "phan-tich-bai-bao" đặt trong thư mục hiện tại
- Cấu trúc xuất ra đủ 5 phần:
1. TÓM TẮT NHANH (3 gạch đầu dòng)
2. Ý CHÍNH CHI TIẾT (Bối cảnh, Lý thuyết, Phương pháp, Mẫu, Kết quả)
3. SỐ LIỆU & CHỈ SỐ THỐNG KÊ (N, p-value, Alpha, R2)
4. KHOẢNG TRỐNG NGHIÊN CỨU & HẠN CHẾ (Research Gap)
5. QUY TẮC CHỐNG BỊA: Chỗ nào không có thì ghi "Tài liệu không đề cập", cấm đoán.

Kết quả trả về cho tôi sau khi dùng skill là 1 file pdf chuẩn văn bản hành chính, có đầy đủ nội dung, biểu đồ, so sánh,...`,
            hint: "Làm xong, thử skill trên bài báo 02: chỉ cần một câu \"Phân tích bài báo này\".",
            attachments: [
              { kind: "file", label: "Bài báo 02 để thử skill (.docx)", href: `${B2}/demo/bai-bao-toan-van/bai-bao-02-genai-hoc-thuat-nghiencuu-2026.docx` }
            ]
          },
          {
            id: "2.9", time: "21:21", title: "Cài SkillSpector kiểm tra skill mới",
            prompt: `https://github.com/nvidia/skillspector
Cài skill này cho tôi, ở cấp global, mỗi khi tôi cài skill mới thì tự động kích hoạt skill này để kiểm tra an toàn`
          },
          {
            id: "2.10", time: "21:32", title: "Cài slidemotion, làm slide đề cương",
            prompt: `https://github.com/andyluu98/slidemotion

Cài skill này cho tôi, sau đó tạo giúp tôi slide thuyết trình về đề cương nghiên cứu của tôi, 20 slide, style bạn tự chọn, tông sáng xanh`,
            attachments: [
              { kind: "link", label: "Xem các style của slidemotion", href: "https://andyluu98.github.io/slidemotion/#style" }
            ]
          }
        ]
      },
      {
        id: "buoi-3",
        number: 3,
        date: "23/11/2026",
        title: "CLAUDE.md global, MarkItDown và dữ liệu",
        summary: "Lập CLAUDE.md global với 3 quy tắc giữ an toàn file, cài MarkItDown, phân tích bộ khảo sát và làm video bằng skill.",
        docs: [
          { label: "Tài liệu Buổi 3", href: docUrl(`${B3}/buoi-03-phan-tich-du-lieu-va-bao-cao.md`) },
          { label: "Slide Buổi 3", href: `${B3}/buoi-03-slide-phan-tich-du-lieu-va-bao-cao.html` }
        ],
        items: [
          {
            id: "3.1", time: "19:40", title: "Kiểm tra máy đã có CLAUDE.md global chưa",
            prompt: `Kiểm tra trên máy tôi có file claude.md global chưa`
          },
          {
            id: "3.2", time: "19:45", title: "Tạo CLAUDE.md global",
            prompt: `Nếu trong máy của tôi chưa có file claude.md global, bạn hãy lấy thông tin của file trong project này, sau đó đề xuất nội dung với tôi để tạo file global, có thể hỏi lại tôi một số câu hỏi để xác định yêu cầu trong file global`
          },
          {
            id: "3.3", time: "19:55", title: "Xem đường dẫn CLAUDE.md global",
            prompt: `Bạn hãy cho tôi đường dẫn chứa file claude.md global`
          },
          {
            id: "3.4", time: "20:04", title: "Quy tắc cấm xóa hàng loạt",
            prompt: `## NGUYÊN TẮC BẢO VỆ AN TOÀN FILE & THƯ MỤC — CẤM XÓA HÀNG LOẠT VÀ CẤM XÓA FOLDER (ANTI-DELETION & ZERO DATA DESTRUCTION MANDATE)

Đây là **NGUYÊN TẮC BẢO MẬT & AN TOÀN DỮ LIỆU TUYỆT ĐỐI**:

### A. Các hành vi nghiêm cấm tuyệt đối (Strictly Prohibited):

1. **Tuyệt đối KHÔNG xóa thư mục (Folder):** Không bao giờ tự ý xóa bất kỳ thư mục nào trên ổ đĩa, dù là thư mục cha hay thư mục con.
2. **Tuyệt đối KHÔNG xóa toàn bộ file trong thư mục (Mass File Deletion):** Cấm chạy bất kỳ lệnh hoặc đoạn mã nào có tính chất dọn sạch hoặc xóa hàng loạt file (ví dụ: \`Remove-Item *\`, \`rm -rf\`, \`del *.*\`, \`rmdir /s /q\`, \`shutil.rmtree\`).
3. **Tuyệt đối KHÔNG tự tiện xóa file cũ để dọn chỗ:** Khi sinh file mới hoặc cập nhật file, chỉ tạo thêm file mới có đánh số thứ tự tiếp theo (01_, 02_, 03_...) hoặc cập nhật trực tiếp tại chỗ. Toàn bộ các file cũ, file nháp, file tài liệu có sẵn trong thư mục phải được giữ nguyên vẹn để làm lịch sử đối chiếu.

### B. Quy định khi cần xóa file:

1. AI CHỈ ĐƯỢC PHÉP XÓA duy nhất một file cụ thể khi và chỉ khi **người dùng chỉ định đích danh tên file đó** và ra lệnh rõ ràng (ví dụ: *"hãy xóa file test.py giúp tôi"*).
2. Khi người dùng không yêu cầu xóa đích danh, AI tuyệt đối không được tự ý phỏng đoán hoặc dọn dẹp thư mục làm việc của người dùng.
3. Nếu có thao tác có nguy cơ ảnh hưởng đến nhiều file, BẮT BUỘC PHẢI DỪNG LẠI HỎI XIN PHÉP VÀ CÓ SỰ XÁC NHẬN CỦA NGƯỜI DÙNG trước khi tiến hành.


Bổ sung quy định trên vào file claude.md global cho tôi, bạn có thể lọc và viết gọn lại nhưng vẫn đảm bảo nguyên tắc`
          },
          {
            id: "3.5", time: "20:13", title: "Quy tắc giữ 1 file, cất bản cũ vào _backup",
            prompt: `## QUY TẮC DUY TRÌ FILE DUY NHẤT & TỰ ĐỘNG LƯU TRỮ VÀO THƯ MỤC _BACKUP (SINGLE ACTIVE FILE & AUTO-ARCHIVE MANDATE)

Để đảm bảo cây thư mục làm việc luôn ngăn nắp, trực quan, không gây rối mắt và tránh nhầm lẫn phiên bản:

### A. Nguyên tắc Single Source of Truth

- Trong mỗi thư mục nghiệp vụ/tài liệu, bên ngoài thư mục chỉ duy trì **DUY NHẤT 01 phiên bản mới nhất, hoàn chỉnh nhất** của tài liệu để người dùng sử dụng, gửi đối tác hoặc in ấn.
- Tuyệt đối không để nhiều phiên bản cũ/mới (v1, v2, v3, nháp, chỉnh sửa) nằm cùng cấp thư mục làm rối mắt người dùng.

### B. Quy trình Tự động Lưu trữ (Auto-Archive Workflow)

Khi tạo ra một file phiên bản mới nâng cấp hoặc thay thế cho file cũ trong cùng thư mục:

1. **Tạo thư mục \`_backup/\`:** Tự động kiểm tra và tạo thư mục con tên là \`_backup/\` ngay trong thư mục đó (nếu chưa có).
2. **Di chuyển file cũ (Move/Archive):** Di chuyển toàn bộ các file phiên bản cũ, file nháp trước đó vào trong thư mục \`_backup/\` (tuyệt đối KHÔNG dùng lệnh xóa \`del\` hay \`rm\`).
3. **Giữ file mới bên ngoài:** Lưu hoặc đặt file phiên bản mới nhất ở bên ngoài thư mục làm việc làm phiên bản hoạt động chính thức.
4. **Phạm vi phân loại:**
   - Áp dụng khi tạo ra phiên bản thay thế của cùng một tài liệu (Word \`.docx\`, Excel \`.xlsx\`, PDF \`.pdf\`, báo cáo \`.md\`).
   - Các file có chức năng độc lập khác nhau trong cùng thư mục (ví dụ: 1 file Hợp đồng Word + 1 file Bảng tính tài chính Excel + 1 file Quét chữ ký PDF) thì vẫn được để cùng nhau, không di chuyển nhầm vào backup.
5. **Bảo toàn dữ liệu 100%:** Toàn bộ lịch sử các phiên bản cũ được giữ nguyên vẹn trong \`_backup/\` để người dùng có thể tra cứu, đối chiếu hoặc khôi phục lại bất kỳ lúc nào khi cần.


Bổ sung quy định trên vào file claude.md global, bạn check file hiện tại, tự cân nhắc bổ sung cho phù hợp`
          },
          {
            id: "3.6", time: "20:18", title: "Quy tắc đánh số thứ tự file mới",
            prompt: `QUY TẮC TỰ ĐỘNG KIỂM TRA THƯ MỤC & ĐÁNH SỐ THỨ TỰ CHO FILE MỚI (SEQUENTIAL FILE AUTO-NUMBERING)

- Trước khi sinh bất kỳ file tài liệu/báo cáo/script mới nào trong thư mục:
  - BẮT BUỘC phải kiểm tra danh sách file hiện có trong thư mục để xác định số thứ tự tiếp theo (01_..., 02_..., 03_... hoặc theo định dạng đang áp dụng).
  - Tự động gán số thứ tự tiếp theo vào tên file mới để đảm bảo tính tuần tự, ngăn nắp và dễ quản lý, tránh việc đặt tên trùng lặp hoặc không có số thứ tự.

Bổ sung quy định trên vào file claude.md global, bạn check file hiện tại, tự cân nhắc bổ sung cho phù hợp`
          },
          {
            id: "3.7", time: "20:40", title: "Đặt mức autocompact 750k",
            prompt: `Bạn điều chỉnh giúp tôi, set autocompact mức 750k cho tất cả các session và tất cả các model`
          },
          {
            id: "3.8", time: "20:47", title: "Cài MarkItDown",
            prompt: `https://github.com/microsoft/markitdown

Đọc repo này và cài đặt giúp tôi`
          },
          {
            id: "3.9", time: "20:55", title: "Luôn đổi file sang markdown trước khi đọc",
            prompt: `Đọc lại repo trên và cài cli theo hướng dẫn, và ghi nhớ giúp tôi

Sau này tôi gửi bất cứ file gì cho bạn như pdf, word, ppt, excel, html,... thì bạn dùng markitdown để convert file thành md trước khi bạn đọc và xử lý dữ liệu cho tôi`
          },
          {
            id: "3.10", time: "21:00", title: "File có công thức, bảng biểu thì đổi sang HTML",
            prompt: `Đối với file pdf, word, ... có hàm công thức tính, bảng biểu thì bạn convert sang html trước rồi mới đọc và xử lý`
          },
          {
            id: "3.11", time: "21:11", title: "Phân tích bộ dữ liệu khảo sát", type: "note",
            prompt: `Chạy lần lượt các prompt từ mục 4.2 đến 9.4 trong tài liệu Buổi 3, trên file khao-sat-doi-moi-dnnvv.csv.`,
            hint: "Tải file CSV, chép vào thư mục du-lieu/ của dự án rồi làm theo tài liệu.",
            attachments: [
              { kind: "file", label: "Dữ liệu khảo sát (.csv)", href: `${B3}/demo/khao-sat/khao-sat-doi-moi-dnnvv.csv` },
              { kind: "link", label: "Mở tài liệu Buổi 3", href: docUrl(`${B3}/buoi-03-phan-tich-du-lieu-va-bao-cao.md`) }
            ]
          },
          {
            id: "3.12", time: "21:20", title: "Cài skill làm video VideoMotion",
            prompt: `https://github.com/andyluu98/VideoMotion
Cài skill làm video này cho tôi`,
            attachments: [
              { kind: "link", label: "Giới thiệu VideoMotion", href: "https://andyluu98.github.io/VideoMotion/" }
            ]
          },
          {
            id: "3.13", time: "21:22", title: "Làm video 2 phút về AI agent",
            prompt: `Style blueprint tạo video nói về AI agent cho tôi, có giọng nam thuyết minh, kèm nhạc, video khoảng 2 phút, có hiệu ứng âm thanh cho hành động và chuyển cảnh`
          }
        ]
      },
      {
        id: "buoi-4",
        number: 4,
        date: "30/11/2026",
        title: "Subagent, agent team và Notion",
        summary: "Cho 5 subagent đọc 5 bài báo song song, dựng đội agent nghiên cứu, cài vn-humanize và nối Claude với Notion.",
        docs: [
          { label: "Tài liệu Buổi 4", href: docUrl(`${B4}/buoi-04-he-thong-hoa-va-portfolio.md`) },
          { label: "Slide Buổi 4", href: `${B4}/buoi-04-slide-subagents-humanizer-dashboard.html` }
        ],
        items: [
          {
            id: "4.1", time: "20:05", title: "5 subagent đọc 5 bài báo song song",
            prompt: `Dùng 5 subagent chạy song song, mỗi subagent đọc 1 file PDF bài báo tôi gửi
Mỗi subagent trả: tác giả và năm, câu hỏi nghiên cứu, phương pháp, cỡ mẫu, kết quả chính, hạn chế.

Chỉ dùng thông tin trong bài; không có thì ghi "Tài liệu không đề cập".
Kết quả cho tôi file word báo cáo`,
            hint: "Chép 5 file PDF vào thư mục dự án trước khi chạy.",
            attachments: [
              { kind: "file", label: "Bài báo 01.pdf", href: `${PDF_DIR}/bai-bao-01-chuyen-doi-so-ai-dnnvv-2026.pdf` },
              { kind: "file", label: "Bài báo 02.pdf", href: `${PDF_DIR}/bai-bao-02-genai-hoc-thuat-nghiencuu-2026.pdf` },
              { kind: "file", label: "Bài báo 03.pdf", href: `${PDF_DIR}/bai-bao-03-dong-luc-ket-qua-hoc-tap-chatgpt.pdf` },
              { kind: "file", label: "Bài báo 04.pdf", href: `${PDF_DIR}/bai-bao-04-tu-hoc-co-dieu-chinh-chatgpt.pdf` },
              { kind: "file", label: "Bài báo 05.pdf", href: `${PDF_DIR}/bai-bao-05-liem-chinh-hoc-thuat-chatgpt.pdf` }
            ]
          },
          {
            id: "4.2", time: "20:20", title: "Tạo một agent theo việc của bạn",
            prompt: `Tôi muốn bạn tạo giúp tôi 1 agent [mô tả việc agent cần làm], bạn tạo giúp tôi agent đó`
          },
          {
            id: "4.3", time: "20:29", title: "Đề xuất agent team và vẽ sơ đồ",
            prompt: `Bây giờ bạn đọc lại file claude.md trong thư mục này giúp tôi
Bạn đề xuất và tạo giúp tôi agent team để hỗ trợ cho công việc nghiên cứu học thuật của tôi
Bạn tạo giúp tôi sơ đồ html các agent phối hợp hoạt động, ghi rõ vai trò nhiệm vụ của từng agent và cách các agent phối hợp với nhau
Animation đẹp`
          },
          {
            id: "4.4", time: "20:38", title: "Ghi model và effort cho từng agent",
            prompt: `Tôi chưa thấy bạn bổ sung model và effort của từng agent vào trong sơ đồ, bạn bổ sung vào sơ đồ html vừa tạo giúp tôi
Sau đó bạn tạo agent tương ứng trong thư mục dự án hiện tại giúp tôi`
          },
          {
            id: "4.5", time: "20:48", title: "Dựng văn phòng agent 3D",
            prompt: `Tôi muốn bạn dựa vào file html vừa rồi
dựng giúp tôi agent office 3d, có các agent mỗi agent là 1 nhân vật 3d hoạt động tương tác với các agent khác trong đội, có animation đẹp dễ thương
văn phòng như của con người
mô phỏng cách các agent hoạt động giao việc,...
Mỗi agent có tên ngắn gọn ví dụ agent phân tích số liệu, agent tổng hợp,... theo tên và sơ đồ html vừa tạo, tham khảo hình đính kèm`,
            hint: "Kèm một ảnh văn phòng 3D bạn thích để Claude tham khảo."
          },
          {
            id: "4.6", time: "20:54", title: "Đổi giao diện Claude Code",
            prompt: `/mod`,
            hint: "Gõ lệnh này trong Claude Code trên Claude Desktop để mở phần đổi giao diện.",
            attachments: [
              { kind: "link", label: "Bộ 30 giao diện có hình nền chuyển động", href: "https://github.com/andyluu93/claude-code-desktop-mods" }
            ]
          },
          {
            id: "4.7", time: "21:04", title: "Cài skill vn-humanize",
            prompt: `Cài skill từ https://github.com/andyluu98/vn-humanize ở global skill cho tôi`
          },
          {
            id: "4.8", time: "21:23", title: "Kiểm tra kết nối Notion",
            prompt: `Bạn có kết nối connector hoặc MCP với Notion của tôi không`,
            attachments: [
              { kind: "link", label: "Tải Notion cho máy tính", href: "https://www.notion.com/desktop" }
            ]
          },
          {
            id: "4.9", time: "21:25", title: "Dựng workspace Notion theo hướng dẫn",
            prompt: `https://developers.notion.com/prompts/setup.md

Đọc nội dung trong link sau đó set up workspace để hỗ trợ tôi trong công việc nghiên cứu và công việc hằng ngày theo claude.md của tôi`
          },
          {
            id: "4.10", time: "21:32", title: "Sắp xếp workspace Notion khoa học",
            prompt: `Bạn set up workspace giúp tôi gồm table, lịch công việc, dự án nghiên cứu, công việc hằng ngày,.... trong workspace cho tôi, sao cho công việc và dữ liệu được sắp xếp 1 cách khoa học, thứ tự và có hệ thống để AI dễ dàng tìm kiếm sau này`
          },
          {
            id: "4.11", time: "21:33", title: "Tự lưu công việc vào Notion",
            prompt: `Ghi vào claude.md global giúp tôi, khi tôi và bạn cùng làm việc và trao đổi, thì công việc, dữ kiện, việc hoàn thành,... sẽ được tự động lưu vào Notion`
          }
        ]
      }
    ]
  };
})();

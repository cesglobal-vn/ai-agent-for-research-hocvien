/*
 * Nội dung Buổi 3 - Quy tắc chung, MCP và phân tích dữ liệu cho workbook học viên.
 * Nguồn: lộ trình trên landing page, bài giảng 03-buoi-03-phan-tich-du-lieu-va-bao-cao/buoi-03-phan-tich-du-lieu-va-bao-cao.md,
 * prompt giảng viên gõ trên lớp CESK7 (3.1 - 3.13 và phần Notion 4.8 - 4.11).
 * Bộ số tự chấm (mục 9.3) tính lại từ file CSV, khớp sản phẩm mẫu san-pham-mau/bao-cao-phan-tich-du-lieu.md.
 */
(window.WORKBOOK_SESSIONS = window.WORKBOOK_SESSIONS || []).push({
  id: "buoi-3",
  number: 3,
  navTitle: "Quy tắc, MCP và dữ liệu",
  title: "Quy tắc chung, MCP và phân tích dữ liệu",
  lead: "Từ một trợ lý làm việc đơn lẻ đến hệ thống kết nối với dữ liệu và công cụ của nhà nghiên cứu. Bạn lập bộ quy tắc chung cho cả máy, nối Claude với Notion qua MCP, rồi đi trọn quy trình phân tích một bộ khảo sát 320 phiếu đến báo cáo hoàn chỉnh.",
  deliverable: "Bộ quy tắc chung trong CLAUDE.md global, kết nối MCP với Notion, bộ dữ liệu đã làm sạch kèm từ điển biến và báo cáo phân tích dữ liệu khảo sát xuất ra Word, HTML.",
  docs: [
    { label: "Bài giảng Buổi 3", href: "https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/buoi-03-phan-tich-du-lieu-va-bao-cao.md" },
    { label: "Slide Buổi 3", href: "03-buoi-03-phan-tich-du-lieu-va-bao-cao/buoi-03-slide-phan-tich-du-lieu-va-bao-cao.html" }
  ],
  sections: [
    {
      id: "b3-phan-0",
      badge: "Phần 0",
      title: "Buổi này giúp bạn làm được gì",
      html: `
<h3 id="b3-0-1">0.1. Bốn thứ bạn mang về sau buổi</h3>
<p>Ở Buổi 1 và Buổi 2, Claude làm việc trong từng dự án riêng lẻ. Buổi này nâng lên một bậc: bạn đặt quy tắc chung cho cả máy, cho Claude đọc tài liệu gọn hơn, nối Claude với công cụ bạn dùng hằng ngày, và dùng Claude phân tích một bộ dữ liệu khảo sát từ đầu đến cuối.</p>
<div class="cards">
  <div class="card"><h4>Bộ quy tắc chung cho máy</h4><p>File CLAUDE.md global với 3 quy tắc giữ an toàn file. Mọi dự án mở trên máy đều tự áp dụng, không phải dặn lại.</p></div>
  <div class="card"><h4>Claude đọc tài liệu gọn hơn</h4><p>MarkItDown đổi PDF, Word, Excel sang Markdown trước khi đọc. Mức autocompact giúp phiên làm việc dài không bị rối.</p></div>
  <div class="card"><h4>Kết nối MCP với Notion</h4><p>Claude đọc và ghi vào Notion của bạn, dựng sẵn workspace nghiên cứu và tự lưu công việc sau mỗi buổi.</p></div>
  <div class="card"><h4>Báo cáo phân tích dữ liệu</h4><p>Từ 320 phiếu khảo sát thô đến báo cáo 8 phần: làm sạch, thống kê mô tả, Cronbach's Alpha, hồi quy, kiểm định trung gian, xuất Word và HTML.</p></div>
</div>

<h3 id="b3-0-2">0.2. Mạch của buổi học</h3>
<div class="flow"><span>CLAUDE.md global</span><span>Quy tắc an toàn file</span><span>MarkItDown</span><span>MCP Notion</span><span>Làm sạch dữ liệu</span><span>Kiểm định</span><span>Báo cáo Word, HTML</span></div>
<p>Phần 1-3 dựng nền tảng cho máy nghiên cứu. Phần 4 nối Claude với Notion. Phần 5-7 phân tích bộ dữ liệu khảo sát. Phần 8-9 viết báo cáo, giữ liêm chính học thuật, xuất Word và HTML, rồi tự chấm.</p>

<h3 id="b3-0-3">0.3. Chuẩn bị trước buổi</h3>
<ul>
  <li><b>Claude Desktop</b> đã đăng nhập, mở được Claude Code như Buổi 1, và <b>dự án nghiên cứu</b> từ Buổi 1 (có file CLAUDE.md, thư mục <code>du-lieu/</code>).</li>
  <li><b>Bộ dữ liệu thực hành</b>: tải file <code>khao-sat-doi-moi-dnnvv.csv</code> bên dưới, chép vào thư mục <code>du-lieu/</code> của dự án.</li>
  <li><b>Tài khoản Notion</b> (gói miễn phí cũng được) và ứng dụng Notion cho máy tính: <a href="https://www.notion.com/desktop" target="_blank" rel="noopener">tải Notion cho máy tính</a>.</li>
  <li><b>Python trên máy</b>: MarkItDown và phần phân tích dữ liệu đều chạy bằng Python. Chưa chắc máy có chưa thì cứ hỏi Claude kiểm tra giúp, Claude sẽ hướng dẫn cài nếu thiếu.</li>
  <li><b>Bộ skill nghiên cứu</b> đã cài ở Buổi 1. Buổi này dùng nhiều nhất các skill <code>data-analysis</code>, <code>academic-writing</code> và <code>critical-review</code>.</li>
</ul>
<div class="files">
  <a class="file" href="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/khao-sat-doi-moi-dnnvv.csv" download>Dữ liệu khảo sát 320 phiếu (.csv)</a>
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/bang-mo-ta-du-lieu.md" target="_blank" rel="noopener">Bảng mô tả dữ liệu (.md)</a>
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/de-bai.md" target="_blank" rel="noopener">Đề bài phân tích (.md)</a>
</div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Làm tuần tự, không nhảy cóc: bước sau dùng kết quả của bước trước. Riêng phần phân tích dữ liệu (Phần 5 đến Phần 9), nên làm liền trong một phiên Claude Code để Claude còn nhớ các kết quả đã chạy.</p></div>
`
    },
    {
      id: "b3-phan-1",
      badge: "Phần 1",
      title: "CLAUDE.md hai tầng: quy tắc chung và quy tắc của đề tài",
      html: `
<h3 id="b3-1-1">1.1. Vì sao cần hai tầng</h3>
<p>Ở Buổi 1, bạn đã tạo file CLAUDE.md trong thư mục dự án. Nhưng nhà nghiên cứu hiếm khi chỉ có một thư mục: một thư mục cho luận án, một cho bài báo gửi tạp chí, một cho đề tài cấp cơ sở. Mỗi lần mở thư mục mới lại phải dặn Claude từ đầu: "tôi là nghiên cứu sinh, viết chuẩn APA 7, cấm bịa số liệu, cấm tự ý xóa file". Rất dễ quên một dòng.</p>
<p>Claude Code giải quyết bằng hai tầng: <b>CLAUDE.md global</b> ghi những điều đúng với bạn ở mọi dự án, <b>CLAUDE.md dự án</b> ghi những điều chỉ đúng với một đề tài.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>CLAUDE.md global giống bộ nguyên tắc làm việc bạn luôn mang theo người, đi phòng nào cũng áp dụng. CLAUDE.md dự án giống tờ nội quy dán ở cửa từng phòng thí nghiệm: chỉ có hiệu lực khi bạn bước vào phòng đó.</p></div>

<h3 id="b3-1-2">1.2. So sánh hai tầng</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Tiêu chí</th><th>CLAUDE.md global</th><th>CLAUDE.md dự án</th></tr></thead>
  <tbody>
    <tr><td>Vị trí</td><td><code>~/.claude/CLAUDE.md</code><br>Trên Windows: <code>C:\\Users\\[tên người dùng]\\.claude\\CLAUDE.md</code></td><td><code>CLAUDE.md</code> ở gốc thư mục đề tài</td></tr>
    <tr><td>Phạm vi</td><td>Mọi thư mục bạn mở bằng Claude Code trên máy</td><td>Chỉ thư mục đó và các thư mục con</td></tr>
    <tr><td>Nên ghi gì</td><td>Danh tính học thuật, văn phong, chống bịa số, quy tắc an toàn file, quy tắc đặt tên file</td><td>Tên đề tài, câu hỏi nghiên cứu, giả thuyết, danh sách biến, chuẩn trích dẫn của tạp chí đích</td></tr>
    <tr><td>Tần suất sửa</td><td>Ít, lập một lần rồi bổ sung dần</td><td>Thường xuyên, theo từng giai đoạn của đề tài</td></tr>
    <tr><td>Sau khi sửa</td><td>Mở phiên mới để Claude nạp lại</td><td>Mở phiên mới để Claude nạp lại</td></tr>
  </tbody>
</table></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Claude chỉ đọc CLAUDE.md khi bắt đầu phiên làm việc. Sửa file xong mà vẫn chat tiếp trong phiên cũ thì quy tắc mới chưa có tác dụng. Hãy mở phiên mới. Không ghi mật khẩu, khóa API hay thông tin bí mật vào CLAUDE.md.</p></div>

<h3 id="b3-1-3">1.3. Khi hai tầng nói khác nhau</h3>
<p>Nguyên tắc: <b>cụ thể hơn thì được ưu tiên</b>. Quy tắc của đề tài thắng quy tắc chung của máy.</p>
<p>Ví dụ: file global ghi "trích dẫn theo APA 7". Riêng bài báo gửi một tạp chí kỹ thuật yêu cầu chuẩn IEEE (đánh số [1], [2]). Bạn ghi vào CLAUDE.md của dự án bài báo đó: "Riêng dự án này trích dẫn theo IEEE, thay cho APA 7". Claude dùng IEEE trong dự án này, các dự án khác vẫn dùng APA 7.</p>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Khi muốn ghi đè một quy tắc chung, hãy viết rõ chữ "thay cho" hoặc "riêng dự án này" trong CLAUDE.md dự án. Câu càng rõ, Claude càng ít phải đoán.</p></div>

<h3 id="b3-1-4">1.4. Thao tác: kiểm tra, tạo và tìm file global</h3>
<ol class="steps">
  <li><b>Mở Claude Code trong thư mục dự án nghiên cứu.</b> Dùng đúng dự án đã có CLAUDE.md từ Buổi 1, vì bước 3 lấy thông tin từ file này.</li>
  <li><b>Hỏi Claude máy đã có file global chưa.</b> Máy mới cài thường chưa có.
<div class="prompt" data-nguon="lop" data-label="Kiểm tra máy đã có CLAUDE.md global chưa"><pre>Kiểm tra trên máy tôi có file claude.md global chưa</pre></div></li>
  <li><b>Tạo file global từ CLAUDE.md của dự án.</b> Claude đọc file của dự án, lọc ra phần dùng chung, đề xuất nội dung và có thể hỏi lại bạn vài câu. Đọc kỹ đề xuất: phần riêng của đề tài (tên đề tài, giả thuyết) nên để lại ở file dự án.
<div class="prompt" data-nguon="lop" data-label="Tạo CLAUDE.md global"><pre>Nếu trong máy của tôi chưa có file claude.md global, bạn hãy lấy thông tin của file trong project này, sau đó đề xuất nội dung với tôi để tạo file global, có thể hỏi lại tôi một số câu hỏi để xác định yêu cầu trong file global</pre></div></li>
  <li><b>Hỏi đường dẫn file global.</b> Ghi lại đường dẫn này. Muốn xem hay sửa tay, mở file bằng Notepad hoặc bất kỳ trình soạn thảo nào.
<div class="prompt" data-nguon="lop" data-label="Xem đường dẫn CLAUDE.md global"><pre>Bạn hãy cho tôi đường dẫn chứa file claude.md global</pre></div></li>
  <li><b>Mở phiên mới.</b> Đóng phiên hiện tại, mở phiên Claude Code mới để Claude nạp file global.</li>
</ol>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Máy có file <code>C:\\Users\\[tên người dùng]\\.claude\\CLAUDE.md</code> chứa danh tính và nguyên tắc làm việc chung của bạn. CLAUDE.md của dự án vẫn giữ phần riêng của đề tài.</p></div>
`
    },
    {
      id: "b3-phan-2",
      badge: "Phần 2",
      title: "Ba quy tắc giữ an toàn file trong CLAUDE.md global",
      html: `
<h3 id="b3-2-1">2.1. Vì sao phải dạy Claude giữ an toàn file</h3>
<p>Claude Code không chỉ trả lời: nó tạo, sửa, di chuyển và có thể xóa file thật trên máy bạn. Với nhà nghiên cứu, dữ liệu khảo sát, bản thảo và ghi chú phỏng vấn là thứ không thể làm lại. Một lệnh "dọn dẹp thư mục" chạy nhầm có thể xóa nhiều tháng làm việc. Vì vậy, quy tắc an toàn file nên nằm ở tầng global để áp dụng cho mọi dự án.</p>
<div class="cards">
  <div class="card"><h4>1. Cấm xóa hàng loạt</h4><p>Không xóa thư mục, không chạy lệnh xóa nhiều file. Chỉ xóa đúng file bạn gọi tên.</p></div>
  <div class="card"><h4>2. Giữ một file, cất bản cũ</h4><p>Ngoài thư mục chỉ để bản mới nhất. Bản cũ chuyển vào <code>_backup/</code>, không xóa.</p></div>
  <div class="card"><h4>3. Đánh số file mới</h4><p>File mới mang số thứ tự tiếp theo: <code>01_</code>, <code>02_</code>, <code>03_</code>... nhìn là biết thứ tự.</p></div>
</div>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Giống nội quy của một thư viện: không ai được tự ý hủy sách; sách cũ chuyển vào kho lưu chứ không vứt; trên giá chỉ để bản mới nhất; sách mới nhập kho được dán số thứ tự.</p></div>

<h3 id="b3-2-2">2.2. Thao tác: thêm ba quy tắc vào CLAUDE.md global</h3>
<p>Ba quy tắc dưới đây giảng viên dán nguyên văn trên lớp. Mỗi quy tắc khá dài nên được gập lại. Mở từng khối, bấm Sao chép, dán vào Claude Code, chờ Claude cập nhật xong rồi mới dán khối tiếp theo. Câu cuối mỗi prompt cho phép Claude viết gọn lại cho hợp với file bạn đang có.</p>
<details class="acc"><summary>Quy tắc 1: Cấm xóa hàng loạt, cấm xóa thư mục</summary><div class="acc-body">
<p>Chặn rủi ro lớn nhất: Claude tự "dọn" thư mục bằng một lệnh xóa hàng loạt và cuốn theo dữ liệu thật. Từ đây Claude chỉ xóa đúng file bạn gọi tên, việc gì đụng tới nhiều file phải dừng lại hỏi bạn trước.</p>
<div class="prompt" data-nguon="lop" data-label="Quy tắc cấm xóa hàng loạt"><pre>## NGUYÊN TẮC BẢO VỆ AN TOÀN FILE &amp; THƯ MỤC — CẤM XÓA HÀNG LOẠT VÀ CẤM XÓA FOLDER (ANTI-DELETION &amp; ZERO DATA DESTRUCTION MANDATE)

Đây là **NGUYÊN TẮC BẢO MẬT &amp; AN TOÀN DỮ LIỆU TUYỆT ĐỐI**:

### A. Các hành vi nghiêm cấm tuyệt đối (Strictly Prohibited):

1. **Tuyệt đối KHÔNG xóa thư mục (Folder):** Không bao giờ tự ý xóa bất kỳ thư mục nào trên ổ đĩa, dù là thư mục cha hay thư mục con.
2. **Tuyệt đối KHÔNG xóa toàn bộ file trong thư mục (Mass File Deletion):** Cấm chạy bất kỳ lệnh hoặc đoạn mã nào có tính chất dọn sạch hoặc xóa hàng loạt file (ví dụ: \`Remove-Item *\`, \`rm -rf\`, \`del *.*\`, \`rmdir /s /q\`, \`shutil.rmtree\`).
3. **Tuyệt đối KHÔNG tự tiện xóa file cũ để dọn chỗ:** Khi sinh file mới hoặc cập nhật file, chỉ tạo thêm file mới có đánh số thứ tự tiếp theo (01_, 02_, 03_...) hoặc cập nhật trực tiếp tại chỗ. Toàn bộ các file cũ, file nháp, file tài liệu có sẵn trong thư mục phải được giữ nguyên vẹn để làm lịch sử đối chiếu.

### B. Quy định khi cần xóa file:

1. AI CHỈ ĐƯỢC PHÉP XÓA duy nhất một file cụ thể khi và chỉ khi **người dùng chỉ định đích danh tên file đó** và ra lệnh rõ ràng (ví dụ: *"hãy xóa file test.py giúp tôi"*).
2. Khi người dùng không yêu cầu xóa đích danh, AI tuyệt đối không được tự ý phỏng đoán hoặc dọn dẹp thư mục làm việc của người dùng.
3. Nếu có thao tác có nguy cơ ảnh hưởng đến nhiều file, BẮT BUỘC PHẢI DỪNG LẠI HỎI XIN PHÉP VÀ CÓ SỰ XÁC NHẬN CỦA NGƯỜI DÙNG trước khi tiến hành.


Bổ sung quy định trên vào file claude.md global cho tôi, bạn có thể lọc và viết gọn lại nhưng vẫn đảm bảo nguyên tắc</pre></div>
</div></details>
<details class="acc"><summary>Quy tắc 2: Giữ một file, cất bản cũ vào _backup</summary><div class="acc-body">
<p>Chặn hai rủi ro cùng lúc: thư mục đầy bản v1, v2, "bản cuối", "bản cuối thật" khiến bạn gửi nhầm bản cho thầy hướng dẫn; và bản cũ bị xóa mất khi cần đối chiếu. Bản cũ luôn còn trong <code>_backup/</code>, khôi phục được bất cứ lúc nào.</p>
<div class="prompt" data-nguon="lop" data-label="Quy tắc giữ 1 file, cất bản cũ vào _backup"><pre>## QUY TẮC DUY TRÌ FILE DUY NHẤT &amp; TỰ ĐỘNG LƯU TRỮ VÀO THƯ MỤC _BACKUP (SINGLE ACTIVE FILE &amp; AUTO-ARCHIVE MANDATE)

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


Bổ sung quy định trên vào file claude.md global, bạn check file hiện tại, tự cân nhắc bổ sung cho phù hợp</pre></div>
</div></details>
<details class="acc"><summary>Quy tắc 3: Đánh số thứ tự cho file mới</summary><div class="acc-body">
<p>Chặn tình trạng tên file đặt tùy hứng, trùng tên rồi ghi đè lên nhau, hoặc không biết file nào làm trước file nào. Số thứ tự đầu tên file cho bạn thấy ngay trình tự công việc khi mở thư mục.</p>
<div class="prompt" data-nguon="lop" data-label="Quy tắc đánh số thứ tự file mới"><pre>QUY TẮC TỰ ĐỘNG KIỂM TRA THƯ MỤC &amp; ĐÁNH SỐ THỨ TỰ CHO FILE MỚI (SEQUENTIAL FILE AUTO-NUMBERING)

- Trước khi sinh bất kỳ file tài liệu/báo cáo/script mới nào trong thư mục:
  - BẮT BUỘC phải kiểm tra danh sách file hiện có trong thư mục để xác định số thứ tự tiếp theo (01_..., 02_..., 03_... hoặc theo định dạng đang áp dụng).
  - Tự động gán số thứ tự tiếp theo vào tên file mới để đảm bảo tính tuần tự, ngăn nắp và dễ quản lý, tránh việc đặt tên trùng lặp hoặc không có số thứ tự.

Bổ sung quy định trên vào file claude.md global, bạn check file hiện tại, tự cân nhắc bổ sung cho phù hợp</pre></div>
</div></details>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Thêm xong cả ba quy tắc, mở file CLAUDE.md global ra đọc lại một lượt (đường dẫn ở mục 1.4). Bạn cần thấy đủ ba ý: không xóa hàng loạt, bản cũ vào <code>_backup/</code>, file mới có số thứ tự.</p></div>

<h3 id="b3-2-3">2.3. Kiểm tra quy tắc đã có hiệu lực</h3>
<ol class="steps">
  <li><b>Mở phiên Claude Code mới.</b> Quy tắc vừa thêm chỉ có tác dụng từ phiên mới.</li>
  <li><b>Nhờ Claude tạo một file mà không nhắc gì tới số thứ tự.</b> Đây là cách thử xem quy tắc đánh số đã "ngấm" chưa.
<div class="prompt" data-nguon="them" data-label="Thử quy tắc đánh số file"><pre>Hãy tạo giúp tôi 1 file ghi chú tóm tắt 3 mục tiêu nghiên cứu của luận án vào thư mục hiện tại.</pre></div></li>
</ol>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude tự xem thư mục rồi đặt tên kiểu <code>01_muc-tieu-nghien-cuu.md</code> (hoặc số kế tiếp nếu thư mục đã có file đánh số), dù bạn không hề nhắc tới số thứ tự. Nếu file không có số, kiểm tra lại file global và nhớ mở phiên mới.</p></div>

<h3 id="b3-2-4">2.4. Tùy chọn: thêm quy tắc nghiên cứu khác</h3>
<p>Bài giảng gợi ý thêm vài quy tắc nên có ở máy của nhà nghiên cứu: kỷ luật chống bịa số liệu, phông chữ chuẩn cho tài liệu xuất ra và cách trình bày bảng biểu. Nếu file global của bạn chưa có, thêm bằng prompt dưới, rồi mở phiên mới.</p>
<div class="prompt" data-nguon="them" data-label="Thêm quy tắc chống bịa số và thể thức văn bản"><pre>Bổ sung vào file CLAUDE.md global 3 quy tắc nghiên cứu sau. Kiểm tra file hiện tại trước, không ghi trùng những gì đã có:
1. Chống bịa số liệu: mọi số liệu thống kê (Mean, SD, Cronbach's Alpha, hệ số Beta, p-value, R²) phải lấy chính xác từ file dữ liệu hoặc kết quả đã chạy. Nếu chưa có số liệu, ghi rõ [Chờ bổ sung], không tự suy diễn con số.
2. Thể thức văn bản: mọi tài liệu Word, PDF, Excel xuất ra dùng phông chữ Times New Roman, trình bày theo chuẩn APA 7.
3. Bảng biểu: cột STT tách riêng và căn giữa, cột số căn phải, cột chữ đủ rộng và tự xuống dòng, không để chữ bị dồn hay đè dòng.</pre></div>
`
    },
    {
      id: "b3-phan-3",
      badge: "Phần 3",
      title: "Giữ ngữ cảnh gọn: autocompact và MarkItDown",
      html: `
<h3 id="b3-3-1">3.1. Ngữ cảnh là gì và vì sao hay bị đầy</h3>
<p><b>Ngữ cảnh</b> (context) là "trí nhớ làm việc" của một phiên Claude Code: gồm CLAUDE.md, toàn bộ hội thoại, nội dung các file Claude đã đọc và kết quả các lệnh đã chạy. Ngữ cảnh có giới hạn. Đọc nhiều bài báo PDF dài, chạy nhiều bước phân tích liên tiếp thì ngữ cảnh đầy dần.</p>
<p>Khi ngữ cảnh gần đầy, Claude Code <b>tự tóm tắt hội thoại</b> (gọi là <b>autocompact</b>) để có chỗ làm tiếp. Bản tóm tắt giữ ý chính nhưng có thể làm rơi chi tiết của những bước đầu phiên.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Ngữ cảnh giống mặt bàn làm việc. Bàn đầy giấy thì phải dọn: gom các tờ cũ thành một tờ tóm tắt. Tờ tóm tắt gọn, nhưng có chi tiết nhỏ không còn trên bàn nữa. Có hai cách làm bàn đỡ chật: hẹn trước lúc nào thì dọn (autocompact), và đừng bày lên bàn những thứ cồng kềnh không cần thiết (MarkItDown).</p></div>

<h3 id="b3-3-2">3.2. Thao tác: đặt mức autocompact 750k</h3>
<p>Trên lớp, giảng viên đặt một mức cố định là 750 nghìn token: hội thoại chạm mức này thì Claude Code tự tóm tắt, áp dụng chung cho mọi phiên và mọi model. Claude sẽ tự tìm và sửa file cài đặt của Claude Code trên máy.</p>
<div class="prompt" data-nguon="lop" data-label="Đặt mức autocompact 750k"><pre>Bạn điều chỉnh giúp tôi, set autocompact mức 750k cho tất cả các session và tất cả các model</pre></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Mức 750k chỉ có ý nghĩa khi model bạn dùng có cửa sổ ngữ cảnh lớn hơn con số đó. Đọc kỹ câu Claude báo lại: đã sửa file cài đặt nào, áp dụng cho những model nào. Cài đặt mới có tác dụng từ phiên sau.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Bạn cũng có thể chủ động gõ <code>/compact</code> để Claude tóm tắt hội thoại khi chuyển sang việc khác. Còn khi chuyển sang một đề tài khác hẳn, mở phiên mới là gọn nhất.</p></div>

<h3 id="b3-3-3">3.3. MarkItDown: đổi tài liệu sang Markdown trước khi đọc</h3>
<p>File PDF, Word, PowerPoint, Excel chứa nhiều thứ ngoài chữ: định dạng, bố cục, thông tin ẩn. Cho Claude đọc thẳng file gốc thì tốn nhiều ngữ cảnh, đọc chậm, và bảng biểu đôi khi bị đọc lệch cột.</p>
<p><b>MarkItDown</b> là công cụ mã nguồn mở của Microsoft (<a href="https://github.com/microsoft/markitdown" target="_blank" rel="noopener">github.com/microsoft/markitdown</a>). Nó bóc phần nội dung (chữ, tiêu đề, bảng) từ PDF, Word, PowerPoint, Excel, HTML... sang file Markdown <code>.md</code> gọn nhẹ. Claude đọc file <code>.md</code> nhanh hơn và tiết kiệm ngữ cảnh hơn nhiều so với đọc file gốc.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Tiêu chí</th><th>Đọc thẳng file gốc</th><th>Đổi sang Markdown trước</th></tr></thead>
  <tbody>
    <tr><td>Ngữ cảnh tiêu tốn</td><td>Nhiều, vì kéo theo cả định dạng</td><td>Ít hơn hẳn, chỉ còn nội dung</td></tr>
    <tr><td>Bảng biểu</td><td>Dễ lệch cột khi file phức tạp</td><td>Thành bảng Markdown, dễ kiểm tra</td></tr>
    <tr><td>Dùng lại</td><td>Mỗi lần hỏi lại phải đọc lại file gốc</td><td>File <code>.md</code> lưu trong dự án, đọc lại nhanh</td></tr>
  </tbody>
</table></div>
<p><b>Ngoại lệ: file có công thức tính, bảng gộp ô, bảng nhiều tầng.</b> Bảng Markdown chỉ diễn đạt được bảng đơn giản, không gộp được ô. Với loại file này, giảng viên dặn Claude đổi sang HTML trước, vì HTML giữ được cấu trúc bảng phức tạp tốt hơn.</p>

<h3 id="b3-3-4">3.4. Thao tác: cài MarkItDown và dặn Claude luôn dùng</h3>
<ol class="steps">
  <li><b>Nhờ Claude đọc repo và cài MarkItDown.</b> Claude đọc hướng dẫn trong repo rồi chạy lệnh cài (cần Python trên máy). Khi Claude xin phép chạy lệnh, đọc qua rồi cho phép.
<div class="prompt" data-nguon="lop" data-label="Cài MarkItDown"><pre>https://github.com/microsoft/markitdown

Đọc repo này và cài đặt giúp tôi</pre></div></li>
  <li><b>Cài bản dòng lệnh và dặn Claude luôn đổi file sang Markdown.</b> "Ghi nhớ" ở đây là Claude ghi quy tắc này lại để các phiên sau tự làm. Muốn chắc, hỏi Claude đã ghi vào file nào (thường là CLAUDE.md global).
<div class="prompt" data-nguon="lop" data-label="Luôn đổi file sang markdown trước khi đọc"><pre>Đọc lại repo trên và cài cli theo hướng dẫn, và ghi nhớ giúp tôi

Sau này tôi gửi bất cứ file gì cho bạn như pdf, word, ppt, excel, html,... thì bạn dùng markitdown để convert file thành md trước khi bạn đọc và xử lý dữ liệu cho tôi</pre></div></li>
  <li><b>Thêm ngoại lệ cho file có công thức, bảng biểu.</b>
<div class="prompt" data-nguon="lop" data-label="File có công thức, bảng biểu thì đổi sang HTML"><pre>Đối với file pdf, word, ... có hàm công thức tính, bảng biểu thì bạn convert sang html trước rồi mới đọc và xử lý</pre></div></li>
  <li><b>Thử trên một bài báo.</b> Tải một bài báo mẫu bên dưới (hoặc dùng bài báo của bạn), chép vào <code>du-lieu/</code>, thay <code>[tên file]</code> rồi gửi.
<div class="prompt" data-nguon="them" data-label="Thử MarkItDown trên một bài báo"><pre>Hãy kiểm tra xem công cụ markitdown đã sẵn sàng chưa. Sau đó dùng markitdown chuyển file [tên file .docx hoặc .pdf] trong thư mục du-lieu/ thành file markdown, lưu cùng thư mục, đặt tên theo quy tắc đánh số thứ tự.
Chuyển xong, hãy đọc file markdown đó và tóm tắt:
1. Mục tiêu chính của tài liệu.
2. Phương pháp nghiên cứu được đề cập.
3. Ba phát hiện hoặc kết luận quan trọng nhất.</pre></div></li>
</ol>
<div class="files">
  <a class="file" href="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/B%C3%A0i%20b%C3%A1o%2001%20-%20Chuy%E1%BB%83n%20%C4%91%E1%BB%95i%20s%E1%BB%91%20v%C3%A0%20AI%20%E1%BB%9F%20doanh%20nghi%E1%BB%87p%20nh%E1%BB%8F%20v%C3%A0%20v%E1%BB%ABa.docx" download="Bài báo 01 - Chuyển đổi số và AI ở doanh nghiệp nhỏ và vừa.docx">Bài báo mẫu 01 (.docx)</a>
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-01-chuyen-doi-so-ai-dnnvv-2026.pdf" download>Bài báo mẫu 01 (.pdf)</a>
</div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Trong <code>du-lieu/</code> có thêm file <code>.md</code> mang số thứ tự, mở ra thấy chữ và bảng của bài báo, không còn định dạng rườm rà. Claude trả về bản tóm tắt 3 ý. Từ nay, gửi file PDF hay Word nào, Claude cũng đổi sang Markdown trước khi đọc.</p></div>
`
    },
    {
      id: "b3-phan-4",
      badge: "Phần 4",
      title: "MCP: kết nối Claude với công cụ làm việc",
      html: `
<h3 id="b3-4-1">4.1. MCP là gì</h3>
<p>Đến giờ, Claude chỉ làm việc với file trong máy bạn. Còn ghi chú, lịch, danh sách việc của bạn thường nằm ở chỗ khác: Notion, Google Drive, email, lịch. <b>MCP</b> (Model Context Protocol) là một <b>chuẩn mở</b> để Claude kết nối với các ứng dụng và dữ liệu bên ngoài như vậy.</p>
<ul>
  <li>Mỗi ứng dụng muốn cho AI dùng sẽ cung cấp một <b>MCP server</b>: một cổng kết nối, bên trong có các công cụ như "tìm trang", "đọc trang", "tạo trang".</li>
  <li>Trong ứng dụng Claude, một kết nối MCP đã đóng gói sẵn gọi là <b>connector</b>: bạn bật lên, đăng nhập tài khoản của ứng dụng đó, cấp quyền, rồi Claude dùng được.</li>
  <li>Vì là chuẩn chung, cùng một cách làm áp dụng được cho nhiều ứng dụng khác nhau.</li>
</ul>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>MCP giống cổng sạc USB-C: thiết bị nào làm đúng chuẩn đều cắm vào được, không cần mỗi hãng một loại dây riêng. Notion, Google Drive... mỗi bên làm một "phích cắm" đúng chuẩn MCP, Claude cắm vào là dùng.</p></div>

<h3 id="b3-4-2">4.2. Khi đã nối, Claude làm được gì và cần lưu ý gì</h3>
<p>Khi nối với Notion, Claude dùng quyền của chính tài khoản bạn, trong phạm vi bạn cho phép:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Nhóm việc</th><th>Ví dụ với Notion</th></tr></thead>
  <tbody>
    <tr><td>Đọc và tìm</td><td>Tìm trang ghi chú về một bài báo, đọc bảng danh sách tài liệu, xem lịch công việc tuần này</td></tr>
    <tr><td>Tạo mới</td><td>Tạo trang tóm tắt buổi làm việc, thêm một dòng vào bảng dự án nghiên cứu</td></tr>
    <tr><td>Cập nhật</td><td>Đổi trạng thái một công việc sang "Xong", bổ sung ghi chú vào trang có sẵn</td></tr>
    <tr><td>Xóa, di chuyển</td><td>Làm được, nhưng chỉ nên cho làm khi bạn yêu cầu đích danh (giống quy tắc 1 ở Phần 2)</td></tr>
  </tbody>
</table></div>
<div class="callout warn"><p class="callout-title">Lưu ý về quyền truy cập</p><p>Bạn tự đăng nhập và bấm cho phép trên trang của Notion, không gửi mật khẩu cho Claude. Claude thấy và ghi được những gì tài khoản của bạn cho phép, nên cân nhắc trước khi nối với workspace chứa dữ liệu nhạy cảm (thông tin cá nhân người trả lời khảo sát, hồ sơ chưa công bố). Muốn dừng, bạn ngắt kết nối trong phần cài đặt kết nối của Claude hoặc của Notion.</p></div>

<h3 id="b3-4-3">4.3. Thao tác: nối Notion và dựng workspace nghiên cứu</h3>
<ol class="steps">
  <li><b>Cài Notion và đăng nhập.</b> Dùng tài khoản Notion bạn định lưu việc nghiên cứu. <a href="https://www.notion.com/desktop" target="_blank" rel="noopener">Tải Notion cho máy tính</a>.</li>
  <li><b>Hỏi Claude đã nối được Notion chưa.</b> Nếu chưa, Claude sẽ hướng dẫn bạn thêm kết nối Notion. Khi Notion mở trang đăng nhập hay hỏi quyền, bạn tự thao tác trên trang đó.
<div class="prompt" data-nguon="lop" data-label="Kiểm tra kết nối Notion"><pre>Bạn có kết nối connector hoặc MCP với Notion của tôi không</pre></div></li>
  <li><b>Dựng workspace theo hướng dẫn của Notion.</b> Đường link trong prompt là trang hướng dẫn Notion viết sẵn cho AI agent. Claude đọc trang đó, hỏi bạn chọn cách dựng, rồi tạo trang hướng dẫn và cơ sở dữ liệu trong Notion theo CLAUDE.md của bạn.
<div class="prompt" data-nguon="lop" data-label="Dựng workspace Notion theo hướng dẫn"><pre>https://developers.notion.com/prompts/setup.md

Đọc nội dung trong link sau đó set up workspace để hỗ trợ tôi trong công việc nghiên cứu và công việc hằng ngày theo claude.md của tôi</pre></div></li>
  <li><b>Sắp xếp workspace cho khoa học.</b> Yêu cầu Claude dựng các bảng, lịch, dự án theo thứ tự rõ ràng để sau này AI tìm lại dễ.
<div class="prompt" data-nguon="lop" data-label="Sắp xếp workspace Notion khoa học"><pre>Bạn set up workspace giúp tôi gồm table, lịch công việc, dự án nghiên cứu, công việc hằng ngày,.... trong workspace cho tôi, sao cho công việc và dữ liệu được sắp xếp 1 cách khoa học, thứ tự và có hệ thống để AI dễ dàng tìm kiếm sau này</pre></div></li>
  <li><b>Dặn Claude tự lưu công việc vào Notion.</b> Quy tắc này ghi vào CLAUDE.md global nên áp dụng cho mọi dự án. Ghi xong, mở phiên mới.
<div class="prompt" data-nguon="lop" data-label="Tự lưu công việc vào Notion"><pre>Ghi vào claude.md global giúp tôi, khi tôi và bạn cùng làm việc và trao đổi, thì công việc, dữ kiện, việc hoàn thành,... sẽ được tự động lưu vào Notion</pre></div></li>
</ol>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Tùy phiên bản trang hướng dẫn của Notion, Claude có thể đề nghị thêm các việc có tác dụng lâu dài, ví dụ tạo lịch chạy định kỳ hoặc nhờ bạn dán một đoạn chỉ dẫn vào phần cài đặt của Claude. Đọc kỹ từng đề nghị, chỉ đồng ý khi bạn hiểu nó làm gì.</p></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Notion có khu vực làm việc riêng cho nghiên cứu: bảng dự án, công việc hằng ngày, lịch... CLAUDE.md global có thêm quy tắc tự lưu công việc vào Notion. Thử ở phiên mới: cuối buổi làm việc, nhờ Claude tóm tắt việc vừa làm và mở Notion xem đã có trang mới chưa.</p></div>

<h3 id="b3-4-4">4.4. Google Drive và các công cụ khác</h3>
<p>Nối Google Drive làm theo cách tương tự: hỏi Claude đã có kết nối chưa (dùng lại prompt kiểm tra kết nối ở trên, thay "Notion" bằng "Google Drive"), thêm kết nối, tự đăng nhập tài khoản Google và cấp quyền trên trang của Google. Các lưu ý về quyền truy cập ở mục 4.2 vẫn giữ nguyên. Chỉ nối những công cụ bạn thật sự dùng: mỗi kết nối là thêm một nơi Claude đọc và ghi được.</p>
`
    },
    {
      id: "b3-phan-5",
      badge: "Phần 5",
      title: "Nạp, làm sạch dữ liệu và lập từ điển biến",
      html: `
<h3 id="b3-5-1">5.1. Mô hình nghiên cứu mẫu</h3>
<p>Phần phân tích dữ liệu (Phần 5 đến Phần 9) chạy trên một bộ khảo sát giả lập, có gài sẵn lỗi để bạn luyện làm sạch. Đề tài mẫu: <i>Tác động của Lãnh đạo số đến Hiệu quả đổi mới sáng tạo trong doanh nghiệp nhỏ và vừa (DNNVV): vai trò trung gian của Chia sẻ tri thức</i>.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Khái niệm</th><th>Vai trò trong mô hình</th><th>Các item (Likert 1-5)</th></tr></thead>
  <tbody>
    <tr><td>Lãnh đạo số (DL)</td><td>Biến độc lập</td><td><code>DL1</code>, <code>DL2</code>, <code>DL3</code>, <code>DL4</code></td></tr>
    <tr><td>Chia sẻ tri thức (KS)</td><td>Biến trung gian</td><td><code>KS1</code>, <code>KS2</code>, <code>KS3</code>, <code>KS4</code></td></tr>
    <tr><td>Hiệu quả đổi mới (IP)</td><td>Biến phụ thuộc</td><td><code>IP1</code>, <code>IP2</code>, <code>IP3</code>, <code>IP4</code></td></tr>
  </tbody>
</table></div>
<p>Thang Likert 5 điểm: 1 = Hoàn toàn không đồng ý, 5 = Hoàn toàn đồng ý. Ngoài ra có cột mã phiếu <code>ma_phieu</code> và 5 biến nhân khẩu học: <code>gioi_tinh</code>, <code>nhom_tuoi</code>, <code>kinh_nghiem</code>, <code>quy_mo_dn</code>, <code>nganh</code>. File gốc có 320 quan sát.</p>
<div class="flow"><span>Lãnh đạo số (DL)</span><span>Chia sẻ tri thức (KS)</span><span>Hiệu quả đổi mới (IP)</span></div>
<p>Ngoài đường vòng qua Chia sẻ tri thức ở sơ đồ trên, mô hình còn một đường thẳng từ Lãnh đạo số tới Hiệu quả đổi mới. Phần 7 sẽ tách hai đường này ra.</p>
<div class="files">
  <a class="file" href="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/khao-sat-doi-moi-dnnvv.csv" download>Dữ liệu khảo sát (.csv)</a>
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/bang-mo-ta-du-lieu.md" target="_blank" rel="noopener">Bảng mô tả dữ liệu (.md)</a>
</div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Đây là dữ liệu giả lập để luyện tập. Khi làm đề tài thật: không bịa số liệu, không bịa nguồn, và khai báo việc dùng AI theo quy định của trường hoặc tạp chí.</p></div>

<h3 id="b3-5-2">5.2. Thao tác: nạp dữ liệu và phân loại biến</h3>
<ol class="steps">
  <li><b>Chép file dữ liệu vào dự án.</b> Tải <code>khao-sat-doi-moi-dnnvv.csv</code> ở trên, chép vào thư mục <code>du-lieu/</code> của dự án.</li>
  <li><b>Mở phiên Claude Code mới trong thư mục dự án.</b> Phiên mới nạp đủ quy tắc global vừa lập. Từ bước này đến hết Phần 9, làm liền trong phiên này.</li>
  <li><b>Cho Claude đọc file và phân loại biến.</b>
<div class="prompt" data-nguon="lop" data-label="Đọc file CSV và phân loại biến" data-file="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/khao-sat-doi-moi-dnnvv.csv"><pre>Hãy đọc file khao-sat-doi-moi-dnnvv.csv:
1. In ra 5 dòng đầu tiên của dữ liệu.
2. Cho biết tổng số dòng (quan sát) và tổng số cột.
3. Liệt kê tên tất cả các cột và phân loại rạch ròi: Đâu là biến định danh/nhân khẩu học, đâu là các item thang đo Likert (thuộc khái niệm nào).
Trình bày câu trả lời bằng bảng rõ ràng, tiếng Việt chuẩn mực.</pre></div></li>
</ol>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>320 dòng, 18 cột: 1 cột mã phiếu, 5 biến nhân khẩu học, 12 item Likert chia đều cho DL, KS và IP.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Bộ skill cài ở Buổi 1 có skill <code>data-analysis</code> với quy trình kiểm tra dữ liệu, thống kê mô tả, kiểm tra thang đo, kiểm định giả thuyết. Claude thường tự dùng; muốn chắc, thêm câu "dùng skill data-analysis" vào đầu prompt.</p></div>

<h3 id="b3-5-3">5.3. Làm sạch dữ liệu: nhặt sạn trước khi nấu</h3>
<p>Không bộ dữ liệu thật nào sạch ngay từ đầu. Ba loại lỗi hay gặp:</p>
<ul>
  <li><b>Ô trống (missing)</b>: người trả lời bỏ qua câu hỏi.</li>
  <li><b>Giá trị ngoài thang</b>: thang chỉ từ 1 đến 5 mà xuất hiện 0, 7, 9, thường do gõ nhầm khi nhập liệu.</li>
  <li><b>Nhãn không nhất quán, dòng trùng</b>: cùng một giới tính lúc ghi "Nam" lúc ghi "nam"; một phiếu bị nhập hai lần.</li>
</ul>
<p>Cách xử lý đơn giản và minh bạch nhất là <b>loại theo dòng (listwise deletion)</b>: phiếu nào có bất kỳ ô trống hay giá trị ngoài thang thì loại cả phiếu. Người khác làm lại theo đúng mô tả của bạn sẽ ra đúng con số đó, tức là tái lập được.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Làm sạch dữ liệu giống nhặt sạn trước khi nấu cơm. Bỏ qua bước này thì món ăn trông vẫn đẹp, nhưng ai ăn phải hạt sạn sẽ mất niềm tin vào cả nồi. Và người nấu cẩn thận luôn ghi lại đã nhặt ra bao nhiêu hạt, vì lý do gì.</p></div>

<h3 id="b3-5-4">5.4. Thao tác: tìm lỗi và làm sạch theo listwise</h3>
<div class="prompt" data-nguon="lop" data-label="Tìm lỗi và làm sạch listwise" data-file="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/khao-sat-doi-moi-dnnvv.csv"><pre>Trên file dữ liệu khao-sat-doi-moi-dnnvv.csv, hãy thực hiện quy trình kiểm tra chất lượng dữ liệu:
1. Đếm số ô trống (missing) trên từng cột và cho biết mã phiếu vi phạm.
2. Quét các giá trị ngoài khoảng thang đo Likert [1, 5] ở tất cả 12 item, chỉ rõ mã phiếu (ID), tên cột và giá trị sai lệch.
3. Kiểm tra các nhãn không nhất quán ở biến định danh hoặc dòng trùng lặp hoàn toàn.
4. Đề xuất quy trình làm sạch theo phương pháp listwise deletion: Nêu rõ tổng số quan sát bị loại theo từng lý do, và xác định chính xác số quan sát sạch còn lại để đưa vào phân tích.
Trình bày bằng các bảng đối soát chi tiết.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>14 ô trống nằm rải rác ở 14 phiếu khác nhau. 4 giá trị ngoài thang: <code>R045</code> có <code>DL3</code> = 0, <code>R110</code> có <code>KS1</code> = 0, <code>R077</code> có <code>IP2</code> = 7, <code>R203</code> có <code>IP4</code> = 9. Không có nhãn lệch hay dòng trùng. Loại 18 phiếu, còn <b>302 quan sát sạch</b>.</p></div>

<h3 id="b3-5-5">5.5. Thao tác: lưu bộ dữ liệu sạch kèm từ điển biến</h3>
<p>Kết quả làm sạch mới nằm trong hội thoại. Bước này lưu nó thành file để dùng lại và để người khác kiểm tra được. <b>Từ điển biến</b> (codebook) là bảng giải thích từng cột: tên, ý nghĩa, giá trị hợp lệ, thuộc khái niệm nào. Hội đồng hay người phản biện đọc từ điển biến là hiểu dữ liệu của bạn mà không cần hỏi lại.</p>
<div class="prompt" data-nguon="them" data-label="Lưu dữ liệu sạch và từ điển biến"><pre>Từ kết quả làm sạch ở trên, hãy lưu bộ dữ liệu sạch (302 quan sát) thành một file CSV mới trong thư mục du-lieu/, đặt tên theo quy tắc đánh số thứ tự. Giữ nguyên file gốc khao-sat-doi-moi-dnnvv.csv, không sửa, không xóa.
Sau đó tạo file từ điển biến (codebook) dạng markdown trong cùng thư mục, gồm:
1. Bảng mô tả từng cột: tên cột, ý nghĩa, loại biến (định danh, nhân khẩu học, item Likert), các giá trị hợp lệ, thuộc khái niệm nào.
2. Ghi chú quy trình làm sạch: số phiếu bị loại theo từng lý do, mã các phiếu bị loại, số quan sát còn lại.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Thư mục <code>du-lieu/</code> có: file gốc còn nguyên, file CSV sạch 302 dòng và file từ điển biến <code>.md</code>, hai file mới đều mang số thứ tự. Đối chiếu từ điển biến với bảng mô tả dữ liệu mẫu ở mục 5.1.</p></div>
`
    },
    {
      id: "b3-phan-6",
      badge: "Phần 6",
      title: "Thống kê mô tả và độ tin cậy thang đo",
      html: `
<h3 id="b3-6-1">6.1. Thống kê mô tả: chân dung của mẫu</h3>
<p>Trước khi kiểm định giả thuyết, người đọc cần biết hai điều: <b>mẫu gồm những ai</b> và <b>họ đánh giá các khái niệm ở mức nào</b>.</p>
<ul>
  <li><b>Biến nhân khẩu học</b> (giới tính, tuổi, kinh nghiệm, quy mô, ngành): báo cáo tần số N và tỷ lệ phần trăm.</li>
  <li><b>Item Likert và thang đo</b>: báo cáo trung bình (Mean) cho biết mức đồng ý chung, độ lệch chuẩn (SD) cho biết ý kiến phân tán nhiều hay ít.</li>
  <li><b>Điểm đại diện của mỗi thang đo</b>: trung bình cộng 4 item của khái niệm đó. Ví dụ DL = trung bình của DL1, DL2, DL3, DL4.</li>
</ul>

<h3 id="b3-6-2">6.2. Thao tác: bảng nhân khẩu học và Mean/SD</h3>
<div class="prompt" data-nguon="lop" data-label="Bảng nhân khẩu học và Mean/SD"><pre>Dựa trên bộ dữ liệu đã làm sạch (302 quan sát sạch):
1. Lập bảng thống kê mô tả đặc điểm mẫu nghiên cứu (nhân khẩu học): Giới tính, Nhóm tuổi, Kinh nghiệm công tác, Quy mô doanh nghiệp, Ngành nghề. Mỗi biến nêu rõ Số lượng (Tần số N) và Tỷ lệ phần trăm (%).
2. Tính giá trị Trung bình (Mean) và Độ lệch chuẩn (Standard Deviation - SD) cho từng item từ DL1 đến IP4, đồng thời tính điểm trung bình đại diện cho 3 thang đo tổng hợp (DL, KS, IP).
Trình bày chuẩn bảng APA 7, phông Times New Roman, các số thập phân lấy 2 chữ số sau dấu phẩy.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Mỗi biến nhân khẩu học cộng đủ 302 người, tỷ lệ cộng tròn 100% (ví dụ giới tính: Nam 146, Nữ 156). Mean của 12 item nằm trong khoảng 3.35 đến 3.45, SD từng item khoảng 0.93 đến 1.00. Điểm trung bình thang đo: DL ≈ 3.39, KS ≈ 3.39, IP ≈ 3.43.</p></div>

<h3 id="b3-6-3">6.3. Cronbach's Alpha: các câu hỏi có cùng đo một điều không</h3>
<p>Khái niệm trừu tượng như "Lãnh đạo số" không đo được bằng một câu hỏi, nên phải dùng một nhóm câu hỏi (item). <b>Cronbach's Alpha</b> đo mức <b>nhất quán nội tại</b> của nhóm câu hỏi đó: các item có cùng "nói một chuyện" hay không.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Bốn giám khảo cùng chấm một thí sinh. Nếu cả bốn cùng cho điểm cao với thí sinh giỏi và cùng cho điểm thấp với thí sinh yếu, bộ giám khảo đáng tin. Nếu một giám khảo chấm ngược hẳn ba người kia, người đó là "kẻ lạc lõng", cần xem lại.</p></div>
<div class="table-wrap"><table>
  <thead><tr><th>Chỉ số</th><th>Ngưỡng thường dùng</th><th>Đọc thế nào</th></tr></thead>
  <tbody>
    <tr><td>Cronbach's Alpha của thang đo</td><td>≥ 0.70</td><td>Thang đo đủ tin cậy để dùng trong nghiên cứu chính thức (Nunnally &amp; Bernstein, 1994)</td></tr>
    <tr><td>Tương quan biến - tổng hiệu chỉnh (Corrected Item-Total Correlation)</td><td>≥ 0.30</td><td>Item đó đi cùng hướng với các item còn lại</td></tr>
    <tr><td>Alpha nếu loại item (Alpha if Item Deleted)</td><td>Không cao hơn rõ rệt so với Alpha chung</td><td>Nếu bỏ một item mà Alpha tăng vọt, item đó cần xem xét loại</td></tr>
  </tbody>
</table></div>

<h3 id="b3-6-4">6.4. Thao tác: tính Alpha và viết đoạn diễn giải</h3>
<ol class="steps">
  <li><b>Tính Cronbach's Alpha cho 3 thang đo.</b>
<div class="prompt" data-nguon="lop" data-label="Tính Cronbach's Alpha 3 thang đo"><pre>Trên bộ dữ liệu 302 quan sát đã làm sạch, hãy tính toán kiểm định độ tin cậy thang đo Cronbach's Alpha cho 3 khái niệm:
1. Thang đo Lãnh đạo số (DL): Gồm DL1, DL2, DL3, DL4.
2. Thang đo Chia sẻ tri thức (KS): Gồm KS1, KS2, KS3, KS4.
3. Thang đo Hiệu quả đổi mới (IP): Gồm IP1, IP2, IP3, IP4.

Với mỗi thang đo, hãy báo cáo:
- Hệ số Cronbach's Alpha tổng thể.
- Bảng chi tiết từng item: Trung bình thang nếu loại item, Phương sai thang nếu loại item, Tương quan biến - tổng hiệu chỉnh (Corrected Item-Total Correlation), và Cronbach's Alpha nếu loại item (Alpha if item deleted).
- Đưa ra nhận xét đánh giá độ tin cậy theo ngưỡng chuẩn học thuật (ngưỡng 0.70 và tương quan biến tổng 0.30).</pre></div></li>
  <li><b>Nhờ Claude viết đoạn diễn giải để đưa vào luận án.</b>
<div class="prompt" data-nguon="lop" data-label="Diễn giải kết quả Alpha cho hội đồng"><pre>Dựa trên kết quả Cronbach's Alpha ở trên, hãy viết một đoạn văn giải thích học thuật ngắn gọn (khoảng 150-200 từ) để đưa vào Luận án hoặc thuyết trình trước Hội đồng:
- Khẳng định tính nhất quán nội tại của cả 3 thang đo.
- Giải thích vì sao không cần loại bỏ bất kỳ item nào.
- Kết luận về tính sẵn sàng của dữ liệu để tiến hành phân tích hồi quy và kiểm định giả thuyết tiếp theo.
Văn phong khách quan, chuẩn mực học thuật.</pre></div></li>
</ol>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Alpha: DL ≈ 0.815, KS ≈ 0.805, IP ≈ 0.835, cả ba đều đạt ngưỡng 0.70. Mọi item có tương quan biến - tổng từ khoảng 0.59 trở lên. Bỏ bất kỳ item nào cũng làm Alpha giảm, nên giữ đủ 12 item.</p></div>
`
    },
    {
      id: "b3-phan-7",
      badge: "Phần 7",
      title: "Hồi quy, kiểm định trung gian và diễn giải thận trọng",
      html: `
<h3 id="b3-7-1">7.1. Đường thẳng và đường vòng qua trung gian</h3>
<p>Nghiên cứu không chỉ hỏi "hai yếu tố có đi cùng nhau không" mà còn hỏi "chúng liên hệ với nhau qua con đường nào". Mô hình mẫu có hai con đường từ Lãnh đạo số (DL) tới Hiệu quả đổi mới (IP):</p>
<div class="table-wrap"><table>
  <thead><tr><th>Ký hiệu</th><th>Đường</th><th>Ý nghĩa</th></tr></thead>
  <tbody>
    <tr><td>c</td><td>DL -&gt; IP (chưa có KS)</td><td>Tổng tác động</td></tr>
    <tr><td>a</td><td>DL -&gt; KS</td><td>Lãnh đạo số liên hệ với Chia sẻ tri thức</td></tr>
    <tr><td>b</td><td>KS -&gt; IP (đã kiểm soát DL)</td><td>Chia sẻ tri thức liên hệ với Hiệu quả đổi mới</td></tr>
    <tr><td>c'</td><td>DL -&gt; IP (khi có mặt KS)</td><td>Tác động trực tiếp, phần không đi qua KS</td></tr>
    <tr><td>a × b</td><td>DL -&gt; KS -&gt; IP</td><td>Tác động gián tiếp qua trung gian</td></tr>
  </tbody>
</table></div>
<p>Với hồi quy tuyến tính trên cùng một mẫu: <b>c = c' + a × b</b>. Tổng tác động tách đúng thành phần đi thẳng và phần đi vòng.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Từ nhà tới cơ quan có đường thẳng và đường vòng qua chợ. Đếm tổng số người đi từ nhà tới cơ quan (c), rồi tách ra bao nhiêu người đi thẳng (c') và bao nhiêu người ghé qua chợ (a × b). Kiểm định trung gian là hỏi: đường vòng qua chợ có thật sự có người đi, hay chỉ là con số ngẫu nhiên?</p></div>

<h3 id="b3-7-2">7.2. Bootstrap: kiểm định trung gian theo cách hiện đại</h3>
<p>Cách cũ (kiểm định Sobel) đòi hỏi giả định phân phối khắt khe. Hiện nay giới nghiên cứu ưu tiên <b>Bootstrap</b> (Preacher &amp; Hayes): rút ngẫu nhiên có hoàn lại từ chính 302 phiếu để tạo hàng nghìn mẫu giả (thường 1.000 đến 5.000 lần), mỗi lần tính lại a × b, rồi xem 95% kết quả nằm trong khoảng nào. Khoảng đó gọi là <b>khoảng tin cậy Bootstrap 95%</b>.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Kết quả</th><th>Kết luận</th></tr></thead>
  <tbody>
    <tr><td>Khoảng tin cậy 95% của a × b chứa số 0</td><td>Chưa đủ bằng chứng về vai trò trung gian</td></tr>
    <tr><td>Khoảng tin cậy không chứa 0, c' vẫn có ý nghĩa thống kê</td><td>Trung gian <b>một phần</b> (partial mediation)</td></tr>
    <tr><td>Khoảng tin cậy không chứa 0, c' không còn ý nghĩa (p &gt; 0.05)</td><td>Trung gian <b>toàn phần</b> (full mediation)</td></tr>
  </tbody>
</table></div>

<h3 id="b3-7-3">7.3. Thao tác: hồi quy đơn DL -&gt; IP</h3>
<div class="prompt" data-nguon="lop" data-label="Hồi quy tuyến tính đơn DL -&gt; IP"><pre>1. Tính biến đại diện (Composite variable) cho mỗi khái niệm bằng giá trị trung bình cộng của 4 item tương ứng:
   - DL = Mean(DL1, DL2, DL3, DL4)
   - KS = Mean(KS1, KS2, KS3, KS4)
   - IP = Mean(IP1, IP2, IP3, IP4)
2. Chạy mô hình hồi quy tuyến tính đơn kiểm định tác động tổng thể: Biến phụ thuộc IP theo Biến độc lập DL.
3. Báo cáo bảng kết quả gồm: Hệ số hồi quy chưa chuẩn hóa (B), Sai số chuẩn (SE), Hệ số Beta chuẩn hóa, Giá trị thống kê t, Mức ý nghĩa p-value, Hệ số xác định R² và R² hiệu chỉnh, Thống kê kiểm định F.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>B ≈ 0.52 (SE ≈ 0.05), Beta chuẩn hóa ≈ 0.50, t ≈ 9.9, p &lt; 0.001, R² ≈ 0.25. Nghĩa là trong mẫu này, Lãnh đạo số giải thích được khoảng 25% sự khác biệt về Hiệu quả đổi mới giữa các người trả lời.</p></div>

<h3 id="b3-7-4">7.4. Thao tác: kiểm định trung gian Bootstrap 95%</h3>
<div class="prompt" data-nguon="lop" data-label="Kiểm định trung gian Bootstrap 95%"><pre>Thực hiện quy trình kiểm định vai trò trung gian của Chia sẻ tri thức (KS) trong mối quan hệ giữa Lãnh đạo số (DL) và Hiệu quả đổi mới (IP) theo phương pháp Bootstrap 95% (Preacher &amp; Hayes):
1. Phương trình đường a: Hồi quy KS theo DL.
2. Phương trình đường b và c': Hồi quy IP đồng thời theo cả DL và KS.
3. So sánh Tổng tác động c với Tác động trực tiếp c'.
4. Ước lượng Tác động gián tiếp (Indirect Effect = a * b) kèm Khoảng tin cậy Bootstrap 95% (Lower Bound - Upper Bound).
5. Kết luận rõ ràng: Vai trò trung gian có ý nghĩa thống kê hay không? Đây là trung gian một phần (partial) hay toàn phần (full)?
Lập bảng tổng hợp mô hình trung gian chuẩn APA.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Đường a ≈ 0.47, đường b ≈ 0.32, tác động trực tiếp c' ≈ 0.37 (đều p &lt; 0.001). Tác động gián tiếp a × b ≈ 0.15, khoảng tin cậy Bootstrap 95% khoảng [0.09; 0.21], không chứa 0. Vì c' vẫn có ý nghĩa, Chia sẻ tri thức là <b>trung gian một phần</b>. Kiểm tra nhanh: 0.37 + 0.15 ≈ 0.52 = c.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Bootstrap lấy mẫu ngẫu nhiên, nên hai lần chạy có thể lệch nhau ở chữ số thập phân thứ ba của khoảng tin cậy. Đó là bình thường. Muốn chạy lại ra đúng số cũ, nhờ Claude cố định "seed" ngẫu nhiên và ghi seed vào báo cáo.</p></div>

<h3 id="b3-7-5">7.5. Diễn giải thận trọng (hedging)</h3>
<p>Đây là chỗ hội đồng hay bắt lỗi nhất. Bộ dữ liệu này là <b>dữ liệu cắt ngang</b>: chụp ý kiến tại một thời điểm. Dữ liệu cắt ngang cho thấy <b>mối liên hệ</b>, chưa đủ để kết luận <b>nhân quả</b>, vì không biết yếu tố nào xảy ra trước. Kỹ thuật viết thận trọng, chọn từ đúng mức bằng chứng, gọi là <b>hedging</b>.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Tránh viết (nói quá)</th><th>Nên viết (thận trọng)</th></tr></thead>
  <tbody>
    <tr><td>Lãnh đạo số gây ra / tạo ra đổi mới</td><td>Lãnh đạo số có liên hệ thuận với hiệu quả đổi mới</td></tr>
    <tr><td>Nghiên cứu đã chứng minh...</td><td>Kết quả cho thấy... / Dữ liệu ủng hộ giả thuyết...</td></tr>
    <tr><td>Khẳng định chắc chắn rằng...</td><td>Phản ánh mối liên hệ có ý nghĩa thống kê trong mẫu này</td></tr>
    <tr><td>Lãnh đạo số làm tăng hiệu quả đổi mới</td><td>Nhóm có điểm lãnh đạo số cao hơn có xu hướng báo cáo hiệu quả đổi mới cao hơn</td></tr>
  </tbody>
</table></div>
<div class="prompt" data-nguon="lop" data-label="Viết thảo luận kết quả có hedging"><pre>Dựa trên kết quả hồi quy và kiểm định trung gian ở trên, hãy viết một đoạn thảo luận kết quả nghiên cứu (khoảng 300 từ) áp dụng kỹ thuật Hedging chuẩn học thuật:
- Nêu rõ mối liên hệ thuận giữa DL, KS và IP.
- Giải thích ý nghĩa của vai trò trung gian một phần của KS trong bối cảnh DNNVV.
- Nhắc lại rõ ràng tính chất của dữ liệu cắt ngang, từ chối khẳng định quan hệ nhân quả tuyệt đối, và diễn đạt bằng các thuật ngữ cẩn trọng: "cho thấy", "có mối liên hệ thuận", "ủng hộ giả thuyết".</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Đoạn văn dùng các cụm "có liên hệ thuận", "cho thấy", "ủng hộ giả thuyết"; có câu nói rõ dữ liệu cắt ngang chưa cho phép kết luận nhân quả; không có chữ "chứng minh", "gây ra".</p></div>
`
    },
    {
      id: "b3-phan-8",
      badge: "Phần 8",
      title: "Báo cáo phân tích 8 phần và liêm chính học thuật",
      html: `
<h3 id="b3-8-1">8.1. Cấu trúc 8 phần của báo cáo định lượng</h3>
<p>Một báo cáo kết quả phân tích nộp cho thầy hướng dẫn hoặc hội đồng nên đủ 8 phần:</p>
<ol>
  <li>Giới thiệu mẫu và nguồn dữ liệu</li>
  <li>Quy trình làm sạch dữ liệu, minh bạch số quan sát</li>
  <li>Thống kê mô tả nhân khẩu học và biến nghiên cứu</li>
  <li>Đánh giá độ tin cậy thang đo (Cronbach's Alpha)</li>
  <li>Kiểm định hồi quy và vai trò trung gian</li>
  <li>Thảo luận kết quả và hàm ý quản trị</li>
  <li>Hạn chế nghiên cứu và hướng nghiên cứu tiếp theo</li>
  <li>Tuyên bố liêm chính và khai báo sử dụng AI</li>
</ol>
<div class="files">
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/mau-tai-lieu/MAU_BAO_CAO_PHAN_TICH_DU_LIEU.md" target="_blank" rel="noopener">Mẫu báo cáo phân tích (.md)</a>
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/mau-tai-lieu/san-pham-mau/bao-cao-phan-tich-du-lieu.md" target="_blank" rel="noopener">Báo cáo mẫu đã hoàn chỉnh (.md)</a>
</div>

<h3 id="b3-8-2">8.2. Thao tác: lập báo cáo, viết phần hạn chế, rà câu chữ</h3>
<p>Các prompt dưới dùng tên file <code>03_bao-cao-phan-tich-du-lieu.md</code>. Theo quy tắc đánh số, số đầu tên file của bạn có thể khác tùy thư mục đang có bao nhiêu file. Nếu Claude đặt tên khác, sửa tên file trong các prompt sau cho khớp.</p>
<ol class="steps">
  <li><b>Đổ toàn bộ kết quả vào báo cáo 8 phần.</b>
<div class="prompt" data-nguon="lop" data-label="Lập báo cáo phân tích 8 phần"><pre>Dựa trên toàn bộ kết quả đã phân tích ở các bước trước (Làm sạch 302 mẫu, Nhân khẩu học, Mean/SD, Cronbach's Alpha, Hồi quy, Bootstrap trung gian):
Hãy tổng hợp và lập một Báo cáo Kết quả Phân tích Dữ liệu hoàn chỉnh theo đúng cấu trúc 8 phần học thuật chuẩn mực.
Yêu cầu:
- Tên file lưu tại thư mục hiện tại theo đúng Super Rule đánh số thứ tự tuần tự: 03_bao-cao-phan-tich-du-lieu.md.
- Toàn bộ các bảng số liệu phải được điền số thật, chính xác 100% từ kết quả đã chạy.
- Văn phong học thuật, khách quan, áp dụng triệt để kỹ thuật Hedging.</pre></div></li>
  <li><b>Viết lại phần Hạn chế cho trung thực và thuyết phục.</b> Báo cáo không có phần hạn chế là báo cáo thiếu trung thực. Hội đồng đánh giá cao tác giả tự chỉ ra điểm yếu trong thiết kế của mình.
<div class="prompt" data-nguon="lop" data-label="Viết phần hạn chế nghiên cứu"><pre>Hãy viết lại Phần 7 (Hạn chế của nghiên cứu) trong báo cáo 03_bao-cao-phan-tich-du-lieu.md một cách sâu sắc và trung thực, tập trung vào 3 hạn chế kinh điển:
1. Thiết kế dữ liệu cắt ngang (Cross-sectional design): Chỉ phản ánh tại một thời điểm, chưa theo dõi được sự thay đổi theo thời gian (Longitudinal).
2. Phương pháp chọn mẫu thuận tiện (Convenience sampling): Hạn chế khả năng khái quát hóa toàn bộ nền kinh tế.
3. Sai lệch do tự báo cáo (Self-report bias &amp; Common Method Bias): Người trả lời tự chấm điểm có thể có xu hướng đánh giá tích cực hơn thực tế.
Với mỗi hạn chế, nêu rõ tác động của nó tới phạm vi áp dụng kết quả và đề xuất giải pháp cho các nghiên cứu tiếp theo.</pre></div></li>
  <li><b>Rà các câu nói quá.</b> Quy trình <code>kiem-tra-hedging</code> trong skill <code>academic-writing</code> làm đúng việc này.
<div class="prompt" data-nguon="lop" data-label="Rà câu chữ nói quá trong báo cáo"><pre>Hãy rà soát toàn bộ văn bản trong file 03_bao-cao-phan-tich-du-lieu.md và chỉ ra tất cả những câu có dấu hiệu phóng đại (Overclaiming / Hyping), ví dụ dùng các từ: "chứng minh", "khẳng định chắc chắn", "gây ra", "tạo nên".
Sau đó, hãy đề xuất câu viết lại thay thế áp dụng phong cách Hedging thận trọng của giới nghiên cứu quốc tế.</pre></div></li>
</ol>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>File báo cáo <code>.md</code> đủ 8 phần, các bảng điền số thật trùng với kết quả đã chạy ở Phần 5-7. Phần 7 nêu 3 hạn chế kèm hướng khắc phục. Không còn câu khẳng định nhân quả.</p></div>

<h3 id="b3-8-3">8.3. Làm mượt văn: ranh giới đúng và sai</h3>
<p>Dùng AI hỗ trợ viết là được phép ở nhiều nơi, miễn giữ đúng <b>liêm chính học thuật</b>:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Tiêu chí</th><th>Dùng đúng</th><th>Dùng sai</th></tr></thead>
  <tbody>
    <tr><td>Mục đích</td><td>Làm rõ tiếng nói của chính bạn: sửa ngữ pháp, câu văn mạch lạc, đúng giọng học thuật</td><td>Biến văn AI thành văn của mình để đối phó hoặc qua mặt thầy cô</td></tr>
    <tr><td>Ý tưởng</td><td>Ý tưởng, lập luận, thiết kế nghiên cứu là của bạn</td><td>Để AI nghĩ hộ, lập luận hộ mà bản thân không hiểu</td></tr>
    <tr><td>Số liệu</td><td>Giữ nguyên 100% con số từ kết quả phân tích</td><td>Để AI sinh ra số liệu "đẹp" không có khảo sát thật</td></tr>
    <tr><td>Minh bạch</td><td>Khai báo công khai việc dùng AI</td><td>Giấu việc dùng AI, tìm cách qua mặt công cụ phát hiện</td></tr>
  </tbody>
</table></div>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>AI làm mượt văn giống một biên tập viên: sửa câu cho gọn, cho đúng giọng, nhưng không được đổi ý của tác giả và không được sửa số liệu. Tác giả vẫn là người ký tên và chịu trách nhiệm.</p></div>

<h3 id="b3-8-4">8.4. Thao tác: làm mượt văn và khai báo dùng AI</h3>
<ol class="steps">
  <li><b>Tự viết đoạn thảo luận trước, rồi nhờ Claude làm mượt.</b> Dán đoạn bạn viết vào chỗ trong ngoặc. Quy trình <code>chinh-van-phong</code> trong skill <code>academic-writing</code> hỗ trợ việc này. Làm xong, so lại từng con số với bản gốc.
<div class="prompt" data-nguon="lop" data-label="Làm mượt văn giữ nguyên số liệu"><pre>Dưới đây là đoạn thảo luận kết quả nghiên cứu do chính tôi soạn thảo. Hãy giúp tôi chỉnh sửa văn phong học thuật để câu văn mạch lạc, chặt chẽ, trang trọng hơn theo chuẩn bài báo Scopus/Luận án:
NGUYÊN TẮC BẮT BUỘC:
- Giữ nguyên 100% toàn bộ các số liệu thống kê (Beta = 0.50, p &lt; 0.001, Bootstrap indirect = 0.15).
- Không được tự ý đưa thêm các luận điểm hoặc giả định mới nằm ngoài văn bản gốc của tôi.
- Tôi sẽ khai báo minh bạch việc sử dụng AI hỗ trợ ngôn ngữ ở cuối tài liệu.

Đoạn văn gốc của tôi:
[Dán đoạn văn bạn tự viết hoặc đoạn thảo luận kết quả vào đây]</pre></div></li>
  <li><b>Thêm tuyên bố khai báo sử dụng AI.</b> Nhiều nhà xuất bản lớn đã có quy định về việc khai báo AI. Một khai báo tốt nêu rõ công cụ nào, dùng làm việc gì, và tác giả chịu trách nhiệm toàn bộ nội dung.
<div class="prompt" data-nguon="lop" data-label="Thêm tuyên bố khai báo dùng AI"><pre>Hãy viết một Tuyên bố Khai báo Sử dụng Trí tuệ Nhân tạo (AI Disclosure Statement) chuẩn mực song ngữ (Việt - Anh) và bổ sung vào Mục 8 của file 03_bao-cao-phan-tich-du-lieu.md với nội dung:
- Tác giả đã sử dụng mô hình Claude để hỗ trợ: (1) Làm sạch và cấu trúc dữ liệu khảo sát, (2) Chạy các lệnh kiểm định thống kê và lập bảng biểu, (3) Rà soát ngữ pháp và tối ưu hóa văn phong học thuật.
- Tác giả khẳng định toàn bộ số liệu khảo sát là trung thực, đã tự mình rà soát, đối soát toàn bộ kết quả phân tích và chịu trách nhiệm cao nhất về tính chính xác và nội dung của nghiên cứu này.</pre></div></li>
</ol>
<div class="files">
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/mau-tai-lieu/MAU_KHAI_BAO_AI.md" target="_blank" rel="noopener">Mẫu khai báo sử dụng AI (.md)</a>
</div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Quy định khai báo AI khác nhau giữa các trường, hội đồng và tạp chí: vị trí đặt, mẫu câu, mức chi tiết. Trước khi nộp thật, đọc quy định của đúng nơi bạn nộp và chỉnh tuyên bố cho khớp.</p></div>
`
    },
    {
      id: "b3-phan-9",
      badge: "Phần 9",
      title: "Xuất Word, HTML và tự chấm kết quả",
      html: `
<h3 id="b3-9-1">9.1. Thao tác: xuất báo cáo sang Word</h3>
<p>Báo cáo Markdown tiện để Claude đọc và sửa. Khi nộp cho thầy hướng dẫn hay hội đồng, bạn cần bản Word đúng thể thức.</p>
<div class="prompt" data-nguon="lop" data-label="Xuất báo cáo sang Word"><pre>Hãy chuyển đổi file báo cáo 03_bao-cao-phan-tich-du-lieu.md thành một file Word (.docx) lưu tại thư mục hiện tại với tên đúng chuẩn Super Rule (ví dụ: 04_bao-cao-ket-qua-phan-tich.docx):
- BẮT BUỘC 100% sử dụng phông chữ Times New Roman.
- Cỡ chữ 13, giãn dòng 1.3 - 1.5 lines, lề trang chuẩn A4 (Trên 2cm, Dưới 2cm, Trái 3cm, Phải 2cm).
- Các bảng biểu có viền rõ ràng, tiêu đề bảng in đậm phía trên, ghi chú nguồn phía dưới.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>File <code>.docx</code> mang số thứ tự, mở bằng Word thấy phông Times New Roman, lề A4 đúng yêu cầu, bảng có viền và tiêu đề. Kiểm tra lại vài con số trong bảng so với file <code>.md</code>.</p></div>

<h3 id="b3-9-2">9.2. Thao tác: bản HTML có biểu đồ</h3>
<p>Bản HTML mở bằng trình duyệt, có biểu đồ, hợp để trình chiếu khi báo cáo tiến độ hoặc gửi nhanh cho người hướng dẫn xem. Xem trước sản phẩm mẫu bên dưới để biết kết quả trông thế nào.</p>
<div class="prompt" data-nguon="them" data-label="Xuất báo cáo HTML có biểu đồ"><pre>Từ file báo cáo 03_bao-cao-phan-tich-du-lieu.md, hãy tạo thêm một bản báo cáo HTML mở được bằng trình duyệt, lưu tại thư mục hiện tại, đặt tên theo quy tắc đánh số thứ tự:
- Giữ nguyên 100% số liệu và bảng trong báo cáo gốc, không thêm con số nào mới.
- Vẽ biểu đồ minh họa: cơ cấu mẫu theo giới tính, quy mô doanh nghiệp và ngành; điểm trung bình 3 thang đo DL, KS, IP; sơ đồ mô hình trung gian có ghi hệ số a, b, c, c' và tác động gián tiếp.
- Phông Times New Roman, bảng có viền rõ ràng, in ra khổ A4 không bị vỡ bảng.</pre></div>
<div class="files">
  <a class="file" href="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/mau-tai-lieu/san-pham-mau/dashboard-khao-sat.html" target="_blank" rel="noopener">Dashboard khảo sát mẫu (.html)</a>
  <a class="file" href="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/mau-tai-lieu/san-pham-mau/bao-cao-khao-sat-print.html" target="_blank" rel="noopener">Báo cáo mẫu bản in (.html)</a>
  <a class="file" href="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/mau-tai-lieu/san-pham-mau/bao-cao-phan-tich-du-lieu.pdf" download>Báo cáo mẫu (.pdf)</a>
</div>

<h3 id="b3-9-3">9.3. Bộ số kiểm định để tự chấm</h3>
<p>Dùng bảng này soi lại kết quả Claude đưa ra. Con số lệch nhiều so với bảng là dấu hiệu phải hỏi lại Claude đã làm bước nào khác đi, chứ không chép vào báo cáo.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Chỉ số</th><th>Giá trị tham chiếu</th><th>Ý nghĩa</th></tr></thead>
  <tbody>
    <tr><td>Mẫu ban đầu</td><td>320 quan sát</td><td>File gốc</td></tr>
    <tr><td>Phiếu bị loại</td><td>18 phiếu (14 có ô trống, 4 có giá trị ngoài thang 1-5)</td><td>Ngoài thang: R045, R110, R077, R203</td></tr>
    <tr><td>Mẫu sạch để phân tích</td><td>302 quan sát</td><td>Loại theo dòng (listwise)</td></tr>
    <tr><td>Điểm trung bình DL / KS / IP</td><td>≈ 3.39 / 3.39 / 3.43</td><td>Mức đồng ý trên trung bình nhẹ</td></tr>
    <tr><td>Cronbach's Alpha DL</td><td>≈ 0.815 (4 item)</td><td>Đạt (≥ 0.70)</td></tr>
    <tr><td>Cronbach's Alpha KS</td><td>≈ 0.805 (4 item)</td><td>Đạt (≥ 0.70)</td></tr>
    <tr><td>Cronbach's Alpha IP</td><td>≈ 0.835 (4 item)</td><td>Đạt (≥ 0.70)</td></tr>
    <tr><td>Hồi quy DL -&gt; IP (c)</td><td>B ≈ 0.52; Beta ≈ 0.50; R² ≈ 0.25; p &lt; 0.001</td><td>DL giải thích khoảng 25% biến thiên của IP</td></tr>
    <tr><td>Đường a (DL -&gt; KS)</td><td>B ≈ 0.47; p &lt; 0.001</td><td>Có ý nghĩa thống kê</td></tr>
    <tr><td>Đường b (KS -&gt; IP, có DL)</td><td>B ≈ 0.32; p &lt; 0.001</td><td>Có ý nghĩa thống kê</td></tr>
    <tr><td>Tác động trực tiếp c'</td><td>B ≈ 0.37; p &lt; 0.001</td><td>Vẫn có ý nghĩa, nên là trung gian một phần</td></tr>
    <tr><td>Tác động gián tiếp a × b</td><td>≈ 0.15; Bootstrap 95% khoảng [0.09; 0.21]</td><td>Không chứa 0: vai trò trung gian có ý nghĩa</td></tr>
  </tbody>
</table></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Bộ số trên được tính lại trực tiếp từ file CSV (listwise, 302 quan sát) và khớp với báo cáo mẫu. Bài giảng gốc ghi vài số lệch ở chữ số thập phân thứ hai (ví dụ R² ≈ 0.26, Beta ≈ 0.51). Chênh khoảng 0.01-0.02 do cách làm tròn vẫn coi là khớp; chênh lớn hơn thì xem lại bước làm sạch.</p></div>

<h3 id="b3-9-4">9.4. Tự phản biện trước khi gặp hội đồng</h3>
<p>Trước khi nộp, cho Claude đóng vai người phản biện khó tính để bạn chuẩn bị câu trả lời. Skill <code>critical-review</code> trong bộ skill hỗ trợ việc này.</p>
<div class="prompt" data-nguon="them" data-label="Đóng vai phản biện chất vấn nghiên cứu"><pre>Hãy đóng vai một Vị Phản biện khó tính và sắc sảo trong Hội đồng Đánh giá Luận án Tiến sĩ:
1. Đặt ra 3 câu hỏi chất vấn hóc búa nhất nhắm vào các điểm yếu phương pháp luận trong báo cáo vừa rồi (về việc dùng dữ liệu cắt ngang để kiểm định trung gian, về cỡ mẫu 302 doanh nghiệp, về nguy cơ sai lệch phương pháp chung Common Method Bias).
2. Đề xuất cho tôi câu trả lời thông minh, khiêm tốn nhưng chặt chẽ về mặt học thuật để thuyết phục Hội đồng.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>3 câu hỏi chất vấn nhắm đúng điểm yếu của thiết kế, kèm gợi ý trả lời thừa nhận hạn chế và nêu cách khắc phục. Lưu lại để dùng khi chuẩn bị bảo vệ ở Buổi 4.</p></div>
`
    },
    {
      id: "b3-mo-rong",
      badge: "Mở rộng",
      title: "Làm video giới thiệu bằng skill VideoMotion",
      html: `
<p>Phần này không bắt buộc. Trên lớp, giảng viên dùng thêm một skill bên ngoài để Claude làm video thuyết minh, ví dụ video ngắn giới thiệu đề tài hoặc giải thích một khái niệm cho sinh viên. Skill do bên thứ ba viết: như đã học ở Buổi 2, xem qua nội dung và mức độ an toàn của skill trước khi cài.</p>

<h3 id="b3-mo-rong-1">1. Cài skill làm video VideoMotion</h3>
<div class="prompt" data-nguon="lop" data-label="Cài skill làm video VideoMotion"><pre>https://github.com/andyluu98/VideoMotion
Cài skill làm video này cho tôi</pre></div>
<p>Xem các kiểu video skill làm được ở trang giới thiệu: <a href="https://andyluu98.github.io/VideoMotion/" target="_blank" rel="noopener">Giới thiệu VideoMotion</a>.</p>

<h3 id="b3-mo-rong-2">2. Làm video 2 phút về AI agent</h3>
<p>Prompt trên lớp chọn style "blueprint", có giọng nam thuyết minh, nhạc nền và hiệu ứng âm thanh. Bạn có thể đổi chủ đề sang đề tài của mình.</p>
<div class="prompt" data-nguon="lop" data-label="Làm video 2 phút về AI agent"><pre>Style blueprint tạo video nói về AI agent cho tôi, có giọng nam thuyết minh, kèm nhạc, video khoảng 2 phút, có hiệu ứng âm thanh cho hành động và chuyển cảnh</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Làm video tốn thời gian máy chạy hơn hẳn các việc khác trong buổi. Cứ để Claude làm đến khi xong. Nếu Claude xin cài thêm công cụ để dựng video, đọc kỹ đó là công cụ gì rồi mới đồng ý.</p></div>
`
    },
    {
      id: "b3-bai-tap",
      badge: "Bài tập",
      title: "Bài tập về nhà và chuẩn bị buổi sau",
      html: `
<h3 id="b3-bai-tap-1">1. Bài tập về nhà</h3>
<h4>Bài 1: Hoàn thiện CLAUDE.md global (20 phút)</h4>
<ul>
  <li>Mở file CLAUDE.md global, chỉnh phần danh tính và lĩnh vực nghiên cứu cho đúng với bạn.</li>
  <li>Kiểm tra đủ 3 quy tắc an toàn file, quy tắc MarkItDown và quy tắc tự lưu vào Notion.</li>
  <li>Nhờ Claude tạo vài file ghi chú trong một thư mục thử, xem tên file có tự đánh số <code>01_</code>, <code>02_</code>... không.</li>
</ul>
<h4>Bài 2: MarkItDown trên một bài báo chuyên ngành (30 phút)</h4>
<ul>
  <li>Chọn 1 bài báo PDF (15-30 trang) thuộc chuyên ngành của bạn, chép vào <code>du-lieu/</code>.</li>
  <li>Nhờ Claude đổi sang Markdown, rồi trích: khoảng trống nghiên cứu, khung lý thuyết và phương pháp phân tích dữ liệu của bài.</li>
</ul>
<h4>Bài 3: Phân tích trọn bộ dữ liệu và viết báo cáo (60 phút)</h4>
<ul>
  <li>Mở phiên mới, làm lại từ đầu trên <code>khao-sat-doi-moi-dnnvv.csv</code>: làm sạch, mô tả, Alpha, hồi quy, trung gian.</li>
  <li>Hoàn thiện báo cáo 8 phần có thảo luận dùng hedging, phần hạn chế và tuyên bố khai báo AI; xuất Word.</li>
  <li>Đối chiếu mọi con số với bộ số kiểm định ở mục 9.3.</li>
</ul>
<h4>Bài 4: Dùng Notion hằng ngày (10 phút mỗi ngày)</h4>
<ul>
  <li>Cuối mỗi lần làm việc với Claude, nhờ Claude tóm tắt việc đã xong, việc còn dở và lưu vào Notion.</li>
  <li>Mở Notion kiểm tra: trang có nằm đúng chỗ trong workspace, có đủ ý không.</li>
</ul>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Nếu thử với dữ liệu đề tài thật, xóa hoặc mã hóa thông tin nhận diện người trả lời (họ tên, số điện thoại, email) trước khi đưa cho Claude, và chỉ dùng trong phạm vi đã được người tham gia đồng ý.</p></div>

<h3 id="b3-bai-tap-2">2. Tự kiểm tra sau buổi</h3>
<ul>
  <li>Phân biệt được CLAUDE.md global và CLAUDE.md dự án, biết khi hai tầng mâu thuẫn thì tầng nào được ưu tiên.</li>
  <li>CLAUDE.md global có đủ 3 quy tắc: cấm xóa hàng loạt, bản cũ vào <code>_backup/</code>, đánh số file mới.</li>
  <li>Hiểu autocompact là gì và đã đặt mức autocompact.</li>
  <li>MarkItDown chạy được trên máy; Claude tự đổi file sang Markdown (hoặc HTML với file nhiều bảng, công thức) trước khi đọc.</li>
  <li>Giải thích được MCP và connector bằng lời của mình; Claude đọc và ghi được vào Notion của bạn.</li>
  <li>Làm sạch dữ liệu listwise minh bạch (320 xuống 302 quan sát), có file dữ liệu sạch và từ điển biến.</li>
  <li>Đọc được Cronbach's Alpha, tương quan biến - tổng, hệ số hồi quy và khoảng tin cậy Bootstrap.</li>
  <li>Phân biệt trung gian một phần và toàn phần; không viết câu khẳng định nhân quả với dữ liệu cắt ngang.</li>
  <li>Có báo cáo 8 phần dạng <code>.md</code>, <code>.docx</code> và <code>.html</code>, kèm tuyên bố khai báo AI.</li>
</ul>

<h3 id="b3-bai-tap-3">3. Chuẩn bị Buổi 4</h3>
<p>Buổi 4 chuyển từ một trợ lý sang một đội agent: subagent đọc song song nhiều bài báo, agent chuyên trách cho từng việc, Agent Office để theo dõi đội agent.</p>
<ul>
  <li>Giữ nguyên dự án, CLAUDE.md global và kết nối Notion đã làm ở buổi này.</li>
  <li>Chuẩn bị 3-5 bài báo PDF thuộc chuyên ngành của bạn (hoặc dùng bộ bài báo mẫu của khóa) để thử cho nhiều subagent đọc cùng lúc.</li>
  <li>Nghĩ trước 2-3 việc nghiên cứu bạn muốn giao cho một agent chuyên trách, ví dụ phân tích số liệu, viết học thuật, phản biện bản thảo.</li>
</ul>
`
    }
  ]
});

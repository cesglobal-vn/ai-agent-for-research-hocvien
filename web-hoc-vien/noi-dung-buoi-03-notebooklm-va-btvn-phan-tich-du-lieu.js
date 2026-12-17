/*
 * Nội dung Buổi 3 - Claude x NotebookLM: tổng quan tài liệu có trích dẫn, kèm bài tập về nhà phân tích dữ liệu.
 * Phần trên lớp (Phần 0-1, A-F, prompt 3.1 - 3.28) bám đúng slide 03-buoi-03-phan-tich-du-lieu-va-bao-cao/buoi-03-slide-phan-tich-du-lieu-va-bao-cao.html,
 * prompt chép nguyên văn từ slide nên số prompt trên web trùng số trên slide.
 * Phần BTVN (mục 5.1 - 9.4) là quy trình phân tích dữ liệu khảo sát, học viên tự chạy prompt BTVN 1 - BTVN 15 ở nhà.
 * Bộ số tự chấm (mục 9.3) tính lại từ file CSV, khớp sản phẩm mẫu san-pham-mau/bao-cao-phan-tich-du-lieu.md.
 */
(window.WORKBOOK_SESSIONS = window.WORKBOOK_SESSIONS || []).push({
  id: "buoi-3",
  number: 3,
  navTitle: "NotebookLM và tổng quan",
  title: "Claude x NotebookLM: tổng quan tài liệu có trích dẫn",
  lead: "Để NotebookLM giữ kho nguồn, để Claude làm việc trên đoạn trích thật, rồi lưu tiến độ lên Notion. Từ một kho hàng chục bài báo đến research gap có bằng chứng, ma trận tài liệu và bản tổng quan APA 7 xuất Word. Phần phân tích dữ liệu định lượng là bài tập về nhà.",
  deliverable: "Notebook đề tài nối với Claude, research gap và ma trận tài liệu có đoạn trích, bản tổng quan APA 7 xuất Word kèm skill, workspace Notion lưu kho tài liệu và tiến độ. Bài tập về nhà: báo cáo phân tích dữ liệu khảo sát xuất Word.",
  docs: [
    { label: "Slide Buổi 3", href: "03-buoi-03-phan-tich-du-lieu-va-bao-cao/buoi-03-slide-phan-tich-du-lieu-va-bao-cao.html" },
    { label: "Bài giảng BTVN phân tích dữ liệu", href: "https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/03-buoi-03-phan-tich-du-lieu-va-bao-cao/buoi-03-phan-tich-du-lieu-va-bao-cao.md" }
  ],
  sections: [
    {
      id: "b3-phan-0",
      badge: "Phần 0",
      title: "Buổi này giúp bạn làm được gì",
      html: `
<h3 id="b3-0-1">0.1. Bốn thứ bạn mang về sau buổi</h3>
<p>Buổi 1 dựng project và CLAUDE.md, Buổi 2 cho Claude đọc bài báo. Buổi này giải bài toán khi có hàng chục nguồn: để NotebookLM giữ kho, Claude hỏi qua MCP, mọi ý đều kèm đoạn trích. Tất cả nằm trong project nghiên cứu bạn dựng ở Buổi 1, lưu đúng thư mục theo CLAUDE.md.</p>
<div class="cards">
  <div class="card"><h4>Một notebook nối với Claude</h4><p>Notebook chứa các bài báo thật của đề tài. Claude hỏi notebook qua MCP, nhận câu trả lời kèm đoạn trích nguyên văn.</p></div>
  <div class="card"><h4>Research gap và ma trận tài liệu</h4><p>3 khoảng trống nghiên cứu kèm câu hỏi nghiên cứu, ma trận mỗi dòng một bài. Mọi ý đều truy được về đoạn gốc.</p></div>
  <div class="card"><h4>Bản tổng quan APA 7 và skill</h4><p>Phần tổng quan tài liệu khoảng 1200 từ, xuất Word đúng format, kèm một skill để lần sau xuất lại chỉ bằng một câu.</p></div>
  <div class="card"><h4>Workspace Notion cho đề tài</h4><p>Bảng kho tài liệu, việc cần làm, nhật ký làm việc. Claude ghi lên Notion khi bạn bảo "chốt buổi".</p></div>
</div>

<h3 id="b3-0-2">0.2. Mạch của buổi học</h3>
<div class="flow"><span>Vì sao NotebookLM</span><span>A. Dựng kho nguồn</span><span>B. Tìm khoảng trống</span><span>C. Tổng hợp và viết</span><span>D. Đóng gói skill</span><span>E. Studio (tùy chọn)</span><span>F. Lưu lên Notion</span></div>
<ul>
  <li><b>Phần 1:</b> hiểu vì sao nhiều nguồn thì Claude đọc thẳng tốn token, khó trích nguồn, và NotebookLM giải chỗ này thế nào.</li>
  <li><b>Phần A-D:</b> dựng kho nguồn, tìm khoảng trống có bằng chứng, viết bản tổng quan, đóng gói skill (prompt 3.1 - 3.18).</li>
  <li><b>Phần E:</b> Studio của NotebookLM (mind map, slide, bảng, báo cáo, podcast), làm nếu còn giờ (prompt 3.19 - 3.23).</li>
  <li><b>Phần F:</b> nối Notion để lưu kho tài liệu và tiến độ (prompt 3.24 - 3.28).</li>
</ul>
<p>Làm tuần tự trong một phiên Claude Code: bước sau dùng kết quả của bước trước. Số prompt trên web trùng với số prompt trên slide.</p>

<h3 id="b3-0-3">0.3. Chuẩn bị trước buổi</h3>
<ul>
  <li>Mở đúng <b>project nghiên cứu của Buổi 1</b> trong Claude Code (có CLAUDE.md, index.md, bộ skill).</li>
  <li>Một <b>tài khoản Google</b> để đăng nhập NotebookLM. Tài khoản trường (Workspace) càng tốt.</li>
  <li>Máy có <b>Python 3.10</b> trở lên (chưa có thì nhờ Claude cài).</li>
  <li><b>Tài khoản Notion</b> (gói miễn phí cũng được) và ứng dụng Notion cho máy tính cho Phần F: <a href="https://www.notion.com/desktop" target="_blank" rel="noopener">tải Notion cho máy tính</a>.</li>
  <li>Vài file PDF bài báo của đề tài, chép vào thư mục bài báo gốc nếu có.</li>
</ul>
<div class="callout note"><p class="callout-title">Bài tập về nhà: phân tích dữ liệu định lượng</p><p>Phần phân tích dữ liệu khảo sát (làm sạch, thống kê mô tả, Cronbach's Alpha, hồi quy, kiểm định trung gian, báo cáo, xuất Word) không làm trên lớp mà là bài tập về nhà, nằm ở cuối buổi này với nhãn <b>BTVN</b>. Đưa file khảo sát vào Claude Code rồi chạy lần lượt <b>từ prompt BTVN 1 đến BTVN 15</b>.</p></div>
`
    },
    {
      id: "b3-phan-1",
      badge: "Phần 1",
      title: "Vì sao dùng NotebookLM khi có nhiều nguồn",
      html: `
<h3 id="b3-1-1">1.1. Ba chục bài báo, một trợ lý AI</h3>
<p>Tổng quan tài liệu cần hàng chục nguồn, thường 30-80 bài. Nạp hết cho Claude đọc thẳng thì mỗi lần hỏi lại, Claude phải đọc lại phần lớn chồng tài liệu. Một phiên dài còn có thể bị tóm tắt mất chi tiết. Gặp ba vấn đề:</p>
<div class="cards">
  <div class="card"><h4>Token: rất tốn</h4><p>Mỗi trang PDF tốn khoảng 1.500 - 3.000 token chữ, cộng phần ảnh trang. 30 bài là hàng triệu token.</p></div>
  <div class="card"><h4>Trích nguồn: khó truy</h4><p>Claude trả lời trôi chảy nhưng khó chỉ ra câu đó nằm ở bài nào, trang nào để bạn mở ra kiểm.</p></div>
  <div class="card"><h4>Vẫn có thể bịa</h4><p>Tên bài, tác giả, DOI nghe rất thật. Hội đồng chỉ cần bắt một nguồn giả là mất uy tín cả chương.</p></div>
</div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Vấn đề không phải Claude kém, mà là sai công cụ cho việc giữ và tra một kho nguồn lớn.</p></div>

<h3 id="b3-1-2">1.2. Đọc cả chồng hay chỉ hỏi đúng chỗ</h3>
<p>Ví dụ: kho 30 bài báo, mỗi bài khoảng 15 trang, tức 450 trang PDF.</p>
<div class="table-wrap"><table>
  <tr><th>Cách làm</th><th>Ước tính token</th></tr>
  <tr><td>Claude đọc thẳng 30 PDF, một lượt đọc cả kho</td><td>1,4 - 2,1 triệu</td></tr>
  <tr><td>Hỏi notebook 20 câu qua MCP, mỗi câu kèm đoạn trích</td><td>khoảng 100 nghìn</td></tr>
  <tr><td>Hỏi notebook 1 câu: câu trả lời + đoạn trích nguyên văn</td><td>vài nghìn</td></tr>
</table></div>
<p><b>Vì sao rẻ hơn:</b> NotebookLM không đọc lại cả kho cho mỗi câu hỏi. Nó tìm các đoạn liên quan nhất rồi mới trả lời, Claude chỉ nhận phần đã chọn lọc.</p>
<p><b>Đổi lại:</b> Claude không tự đọc toàn văn nữa. Câu hỏi kiểu "liệt kê tất cả nghiên cứu về X" dễ bị sót, nên hỏi lần lượt từng nguồn (Phần C).</p>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Đây là con số ước tính để so sánh độ lớn, không phải số đo chuẩn.</p></div>

<h3 id="b3-1-3">1.3. NotebookLM: thủ thư của riêng bạn</h3>
<p>NotebookLM của Google chỉ trả lời dựa trên đúng những tài liệu bạn đưa vào, và chỉ rõ câu trả lời lấy từ đoạn nào.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Bạn đưa bài nào, thủ thư đọc bài đó. Hỏi gì, thủ thư lật đúng trang, đọc to đoạn liên quan rồi mới trả lời. Không có trong kệ sách của bạn thì nói không có, thay vì bịa ra.</p></div>
<div class="table-wrap"><table>
  <tr><th>Đặc điểm</th><th>Chi tiết</th></tr>
  <tr><td>Nguồn nạp được</td><td>PDF, Word, Google Docs, trang web, video YouTube, file .md, file trên Drive.</td></tr>
  <tr><td>Dung lượng (gói miễn phí)</td><td>50 nguồn mỗi notebook, mỗi nguồn tối đa 500.000 từ hoặc 200MB. Gói trả phí nhiều hơn.</td></tr>
  <tr><td>Trích dẫn bấm được</td><td>Mỗi ý có số trích dẫn. Bấm vào là khung nguồn cuộn đến đúng đoạn gốc.</td></tr>
  <tr><td>Tiếng Việt và Studio</td><td>Trả lời bằng tiếng Việt. Studio tạo mind map, slide, bảng, podcast từ chính kho nguồn.</td></tr>
</table></div>
<div class="callout note"><p class="callout-title">Tên mới</p><p>Từ 16/7/2026, NotebookLM đổi tên thành Gemini Notebook, đồng bộ với notebook trong app Gemini. Cách dùng không đổi, tài liệu này vẫn gọi NotebookLM cho quen.</p></div>

<h3 id="b3-1-4">1.4. Câu trả lời có trích dẫn trông thế nào</h3>
<p>Ví dụ thật khi Claude hỏi một notebook 28 nguồn qua MCP (chủ đề giá vàng cho dễ hiểu, với bài báo khoa học cũng y như vậy). Claude nhận về câu trả lời, số trích dẫn, mã nguồn và đoạn văn gốc nguyên văn.</p>
<ul>
  <li><b>Câu hỏi:</b> Giá vàng SJC cao nhất được nhắc trong các nguồn là bao nhiêu, vào ngày nào? Trả lời kèm trích dẫn.</li>
  <li><b>NotebookLM trả lời:</b> Mức cao nhất là 190,3 triệu đồng/lượng [1][2]. Nguồn không nêu ngày cụ thể đạt đỉnh này [3]. Mốc có ngày rõ nhất là 170,2 triệu, ngày 24-25/3/2026 [4][5].</li>
  <li><b>Đoạn trích [1]:</b> "Tính đến quý 2/2026, giá vàng cao nhất lịch sử ghi nhận mức đỉnh 190,3 triệu đồng/lượng (tương đương 19,03 triệu đồng/chỉ) đối với thương hiệu SJC."</li>
</ul>
<div class="callout tip"><p class="callout-title">Điều đáng chú ý</p><p>Thiếu thông tin thì nó nói thiếu ("không nêu ngày cụ thể"), không tự đoán. Có đoạn trích thì Claude và bạn đều đối chiếu được ngay. Nhưng nguồn sai thì trích đúng vẫn sai: chất lượng nguồn vẫn là việc của người nghiên cứu.</p></div>

<h3 id="b3-1-5">1.5. Combo Claude x NotebookLM</h3>
<p>Mỗi bên làm đúng việc mình giỏi, nối với nhau qua một cầu nối MCP.</p>
<div class="flow"><span>Bạn: đặt câu hỏi, kiểm chứng</span><span>Claude Code: viết, sắp file</span><span>NotebookLM: giữ kho, trả lời kèm trích</span></div>
<ul>
  <li><b>Bạn, nhà nghiên cứu:</b> đặt câu hỏi, chọn nguồn, kiểm chứng đoạn trích, chịu trách nhiệm cuối cùng.</li>
  <li><b>Claude Code, người viết và người làm:</b> làm việc trong project (CLAUDE.md, thư mục, skill). Viết ma trận, research gap, bản tổng quan, xuất Word.</li>
  <li><b>NotebookLM, thủ thư giữ kho:</b> giữ hàng chục bài báo, tìm đúng đoạn, trả lời có trích dẫn, không đọc lại cả kho.</li>
  <li><b>Cầu nối notebooklm-py:</b> công cụ cộng đồng (không phải của Google) để Claude tự tạo notebook, nạp nguồn, đặt câu hỏi thay vì bạn bấm tay.</li>
</ul>
<div class="callout tip"><p class="callout-title">Dự phòng</p><p>Cầu nối kẹt thì dùng NotebookLM bản web, chép câu trả lời kèm trích dẫn sang Claude. Mọi bước sau vẫn làm được.</p></div>

<h3 id="b3-1-6">1.6. Ít bịa hơn, nhưng không phải không bịa</h3>
<p>Hagar và cộng sự (2025) dùng cùng bộ 300 tài liệu, đo tỷ lệ câu trả lời có thông tin không có trong nguồn: NotebookLM trả lời dựa trên kho nguồn khoảng <b>13%</b>, chatbot thông thường (ChatGPT, Gemini) khoảng <b>40%</b>. Mẫu so sánh nhỏ, nên dùng như chỉ báo, không phải con số tuyệt đối.</p>
<ul>
  <li><b>Lỗi còn lại là gì:</b> chủ yếu không phải bịa số, mà là diễn giải quá tay, biến ý kiến của một người thành nhận định chung.</li>
  <li><b>Có thể bỏ sót:</b> nó tìm theo đoạn, nên với câu hỏi gộp nhiều nguồn có thể bỏ qua một số bài. Biểu đồ, hình vẽ trong PDF thường không được đọc.</li>
</ul>
<div class="callout warn"><p class="callout-title">Quy tắc của buổi</p><p>Mọi ý đưa vào bài phải có đoạn trích. Ý quan trọng thì tự mở đoạn gốc kiểm. Không có đoạn trích thì ghi [CẦN NGUỒN].</p></div>

<h3 id="b3-1-7">1.7. Giới hạn và cách xử lý</h3>
<div class="table-wrap"><table>
  <tr><th>Giới hạn</th><th>Cách xử lý</th></tr>
  <tr><td><b>Cầu nối MCP không chính thức:</b> dùng phiên đăng nhập Google, vài tuần phải đăng nhập lại, có thể kẹt.</td><td>Kẹt thì chuyển sang NotebookLM web, chép câu trả lời kèm trích dẫn sang Claude.</td></tr>
  <tr><td><b>PDF scan, biểu đồ, hình:</b> chưa có xác nhận chính thức là đọc được.</td><td>Kiểm danh sách nguồn sau khi nạp. Bảng số quan trọng thì mở PDF gốc đối chiếu.</td></tr>
  <tr><td><b>Câu hỏi gộp dễ bỏ sót.</b></td><td>Ma trận tài liệu hỏi lần lượt từng nguồn (prompt 3.11).</td></tr>
  <tr><td><b>Dữ liệu chưa công bố</b> trên tài khoản cá nhân.</td><td>Dùng tài khoản trường (Workspace), hoặc giữ file đó trong máy, không nạp lên.</td></tr>
  <tr><td><b>Nguồn kém</b> thì trích đúng vẫn sai.</td><td>Chọn nguồn theo tiêu chí trong CLAUDE.md, kiểm tác giả, năm, DOI (prompt 3.10).</td></tr>
</table></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>NotebookLM giảm việc tra cứu, không thay được việc kiểm chứng của bạn.</p></div>
`
    },
    {
      id: "b3-phan-a",
      badge: "Phần A",
      title: "Dựng kho nguồn",
      html: `
<h3 id="b3-a-1">A.1. Kiểm tra project, chốt đề tài</h3>
<p>Đề tài là trục của cả buổi. Ghi vào CLAUDE.md rồi thì không phải nhắc lại ở từng prompt. Prompt 3.1 cho bạn thấy Claude đã nắm quy ước thư mục của chính bạn: từ đây các prompt không ghi đường dẫn, Claude tự chọn thư mục theo CLAUDE.md.</p>
<div class="prompt" data-nguon="lop" data-label="3.1. Kiểm tra project buổi 1"><pre>Đọc CLAUDE.md và index.md của dự án này. Liệt kê các skill đang có, cây thư mục hiện tại, và cho tôi biết mỗi loại sản phẩm (bài báo gốc, ghi chú, tổng hợp, bản thảo, file xuất) sẽ lưu ở thư mục nào.</pre></div>
<p>Chọn một trong hai prompt dưới, tùy bạn đã có đề tài hay chưa. Chưa có thì chỉ cần một hướng đủ hẹp để dùng cho hôm nay.</p>
<div class="prompt" data-nguon="lop" data-label="3.2a. Đã có đề tài"><pre>Đề tài của tôi: [tên đề tài]. Cập nhật đề tài này vào CLAUDE.md.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.2b. Chưa có đề tài"><pre>Dựa trên lĩnh vực trong CLAUDE.md, gợi ý 3 hướng đề tài khả thi, mỗi hướng kèm 1 câu hỏi nghiên cứu, để tôi chọn 1 dùng cho hôm nay. Chỉ gợi ý hướng, không bịa số liệu hay tên bài báo.</pre></div>

<h3 id="b3-a-2">A.2. Cài cầu nối notebooklm-py</h3>
<p>Không cần biết code: nhờ Claude đọc hướng dẫn và cài hộ, y như Buổi 1 nhờ cài git và Python. Claude Code trong project của bạn cài notebooklm-py (MCP server chạy trên máy), rồi notebooklm-py điều khiển NotebookLM bằng tài khoản Google của bạn.</p>
<div class="prompt" data-nguon="lop" data-label="3.3. Nhờ Claude cài notebooklm-py"><pre>https://github.com/teng-lin/notebooklm-py
Đọc repo này, cài notebooklm-py và MCP server cho dự án này. Cần cài hoặc chạy lệnh gì thì bạn làm luôn. Xong báo kết quả và giải thích ngắn gọn.</pre></div>
<div class="callout tip"><p class="callout-title">Nếu báo thiếu Python</p><p>Gõ: "Máy tôi chưa có Python 3.10 trở lên, cài giúp tôi trước rồi cài lại notebooklm-py."</p></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Đây là công cụ không chính thức. Kẹt quá 5 phút thì bỏ qua, dùng NotebookLM web (<a href="https://notebooklm.google.com" target="_blank" rel="noopener">notebooklm.google.com</a>) cho các bước sau.</p></div>

<h3 id="b3-a-3">A.3. Đăng nhập Google và ghi quy tắc</h3>
<p>Ghi một lần vào CLAUDE.md, từ các phiên sau Claude tự hỏi notebook thay vì đọc lại PDF. Bốn quy tắc thêm vào: nhiều nguồn thì hỏi notebook trước; chỉ viết từ đoạn trích; không có trích thì ghi [CẦN NGUỒN]; PDF chỉ đọc khi cần bảng, hình.</p>
<div class="prompt" data-nguon="lop" data-label="3.4. Đăng nhập và ghi quy tắc dùng NotebookLM"><pre>Chạy lệnh đăng nhập NotebookLM để tôi đăng nhập Google trên trình duyệt, xong kiểm tra kết nối.
Sau đó bổ sung vào CLAUDE.md quy tắc: khi cần thông tin từ nhiều bài báo thì hỏi qua notebook của đề tài trước, chỉ viết dựa trên đoạn trích nguyên văn mà notebook trả về, ghi rõ nguồn cho từng ý; ý nào không có đoạn trích thì ghi [CẦN NGUỒN]. Chỉ đọc thẳng file PDF khi tôi yêu cầu hoặc khi cần xem bảng, hình mà notebook không đọc được.</pre></div>
<div class="callout warn"><p class="callout-title">Đăng nhập là việc của bạn</p><p>Trình duyệt mở ra thì tự đăng nhập Google, Claude không bấm hộ. Không gửi mật khẩu cho Claude. Sửa CLAUDE.md xong nên mở phiên mới để quy tắc có hiệu lực.</p></div>

<h3 id="b3-a-4">A.4. Tìm nguồn thật cho đề tài</h3>
<p>Chính Claude cũng có thể bịa link khi đi tìm. Vì vậy prompt bắt mở thử từng link.</p>
<div class="prompt" data-nguon="lop" data-label="3.5. Tìm và kiểm link nguồn"><pre>Tìm 10 nghiên cứu thực nghiệm (2021-2026) về [đề tài], ưu tiên bài bình duyệt và theo tiêu chí chọn nguồn trong CLAUDE.md. Mỗi bài ghi tác giả, năm, tên bài, DOI hoặc link. Mở thử từng link, bỏ link chết hoặc không khớp tên bài. Lưu danh sách vào đúng thư mục theo CLAUDE.md và cập nhật index.md.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Danh sách khoảng 10 bài kèm link và năm, đã bỏ link chết, lưu trong thư mục phù hợp.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Có sẵn PDF của mình thì chép vào thư mục bài báo gốc theo quy tắc đặt tên trong CLAUDE.md, bước sau nạp luôn. Tự mở ngẫu nhiên 2 link xem có đúng bài, đúng tác giả không: thói quen này cứu cả chương tổng quan.</p></div>

<h3 id="b3-a-5">A.5. Tạo notebook và nạp cả loạt nguồn</h3>
<p>Một câu lệnh, Claude tạo notebook và bê cả chồng tài liệu vào (3.6). Link bị chặn thì Claude lấy nội dung qua trình duyệt, lưu thành .md rồi nạp lại (3.7).</p>
<div class="prompt" data-nguon="lop" data-label="3.6. Tạo notebook và nạp nguồn"><pre>Tạo notebook tên [tên đề tài ngắn] và nạp các nguồn trong danh sách vừa lưu. Nếu thư mục bài báo gốc có PDF của tôi thì nạp thêm. Xong báo nguồn nào nạp được, nguồn nào lỗi.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.7. Xử lý link bị chặn và rà kho"><pre>Link nào bị chặn không nạp được thì mở bằng trình duyệt tích hợp, lấy nội dung bài, lưu vào thư mục bài báo gốc đúng quy tắc đặt tên trong CLAUDE.md, rồi nạp file đó vào notebook. Xong liệt kê toàn bộ nguồn trong notebook để tôi đối chiếu.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Mở NotebookLM web thấy notebook đề tài vừa tạo, các nguồn hiện ra ở cột bên trái. Đối chiếu danh sách Claude báo với cột nguồn trên web. Nguồn lỗi do trang chặn tải là chuyện thường.</p></div>
`
    },
    {
      id: "b3-phan-b",
      badge: "Phần B",
      title: "Tìm khoảng trống có bằng chứng",
      html: `
<h3 id="b3-b-1">B.1. Hỏi notebook: cái gì đã có, cái gì còn bỏ ngỏ</h3>
<p>Research gap không phải "cái tôi thấy còn thiếu", mà là "cái tài liệu cho thấy còn thiếu".</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Đọc lướt cả kệ sách mới thấy chỗ trống: có mảng chưa ai viết, hoặc viết rồi nhưng bỏ ngỏ một góc. Thủ thư chỉ ra chỗ trống dựa trên sách thật trong kệ, kèm số trang.</p></div>
<div class="prompt" data-nguon="lop" data-label="3.8. Đã có bằng chứng và còn bỏ ngỏ"><pre>Hỏi notebook: trên các nguồn hiện có, cái gì đã có bằng chứng và cái gì còn bỏ ngỏ về [đề tài]? Yêu cầu notebook trả lời kèm trích dẫn. Trình bày lại cho tôi thành hai phần, mỗi ý ghi nguồn và dán kèm đoạn trích nguyên văn mà notebook trả về.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Hai phần "đã có bằng chứng" và "còn bỏ ngỏ", mỗi ý một đoạn trích. Ghi lại các điểm còn bỏ ngỏ để dùng ở bước sau.</p></div>

<h3 id="b3-b-2">B.2. Phát biểu gap, rồi kiểm chứng</h3>
<p>Prompt 3.10 không được bỏ: đối chiếu từng khẳng định với đoạn trích trước khi đưa vào bài. Khẳng định khớp với đoạn trích thì giữ, lệch thì viết lại hoặc ghi [CẦN NGUỒN].</p>
<div class="prompt" data-nguon="lop" data-label="3.9. Tổng hợp theme và research gap"><pre>Dùng skill literature-review. Từ kết quả trên, tổng hợp 3-4 theme và phát biểu 3 research gap, mỗi gap kèm 1 câu hỏi nghiên cứu và các đoạn trích làm căn cứ. Không thêm nguồn ngoài notebook. Đề xuất nơi lưu theo CLAUDE.md rồi lưu, cập nhật index.md.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.10. Kiểm chứng nguồn"><pre>Rà file research gap vừa lưu. Với mỗi khẳng định, đối chiếu với đoạn trích nguyên văn: chỉ ra chỗ nào diễn giải vượt quá điều nguồn nói, chỗ nào còn [CẦN NGUỒN]. Chọn 3 khẳng định quan trọng nhất để tôi tự mở đoạn gốc trên NotebookLM web kiểm tra.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Lỗi hay gặp nhất là diễn giải quá tay. Tự mở 3 đoạn gốc trên NotebookLM web: bấm số trích dẫn để nhảy tới đoạn.</p></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Cùng lắm để trống một nguồn, còn hơn đưa vào một nguồn sai.</p></div>
`
    },
    {
      id: "b3-phan-c",
      badge: "Phần C",
      title: "Tổng hợp và viết bản tổng quan",
      html: `
<h3 id="b3-c-1">C.1. Ma trận tài liệu, rồi dàn ý</h3>
<p>Tổng quan không phải "bài 1 nói..., bài 2 nói...". Lập ma trận trước, gom theo chủ đề sau.</p>
<div class="table-wrap"><table>
  <tr><th>Tác giả / năm</th><th>Bối cảnh</th><th>Thiết kế</th><th>Cỡ mẫu</th><th>Phương pháp</th><th>Phát hiện chính</th><th>Hạn chế</th></tr>
  <tr><td>Nguồn 1</td><td>...</td><td>...</td><td>...</td><td>...</td><td>...</td><td>...</td></tr>
  <tr><td>Nguồn 2</td><td>...</td><td>...</td><td>Tài liệu không đề cập</td><td>...</td><td>...</td><td>...</td></tr>
</table></div>
<div class="prompt" data-nguon="lop" data-label="3.11. Lập ma trận tài liệu"><pre>Dùng skill literature-review. Lập ma trận tài liệu: mỗi dòng một nguồn trong notebook, các cột tác giả/năm, bối cảnh, thiết kế, cỡ mẫu, phương pháp, phát hiện chính, hạn chế. Hỏi notebook lần lượt từng nguồn, ô nào nguồn không nói thì ghi "Tài liệu không đề cập". Lưu đúng thư mục theo CLAUDE.md, cập nhật index.md.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.12. Dựng dàn ý theo chủ đề"><pre>Từ ma trận, lập dàn ý tổng quan tài liệu theo chủ đề, mỗi mục ghi ý chính và các nguồn sẽ trích. Lưu cạnh ma trận, cập nhật index.md.</pre></div>
<div class="callout note"><p class="callout-title">Vì sao hỏi lần lượt từng nguồn</p><p>NotebookLM tìm theo đoạn, hỏi gộp cả kho dễ sót bài. Hỏi từng nguồn tốn thêm vài câu nhưng ma trận đủ dòng. Ô "Tài liệu không đề cập" là dấu hiệu tốt, không phải lỗi.</p></div>

<h3 id="b3-c-2">C.2. Viết tổng quan, rà trích dẫn</h3>
<p>Mỗi khẳng định phải có "hóa đơn" kèm: trích dẫn APA 7 và đoạn trích trong notebook.</p>
<div class="prompt" data-nguon="lop" data-label="3.13. Viết phần tổng quan tài liệu"><pre>Dùng skill academic-writing. Viết phần tổng quan tài liệu khoảng 1200 từ theo dàn ý vừa lập, văn phong học thuật tiếng Việt, tổng hợp theo chủ đề, không liệt kê từng bài. Trích dẫn APA 7 dạng (Tác giả, năm). Mỗi khẳng định phải có trong đoạn trích của notebook, không có thì ghi [CẦN NGUỒN]. Cuối bài có danh mục tài liệu tham khảo. Lưu vào thư mục bản thảo phù hợp theo CLAUDE.md, cập nhật index.md.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.14. Rà trích dẫn cho khớp"><pre>Dùng skill citation-manager. Rà bản vừa viết: mọi trích dẫn trong bài phải có trong danh mục tài liệu tham khảo và ngược lại, đúng APA 7. Liệt kê chỗ chưa khớp và chỗ còn [CẦN NGUỒN].</pre></div>
<div class="callout warn"><p class="callout-title">Trước khi coi là xong</p><p>Tự kiểm các chỗ [CẦN NGUỒN] bằng Google Scholar hoặc DOI. Chưa kiểm được thì để trống, không để AI điền. Bản 1200 từ chỉ là bản nháp đầu.</p></div>

<h3 id="b3-c-3">C.3. Xuất Word đúng format</h3>
<p>Chọn một trong hai hướng, tùy bạn đã có file mẫu của trường hay chưa.</p>
<div class="prompt" data-nguon="lop" data-label="3.15a. Chưa có mẫu của trường"><pre>Xuất bản tổng quan vừa viết ra file Word để gửi giảng viên hướng dẫn, đúng format báo cáo nghiên cứu chuẩn Việt Nam: A4, Times New Roman 13, giãn dòng 1.5, lề trên 2cm dưới 2cm trái 3cm phải 2cm, căn đều, đánh số trang, tài liệu tham khảo APA 7. Lưu vào thư mục file xuất, báo tôi đường dẫn.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.15b. Đã có mẫu của trường"><pre>Tôi có file mẫu định dạng của trường ở [đường dẫn]. Xuất bản tổng quan ra Word sao cho font, cỡ chữ, giãn dòng, lề, kiểu tiêu đề, cách đánh số giống file mẫu. Lưu vào thư mục file xuất, báo tôi đường dẫn.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Cỡ chữ thân bài (13 hay 14) và lề khác nhau tùy trường. Có file mẫu thì dùng hướng b cho chính xác. Mở file Word kiểm lại font, lề, bảng.</p></div>
`
    },
    {
      id: "b3-phan-d",
      badge: "Phần D",
      title: "Đóng gói skill và rà sản phẩm",
      html: `
<h3 id="b3-d-1">D.1. Đóng gói cách xuất Word thành skill</h3>
<p>Xuất Word là việc lặp lại suốt luận án. Skill là công thức nấu ăn viết sẵn: làm đúng một lần, lần sau gọi tên là ra đúng chuẩn.</p>
<div class="prompt" data-nguon="lop" data-label="3.16. Đóng gói cách xuất Word"><pre>Đóng gói cách xuất Word vừa làm thành một skill trong dự án, để sau này tôi chỉ cần nói "tạo file docx chuẩn báo cáo nghiên cứu" là bạn làm đúng format này. Cập nhật CLAUDE.md và index.md.</pre></div>
<div class="callout warn"><p class="callout-title">Trước khi chạy 3.17</p><p>Đóng và mở lại Claude Code để nạp skill mới. Tên skill chỉ dùng chữ thường và gạch nối, không chứa chữ "claude".</p></div>
<div class="prompt" data-nguon="lop" data-label="3.17. Chạy thử skill"><pre>Dùng skill /[tên skill] để xuất lại bản tổng quan ra Word cho tôi.</pre></div>
<div class="callout tip"><p class="callout-title">Báo không tìm thấy skill?</p><p>Kiểm tra thư mục <code>.claude/skills</code> và phần khai báo đầu file SKILL.md, rồi mở lại Claude Code.</p></div>

<h3 id="b3-d-2">D.2. Rà sản phẩm hôm nay</h3>
<div class="prompt" data-nguon="lop" data-label="3.18. Rà sản phẩm hôm nay"><pre>Liệt kê các file tôi đã tạo hôm nay, vị trí của chúng, và kiểm tra index.md đã cập nhật đủ chưa.</pre></div>
`
    },
    {
      id: "b3-phan-e",
      badge: "Phần E",
      title: "Studio: một kho, nhiều sản phẩm (tùy chọn)",
      html: `
<p>Phần tùy chọn, làm nếu còn giờ. Cùng kho nguồn trong notebook, Studio biến thành mind map, slide, bảng, báo cáo, podcast.</p>
<h3 id="b3-e-1">E.1. Mind map, slide và bảng</h3>
<div class="prompt" data-nguon="them" data-label="3.19. Mind map thành dàn ý"><pre>Trên notebook hiện tại, tạo một mind map tổng hợp các chủ đề chính, rồi từ mind map đó bung thành một dàn ý chi tiết cho phần tổng quan. Lưu dàn ý vào thư mục phù hợp theo CLAUDE.md.</pre></div>
<div class="prompt" data-nguon="them" data-label="3.20. Slide deck để trình bày"><pre>Tạo một slide deck tóm tắt tổng quan tài liệu và các research gap từ notebook này. Tải file .pptx về thư mục file xuất để tôi trình bày với giảng viên.</pre></div>
<div class="prompt" data-nguon="them" data-label="3.21. Data Table đối chiếu ma trận"><pre>Dùng tính năng Data Table của notebook để trích xuất từ các nguồn thành bảng: tác giả, năm, phương pháp, cỡ mẫu, phát hiện chính. Rồi đối chiếu với ma trận tài liệu của tôi và chỉ ra chỗ nào khác nhau.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Data Table ở 3.21 là cách kiểm chéo ma trận rất tốt: hai cách trích xuất độc lập, chỗ nào lệch thì mở đoạn gốc xem bên nào đúng.</p></div>
<div class="callout warn"><p class="callout-title">Giới hạn</p><p>Các món Studio chạy qua cầu nối không chính thức nên có thể chậm hoặc kẹt. Kẹt thì bấm tay ngay trong Studio của NotebookLM web.</p></div>

<h3 id="b3-e-2">E.2. Báo cáo đối chiếu và podcast</h3>
<p>Report của NotebookLM làm bản soi lại bản bạn viết. Audio Overview để nghe khi di chuyển, mất vài phút mới tạo xong.</p>
<div class="prompt" data-nguon="them" data-label="3.22. Report làm bản đối chiếu"><pre>Tạo một Tailored Report từ notebook này về [đề tài], rồi đối chiếu với bản tổng quan tôi đã viết và chỉ ra điểm khác biệt.</pre></div>
<div class="prompt" data-nguon="them" data-label="3.23. Audio Overview để nghe lại"><pre>Tạo một Audio Overview (bản tóm tắt dạng podcast) cho notebook này.</pre></div>
<div class="callout note"><p class="callout-title">Dùng đúng chỗ</p><p>Sản phẩm Studio là bản tham khảo để soi và ôn, không phải bản nộp. Bản nộp vẫn là bản bạn viết và đã kiểm chứng ở Phần C.</p></div>
`
    },
    {
      id: "b3-phan-f",
      badge: "Phần F",
      title: "Lưu kho tài liệu và tiến độ lên Notion",
      html: `
<h3 id="b3-f-1">F.1. Một cổng MCP, nhiều công cụ</h3>
<p>MCP (Model Context Protocol) là chuẩn mở để Claude cắm vào công cụ bên ngoài. NotebookLM là một phích cắm, Notion là phích cắm thứ hai.</p>
<div class="table-wrap"><table>
  <tr><th>Nơi</th><th>Vai trò</th><th>Giữ gì</th></tr>
  <tr><td>NotebookLM</td><td>Đọc và tra: kho nguồn</td><td>Bài báo, tài liệu. Trả lời có trích dẫn.</td></tr>
  <tr><td>Claude Code</td><td>Làm và viết: project</td><td>Ma trận, research gap, bản thảo, file Word nằm trong máy.</td></tr>
  <tr><td>Notion</td><td>Ghi và theo dõi: sổ tay tiến độ</td><td>Kho tài liệu dạng bảng, việc cần làm, nhật ký làm việc. Xem được cả trên điện thoại.</td></tr>
</table></div>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>MCP giống cổng sạc USB-C: thiết bị nào làm đúng chuẩn đều cắm vào được. NotebookLM, Notion, Google Drive mỗi bên có một phích cắm chuẩn MCP, Claude cắm vào là dùng, theo quyền của chính tài khoản bạn.</p></div>

<h3 id="b3-f-2">F.2. Nối Notion, dựng workspace đề tài</h3>
<p>Cài Notion cho máy tính, đăng nhập đúng tài khoản bạn định lưu việc nghiên cứu. Chạy 3.24 trước, chưa nối được thì làm theo hướng dẫn Claude đưa ra. Link ở 3.25 là trang Notion viết sẵn cho AI agent.</p>
<div class="prompt" data-nguon="lop" data-label="3.24. Kiểm tra kết nối Notion"><pre>Bạn có kết nối connector hoặc MCP với Notion của tôi không? Nếu chưa, hướng dẫn tôi kết nối từng bước.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.25. Dựng workspace cho đề tài"><pre>https://developers.notion.com/prompts/setup.md
Đọc nội dung trong link, sau đó dựng workspace Notion phục vụ đề tài trong CLAUDE.md: một trang chủ đề tài, bảng Kho tài liệu, bảng Việc cần làm, bảng Nhật ký làm việc. Trình bày cấu trúc cho tôi duyệt trước khi tạo, không xóa trang có sẵn.</pre></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Trang đăng nhập và hỏi quyền của Notion thì bạn tự bấm, không gửi mật khẩu cho Claude. Prompt 3.25 bắt Claude trình bày cấu trúc trước: đọc kỹ rồi mới đồng ý. Claude có thể đề nghị lịch chạy định kỳ hay sửa cài đặt, chỉ đồng ý khi hiểu rõ nó làm gì.</p></div>

<h3 id="b3-f-3">F.3. Đưa kho nguồn và research gap lên Notion</h3>
<p>Nối ba nơi lại: danh sách nguồn từ notebook, kết quả từ project, việc còn dở thành checklist.</p>
<div class="prompt" data-nguon="lop" data-label="3.26. Đồng bộ kho tài liệu lên Notion"><pre>Lấy danh sách nguồn trong notebook [tên notebook] và thêm vào bảng Kho tài liệu trên Notion: tác giả, năm, tên bài, DOI hoặc link, trạng thái (Đã nạp / Lỗi / Cần kiểm chứng). Nguồn nào đã có thì không thêm trùng.</pre></div>
<div class="prompt" data-nguon="lop" data-label="3.27. Đưa research gap và việc còn dở lên Notion"><pre>Tạo trang "Research gap - [ngày]" trong workspace đề tài: chép 3 research gap và câu hỏi nghiên cứu từ file đã lưu, kèm đường dẫn file ma trận và bản tổng quan trong máy. Mỗi chỗ còn [CẦN NGUỒN] thành một việc trong bảng Việc cần làm.</pre></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Notion là bản theo dõi, không phải bản gốc: file trong project vẫn là bản chính thức. Notion giữ danh sách và tiến độ để xem nhanh, kể cả trên điện thoại.</p></div>

<h3 id="b3-f-4">F.4. Gõ "chốt buổi", Claude tự ghi nhật ký</h3>
<p>Ghi quy tắc vào CLAUDE.md của dự án: chỉ ghi Notion khi bạn bảo, không ghi lung tung. Quy tắc nằm ở CLAUDE.md dự án nên chỉ áp dụng cho đề tài này.</p>
<div class="prompt" data-nguon="lop" data-label="3.28. Quy tắc chốt buổi tự lưu"><pre>Bổ sung vào CLAUDE.md của dự án này: cuối mỗi buổi làm việc, khi tôi gõ "chốt buổi", bạn tóm tắt việc đã làm, file đã tạo, việc còn dở, rồi ghi một dòng vào bảng Nhật ký làm việc trên Notion. Không tự ghi Notion khi tôi chưa gõ "chốt buổi".</pre></div>
<div class="callout result"><p class="callout-title">Thử ngay</p><p>Mở phiên mới, gõ <b>chốt buổi</b>. Mở Notion xem bảng Nhật ký làm việc đã có dòng mới chưa: ngày, việc đã làm (dựng notebook, 3 research gap), file đã tạo (ma trận, bản tổng quan, file Word), việc còn dở (kiểm các chỗ [CẦN NGUỒN]).</p></div>
`
    },
    {
      id: "b3-phan-5",
      badge: "BTVN",
      title: "Nạp, làm sạch dữ liệu và lập từ điển biến",
      html: `
<h3 id="b3-5-1">5.1. Mô hình nghiên cứu mẫu</h3>
<div class="callout note"><p class="callout-title">Bài tập về nhà: phân tích dữ liệu định lượng</p><p>Phần này không làm trên lớp. Tải file khảo sát bên dưới, chép vào thư mục dữ liệu của dự án, rồi chạy lần lượt <b>từ prompt BTVN 1 đến BTVN 15</b> (mục 5.2 đến mục 9.1), không nhảy cóc: bước sau dùng kết quả của bước trước. Làm liền trong một phiên Claude Code, xong đối chiếu số với bảng tự chấm ở mục 9.3. Ai đã có dữ liệu khảo sát thật thì làm xong bài mẫu rồi thay bằng file của mình.</p></div>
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
  <li><b>Mở phiên Claude Code mới trong thư mục dự án.</b> Từ bước này đến hết BTVN 15, làm liền trong phiên này.</li>
  <li><b>Cho Claude đọc file và phân loại biến.</b>
<div class="prompt" data-nguon="btvn" data-label="BTVN 1. Đọc file CSV và phân loại biến" data-file="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/khao-sat-doi-moi-dnnvv.csv"><pre>Hãy đọc file khao-sat-doi-moi-dnnvv.csv:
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
<div class="prompt" data-nguon="btvn" data-label="BTVN 2. Tìm lỗi và làm sạch listwise" data-file="03-buoi-03-phan-tich-du-lieu-va-bao-cao/demo/khao-sat/khao-sat-doi-moi-dnnvv.csv"><pre>Trên file dữ liệu khao-sat-doi-moi-dnnvv.csv, hãy thực hiện quy trình kiểm tra chất lượng dữ liệu:
1. Đếm số ô trống (missing) trên từng cột và cho biết mã phiếu vi phạm.
2. Quét các giá trị ngoài khoảng thang đo Likert [1, 5] ở tất cả 12 item, chỉ rõ mã phiếu (ID), tên cột và giá trị sai lệch.
3. Kiểm tra các nhãn không nhất quán ở biến định danh hoặc dòng trùng lặp hoàn toàn.
4. Đề xuất quy trình làm sạch theo phương pháp listwise deletion: Nêu rõ tổng số quan sát bị loại theo từng lý do, và xác định chính xác số quan sát sạch còn lại để đưa vào phân tích.
Trình bày bằng các bảng đối soát chi tiết.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>14 ô trống nằm rải rác ở 14 phiếu khác nhau. 4 giá trị ngoài thang: <code>R045</code> có <code>DL3</code> = 0, <code>R110</code> có <code>KS1</code> = 0, <code>R077</code> có <code>IP2</code> = 7, <code>R203</code> có <code>IP4</code> = 9. Không có nhãn lệch hay dòng trùng. Loại 18 phiếu, còn <b>302 quan sát sạch</b>.</p></div>

<h3 id="b3-5-5">5.5. Thao tác: lưu bộ dữ liệu sạch kèm từ điển biến</h3>
<p>Kết quả làm sạch mới nằm trong hội thoại. Bước này lưu nó thành file để dùng lại và để người khác kiểm tra được. <b>Từ điển biến</b> (codebook) là bảng giải thích từng cột: tên, ý nghĩa, giá trị hợp lệ, thuộc khái niệm nào. Hội đồng hay người phản biện đọc từ điển biến là hiểu dữ liệu của bạn mà không cần hỏi lại.</p>
<div class="prompt" data-nguon="btvn" data-label="BTVN 3. Lưu dữ liệu sạch và từ điển biến"><pre>Từ kết quả làm sạch ở trên, hãy lưu bộ dữ liệu sạch (302 quan sát) thành một file CSV mới trong thư mục du-lieu/, đặt tên theo quy tắc đánh số thứ tự. Giữ nguyên file gốc khao-sat-doi-moi-dnnvv.csv, không sửa, không xóa.
Sau đó tạo file từ điển biến (codebook) dạng markdown trong cùng thư mục, gồm:
1. Bảng mô tả từng cột: tên cột, ý nghĩa, loại biến (định danh, nhân khẩu học, item Likert), các giá trị hợp lệ, thuộc khái niệm nào.
2. Ghi chú quy trình làm sạch: số phiếu bị loại theo từng lý do, mã các phiếu bị loại, số quan sát còn lại.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Thư mục <code>du-lieu/</code> có: file gốc còn nguyên, file CSV sạch 302 dòng và file từ điển biến <code>.md</code>, hai file mới đều mang số thứ tự. Đối chiếu từ điển biến với bảng mô tả dữ liệu mẫu ở mục 5.1.</p></div>
`
    },
    {
      id: "b3-phan-6",
      badge: "BTVN",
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
<div class="prompt" data-nguon="btvn" data-label="BTVN 4. Bảng nhân khẩu học và Mean/SD"><pre>Dựa trên bộ dữ liệu đã làm sạch (302 quan sát sạch):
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
<div class="prompt" data-nguon="btvn" data-label="BTVN 5. Tính Cronbach's Alpha 3 thang đo"><pre>Trên bộ dữ liệu 302 quan sát đã làm sạch, hãy tính toán kiểm định độ tin cậy thang đo Cronbach's Alpha cho 3 khái niệm:
1. Thang đo Lãnh đạo số (DL): Gồm DL1, DL2, DL3, DL4.
2. Thang đo Chia sẻ tri thức (KS): Gồm KS1, KS2, KS3, KS4.
3. Thang đo Hiệu quả đổi mới (IP): Gồm IP1, IP2, IP3, IP4.

Với mỗi thang đo, hãy báo cáo:
- Hệ số Cronbach's Alpha tổng thể.
- Bảng chi tiết từng item: Trung bình thang nếu loại item, Phương sai thang nếu loại item, Tương quan biến - tổng hiệu chỉnh (Corrected Item-Total Correlation), và Cronbach's Alpha nếu loại item (Alpha if item deleted).
- Đưa ra nhận xét đánh giá độ tin cậy theo ngưỡng chuẩn học thuật (ngưỡng 0.70 và tương quan biến tổng 0.30).</pre></div></li>
  <li><b>Nhờ Claude viết đoạn diễn giải để đưa vào luận án.</b>
<div class="prompt" data-nguon="btvn" data-label="BTVN 6. Diễn giải kết quả Alpha cho hội đồng"><pre>Dựa trên kết quả Cronbach's Alpha ở trên, hãy viết một đoạn văn giải thích học thuật ngắn gọn (khoảng 150-200 từ) để đưa vào Luận án hoặc thuyết trình trước Hội đồng:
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
      badge: "BTVN",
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
<div class="prompt" data-nguon="btvn" data-label="BTVN 7. Hồi quy tuyến tính đơn DL -&gt; IP"><pre>1. Tính biến đại diện (Composite variable) cho mỗi khái niệm bằng giá trị trung bình cộng của 4 item tương ứng:
   - DL = Mean(DL1, DL2, DL3, DL4)
   - KS = Mean(KS1, KS2, KS3, KS4)
   - IP = Mean(IP1, IP2, IP3, IP4)
2. Chạy mô hình hồi quy tuyến tính đơn kiểm định tác động tổng thể: Biến phụ thuộc IP theo Biến độc lập DL.
3. Báo cáo bảng kết quả gồm: Hệ số hồi quy chưa chuẩn hóa (B), Sai số chuẩn (SE), Hệ số Beta chuẩn hóa, Giá trị thống kê t, Mức ý nghĩa p-value, Hệ số xác định R² và R² hiệu chỉnh, Thống kê kiểm định F.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>B ≈ 0.52 (SE ≈ 0.05), Beta chuẩn hóa ≈ 0.50, t ≈ 9.9, p &lt; 0.001, R² ≈ 0.25. Nghĩa là trong mẫu này, Lãnh đạo số giải thích được khoảng 25% sự khác biệt về Hiệu quả đổi mới giữa các người trả lời.</p></div>

<h3 id="b3-7-4">7.4. Thao tác: kiểm định trung gian Bootstrap 95%</h3>
<div class="prompt" data-nguon="btvn" data-label="BTVN 8. Kiểm định trung gian Bootstrap 95%"><pre>Thực hiện quy trình kiểm định vai trò trung gian của Chia sẻ tri thức (KS) trong mối quan hệ giữa Lãnh đạo số (DL) và Hiệu quả đổi mới (IP) theo phương pháp Bootstrap 95% (Preacher &amp; Hayes):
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
<div class="prompt" data-nguon="btvn" data-label="BTVN 9. Viết thảo luận kết quả có hedging"><pre>Dựa trên kết quả hồi quy và kiểm định trung gian ở trên, hãy viết một đoạn thảo luận kết quả nghiên cứu (khoảng 300 từ) áp dụng kỹ thuật Hedging chuẩn học thuật:
- Nêu rõ mối liên hệ thuận giữa DL, KS và IP.
- Giải thích ý nghĩa của vai trò trung gian một phần của KS trong bối cảnh DNNVV.
- Nhắc lại rõ ràng tính chất của dữ liệu cắt ngang, từ chối khẳng định quan hệ nhân quả tuyệt đối, và diễn đạt bằng các thuật ngữ cẩn trọng: "cho thấy", "có mối liên hệ thuận", "ủng hộ giả thuyết".</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Đoạn văn dùng các cụm "có liên hệ thuận", "cho thấy", "ủng hộ giả thuyết"; có câu nói rõ dữ liệu cắt ngang chưa cho phép kết luận nhân quả; không có chữ "chứng minh", "gây ra".</p></div>
`
    },
    {
      id: "b3-phan-8",
      badge: "BTVN",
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
<div class="prompt" data-nguon="btvn" data-label="BTVN 10. Lập báo cáo phân tích 8 phần"><pre>Dựa trên toàn bộ kết quả đã phân tích ở các bước trước (Làm sạch 302 mẫu, Nhân khẩu học, Mean/SD, Cronbach's Alpha, Hồi quy, Bootstrap trung gian):
Hãy tổng hợp và lập một Báo cáo Kết quả Phân tích Dữ liệu hoàn chỉnh theo đúng cấu trúc 8 phần học thuật chuẩn mực.
Yêu cầu:
- Tên file lưu tại thư mục hiện tại theo đúng Super Rule đánh số thứ tự tuần tự: 03_bao-cao-phan-tich-du-lieu.md.
- Toàn bộ các bảng số liệu phải được điền số thật, chính xác 100% từ kết quả đã chạy.
- Văn phong học thuật, khách quan, áp dụng triệt để kỹ thuật Hedging.</pre></div></li>
  <li><b>Viết lại phần Hạn chế cho trung thực và thuyết phục.</b> Báo cáo không có phần hạn chế là báo cáo thiếu trung thực. Hội đồng đánh giá cao tác giả tự chỉ ra điểm yếu trong thiết kế của mình.
<div class="prompt" data-nguon="btvn" data-label="BTVN 11. Viết phần hạn chế nghiên cứu"><pre>Hãy viết lại Phần 7 (Hạn chế của nghiên cứu) trong báo cáo 03_bao-cao-phan-tich-du-lieu.md một cách sâu sắc và trung thực, tập trung vào 3 hạn chế kinh điển:
1. Thiết kế dữ liệu cắt ngang (Cross-sectional design): Chỉ phản ánh tại một thời điểm, chưa theo dõi được sự thay đổi theo thời gian (Longitudinal).
2. Phương pháp chọn mẫu thuận tiện (Convenience sampling): Hạn chế khả năng khái quát hóa toàn bộ nền kinh tế.
3. Sai lệch do tự báo cáo (Self-report bias &amp; Common Method Bias): Người trả lời tự chấm điểm có thể có xu hướng đánh giá tích cực hơn thực tế.
Với mỗi hạn chế, nêu rõ tác động của nó tới phạm vi áp dụng kết quả và đề xuất giải pháp cho các nghiên cứu tiếp theo.</pre></div></li>
  <li><b>Rà các câu nói quá.</b> Quy trình <code>kiem-tra-hedging</code> trong skill <code>academic-writing</code> làm đúng việc này.
<div class="prompt" data-nguon="btvn" data-label="BTVN 12. Rà câu chữ nói quá trong báo cáo"><pre>Hãy rà soát toàn bộ văn bản trong file 03_bao-cao-phan-tich-du-lieu.md và chỉ ra tất cả những câu có dấu hiệu phóng đại (Overclaiming / Hyping), ví dụ dùng các từ: "chứng minh", "khẳng định chắc chắn", "gây ra", "tạo nên".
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
<div class="prompt" data-nguon="btvn" data-label="BTVN 13. Làm mượt văn giữ nguyên số liệu"><pre>Dưới đây là đoạn thảo luận kết quả nghiên cứu do chính tôi soạn thảo. Hãy giúp tôi chỉnh sửa văn phong học thuật để câu văn mạch lạc, chặt chẽ, trang trọng hơn theo chuẩn bài báo Scopus/Luận án:
NGUYÊN TẮC BẮT BUỘC:
- Giữ nguyên 100% toàn bộ các số liệu thống kê (Beta = 0.50, p &lt; 0.001, Bootstrap indirect = 0.15).
- Không được tự ý đưa thêm các luận điểm hoặc giả định mới nằm ngoài văn bản gốc của tôi.
- Tôi sẽ khai báo minh bạch việc sử dụng AI hỗ trợ ngôn ngữ ở cuối tài liệu.

Đoạn văn gốc của tôi:
[Dán đoạn văn bạn tự viết hoặc đoạn thảo luận kết quả vào đây]</pre></div></li>
  <li><b>Thêm tuyên bố khai báo sử dụng AI.</b> Nhiều nhà xuất bản lớn đã có quy định về việc khai báo AI. Một khai báo tốt nêu rõ công cụ nào, dùng làm việc gì, và tác giả chịu trách nhiệm toàn bộ nội dung.
<div class="prompt" data-nguon="btvn" data-label="BTVN 14. Thêm tuyên bố khai báo dùng AI"><pre>Hãy viết một Tuyên bố Khai báo Sử dụng Trí tuệ Nhân tạo (AI Disclosure Statement) chuẩn mực song ngữ (Việt - Anh) và bổ sung vào Mục 8 của file 03_bao-cao-phan-tich-du-lieu.md với nội dung:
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
      badge: "BTVN",
      title: "Xuất Word, HTML và tự chấm kết quả",
      html: `
<h3 id="b3-9-1">9.1. Thao tác: xuất báo cáo sang Word</h3>
<p>Báo cáo Markdown tiện để Claude đọc và sửa. Khi nộp cho thầy hướng dẫn hay hội đồng, bạn cần bản Word đúng thể thức.</p>
<div class="prompt" data-nguon="btvn" data-label="BTVN 15. Xuất báo cáo sang Word"><pre>Hãy chuyển đổi file báo cáo 03_bao-cao-phan-tich-du-lieu.md thành một file Word (.docx) lưu tại thư mục hiện tại với tên đúng chuẩn Super Rule (ví dụ: 04_bao-cao-ket-qua-phan-tich.docx):
- BẮT BUỘC 100% sử dụng phông chữ Times New Roman.
- Cỡ chữ 13, giãn dòng 1.3 - 1.5 lines, lề trang chuẩn A4 (Trên 2cm, Dưới 2cm, Trái 3cm, Phải 2cm).
- Các bảng biểu có viền rõ ràng, tiêu đề bảng in đậm phía trên, ghi chú nguồn phía dưới.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>File <code>.docx</code> mang số thứ tự, mở bằng Word thấy phông Times New Roman, lề A4 đúng yêu cầu, bảng có viền và tiêu đề. Kiểm tra lại vài con số trong bảng so với file <code>.md</code>.</p></div>

<h3 id="b3-9-2">9.2. Thao tác: bản HTML có biểu đồ</h3>
<p>Bản HTML mở bằng trình duyệt, có biểu đồ, hợp để trình chiếu khi báo cáo tiến độ hoặc gửi nhanh cho người hướng dẫn xem. Xem trước sản phẩm mẫu bên dưới để biết kết quả trông thế nào.</p>
<div class="prompt" data-nguon="them" data-label="BTVN thêm 1. Xuất báo cáo HTML có biểu đồ"><pre>Từ file báo cáo 03_bao-cao-phan-tich-du-lieu.md, hãy tạo thêm một bản báo cáo HTML mở được bằng trình duyệt, lưu tại thư mục hiện tại, đặt tên theo quy tắc đánh số thứ tự:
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
<div class="prompt" data-nguon="them" data-label="BTVN thêm 2. Đóng vai phản biện chất vấn nghiên cứu"><pre>Hãy đóng vai một Vị Phản biện khó tính và sắc sảo trong Hội đồng Đánh giá Luận án Tiến sĩ:
1. Đặt ra 3 câu hỏi chất vấn hóc búa nhất nhắm vào các điểm yếu phương pháp luận trong báo cáo vừa rồi (về việc dùng dữ liệu cắt ngang để kiểm định trung gian, về cỡ mẫu 302 doanh nghiệp, về nguy cơ sai lệch phương pháp chung Common Method Bias).
2. Đề xuất cho tôi câu trả lời thông minh, khiêm tốn nhưng chặt chẽ về mặt học thuật để thuyết phục Hội đồng.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>3 câu hỏi chất vấn nhắm đúng điểm yếu của thiết kế, kèm gợi ý trả lời thừa nhận hạn chế và nêu cách khắc phục. Lưu lại để dùng khi chuẩn bị bảo vệ ở Buổi 4.</p></div>
`
    },
    {
      id: "b3-bai-tap",
      badge: "Bài tập",
      title: "Bài tập về nhà và chuẩn bị buổi sau",
      html: `
<h3 id="b3-bai-tap-1">1. Bài tập về nhà</h3>
<p>Bài 1-3 làm trên đề tài thật của bạn, không dùng đề tài mẫu. Nhớ gõ "chốt buổi" sau mỗi lần làm để nhật ký trên Notion ghi lại tiến độ.</p>
<h4>Bài 1: Nạp đủ 20 nguồn (30 phút)</h4>
<ul>
  <li>Bổ sung notebook lên ít nhất 20 nguồn thật.</li>
  <li>Cập nhật bảng Kho tài liệu trên Notion bằng prompt 3.26.</li>
</ul>
<h4>Bài 2: Xử lý [CẦN NGUỒN] (45 phút)</h4>
<ul>
  <li>Tự kiểm từng chỗ [CẦN NGUỒN] bằng Google Scholar hoặc DOI.</li>
  <li>Kiểm xong đánh dấu hoàn thành trong bảng Việc cần làm trên Notion.</li>
</ul>
<h4>Bài 3: Kiểm chéo ma trận (30 phút)</h4>
<ul>
  <li>Chạy prompt 3.21 (Data Table), so với ma trận của bạn.</li>
  <li>Mỗi chỗ lệch, mở đoạn gốc xem bên nào đúng và sửa.</li>
</ul>
<h4>Bài 4: Phân tích dữ liệu định lượng (BTVN, khoảng 60-90 phút)</h4>
<ul>
  <li>Tải file <code>khao-sat-doi-moi-dnnvv.csv</code> ở mục 5.1, chép vào thư mục dữ liệu của dự án.</li>
  <li>Mở phiên Claude Code mới, đưa file vào và chạy lần lượt <b>từ prompt BTVN 1 đến BTVN 15</b>: làm sạch, mô tả, Alpha, hồi quy, trung gian, báo cáo 8 phần, khai báo AI, xuất Word.</li>
  <li>Đối chiếu mọi con số với bộ số tự chấm ở mục 9.3.</li>
</ul>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Nếu thử với dữ liệu đề tài thật, xóa hoặc mã hóa thông tin nhận diện người trả lời (họ tên, số điện thoại, email) trước khi đưa cho Claude, và chỉ dùng trong phạm vi đã được người tham gia đồng ý. Tài liệu chưa công bố thì không nạp lên NotebookLM bằng tài khoản cá nhân.</p></div>

<h3 id="b3-bai-tap-2">2. Tự kiểm tra sau buổi</h3>
<p><b>Tự tay làm được:</b></p>
<ul>
  <li>Một notebook đã nạp nhiều nguồn thật, nối với Claude (hoặc dùng bản web).</li>
  <li>CLAUDE.md có quy tắc: nhiều nguồn thì hỏi notebook, chỉ viết từ đoạn trích.</li>
  <li>File research gap đã đối chiếu đoạn trích, kiểm 3 khẳng định quan trọng.</li>
  <li>Ma trận tài liệu, dàn ý, bản tổng quan APA 7 và bản Word.</li>
  <li>Một skill xuất Word đã chạy thử được.</li>
  <li>Workspace Notion có kho tài liệu, việc cần làm, nhật ký.</li>
  <li>(BTVN) Bộ dữ liệu sạch 302 quan sát và báo cáo phân tích 8 phần xuất Word, số khớp bảng tự chấm.</li>
</ul>
<p><b>Hiểu để dùng sau:</b></p>
<ul>
  <li>Vì sao nhiều nguồn thì để NotebookLM giữ kho, Claude hỏi qua MCP.</li>
  <li>Hỏi trên nguồn thật ít bịa hơn, nhưng vẫn có thể diễn giải quá tay.</li>
  <li>Câu hỏi gộp dễ sót, nên hỏi từng nguồn khi cần đủ.</li>
  <li>Cầu nối không chính thức: kẹt thì dùng bản web.</li>
  <li>Kiểm chứng nguồn luôn là việc của bạn.</li>
</ul>

<h3 id="b3-bai-tap-3">3. Chuẩn bị Buổi 4</h3>
<p>Buổi 4: đội agent chuyên trách làm việc song song trên chính kho nguồn và bản thảo hôm nay. Mang theo:</p>
<ul>
  <li><b>Notebook đề tài:</b> kho nguồn đã nạp và kết nối vẫn chạy. Cầu nối báo hết phiên thì đăng nhập lại trước buổi.</li>
  <li><b>Project và bản thảo:</b> ma trận, research gap, bản tổng quan, skill xuất Word trong project Buổi 1.</li>
  <li><b>Nhật ký Notion:</b> danh sách việc còn dở, để buổi sau giao cho các agent xử lý.</li>
</ul>
`
    }
  ]
});

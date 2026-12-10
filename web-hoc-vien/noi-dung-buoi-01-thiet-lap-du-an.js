/*
 * Nội dung Buổi 1 - Thiết lập dự án nghiên cứu với Claude Code cho workbook học viên.
 * Nguồn: lộ trình trên landing page, bài giảng 01-buoi-01-thiet-lap-du-an-luan-an/buoi-01-thiet-lap-du-an-luan-an.md,
 * slide Buổi 1, prompt giảng viên gõ trên lớp CESK7 (mục 1.1 đến 1.7), bộ skill trong bo-skill/.
 */
(window.WORKBOOK_SESSIONS = window.WORKBOOK_SESSIONS || []).push({
  id: "buoi-1",
  number: 1,
  navTitle: "Thiết lập dự án",
  title: "Thiết lập dự án nghiên cứu với Claude Code",
  lead: "Từ những cuộc trò chuyện rời rạc đến một dự án nghiên cứu có bối cảnh, quy tắc và cấu trúc thống nhất. Bạn mở Claude Code trên Claude Desktop, viết CLAUDE.md cho riêng mình, dựng cây thư mục và cài bộ skill nghiên cứu của khóa.",
  deliverable: "Một dự án nghiên cứu cá nhân trên Claude Code, gồm tệp CLAUDE.md cho đề tài, cây thư mục chuẩn có index.md và bộ 10 skill nghiên cứu đã cài.",
  docs: [
    { label: "Bài giảng Buổi 1", href: "https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/01-buoi-01-thiet-lap-du-an-luan-an/buoi-01-thiet-lap-du-an-luan-an.md" },
    { label: "Slide Buổi 1", href: "01-buoi-01-thiet-lap-du-an-luan-an/buoi-01-slide-thiet-lap-du-an-luan-an.html" }
  ],
  sections: [
    {
      id: "b1-phan-0",
      badge: "Phần 0",
      title: "Buổi này giúp bạn làm được gì",
      html: `
<p>Hôm nay bạn biến một thư mục trống trên máy thành một "văn phòng nghiên cứu", nơi Claude làm việc cùng bạn suốt khóa học và cả quá trình viết luận văn, luận án hay bài báo khoa học. Bạn không cần biết lập trình: gần như mọi việc là gõ yêu cầu bằng tiếng Việt, đọc kết quả và bấm cho phép khi Claude xin tạo tệp.</p>

<h3 id="b1-0-1">0.1. Bốn thứ bạn mang về sau buổi học</h3>
<div class="cards">
  <div class="card"><h4>Dự án nghiên cứu trên Claude Code</h4><p>Một thư mục riêng trên máy, mở trong Claude Code. Cả bốn buổi đều làm việc ngay trong thư mục này.</p></div>
  <div class="card"><h4>Tệp CLAUDE.md cho đề tài</h4><p>Tờ dặn dò ghi bạn là ai, làm đề tài gì, viết bằng ngôn ngữ nào, trích dẫn theo chuẩn nào và những điều Claude không được làm.</p></div>
  <div class="card"><h4>Cây thư mục dự án chuẩn</h4><p>Các ngăn xếp theo giai đoạn nghiên cứu, kèm tệp <code>index.md</code> làm mục lục để Claude tìm đúng chỗ.</p></div>
  <div class="card"><h4>Bộ Skill nghiên cứu đã cài</h4><p>10 skill của khóa nằm trong <code>.claude/skills/</code>, từ tổng quan tài liệu, phân tích dữ liệu đến chuẩn bị bảo vệ.</p></div>
</div>

<h3 id="b1-0-2">0.2. Mạch thao tác của buổi</h3>
<div class="flow"><span>Mở Claude Code</span><span>Hiểu CLAUDE.md</span><span>Tạo CLAUDE.md</span><span>Cây thư mục và index.md</span><span>Tinh chỉnh</span><span>Cài bộ skill</span><span>Kiểm tra ở phiên mới</span></div>
<p>Mỗi bước có prompt chép sẵn, kèm phần "Kết quả mong đợi" để bạn tự biết mình làm đúng chưa. Cứ làm tuần tự từ trên xuống. Không cần hiểu hết mọi thứ ngay trong buổi đầu: bạn sẽ gặp lại các khái niệm này ở những buổi sau.</p>

<h3 id="b1-0-3">0.3. Chuẩn bị trước buổi học</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Thứ cần có</th><th>Ghi chú</th></tr></thead>
  <tbody>
    <tr><td>Ứng dụng Claude Desktop</td><td>Tải từ trang chính thức của Claude, cài như phần mềm bình thường trên Windows hoặc macOS.</td></tr>
    <tr><td>Tài khoản Claude gói trả phí</td><td>Claude Code cần gói trả phí (Pro hoặc Max). Đăng nhập sẵn trên Claude Desktop trước giờ học.</td></tr>
    <tr><td>Một thư mục trống cho dự án</td><td>Đặt tên không dấu, không dấu cách, ví dụ <code>du-an-nghien-cuu</code>. Để ở chỗ dễ tìm, ví dụ trong thư mục Documents.</td></tr>
    <tr><td>Thông tin về công việc nghiên cứu</td><td>Họ tên, đơn vị công tác, công việc hằng ngày, đề tài hoặc 2-3 hướng bạn đang quan tâm. Dùng ngay ở Phần 2.</td></tr>
    <tr><td>(Tùy chọn) Git và Python</td><td>Chưa có cũng không sao. Mục 1.6 nhờ chính Claude kiểm tra và hướng dẫn cài.</td></tr>
  </tbody>
</table></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Nếu chưa cài xong Claude Desktop hoặc chưa đăng nhập được, hãy vào lớp sớm 15 phút để trợ giảng hỗ trợ. Buổi học đi nhanh, thiếu bước đầu sẽ khó theo các bước sau.</p></div>
`
    },
    {
      id: "b1-phan-1",
      badge: "Phần 1",
      title: "Làm quen Claude Code trên Claude Desktop",
      html: `
<h3 id="b1-1-1">1.1. Từ trò chuyện rời rạc đến một dự án nghiên cứu</h3>
<p>Nhiều người dùng AI cho nghiên cứu theo kiểu: mở một cuộc trò chuyện mới, dán một đoạn văn, hỏi, rồi đóng. Lần sau lại phải kể lại từ đầu: tôi là ai, đề tài gì, trích dẫn theo chuẩn nào. Tài liệu nằm rải rác trên máy, AI không nhìn thấy, nên dễ "bịa" tên tác giả hay số liệu khi không có nguồn để đối chiếu.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Trò chuyện rời rạc giống gọi điện cho một chuyên gia tư vấn mà lần nào cũng gặp người mới: bạn phải kể lại toàn bộ câu chuyện. Claude Code trong thư mục dự án giống có một trợ lý nghiên cứu ngồi ngay tại văn phòng của bạn: có tủ hồ sơ, có sổ nội quy dán trên bàn, sáng nào vào làm cũng đọc sổ trước rồi mới bắt tay vào việc.</p></div>
<div class="table-wrap"><table>
  <thead><tr><th>Tiêu chí</th><th>Trò chuyện rời rạc</th><th>Dự án trên Claude Code</th></tr></thead>
  <tbody>
    <tr><td>Bối cảnh đề tài</td><td>Gõ lại mỗi lần</td><td>Ghi một lần trong CLAUDE.md, Claude tự đọc mỗi phiên</td></tr>
    <tr><td>Tài liệu</td><td>Sao chép, dán từng đoạn</td><td>Claude đọc trực tiếp tệp trong thư mục (Word, PDF, Excel...)</td></tr>
    <tr><td>Kết quả</td><td>Nằm trong khung chat, phải tự chép ra</td><td>Lưu thành tệp, đúng thư mục</td></tr>
    <tr><td>Nguồn trích dẫn</td><td>Dễ bịa khi không có tài liệu</td><td>Có quy tắc buộc đối chiếu tệp nguồn, không có thì báo</td></tr>
    <tr><td>Việc lặp lại</td><td>Dặn lại từng bước mỗi lần</td><td>Đóng gói thành skill, gọi lại khi cần</td></tr>
  </tbody>
</table></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>AI không làm hộ luận án. Bạn vẫn là tác giả, là người quyết định và chịu trách nhiệm cho từng câu chữ, từng con số. Claude là trợ lý giúp bạn làm nhanh hơn, ngăn nắp hơn và ít sai sót vặt hơn.</p></div>

<h3 id="b1-1-2">1.2. Phần Chat và phần Code trong Claude Desktop</h3>
<p>Ứng dụng Claude Desktop có nhiều phần. Ở khóa này, bạn cần phân biệt hai phần: Chat (trò chuyện thông thường) và Code (Claude Code).</p>
<div class="table-wrap"><table>
  <thead><tr><th></th><th>Phần Chat</th><th>Phần Code (Claude Code)</th></tr></thead>
  <tbody>
    <tr><td>Dùng để</td><td>Hỏi đáp nhanh, dịch đoạn văn, trao đổi ý tưởng</td><td>Làm việc trên một thư mục cụ thể trong máy bạn</td></tr>
    <tr><td>Nhìn thấy tệp trong máy</td><td>Không, phải tải lên từng tệp</td><td>Có, mọi tệp trong thư mục bạn chọn</td></tr>
    <tr><td>Tạo, sửa tệp</td><td>Không trực tiếp</td><td>Có, sau khi xin phép bạn</td></tr>
    <tr><td>Ghi nhớ bối cảnh dự án</td><td>Chủ yếu trong từng cuộc trò chuyện</td><td>Qua tệp CLAUDE.md trong thư mục</td></tr>
    <tr><td>Dùng trong khóa này</td><td>Thỉnh thoảng</td><td>Hầu hết các buổi</td></tr>
  </tbody>
</table></div>
<p>Trong workbook này, "Claude Code" hiểu là phần Code của ứng dụng Claude Desktop.</p>

<h3 id="b1-1-3">1.3. Mở Claude Code và chọn thư mục dự án</h3>
<ol class="steps">
  <li><b>Tạo thư mục dự án.</b> Trong File Explorer (Windows) hoặc Finder (macOS), tạo một thư mục trống, ví dụ <code>du-an-nghien-cuu</code>. Tên không dấu, không dấu cách giúp tránh lỗi đường dẫn về sau.</li>
  <li><b>Mở Claude Desktop và đăng nhập.</b> Dùng tài khoản gói trả phí của bạn.</li>
  <li><b>Vào phần Code.</b> Chuyển từ phần trò chuyện thông thường sang phần Code của ứng dụng.</li>
  <li><b>Chọn thư mục dự án.</b> Khi ứng dụng hỏi thư mục làm việc, chọn đúng thư mục vừa tạo. Từ giờ Claude làm việc bên trong thư mục này.</li>
  <li><b>Gõ thử một câu.</b> Ví dụ: "Chào bạn, bạn đang làm việc trong thư mục nào?". Claude cần trả lời bằng tiếng Việt và nêu đúng tên thư mục.</li>
</ol>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude trả lời bằng tiếng Việt và nêu đúng tên thư mục dự án của bạn. Thư mục còn trống, chưa có tệp nào.</p></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Không chọn cả ổ đĩa, cả thư mục Documents hay Desktop làm thư mục dự án. Claude có thể đọc và sửa mọi thứ bên trong thư mục bạn chọn, nên hãy dành riêng một thư mục cho dự án nghiên cứu.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Tên và vị trí các nút trên Claude Desktop có thể thay đổi theo phiên bản. Nếu chưa tìm thấy phần Code hay chỗ chọn thư mục, xem slide của buổi hoặc hỏi trợ giảng.</p></div>
<details class="acc"><summary>Nếu bạn dùng VS Code</summary><div class="acc-body">
<p>Bài giảng gốc hướng dẫn trên VS Code. Cách này cho kết quả như nhau: Claude Code trong VS Code và trong Claude Desktop cùng đọc CLAUDE.md và <code>.claude/skills/</code> của thư mục dự án, nên mọi prompt trong workbook dùng y nguyên.</p>
<ol class="steps">
  <li><b>Mở thư mục dự án.</b> Mở VS Code, chọn menu File -&gt; Open Folder, chọn thư mục dự án rồi bấm Open. Bên trái hiện tên thư mục, còn trống.</li>
  <li><b>Mở khung Claude Code.</b> Bấm biểu tượng tia sáng (Spark) ở thanh dọc bên trái. Khung trò chuyện hiện ra, đây là nơi gõ yêu cầu. Đăng nhập bằng tài khoản Pro hoặc Max nếu được hỏi.</li>
  <li><b>Chưa thấy biểu tượng?</b> Bấm Ctrl + Shift + X (macOS: Cmd + Shift + X) để mở Extensions, tìm "Claude Code" của Anthropic, kiểm tra đã cài và đăng nhập, rồi đóng và mở lại VS Code.</li>
</ol>
</div></details>

<h3 id="b1-1-4">1.4. Giữ kín dữ liệu nghiên cứu</h3>
<p>Đề cương chưa công bố, dữ liệu phỏng vấn, dữ liệu khảo sát là tài sản của bạn và gắn với quy định đạo đức nghiên cứu. Trước khi đưa chúng vào AI, hãy kiểm tra cài đặt quyền riêng tư của tài khoản.</p>
<ol class="steps">
  <li><b>Mở phần cài đặt tài khoản (Settings)</b> trong Claude Desktop.</li>
  <li><b>Vào mục Privacy</b> (quyền riêng tư).</li>
  <li><b>Tắt tùy chọn cho phép dùng cuộc trò chuyện của bạn để cải thiện mô hình.</b> Tên chính xác của tùy chọn có thể khác đôi chút giữa các phiên bản.</li>
</ol>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Dù đã tắt tùy chọn trên, vẫn nên ẩn danh dữ liệu trước khi đưa vào AI: bỏ họ tên, số điện thoại, email của người tham gia khảo sát hay phỏng vấn. Làm theo quy định đạo đức nghiên cứu của trường hoặc cơ quan bạn.</p></div>

<h3 id="b1-1-5">1.5. Hộp xin phép, chế độ làm việc và phiên mới</h3>
<p>Ba điều nhỏ giúp bạn làm việc với Claude Code yên tâm hơn:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Khái niệm</th><th>Hiểu đơn giản</th><th>Bạn làm gì</th></tr></thead>
  <tbody>
    <tr><td>Hộp xin phép</td><td>Trước khi tạo, sửa tệp hay chạy lệnh, Claude hiện mô tả việc sắp làm và chờ bạn đồng ý.</td><td>Đọc mô tả rồi mới bấm cho phép (Allow). Thấy lạ, nhất là lệnh xóa hay di chuyển nhiều tệp, thì từ chối và hỏi lại.</td></tr>
    <tr><td>Chế độ làm việc</td><td>Claude Code có chế độ hỏi trước mỗi thao tác, chế độ tự nhận các chỉnh sửa tệp, và chế độ lập kế hoạch (Plan) chỉ đề xuất, chưa đụng vào tệp.</td><td>Buổi đầu giữ chế độ có hỏi xin phép. Dùng Plan khi muốn bàn kế hoạch trước. Không bật chế độ bỏ qua xin phép.</td></tr>
    <tr><td>Phiên làm việc</td><td>Mỗi phiên có giới hạn ghi nhớ ngắn hạn. Phiên càng dài, đọc càng nhiều tài liệu thì Claude càng dễ quên chi tiết ở đầu phiên.</td><td>Xong một việc thì mở phiên mới. Nhờ CLAUDE.md, phiên mới vẫn biết bạn là ai.</td></tr>
  </tbody>
</table></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Model và mức suy nghĩ: buổi này cứ để mặc định. Các buổi sau, giảng viên sẽ gợi ý khi nào nên chọn mức cao hơn cho việc khó như dựng khung lý thuyết.</p></div>

<h3 id="b1-1-6">1.6. Kiểm tra Git và Python (nếu cần)</h3>
<p>Git giúp Claude tải bộ skill của khóa từ GitHub về máy. Python được dùng ở các buổi sau để đổi tệp sang Markdown và phân tích dữ liệu. Chưa có cũng không sao: nhờ chính Claude kiểm tra và hướng dẫn cài. Nhớ sửa loại máy của bạn trước khi gửi.</p>
<div class="prompt" data-nguon="them" data-label="Kiểm tra và cài Git, Python"><pre>Hãy giúp tôi kiểm tra trên máy này đã có git và python chưa. Nếu thiếu, hãy hướng dẫn tôi cài từng cái một, từng bước, bằng tiếng Việt, cho người không rành kỹ thuật. Máy tôi dùng [macOS hoặc Windows, ghi đúng loại máy của bạn].</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude báo phiên bản git và python đang có trên máy, hoặc hướng dẫn cài từng bước bằng tiếng Việt. Khi Claude đề nghị chạy lệnh kiểm tra hay cài đặt, đọc mô tả rồi bấm cho phép.</p></div>
`
    },
    {
      id: "b1-phan-2",
      badge: "Phần 2",
      title: "CLAUDE.md: tờ dặn dò của dự án",
      html: `
<h3 id="b1-2-1">2.1. CLAUDE.md là gì và vì sao làm trước tiên</h3>
<p>CLAUDE.md là một tệp văn bản đặt ở gốc thư mục dự án. Mỗi khi bạn mở phiên làm việc trong thư mục này, Claude đọc tệp đó trước rồi mới làm việc. Nhờ vậy Claude luôn nhớ bạn là ai, đề tài là gì, viết bằng tiếng gì, trích dẫn theo chuẩn nào và những điều không được làm.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Bạn vừa nhận một trợ lý nghiên cứu mới. Việc đầu tiên không phải là giao bài, mà là đưa cho họ tờ giới thiệu: tôi là ai, đang làm đề tài gì, văn phòng có nội quy gì. CLAUDE.md chính là tờ giới thiệu đó, dán sẵn trên bàn làm việc của trợ lý.</p></div>
<p>Vì sao làm CLAUDE.md trước cây thư mục? Nếu vừa mở Claude đã bảo "tạo cây thư mục nghiên cứu", Claude không biết bạn làm luận văn hay bài báo, ngành nào, định lượng hay định tính, nên sẽ tạo một cây chung chung. Có CLAUDE.md rồi, Claude đọc nó và đề xuất cây thư mục hợp với đúng công việc của bạn.</p>
<p>Claude có ba cách "nhớ" bạn. CLAUDE.md là cách bền nhất cho một dự án:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Cách ghi nhớ</th><th>Nằm ở đâu</th><th>Giới hạn</th></tr></thead>
  <tbody>
    <tr><td>Nội dung trong phiên chat</td><td>Trong cuộc trò chuyện đang mở</td><td>Mất khi sang phiên mới</td></tr>
    <tr><td>Bộ nhớ của tài khoản</td><td>Trên tài khoản Claude của bạn</td><td>Nhớ thói quen chung, không gắn với từng đề tài, không đi theo thư mục dự án</td></tr>
    <tr><td>Tệp CLAUDE.md</td><td>Tệp thật trong thư mục dự án</td><td>Gắn chặt với dự án: chép sang máy khác hay gửi cho đồng nghiệp vẫn dùng được</td></tr>
  </tbody>
</table></div>

<h3 id="b1-2-2">2.2. Một CLAUDE.md tốt cho nghiên cứu gồm những gì</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Mục</th><th>Ví dụ nội dung</th></tr></thead>
  <tbody>
    <tr><td>Danh tính và bối cảnh</td><td>Họ tên, chuyên ngành, đơn vị, vai trò (nghiên cứu sinh, học viên cao học, giảng viên), người hướng dẫn</td></tr>
    <tr><td>Đề tài và mục tiêu</td><td>Tên đề tài, mục tiêu, câu hỏi nghiên cứu. Chưa chốt thì để <code>[CHỜ ĐIỀN]</code></td></tr>
    <tr><td>Ngôn ngữ và văn phong</td><td>Tiếng Việt học thuật, khách quan, không dùng emoji trong văn bản khoa học</td></tr>
    <tr><td>Chuẩn trích dẫn</td><td>APA 7, ví dụ (Nguyen et al., 2023), ghi DOI khi có</td></tr>
    <tr><td>Liêm chính học thuật</td><td>Không bịa trích dẫn, không bịa số liệu. Thiếu nguồn thì ghi <code>[CẦN BỔ SUNG NGUỒN]</code></td></tr>
    <tr><td>Định dạng tài liệu</td><td>Phông Times New Roman cho tài liệu xuất bản, theo quy định trình bày của trường</td></tr>
    <tr><td>Cấu trúc lưu trữ</td><td>Tệp tạo ra phải lưu đúng thư mục theo giai đoạn nghiên cứu</td></tr>
  </tbody>
</table></div>
<p>Tham khảo một CLAUDE.md mẫu của nghiên cứu sinh ngành Quản trị kinh doanh:</p>
<div class="files"><a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/01-buoi-01-thiet-lap-du-an-luan-an/demo/CLAUDE-mau.md" target="_blank" rel="noopener">CLAUDE.md mẫu cho luận án (.md)</a></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Quy tắc quan trọng nhất trong CLAUDE.md của người làm nghiên cứu là chống bịa: mọi số liệu và trích dẫn phải có trong tài liệu thật của dự án. Buổi 2 bạn sẽ siết chặt kỷ luật này khi phân tích bài báo.</p></div>

<h3 id="b1-2-3">2.3. Nhờ Claude giải thích CLAUDE.md</h3>
<p>Bắt đầu bằng việc hỏi chính Claude để hiểu tệp này. Gõ vào ô chat của Claude Code:</p>
<div class="prompt" data-nguon="lop" data-label="Hiểu CLAUDE.md là gì"><pre>Tôi chưa biết claude.md là gì, bạn giải thích đơn giản và dễ hiểu cho tôi</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude giải thích CLAUDE.md là tệp hướng dẫn được đọc ở đầu mỗi phiên, thường kèm ví dụ những gì nên ghi. Bước này chưa tạo tệp nào.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Tên chuẩn của tệp là <code>CLAUDE.md</code> (chữ in hoa). Bạn gõ chữ thường trong prompt, Claude vẫn hiểu đúng.</p></div>

<h3 id="b1-2-4">2.4. Tạo CLAUDE.md bằng câu hỏi trắc nghiệm</h3>
<p>Thay vì tự viết, bạn cho Claude vài thông tin cơ bản rồi để Claude hỏi lại bằng câu trắc nghiệm có gợi ý. Bạn chỉ việc chọn.</p>
<ol class="steps">
  <li><b>Chép prompt bên dưới vào ô chat.</b> Chưa gửi vội.</li>
  <li><b>Điền 3 dòng đầu.</b> Tên, đơn vị công tác, công việc hằng ngày. Ghi càng cụ thể càng tốt, ví dụ "nghiên cứu sinh ngành Quản trị kinh doanh, đang viết đề cương luận án" hoặc "giảng viên, mỗi năm viết 2 bài báo về giáo dục".</li>
  <li><b>Gửi và trả lời câu hỏi trắc nghiệm.</b> Claude hỏi lại vài câu, ví dụ ngôn ngữ viết, chuẩn trích dẫn, đề tài đã có chưa. Chọn đáp án hoặc gõ thêm ý của bạn.</li>
  <li><b>Đọc bản nháp rồi cho phép tạo tệp.</b> Claude trình bày nội dung dự kiến và xin phép tạo CLAUDE.md. Đọc lướt, thấy sai thì bảo sửa trước khi đồng ý.</li>
</ol>
<div class="prompt" data-nguon="lop" data-label="Tạo CLAUDE.md bằng câu hỏi trắc nghiệm"><pre>Tôi tên là: [tên của bạn]
Tôi đang công tác ở: [đơn vị công tác]
Công việc hằng ngày của tôi là: [mô tả công việc hằng ngày]
Bạn hãy hỏi tôi 1 số câu hỏi cần thiết, dạng trắc nghiệm có gợi ý, để thiết lập file claude.md trong thư mục dự án hiện tại để phục vụ cho công việc của tôi</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Chưa chốt đề tài? Cứ trả lời "chưa có", Claude sẽ để mục Đề tài dạng <code>[CHỜ ĐIỀN]</code>. Bạn điền sau trong bài tập về nhà.</p></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Ở gốc thư mục dự án xuất hiện tệp CLAUDE.md, ghi đúng tên, đơn vị, vai trò của bạn, ngôn ngữ viết, chuẩn trích dẫn (thường là APA 7) và các quy tắc liêm chính học thuật như không bịa trích dẫn, không bịa số liệu.</p></div>
<details class="acc"><summary>Gợi ý trả lời cho từng nhóm học viên</summary><div class="acc-body">
<ul>
  <li><b>Nghiên cứu sinh:</b> chuyên ngành, giai đoạn hiện tại (đề cương, tổng quan, thu thập dữ liệu, viết chương), phương pháp dự kiến (định lượng, định tính hay hỗn hợp), người hướng dẫn.</li>
  <li><b>Học viên cao học:</b> chuyên ngành, hạn nộp luận văn, quy định trình bày của trường.</li>
  <li><b>Giảng viên viết bài báo:</b> tạp chí định gửi, ngôn ngữ bài viết (tiếng Việt hay tiếng Anh), chuẩn trích dẫn tạp chí yêu cầu.</li>
</ul>
<p>Không chắc nên chọn gì, cứ hỏi lại Claude: "Với trường hợp của tôi, bạn khuyên chọn phương án nào, vì sao?".</p>
</div></details>
`
    },
    {
      id: "b1-phan-3",
      badge: "Phần 3",
      title: "Cây thư mục chuẩn và tệp index.md",
      html: `
<h3 id="b1-3-1">3.1. Vì sao cần cây thư mục theo giai đoạn</h3>
<p>Một luận án kéo dài 3-4 năm, một luận văn cũng mất cả năm, với hàng trăm tệp: bài báo, ghi chú đọc, dữ liệu, bản nháp, góp ý của người hướng dẫn. Không có chỗ để ngăn nắp thì cả bạn lẫn Claude đều mất thời gian tìm, và dễ nhầm bản cũ với bản mới.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Cây thư mục là tủ hồ sơ nhiều ngăn, mỗi ngăn dán nhãn theo một khâu nghiên cứu. Tệp <code>index.md</code> là tờ mục lục dán ở cửa tủ: ai mở tủ ra cũng biết ngăn nào chứa gì, không phải lục từng ngăn.</p></div>

<h3 id="b1-3-2">3.2. Cây thư mục mẫu cho luận văn, luận án và bài báo</h3>
<p>Dưới đây là cây thư mục tham khảo cho một luận án tiến sĩ. Cây của bạn có thể khác đôi chút tùy cách Claude đề xuất và tùy công việc, điều đó bình thường.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Thư mục hoặc tệp</th><th>Chứa gì</th></tr></thead>
  <tbody>
    <tr><td><code>CLAUDE.md</code></td><td>Tờ dặn dò: bối cảnh và quy tắc của dự án</td></tr>
    <tr><td><code>index.md</code></td><td>Mục lục các thư mục và tệp quan trọng, để Claude tìm nhanh</td></tr>
    <tr><td><code>.claude/skills/</code></td><td>Bộ skill nghiên cứu (cài ở Phần 6)</td></tr>
    <tr><td><code>.claude/agents/</code>, <code>.claude/commands/</code></td><td>Trợ lý chuyên trách và lệnh tắt, dùng ở các buổi sau</td></tr>
    <tr><td><code>de-cuong/</code></td><td>Đề cương, câu hỏi và giả thuyết nghiên cứu</td></tr>
    <tr><td><code>tong-quan-tai-lieu/</code></td><td>Ghi chú đọc, ma trận tổng hợp, khoảng trống nghiên cứu</td></tr>
    <tr><td><code>phuong-phap-nghien-cuu/</code></td><td>Thiết kế nghiên cứu, bảng hỏi, thang đo</td></tr>
    <tr><td><code>du-lieu/tho/</code></td><td>Dữ liệu gốc, giữ nguyên, không sửa trực tiếp</td></tr>
    <tr><td><code>du-lieu/da-xu-ly/</code></td><td>Dữ liệu đã làm sạch để phân tích</td></tr>
    <tr><td><code>phan-tich/</code></td><td>Kết quả phân tích, bảng, biểu đồ</td></tr>
    <tr><td><code>chuong/</code></td><td>Nội dung các chương</td></tr>
    <tr><td><code>tai-lieu-tham-khao/</code></td><td>Tệp PDF gốc của các nguồn, danh mục tài liệu tham khảo APA 7</td></tr>
    <tr><td><code>phu-luc/</code>, <code>cong-bo/</code></td><td>Phụ lục, các bài báo đã và sẽ công bố</td></tr>
    <tr><td><code>huong-dan-va-gop-y/</code>, <code>tien-do/</code>, <code>ban-nhap/</code></td><td>Góp ý của người hướng dẫn, kế hoạch tiến độ, bản nháp</td></tr>
  </tbody>
</table></div>
<p>Mỗi loại sản phẩm nghiên cứu cần cây thư mục khác nhau một chút:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Loại sản phẩm</th><th>Điểm khác của cây thư mục</th></tr></thead>
  <tbody>
    <tr><td>Luận văn thạc sĩ</td><td>Gọn hơn luận án: thường chỉ cần đề cương, tổng quan tài liệu, phương pháp, dữ liệu, các chương, tài liệu tham khảo và bản nháp.</td></tr>
    <tr><td>Luận án tiến sĩ</td><td>Đầy đủ như bảng trên, thêm ngăn cho bài công bố, góp ý của người hướng dẫn và kế hoạch tiến độ nhiều năm.</td></tr>
    <tr><td>Bài báo khoa học</td><td>Theo vòng đời một bài báo: bản thảo, dữ liệu và phân tích, tài liệu tham khảo, hồ sơ nộp tạp chí, ý kiến phản biện và bản sửa.</td></tr>
  </tbody>
</table></div>
<p>Bạn không cần tự nhớ các cây này. CLAUDE.md đã ghi vai trò của bạn, Claude sẽ đọc và đề xuất cây phù hợp.</p>

<h3 id="b1-3-3">3.3. index.md: mục lục để Claude tìm đúng chỗ</h3>
<p>Khi dự án lớn dần, mỗi lần cần một tệp mà Claude phải mở từng thư mục ra xem thì vừa chậm vừa tốn lượt dùng. Tệp <code>index.md</code> ghi sẵn thư mục nào chứa gì, tệp quan trọng nằm đâu. Claude đọc mục lục trước rồi đi thẳng tới đúng chỗ.</p>
<p>Điểm mấu chốt: mục lục phải luôn mới. Vì vậy trong prompt bên dưới, bạn dặn Claude ghi thêm một quy tắc vào CLAUDE.md: có tệp mới, thư mục mới thì tự cập nhật <code>index.md</code>.</p>

<h3 id="b1-3-4">3.4. Dựng cây thư mục và index.md</h3>
<ol class="steps">
  <li><b>Gửi prompt bên dưới.</b> Claude đọc lại CLAUDE.md rồi đề xuất cây thư mục theo vai trò, công việc của bạn.</li>
  <li><b>Xem đề xuất trước khi đồng ý.</b> Thiếu ngăn nào bạn cần, ví dụ thư mục cho bài báo đang viết song song, thì bảo Claude thêm.</li>
  <li><b>Cho phép tạo thư mục và tệp.</b> Claude sẽ xin phép vài lần: tạo thư mục, tạo <code>index.md</code>, sửa CLAUDE.md để ghi quy tắc cập nhật mục lục. Đọc mô tả rồi bấm cho phép.</li>
</ol>
<div class="prompt" data-nguon="lop" data-label="Dựng cây thư mục và file index.md"><pre>Đọc lại file claude.md cho tôi, sau đó bạn đề xuất cây thư mục phù hợp với vị trí vai trò công việc cho tôi, tạo giúp tôi file index.md để AI tiện tìm kiếm thư mục, file sau này, nhớ quy định nguyên tắc khi có file mới, thư mục mới thì tự động cập nhật vào index cho tôi</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Thư mục dự án có các thư mục con theo giai đoạn nghiên cứu, tệp <code>index.md</code> ở gốc liệt kê từng thư mục và công dụng, và CLAUDE.md có thêm quy tắc: khi có tệp, thư mục mới thì cập nhật <code>index.md</code>.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Muốn cây thư mục theo đúng loại sản phẩm, thêm một câu vào cuối prompt, ví dụ "Tôi đang viết luận văn thạc sĩ" hoặc "Tôi cần cây thư mục cho 2 bài báo đang viết song song". Bạn cũng có thể nhờ Claude đặt một tệp <code>README.md</code> ngắn trong mỗi thư mục để giải thích thư mục đó chứa gì.</p></div>
`
    },
    {
      id: "b1-phan-4",
      badge: "Phần 4",
      title: "Tinh chỉnh dự án: sửa CLAUDE.md, đổi tên, mở thư mục",
      html: `
<p>Bản đầu tiên hiếm khi vừa ý ngay. Ba prompt ngắn dưới đây giúp bạn chỉnh dự án theo ý mình. Đây cũng là thói quen nên giữ: CLAUDE.md và cây thư mục là thứ "sống", bạn sửa dần theo tiến độ nghiên cứu.</p>

<h3 id="b1-4-1">4.1. Bổ sung nội dung vào CLAUDE.md</h3>
<p>Nhớ ra một yêu cầu mới thì không cần tạo lại tệp từ đầu. Bảo Claude sửa đúng chỗ:</p>
<div class="prompt" data-nguon="lop" data-label="Bổ sung nội dung vào CLAUDE.md"><pre>Tôi muốn bạn sửa file claude.md, bổ sung [nội dung cần bổ sung]</pre></div>
<p>Một số nội dung người làm nghiên cứu hay bổ sung:</p>
<ul>
  <li>Tài liệu xuất bản (Word, PDF) dùng phông Times New Roman.</li>
  <li>Mọi trích dẫn theo APA 7, ghi DOI nếu có.</li>
  <li>Không bịa trích dẫn, không bịa số liệu; thiếu nguồn thì ghi <code>[CẦN BỔ SUNG NGUỒN]</code>.</li>
  <li>Viết tiếng Việt học thuật, không dùng emoji trong văn bản khoa học.</li>
  <li>Tên người hướng dẫn, hạn nộp đề cương, quy định trình bày của trường.</li>
</ul>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Sau khi Claude sửa, đọc lại CLAUDE.md: mở bằng một trình soạn thảo văn bản bất kỳ (Notepad, TextEdit), hoặc nhờ Claude đọc lại cho bạn.</p></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>CLAUDE.md nên ngắn gọn, rõ ràng. Quy tắc nào cũng ghi vào thì tệp dài, Claude khó bám hết. Chỉ ghi những điều thật sự cần Claude nhớ ở mọi phiên.</p></div>

<h3 id="b1-4-2">4.2. Đổi tên thư mục cho dễ nhìn</h3>
<p>Tên thư mục viết thường, nối bằng gạch ngang thì dễ cho máy nhưng nhìn hơi khó. Nếu muốn dễ đọc hơn, nhờ Claude đổi:</p>
<div class="prompt" data-nguon="lop" data-label="Đổi tên thư mục cho dễ nhìn"><pre>Tôi thấy cây thư mục chưa hợp lý, bạn đổi tên có viết hoa chữ cái đầu cho tôi</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Có thể thêm số thứ tự ở đầu tên để thư mục xếp theo đúng trình tự nghiên cứu, ví dụ <code>01-De-cuong</code>, <code>02-Tong-quan-tai-lieu</code>. Nên giữ tên không dấu, không dấu cách để tránh lỗi đường dẫn khi chuyển máy hay đưa lên mạng.</p></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Sau khi đổi tên, nhắc Claude cập nhật <code>index.md</code> và mọi chỗ trong CLAUDE.md có nhắc tên thư mục cũ. Nên đổi tên càng sớm càng tốt, lúc các thư mục còn trống.</p></div>

<h3 id="b1-4-3">4.3. Mở thư mục để xem tận mắt</h3>
<p>Nhờ Claude mở cửa sổ thư mục trên máy để bạn nhìn cây thư mục vừa tạo:</p>
<div class="prompt" data-nguon="lop" data-label="Mở thư mục vừa tạo"><pre>Bạn mở thư mục có cây thư mục bạn vừa tạo cho tôi</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Một cửa sổ File Explorer (Windows) hoặc Finder (macOS) hiện ra, đúng thư mục dự án, với các thư mục con vừa tạo và hai tệp CLAUDE.md, <code>index.md</code>.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Thư mục có tên bắt đầu bằng dấu chấm như <code>.claude</code> thường bị ẩn. Muốn thấy: trên Windows chọn View -&gt; Show -&gt; Hidden items trong File Explorer; trên macOS bấm Cmd + Shift + . (dấu chấm) trong Finder.</p></div>
`
    },
    {
      id: "b1-phan-5",
      badge: "Phần 5",
      title: "Nguyên tắc an toàn dữ liệu",
      html: `
<h3 id="b1-5-1">5.1. Vì sao cần nguyên tắc an toàn ngay từ đầu</h3>
<p>Claude Code làm việc thẳng trên tệp thật trong máy bạn. Đó là sức mạnh, cũng là rủi ro. Một yêu cầu mơ hồ như "dọn thư mục cho gọn" có thể khiến AI ghi đè bản thảo, đổi tên hàng loạt hay xóa những tệp nó cho là thừa. Với một luận án nhiều năm, mất bản dữ liệu gốc hay bản có góp ý của người hướng dẫn là mất rất khó lấy lại.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Một thư ký giỏi không bao giờ vứt hồ sơ cũ để lấy chỗ. Bản cũ được cất vào ngăn lưu trữ, hồ sơ mới được đánh số tiếp theo, và muốn hủy tài liệu nào thì phải có chỉ thị rõ ràng cho đúng tài liệu đó. Ba nguyên tắc dưới đây biến Claude thành người thư ký như vậy.</p></div>

<h3 id="b1-5-2">5.2. Ba nguyên tắc giữ an toàn tài liệu</h3>
<div class="cards">
  <div class="card"><h4>Lưu bản cũ vào _backup</h4><p>Mỗi thư mục chỉ để một bản mới nhất ở ngoài. Bản cũ, bản nháp được chuyển vào thư mục con <code>_backup/</code>, không xóa. Cần so sánh hay khôi phục vẫn còn đủ.</p></div>
  <div class="card"><h4>Đánh số tệp</h4><p>Tệp mới được đánh số tiếp theo: <code>01_</code>, <code>02_</code>, <code>03_</code>... Nhìn tên là biết thứ tự, không trùng tên, không ghi đè lên tệp có sẵn.</p></div>
  <div class="card"><h4>Không để AI xóa hàng loạt</h4><p>Không xóa thư mục, không chạy lệnh xóa nhiều tệp một lúc. Chỉ xóa đúng một tệp khi bạn gọi đích danh tên tệp đó. Việc ảnh hưởng nhiều tệp phải dừng lại hỏi bạn.</p></div>
</div>

<h3 id="b1-5-3">5.3. Những thói quen bạn áp dụng ngay từ hôm nay</h3>
<p>Chưa cài quy tắc, bạn vẫn tự giữ an toàn được bằng vài thói quen:</p>
<ul>
  <li>Đọc kỹ hộp xin phép, nhất là khi thấy chữ xóa (delete, remove, rm, del), di chuyển hay ghi đè. Không chắc thì từ chối và hỏi Claude định làm gì.</li>
  <li>Không bật chế độ bỏ qua xin phép trong Claude Code.</li>
  <li>Dữ liệu gốc để trong thư mục dữ liệu thô (ví dụ <code>du-lieu/tho/</code>) và không sửa trực tiếp. Mọi bước làm sạch lưu ra thư mục riêng.</li>
  <li>Giao việc rõ ràng, tránh câu mơ hồ như "dọn dẹp thư mục" hay "xóa những gì không cần".</li>
  <li>Định kỳ sao lưu cả thư mục dự án sang ổ ngoài hoặc dịch vụ lưu trữ đám mây bạn tin dùng.</li>
</ul>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Buổi 3 bạn sẽ cài các quy tắc này vào CLAUDE.md dùng chung cho cả máy (CLAUDE.md global), để mọi dự án, mọi phiên làm việc đều tự tuân theo. Hôm nay bạn chỉ cần hiểu vì sao cần chúng và giữ các thói quen ở trên.</p></div>
`
    },
    {
      id: "b1-phan-6",
      badge: "Phần 6",
      title: "Cài bộ Skill nghiên cứu khoa học",
      html: `
<h3 id="b1-6-1">6.1. Skill là gì</h3>
<p>Skill là một gói hướng dẫn viết sẵn cho một loại việc lặp lại, ví dụ làm tổng quan tài liệu hay kiểm tra trích dẫn. Mỗi skill là một thư mục có tệp <code>SKILL.md</code>: phần đầu ghi tên và mô tả khi nào dùng, phần sau là quy trình chi tiết. Claude đọc phần mô tả của các skill; khi việc bạn giao khớp với mô tả, Claude mới mở toàn bộ hướng dẫn ra làm theo.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>CLAUDE.md là nội quy chung dán trên bàn, ngày nào cũng đọc. Skill giống tủ sổ tay nghiệp vụ: sổ "làm tổng quan tài liệu", sổ "phân tích dữ liệu", sổ "chuẩn bị bảo vệ"... Trợ lý chỉ lấy đúng cuốn sổ cần dùng khi gặp việc đó, nên không bị quá tải.</p></div>
<div class="table-wrap"><table>
  <thead><tr><th></th><th>CLAUDE.md</th><th>Skill</th></tr></thead>
  <tbody>
    <tr><td>Nội dung</td><td>Bối cảnh và quy tắc chung của dự án</td><td>Quy trình chi tiết cho một loại việc</td></tr>
    <tr><td>Khi nào Claude đọc</td><td>Đầu mỗi phiên</td><td>Khi việc bạn giao khớp với mô tả của skill, hoặc khi bạn gọi tên skill</td></tr>
    <tr><td>Ví dụ</td><td>"Trích dẫn theo APA 7, không bịa nguồn"</td><td>Các bước lập ma trận tổng quan tài liệu</td></tr>
    <tr><td>Nằm ở</td><td>Gốc thư mục dự án</td><td><code>.claude/skills/ten-skill/SKILL.md</code></td></tr>
  </tbody>
</table></div>
<p>Buổi 2 bạn sẽ tìm hiểu kỹ cơ chế này và tự viết skill riêng. Hôm nay bạn cài bộ skill có sẵn của khóa để dùng ngay.</p>

<h3 id="b1-6-2">6.2. Bộ 10 skill nghiên cứu của khóa</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Skill</th><th>Dùng để làm gì</th><th>Giai đoạn</th></tr></thead>
  <tbody>
    <tr><td><code>literature-review</code></td><td>Tổng quan tài liệu: lập chuỗi tìm kiếm, tiêu chí chọn bài, ma trận trích xuất dữ liệu, tổng hợp theo chủ đề, tìm khoảng trống nghiên cứu</td><td>Tổng quan tài liệu</td></tr>
    <tr><td><code>research-framework</code></td><td>Xây dựng khung lý thuyết, mô hình nghiên cứu, xác định biến độc lập, phụ thuộc, trung gian, điều tiết và giả thuyết</td><td>Khung lý thuyết</td></tr>
    <tr><td><code>methodology-design</code></td><td>Thiết kế phương pháp định lượng, định tính hay hỗn hợp: chọn mẫu, bảng hỏi, thang đo, độ tin cậy, đạo đức nghiên cứu, chương phương pháp</td><td>Thiết kế nghiên cứu</td></tr>
    <tr><td><code>data-analysis</code></td><td>Phân tích dữ liệu: thống kê mô tả, độ tin cậy, hồi quy, CFA, SEM, biến trung gian, điều tiết, mã hóa dữ liệu định tính, diễn giải kết quả</td><td>Phân tích dữ liệu</td></tr>
    <tr><td><code>academic-writing</code></td><td>Viết và sửa văn bản học thuật: các chương, abstract, diễn đạt lại, văn phong, mạch lập luận</td><td>Viết bản thảo</td></tr>
    <tr><td><code>citation-manager</code></td><td>Tạo, kiểm tra, định dạng trích dẫn và danh mục tài liệu tham khảo theo APA và các chuẩn khác, từ DOI, URL hay danh sách thô</td><td>Xuyên suốt</td></tr>
    <tr><td><code>critical-review</code></td><td>Phản biện bài báo, đề cương, chương luận án: đánh giá tính mới, phương pháp, bằng chứng, khoảng trống nghiên cứu</td><td>Rà soát bản thảo</td></tr>
    <tr><td><code>defense-prep</code></td><td>Chuẩn bị bảo vệ: cấu trúc slide, ý chính để trình bày, câu hỏi hội đồng và luyện trả lời</td><td>Bảo vệ</td></tr>
    <tr><td><code>humanizer</code></td><td>Làm tự nhiên văn phong học thuật, bỏ các dấu hiệu văn phong máy móc của AI, giữ nguyên ý và số liệu</td><td>Hoàn thiện bản thảo</td></tr>
    <tr><td><code>watermarks-remover</code></td><td>Phát hiện và làm sạch ký tự ẩn (ký tự không độ rộng, ký tự điều khiển) trong bản thảo trước khi nộp hoặc in</td><td>Hoàn thiện bản thảo</td></tr>
  </tbody>
</table></div>
<p>Xem bộ skill trên GitHub: <a href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/tree/main/bo-skill" target="_blank" rel="noopener">thư mục bo-skill</a>.</p>

<h3 id="b1-6-3">6.3. Cài bộ skill vào dự án</h3>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Skill là hướng dẫn mà Claude sẽ làm theo, nên chỉ cài skill từ nguồn bạn tin cậy. Bộ skill này do khóa học cung cấp. Buổi 2 bạn sẽ học cách kiểm tra mức độ an toàn của một skill trước khi cài vào máy.</p></div>
<ol class="steps">
  <li><b>Gửi prompt bên dưới.</b> Dòng đầu là địa chỉ repo của khóa trên GitHub. Claude đọc repo và tìm bộ skill bên trong.</li>
  <li><b>Cho phép Claude tải và chép tệp.</b> Claude có thể xin phép chạy lệnh tải repo và tạo thư mục. Thường mất từ nửa phút đến vài phút.</li>
  <li><b>Đọc báo cáo của Claude.</b> Claude liệt kê các skill đã cài và nơi cài: <code>.claude/skills/</code> trong thư mục dự án.</li>
</ol>
<div class="prompt" data-nguon="lop" data-label="Cài bộ skill của khóa"><pre>https://github.com/cesglobal-vn/ai-agent-for-research-hocvien

Đọc repo này cho tôi, trong repo có bộ skill, bạn cài đặt bộ skill vào thư mục này cho tôi, đúng chuẩn thư mục skill claude</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Trong thư mục dự án có <code>.claude/skills/</code> chứa 10 thư mục con. Mỗi thư mục mang tên một skill và có tệp <code>SKILL.md</code> bên trong.</p></div>
<details class="acc"><summary>Nếu Claude cài thiếu hoặc sai chỗ</summary><div class="acc-body">
<p>Gửi prompt chỉ rõ thư mục <code>bo-skill</code> và nơi cài:</p>
<div class="prompt" data-nguon="them" data-label="Cài lại skill từ thư mục bo-skill"><pre>https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/tree/main/bo-skill

đọc repo này, lấy toàn bộ skill trong thư mục bo-skill sau đó cài đặt vào thư mục .claude/skills/ của dự án hiện tại cho tôi.</pre></div>
<p>Vẫn chưa được? Kiểm tra đường dẫn phải có dạng <code>.claude/skills/literature-review/SKILL.md</code>, không bị lồng thêm một tầng như <code>.claude/skills/bo-skill/literature-review/</code>. Cần thì báo trợ giảng.</p>
</div></details>

<h3 id="b1-6-4">6.4. Kiểm tra Claude đã thấy bộ skill</h3>
<p>Hỏi Claude để chắc chắn các skill đã được nhận:</p>
<div class="prompt" data-nguon="them" data-label="Liệt kê skill đang có"><pre>Hãy liệt kê các skill bạn đang có và mô tả ngắn mỗi skill làm gì.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude liệt kê đủ 10 skill của khóa: <code>literature-review</code>, <code>research-framework</code>, <code>methodology-design</code>, <code>data-analysis</code>, <code>academic-writing</code>, <code>citation-manager</code>, <code>critical-review</code>, <code>defense-prep</code>, <code>humanizer</code>, <code>watermarks-remover</code>, kèm mô tả ngắn. Claude có thể kể thêm vài skill có sẵn của ứng dụng, điều đó bình thường.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Chưa thấy đủ skill? Skill vừa cài có thể chưa được nạp vào phiên đang mở. Mở một phiên mới trong cùng thư mục dự án (hoặc đóng và mở lại Claude Desktop) rồi hỏi lại. Vẫn thiếu thì xem mục "Nếu Claude cài thiếu hoặc sai chỗ" ở trên.</p></div>
`
    },
    {
      id: "b1-phan-7",
      badge: "Phần 7",
      title: "Kiểm tra dự án ở phiên mới",
      html: `
<p>Đây là lúc thấy giá trị của những gì vừa dựng. Bạn mở một phiên mới, không giới thiệu lại bản thân, và xem Claude có tự biết mình đang phục vụ ai, cho đề tài gì hay không.</p>

<h3 id="b1-7-1">7.1. Thử trí nhớ của dự án</h3>
<ol class="steps">
  <li><b>Mở một phiên mới</b> trong phần Code, đúng thư mục dự án.</li>
  <li><b>Gửi prompt bên dưới</b> mà không giới thiệu gì thêm.</li>
  <li><b>So câu trả lời với CLAUDE.md.</b> Chỗ nào Claude trả lời sai hay thiếu chính là chỗ CLAUDE.md cần bổ sung.</li>
</ol>
<div class="prompt" data-nguon="them" data-label="Kiểm tra Claude nhớ bối cảnh ở phiên mới"><pre>Không cần tôi nhắc lại, bạn cho tôi biết: tôi là ai, đang làm đề tài gì, trích dẫn theo chuẩn nào, và sau này bảng dữ liệu khảo sát gốc của tôi sẽ được lưu vào thư mục nào?</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude tự nói đúng vai trò của bạn, đề tài (hoặc <code>[CHỜ ĐIỀN]</code>), chuẩn APA 7, và chỉ đúng thư mục dữ liệu gốc (ví dụ <code>du-lieu/tho/</code>), dù trong phiên này bạn chưa giới thiệu gì.</p></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Claude trả lời sai điều gì thì dùng prompt ở mục 4.1 để bổ sung vào CLAUDE.md, rồi mở phiên mới thử lại.</p></div>

<h3 id="b1-7-2">7.2. Rà soát toàn bộ dự án</h3>
<p>Nhờ Claude rà lại một lượt xem dự án đã đủ ba phần chính chưa:</p>
<div class="prompt" data-nguon="them" data-label="Rà soát dự án đủ CLAUDE.md, thư mục, skill"><pre>Hãy kiểm tra dự án này đã có đủ CLAUDE.md, cây thư mục theo giai đoạn và bộ 10 skill chưa. Nếu thiếu gì, liệt kê ra cho tôi.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude xác nhận dự án đủ CLAUDE.md, cây thư mục có <code>index.md</code> và 10 skill. Thiếu phần nào thì quay lại đúng Phần tương ứng để làm bù.</p></div>

<h3 id="b1-7-3">7.3. Giao việc rõ ràng theo công thức 5 dòng</h3>
<p>Từ Buổi 2 bạn sẽ giao việc nghiên cứu thật cho Claude. Câu chung chung như "làm tổng quan giúp tôi" cho kết quả chung chung. CLAUDE.md đã lo phần bối cảnh, bạn chỉ cần thêm 5 thông tin cho từng việc:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Dòng</th><th>Nội dung</th><th>Ví dụ</th></tr></thead>
  <tbody>
    <tr><td>1. Giai đoạn</td><td>Bạn đang ở khâu nào</td><td>Tổng quan tài liệu</td></tr>
    <tr><td>2. Chủ đề</td><td>Đề tài hoặc các biến trọng tâm</td><td>Chuyển đổi số trong doanh nghiệp nhỏ và vừa Việt Nam</td></tr>
    <tr><td>3. Dữ liệu hiện có</td><td>Tệp nào, nằm ở thư mục nào</td><td>12 bài báo PDF trong <code>tai-lieu-tham-khao/</code></td></tr>
    <tr><td>4. Kết quả mong muốn</td><td>Dạng đầu ra và nơi lưu</td><td>Ma trận tổng hợp tài liệu và danh sách khoảng trống nghiên cứu</td></tr>
    <tr><td>5. Ràng buộc</td><td>Yêu cầu học thuật</td><td>Tiếng Việt học thuật, APA 7, không bịa nguồn</td></tr>
  </tbody>
</table></div>
<div class="prompt" data-nguon="them" data-label="Giao việc theo công thức 5 dòng"><pre>Giai đoạn: [khâu nghiên cứu, ví dụ tổng quan tài liệu]
Chủ đề: [đề tài hoặc các biến trọng tâm]
Dữ liệu hiện có: [tệp nào, nằm ở thư mục nào]
Kết quả mong muốn: [dạng đầu ra và thư mục lưu kết quả]
Ràng buộc: tiếng Việt học thuật, trích dẫn APA 7, không bịa nguồn và số liệu.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Buổi này chưa cần chạy prompt trên. Giữ lại để dùng từ Buổi 2, khi thư mục dự án đã có tài liệu thật.</p></div>
`
    },
    {
      id: "b1-bai-tap",
      badge: "Phần 8",
      title: "Bài tập về nhà và chuẩn bị buổi sau",
      html: `
<p>Mục tiêu: làm chủ dự án vừa dựng và bắt đầu gắn nó với đề tài của bạn. Thời lượng ước tính: 30-60 phút.</p>

<h3 id="b1-8-1">8.1. Bài 1: Điền đề tài vào CLAUDE.md (khoảng 15 phút)</h3>
<p>Nếu đã có đề tài, nhờ Claude điền vào:</p>
<div class="prompt" data-nguon="them" data-label="Điền đề tài vào CLAUDE.md"><pre>Đề tài nghiên cứu của tôi là: [ghi 1-2 câu về đề tài]. Hãy cập nhật mục Đề tài trong CLAUDE.md cho tôi.</pre></div>
<p>Nếu chưa có đề tài, cứ để <code>[CHỜ ĐIỀN]</code> và ghi tạm 2-3 hướng bạn đang quan tâm vào một tệp trong thư mục bản nháp, ví dụ <code>ban-nhap/y-tuong-de-tai.md</code>.</p>
<p><b>Sản phẩm:</b> mục Đề tài trong CLAUDE.md đã điền, hoặc tệp ghi 2-3 hướng nghiên cứu bạn quan tâm.</p>

<h3 id="b1-8-2">8.2. Bài 2: Làm quen bộ skill (khoảng 15 phút)</h3>
<p>Mở 2-3 tệp <code>SKILL.md</code> bất kỳ trong <code>.claude/skills/</code> để xem một skill gồm những gì: phần khai báo <code>name</code>, <code>description</code> ở đầu và phần hướng dẫn phía dưới. Sau đó hỏi Claude:</p>
<div class="prompt" data-nguon="them" data-label="Hỏi về skill literature-review"><pre>Skill literature-review dùng để làm gì, và khi nào tôi nên gọi nó?</pre></div>
<p><b>Sản phẩm:</b> 2-3 câu bạn tự viết, mô tả skill bạn thấy sẽ dùng nhiều nhất cho đề tài của mình.</p>

<h3 id="b1-8-3">8.3. Bài 3: Chọn sẵn tài liệu cho Buổi 2 (khoảng 15 phút)</h3>
<p>Buổi 2 bạn sẽ phân tích bài báo và tìm khoảng trống nghiên cứu ngay trên đề tài của mình. Chọn sẵn 3-5 bài báo liên quan đến đề tài (PDF hoặc Word) và để trong một thư mục dễ tìm trên máy. Buổi 2 sẽ hướng dẫn đưa chúng vào đúng thư mục của dự án. Chưa có bài phù hợp thì dùng bài báo mẫu của khóa ở Buổi 2.</p>

<h3 id="b1-8-4">8.4. Cuối buổi bạn nên có</h3>
<ul>
  <li>Mở được Claude Code trên Claude Desktop, đúng thư mục dự án, trò chuyện bằng tiếng Việt.</li>
  <li>Tùy chọn dùng dữ liệu để cải thiện mô hình trong phần Privacy đã tắt.</li>
  <li>Tệp CLAUDE.md ghi rõ bạn là ai, vai trò, ngôn ngữ viết, chuẩn trích dẫn và quy tắc liêm chính học thuật.</li>
  <li>Cây thư mục theo giai đoạn nghiên cứu, có <code>index.md</code> và quy tắc tự cập nhật mục lục trong CLAUDE.md.</li>
  <li>Hiểu vì sao cần lưu bản cũ vào <code>_backup</code>, đánh số tệp và không để AI xóa hàng loạt.</li>
  <li>Bộ 10 skill nằm trong <code>.claude/skills/</code>, hỏi Claude liệt kê thấy đủ.</li>
  <li>Mở phiên mới, Claude vẫn nhớ bối cảnh mà bạn không cần giới thiệu lại.</li>
</ul>

<h3 id="b1-8-5">8.5. Chuẩn bị cho Buổi 2</h3>
<ul>
  <li>Giữ nguyên thư mục dự án. Buổi 2 mở lại đúng thư mục này trong Claude Code.</li>
  <li>Mang theo đề tài hoặc các hướng nghiên cứu bạn quan tâm, cùng 3-5 bài báo đã chọn ở Bài 3.</li>
  <li>Buổi 2 "Skill: đóng gói quy trình nghiên cứu": bạn tự xây skill phân tích bài báo và skill tìm khoảng trống nghiên cứu, học cách kiểm tra an toàn một skill, lập ma trận tổng quan tài liệu và viết bản nháp tổng quan theo chuẩn APA 7.</li>
</ul>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Cả bốn buổi đều làm việc ngay trong dự án bạn dựng hôm nay. Đừng tạo thư mục mới cho từng buổi: dự án càng dùng lâu, CLAUDE.md và mục lục càng đầy đủ, Claude càng hiểu bạn.</p></div>
`
    }
  ]
});

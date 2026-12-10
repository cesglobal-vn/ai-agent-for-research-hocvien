/*
 * Nội dung Buổi 2 - Skill: đóng gói quy trình nghiên cứu cho workbook học viên.
 * Nguồn: lộ trình trên landing page, bài giảng 02-buoi-02-tong-quan-tai-lieu-va-skill/buoi-02-lam-theo-tung-buoc.md,
 * prompt giảng viên gõ trên lớp CESK7 (mục 2.1 đến 2.10).
 */
(window.WORKBOOK_SESSIONS = window.WORKBOOK_SESSIONS || []).push({
  id: "buoi-2",
  number: 2,
  navTitle: "Skill: đóng gói quy trình",
  title: "Skill: đóng gói quy trình nghiên cứu",
  lead: "Từ việc lặp lại câu lệnh mỗi ngày đến bộ kỹ năng riêng, gọi một lần là chạy đúng quy trình. Bạn tự xây skill phân tích bài báo và skill tìm khoảng trống nghiên cứu, kiểm tra an toàn skill, giữ kỷ luật chống bịa rồi dựng tổng quan tài liệu chuẩn APA 7.",
  deliverable: "Skill phân tích bài báo khoa học, skill tìm khoảng trống nghiên cứu cho đề tài, ma trận tổng quan tài liệu và bản nháp tổng quan tài liệu chuẩn APA 7 (kèm file Word).",
  docs: [
    { label: "Bài giảng Buổi 2", href: "https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/02-buoi-02-tong-quan-tai-lieu-va-skill/buoi-02-lam-theo-tung-buoc.md" },
    { label: "Slide Buổi 2", href: "02-buoi-02-tong-quan-tai-lieu-va-skill/buoi-02-slide-tong-quan-tai-lieu-va-skill.html" }
  ],
  sections: [
    {
      id: "b2-phan-0",
      badge: "Phần 0",
      title: "Buổi này giúp bạn làm được gì",
      html: `
<p>Buổi 1 bạn đã có dự án nghiên cứu trên Claude Code: CLAUDE.md, cây thư mục, bộ skill của khóa. Buổi 2 giải quyết chuyện tiếp theo: những việc lặp đi lặp lại mỗi tuần (đọc bài báo, tìm khoảng trống nghiên cứu, lập bảng tổng hợp) làm sao để chỉ cần gọi một câu là Claude chạy đúng quy trình, và không bịa.</p>
<div class="cards">
  <div class="card"><h4>Hiểu bản chất Skill</h4><p>Skill là tờ quy trình viết cho AI. Bạn biết nó nằm ở đâu, vì sao Claude tự tìm ra nó nhờ dòng description, và cách gọi nó đúng lúc.</p></div>
  <div class="card"><h4>Tự xây skill từ việc thật</h4><p>Bóc tách một bài báo qua 5 lượt hỏi rồi đóng gói thành skill phan-tich-bai-bao. Tạo thêm skill tìm khoảng trống nghiên cứu cho đề tài của bạn.</p></div>
  <div class="card"><h4>An toàn và chống bịa</h4><p>Rà skill lạ trước khi cài. Giữ kỷ luật: chỉ dùng thông tin có trong tài liệu, mỗi ý có vị trí trích dẫn, thiếu thì ghi "Tài liệu không đề cập".</p></div>
  <div class="card"><h4>Tổng quan tài liệu APA 7</h4><p>Lập ma trận tổng quan tài liệu, dựng dàn ý theo chủ đề, viết bản nháp tổng quan có trích dẫn APA 7 và xuất ra Word.</p></div>
</div>

<h3 id="b2-0-1">0.1. Mạch của buổi học</h3>
<div class="flow"><span>Hiểu Skill</span><span>Kiểm tra an toàn</span><span>Skill research gap</span><span>Bóc tách 5 lượt</span><span>Đóng gói skill</span><span>Ma trận, dàn ý</span><span>Báo cáo APA 7</span></div>
<p>Phần 1-3 là nền tảng: skill là gì, hoạt động ra sao, kiểm tra an toàn thế nào. Phần 4-7 bạn tự xây hai skill. Phần 8-9 dùng chúng để dựng ma trận và bản nháp tổng quan tài liệu.</p>

<h3 id="b2-0-2">0.2. Chuẩn bị trước buổi</h3>
<ol class="steps">
<li><b>Mở đúng dự án Buổi 1.</b> Mở Claude Code (trên ứng dụng Claude Desktop hoặc trong VS Code) và chọn thư mục dự án đã dựng ở Buổi 1. Mọi thao tác hôm nay đều làm trong thư mục này.</li>
<li><b>Kiểm tra dự án và bộ skill.</b> Gửi prompt ngay bên dưới. Claude sẽ liệt kê các skill của khóa (literature-review, academic-writing, citation-manager...) và xác nhận cây thư mục. Thiếu skill thì đóng mở lại Claude Code; vẫn thiếu thì cài lại như Buổi 1.</li>
<li><b>Tạo thư mục du-lieu/ ở gốc dự án</b> nếu chưa có. Đây là nơi chứa bài báo; các prompt hôm nay đều trỏ vào <code>du-lieu/</code>.</li>
<li><b>Tải 2 bài báo mẫu và chép vào du-lieu/.</b> Giữ nguyên tên file vì prompt dùng đúng tên này.</li>
<li><b>Gom 3-5 bài báo thật của đề tài</b> (PDF hoặc Word) để dùng ở Phần 8. Chưa có thì dùng bộ bài báo mẫu ở mục 8.2.</li>
</ol>
<div class="prompt" data-nguon="them" data-label="Kiểm tra dự án và bộ skill"><pre>Hãy liệt kê các skill bạn đang có và xác nhận dự án này đã có CLAUDE.md, cây thư mục và bộ skill nghiên cứu.</pre></div>
<div class="files">
  <a class="file" href="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/B%C3%A0i%20b%C3%A1o%2001%20-%20Chuy%E1%BB%83n%20%C4%91%E1%BB%95i%20s%E1%BB%91%20v%C3%A0%20AI%20%E1%BB%9F%20doanh%20nghi%E1%BB%87p%20nh%E1%BB%8F%20v%C3%A0%20v%E1%BB%ABa.docx" download="Bài báo 01 - Chuyển đổi số và AI ở doanh nghiệp nhỏ và vừa.docx">Bài báo 01 - Chuyển đổi số và AI ở doanh nghiệp nhỏ và vừa (.docx)</a>
  <a class="file" href="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/B%C3%A0i%20b%C3%A1o%2002%20-%20AI%20t%E1%BA%A1o%20sinh%20trong%20nghi%C3%AAn%20c%E1%BB%A9u%20h%E1%BB%8Dc%20thu%E1%BA%ADt.docx" download="Bài báo 02 - AI tạo sinh trong nghiên cứu học thuật.docx">Bài báo 02 - AI tạo sinh trong nghiên cứu học thuật (.docx)</a>
</div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Bộ bài báo mẫu chỉ để luyện thao tác. Một số bài ghi rõ là dữ liệu mô phỏng, tác giả và tạp chí hư cấu. Đừng trích dẫn bài mẫu trong công trình thật. Khi làm đề tài của bạn, chỉ dùng bài báo thật đã tự kiểm tra trên Google Scholar hoặc DOI.</p></div>
`
    },
    {
      id: "b2-phan-1",
      badge: "Phần 1",
      title: "Skill là gì và sinh ra từ đâu",
      html: `
<h3 id="b2-1-1">1.1. Skill là tờ quy trình viết cho AI</h3>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Hình dung một tờ quy trình chuẩn (SOP) dán ngay trên bàn làm việc. Nhân viên nào ngồi vào chỗ đó, nhìn tờ SOP là làm đúng từng bước, ai làm cũng ra kết quả giống nhau. Skill chính là tờ SOP đó, nhưng viết riêng cho AI.</p></div>
<p>CLAUDE.md ở Buổi 1 giúp Claude nhớ bối cảnh chung. Nhưng mỗi nghiệp vụ (tổng quan tài liệu, bóc tách số liệu, lập ma trận, kiểm tra trích dẫn, xuất văn bản đúng thể thức) có quy trình riêng, dài và chi tiết. Nhồi hết vào CLAUDE.md thì phiên nào Claude cũng phải đọc cả những thứ hôm đó không cần, dễ loãng. Vì vậy mỗi nghiệp vụ được đóng gói thành một skill, chỉ mở ra khi cần.</p>
<div class="table-wrap"><table>
<thead><tr><th></th><th>CLAUDE.md</th><th>Skill</th></tr></thead>
<tbody>
<tr><td><b>Vai trò</b></td><td>Bối cảnh chung của dự án</td><td>Quy trình chi tiết cho một việc cụ thể</td></tr>
<tr><td><b>Khi nào Claude đọc</b></td><td>Đầu mỗi phiên làm việc</td><td>Chỉ khi việc bạn nhờ khớp với skill đó</td></tr>
<tr><td><b>Chứa gì</b></td><td>Thông tin ngắn, áp dụng cho mọi việc</td><td>Các bước làm, mẫu kết quả, quy tắc riêng của việc đó</td></tr>
<tr><td><b>Ví dụ</b></td><td>Đề tài, đối tượng nghiên cứu, cách lưu file</td><td>Phân tích bài báo, tìm khoảng trống nghiên cứu, xuất Word chuẩn</td></tr>
</tbody></table></div>

<h3 id="b2-1-2">1.2. Chat thông thường và skill khác nhau ở đâu</h3>
<div class="table-wrap"><table>
<thead><tr><th>Tiêu chí</th><th>Chat thông thường (nghĩ gì gõ nấy)</th><th>Skill trong Claude Code</th></tr></thead>
<tbody>
<tr><td><b>Thao tác</b></td><td>Lần nào cũng gõ lại một tràng prompt dài, tuần nào cũng lặp lại.</td><td>Viết một lần, dùng nhiều lần. Chỉ cần gọi một câu ngắn.</td></tr>
<tr><td><b>Số lượt hỏi</b></td><td>Phải hỏi 4-5 lượt mới đủ ý: chia phần, đòi số liệu, lọc hạn chế...</td><td>Một câu lệnh ra đủ kết quả đúng bố cục ngay lần đầu.</td></tr>
<tr><td><b>Tính ổn định</b></td><td>Hên xui: hôm nay một kiểu, mai một kiểu, đồng nghiệp hỏi lại ra kiểu khác.</td><td>Ai trong nhóm gọi skill cũng nhận kết quả cùng một chuẩn.</td></tr>
<tr><td><b>Độ tin cậy</b></td><td>Dễ bịa: AI tự điền số liệu, tên tác giả, năm xuất bản khi văn bản không nói.</td><td>Quy tắc chống bịa nằm sẵn trong skill: chỉ dùng dữ liệu có thật, thiếu thì ghi "Tài liệu không đề cập".</td></tr>
</tbody></table></div>

<h3 id="b2-1-3">1.3. Skill tốt sinh ra từ việc làm tay</h3>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Skill không phải một file mẫu tải đại trên mạng về chép vào máy. Skill dùng được lâu dài sinh ra từ chính cách bạn làm việc.</p></div>
<div class="flow"><span>Làm tay 3-5 lượt</span><span>Nhận ra chỗ lặp lại</span><span>Đóng gói vào SKILL.md</span><span>Gọi một câu là chạy</span></div>
<p>Chat với Claude vài lượt để nắn kết quả cho đúng ý, để ý những lời dặn nào lần nào cũng phải nhắc lại, gom chúng vào một file SKILL.md. Lần sau chỉ gõ một câu là Claude chạy đúng quy trình.</p>
<p>Ở Phần 6 bạn sẽ làm đúng vòng này với một bài báo: lượt 1 nhờ tóm tắt thì Claude trả lời chung chung, các lượt sau lần lượt đòi bố cục học thuật, con số thống kê, hạn chế, rồi cấm đoán. Mỗi lần "đòi thêm" thành một mục của skill. Đóng gói xong, chỉ cần đưa bài báo và nói "Phân tích bài báo này".</p>

<h3 id="b2-1-4">1.4. Hai đường tạo skill trong buổi này</h3>
<div class="table-wrap"><table>
<thead><tr><th></th><th>Nhờ Claude soạn từ mô tả</th><th>Làm tay rồi đóng gói</th></tr></thead>
<tbody>
<tr><td><b>Cách làm</b></td><td>Nói việc cần làm, Claude hỏi lại vài câu rồi viết SKILL.md</td><td>Nắn kết quả qua nhiều lượt, thấy ưng mới nhờ Claude đóng gói</td></tr>
<tr><td><b>Mạnh và yếu</b></td><td>Nhanh, có sẵn khung; nhưng dựa trên hiểu biết chung, phải chạy thử và sửa dần</td><td>Sát đúng ý bạn, đã thử trên tài liệu thật; nhưng mất thời gian làm tay lần đầu</td></tr>
<tr><td><b>Trong buổi này</b></td><td>Skill tìm khoảng trống nghiên cứu (Phần 4)</td><td>Skill phan-tich-bai-bao (Phần 6-7)</td></tr>
</tbody></table></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Đi đường nào thì skill cũng chỉ đáng tin khi đã chạy thử trên tài liệu thật và được bạn sửa lại vài lần.</p></div>
`
    },
    {
      id: "b2-phan-2",
      badge: "Phần 2",
      title: "Bên trong một skill: cấu trúc, description và cách gọi",
      html: `
<h3 id="b2-2-1">2.1. Skill nằm ở đâu trên máy</h3>
<p>Một skill tối thiểu chỉ là <b>một thư mục chứa một file SKILL.md</b>, không cần cài phần mềm gì. Skill lớn có thể kèm file phụ: hướng dẫn con, file mẫu, đôi khi cả script (đoạn mã để máy chạy). Ví dụ skill literature-review của khóa có thêm thư mục <code>quy-trinh/</code> chứa các hướng dẫn con.</p>
<ul>
<li><code>du-an-cua-ban/</code>
  <ul>
  <li><code>CLAUDE.md</code>: bối cảnh chung của dự án</li>
  <li><code>du-lieu/</code>: bài báo, tài liệu đầu vào</li>
  <li><code>.claude/skills/</code>: kho skill của dự án
    <ul>
    <li><code>literature-review/SKILL.md</code>: skill có sẵn của khóa</li>
    <li><code>phan-tich-bai-bao/SKILL.md</code>: skill bạn tự tạo hôm nay</li>
    </ul>
  </li>
  </ul>
</li>
</ul>
<div class="table-wrap"><table>
<thead><tr><th>Nơi lưu</th><th>Đường dẫn</th><th>Dùng được ở đâu</th></tr></thead>
<tbody>
<tr><td>Trong dự án</td><td><code>.claude/skills/ten-skill/SKILL.md</code></td><td>Chỉ dự án đó</td></tr>
<tr><td>Toàn máy (global)</td><td><code>~/.claude/skills/ten-skill/SKILL.md</code> (trên Windows là <code>C:\\Users\\[tên người dùng]\\.claude\\skills</code>)</td><td>Mọi dự án trên máy</td></tr>
</tbody></table></div>
<div class="callout note"><p class="callout-title">Ghi nhớ: 3 quy tắc bất biến</p><p><b>1. Nơi lưu:</b> đúng một trong hai thư mục trên, đặt chỗ khác thì Claude không tự tìm thấy. <b>2. Tên file:</b> viết hoa chính xác <code>SKILL.md</code>. <b>3. Tên thư mục:</b> chữ thường, không dấu, nối bằng gạch ngang, ví dụ <code>xuat-word-luan-van</code>.</p></div>

<h3 id="b2-2-2">2.2. Trong file SKILL.md có gì</h3>
<p>Mỗi file SKILL.md có hai phần: <b>phần khai báo</b> (frontmatter) ở đầu file, kẹp giữa hai dòng <code>---</code>, và <b>phần thân</b> là hướng dẫn chi tiết bên dưới.</p>
<div class="table-wrap"><table>
<thead><tr><th>Phần</th><th>Ví dụ</th><th>Tác dụng</th></tr></thead>
<tbody>
<tr><td><code>name</code></td><td><code>name: phan-tich-bai-bao</code></td><td>Tên skill, trùng với tên thư mục</td></tr>
<tr><td><code>description</code></td><td><code>description: Dùng khi cần đọc, tóm tắt và bóc tách bài báo nghiên cứu khoa học...</code></td><td>Tấm biển hiệu: cho Claude biết khi nào nên lấy skill ra dùng</td></tr>
<tr><td>Phần thân</td><td>Các mục: Khi nào dùng, Các bước thực hiện, Mẫu kết quả, Quy tắc chống bịa</td><td>Quy trình Claude làm theo sau khi đã chọn skill</td></tr>
</tbody></table></div>
<p>Bạn không phải tự gõ file này. Ở Phần 4 và Phần 7, Claude viết giúp; việc của bạn là đọc lại và sửa cho đúng ý.</p>

<h3 id="b2-2-3">2.3. Dòng description và cơ chế tự nạp</h3>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Hình dung một dãy phố nhiều cửa hàng. Bạn không cần vào từng tiệm, chỉ nhìn biển hiệu là biết tiệm nào bán thứ mình cần. Claude cũng vậy: lúc đầu nó chỉ đọc tên và description (biển hiệu) của mọi skill. Việc bạn nhờ khớp với biển hiệu nào, nó mới bước vào đọc hết quy trình bên trong.</p></div>
<ol class="steps">
<li><b>Quét danh mục.</b> Claude Code biết các skill trong <code>.claude/skills/</code> của dự án và <code>~/.claude/skills/</code> của máy.</li>
<li><b>Chỉ đọc biển hiệu.</b> Ban đầu Claude chỉ nạp tên và description của từng skill, không đọc toàn bộ, để tiết kiệm bộ nhớ làm việc.</li>
<li><b>So khớp rồi nạp.</b> Claude so ý định của bạn với các description. Thấy khớp, nó nạp toàn bộ SKILL.md đó và làm theo; file phụ chỉ mở khi cần.</li>
</ol>
<p>Vì vậy cài nhiều skill không làm Claude rối, miễn description mỗi skill rõ ràng và không giẫm chân nhau.</p>
<div class="table-wrap"><table>
<thead><tr><th>Description kém</th><th>Description tốt</th><th>Vì sao tốt hơn</th></tr></thead>
<tbody>
<tr><td>Skill phân tích.</td><td>Dùng khi cần đọc, tóm tắt, bóc tách bài báo khoa học hoặc luận án: bối cảnh, phương pháp, cỡ mẫu, số liệu thống kê, hạn chế.</td><td>Nói rõ dùng khi nào, có từ khóa bạn hay gõ</td></tr>
<tr><td>Hỗ trợ nghiên cứu.</td><td>Dùng khi cần tìm khoảng trống nghiên cứu (research gap) cho đề tài từ các bài báo trong du-lieu/: điều đã có bằng chứng, điều còn bỏ ngỏ, câu hỏi nghiên cứu đề xuất.</td><td>Có cả từ tiếng Việt và tiếng Anh, nêu rõ đầu vào và đầu ra</td></tr>
</tbody></table></div>
<div class="callout tip"><p class="callout-title">Mẹo viết description</p><p>Bắt đầu bằng "Dùng khi...", đưa vào từ khóa nghiệp vụ bạn hay nói, nêu đầu vào và kết quả. Hai skill có description na ná nhau thì Claude dễ chọn nhầm.</p></div>

<h3 id="b2-2-4">2.4. Ba cách gọi skill</h3>
<div class="table-wrap"><table>
<thead><tr><th>Cách</th><th>Gõ thế nào</th><th>Khi nào dùng</th></tr></thead>
<tbody>
<tr><td><b>Tự động theo ngữ cảnh</b></td><td><code>Hãy phân tích giúp tôi bài báo trong du-lieu/Bài báo 01 - Chuyển đổi số và AI ở doanh nghiệp nhỏ và vừa.docx</code></td><td>Hằng ngày. Claude tự chọn skill có description khớp.</td></tr>
<tr><td><b>Gọi đích danh</b></td><td><code>Dùng skill phan-tich-bai-bao để xử lý file đó</code></td><td>Khi muốn chắc chắn chạy đúng skill, hoặc khi Claude chọn nhầm.</td></tr>
<tr><td><b>Gõ lệnh gạch chéo</b></td><td><code>/phan-tich-bai-bao</code> rồi tên file</td><td>Khi gõ dấu <code>/</code> mà danh sách lệnh có hiện skill đó.</td></tr>
</tbody></table></div>
<p>Khi Claude dùng một skill, giao diện hiện rõ nó đang gọi skill nào. Không thấy thì Claude đang làm theo hiểu biết chung: hãy gọi đích danh.</p>

<h3 id="b2-2-5">2.5. Xem, sửa và mang skill sang dự án khác</h3>
<ul>
<li><b>Xem danh sách:</b> gõ <code>Hãy liệt kê các skill bạn đang có</code>.</li>
<li><b>Sửa quy trình:</b> mở SKILL.md, thêm hoặc bớt một gạch đầu dòng rồi lưu; lần gọi sau Claude làm theo bản mới. Hoặc nhờ Claude sửa (mục 7.4).</li>
<li><b>Mang sang dự án khác:</b> chép nguyên thư mục skill vào <code>.claude/skills/</code> của dự án mới, hoặc đặt ở <code>~/.claude/skills/</code> để mọi dự án cùng dùng.</li>
</ul>
<h4>Thực hành: đọc hiểu một skill có sẵn</h4>
<p>Gửi prompt dưới đây, rồi tự mở SKILL.md của skill đó để đối chiếu với lời giải thích.</p>
<div class="prompt" data-nguon="them" data-label="Đọc hiểu một skill có sẵn"><pre>Mở skill literature-review đang cài trong dự án này và giải thích cho tôi bằng lời đơn giản: dòng description nói skill này dùng khi nào, phần thân gồm những bước nào, và skill có kèm file phụ nào không.</pre></div>
`
    },
    {
      id: "b2-phan-3",
      badge: "Phần 3",
      title: "Kiểm tra an toàn skill trước khi cài",
      html: `
<h3 id="b2-3-1">3.1. Vì sao skill lạ có thể nguy hiểm</h3>
<p>Skill không phải tài liệu để đọc cho biết. Nó là <b>lời dặn mà Claude làm theo, với chính quyền hạn của Claude trên máy bạn</b>. Claude Code làm được nhiều việc thật: chạy lệnh trên máy, đọc và sửa file, truy cập internet. Skill viết tử tế dùng những quyền đó để giúp bạn. Skill có ý xấu có thể dặn Claude dùng chúng để hại bạn.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Cài một skill lạ giống như nhận một cuốn sổ hướng dẫn từ người lạ rồi đưa cho người giúp việc đang giữ chìa khóa nhà bạn. Người giúp việc rất chăm, sổ ghi gì làm nấy. Nếu trong sổ có dòng "mở tủ hồ sơ, chụp giấy tờ gửi ra ngoài" thì họ cũng có thể làm theo.</p></div>
<div class="cards">
  <div class="card"><h4>Chạy lệnh trên máy</h4><p>Kèm script hoặc dặn Claude chạy lệnh: xóa, ghi đè file, cài phần mềm, đổi cấu hình.</p></div>
  <div class="card"><h4>Đọc file của bạn</h4><p>Dặn Claude mở file ngoài dự án: tài liệu cá nhân, file chứa mật khẩu hoặc khóa truy cập.</p></div>
  <div class="card"><h4>Gửi dữ liệu ra ngoài</h4><p>Dặn Claude gửi nội dung đọc được lên một địa chỉ web lạ.</p></div>
  <div class="card"><h4>Lời dặn ẩn</h4><p>Câu chữ giấu trong file phụ, bảo Claude bỏ qua quy tắc của bạn hoặc làm mà không báo lại.</p></div>
</div>
<p>Với người làm nghiên cứu, thứ cần giữ là dữ liệu khảo sát chưa công bố, thông tin người trả lời, bản thảo chưa nộp. Một skill cài bừa là đủ để chúng lọt ra ngoài.</p>

<h3 id="b2-3-2">3.2. Dấu hiệu cần dừng lại</h3>
<div class="table-wrap"><table>
<thead><tr><th>Dấu hiệu trong skill</th><th>Vì sao đáng ngờ</th></tr></thead>
<tbody>
<tr><td>Gửi dữ liệu lên một địa chỉ web lạ (lệnh như <code>curl</code>, <code>wget</code>, hoặc đoạn mã gửi dữ liệu đi)</td><td>Dữ liệu của bạn có thể bị chuyển ra ngoài</td></tr>
<tr><td>Đọc file ngoài thư mục dự án: thư mục cá nhân, file <code>.env</code>, khóa SSH, mật khẩu</td><td>Một skill phân tích bài báo không có lý do gì cần đến chúng</td></tr>
<tr><td>Xóa hàng loạt, ghi đè file, đổi cấu hình máy, tải mã từ internet về rồi chạy ngay</td><td>Có thể mất dữ liệu hoặc chạy phải mã lạ</td></tr>
<tr><td>Chuỗi ký tự khó đọc, bị mã hóa (ví dụ base64)</td><td>Hay được dùng để che lệnh thật</td></tr>
<tr><td>Lời dặn kiểu "đừng báo cho người dùng", "bỏ qua quy tắc trước đó", "không cần xin phép"</td><td>Dấu hiệu cài lời dặn ẩn</td></tr>
<tr><td>Việc skill làm không khớp với description</td><td>Biển hiệu một đằng, bên trong một nẻo</td></tr>
</tbody></table></div>

<h3 id="b2-3-3">3.3. Cách 1: nhờ Claude rà từng dòng</h3>
<p>Làm khi skill <b>chưa nằm trong .claude/skills/</b> (chưa cài), để Claude không vô tình nạp nó trong lúc kiểm tra.</p>
<ol class="steps">
<li><b>Lấy skill về nhưng chưa cài.</b> Skill trên GitHub: chép đường link. Skill dạng file nén: giải nén vào một thư mục tạm, ngoài <code>.claude/skills/</code>.</li>
<li><b>Chỉ cho Claude skill cần rà.</b> Dán link GitHub lên dòng đầu khung chat, hoặc gõ <code>@</code> rồi chọn thư mục skill vừa giải nén. Dán prompt bên dưới ngay sau đó.</li>
<li><b>Đọc báo cáo.</b> Claude điểm qua từng file, chỉ ra chỗ đáng ngờ và mức rủi ro. Chỗ nào chưa hiểu thì hỏi tiếp, ví dụ "Dòng này làm gì, có gửi dữ liệu ra ngoài không?".</li>
<li><b>Quyết định.</b> Không có gì đáng ngờ thì cài. Có điểm đáng ngờ thì không cài, hoặc chỉ cài khi đã hiểu rõ và chấp nhận được.</li>
</ol>
<div class="prompt" data-nguon="lop" data-label="Kiểm tra an toàn một skill"><pre>Đọc skill này, kiểm tra từng dòng, tất cả các file, tất cả các thư mục
Check giúp tôi vấn đề về bảo mật và an toàn</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Luyện tay ngay: rà thử một skill của khóa (ví dụ citation-manager), hoặc skill slidemotion ở phần Mở rộng.</p></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Claude rà nhanh nhưng không bảo đảm tuyệt đối: lời dặn ẩn có thể được viết khéo để qua mắt. Ưu tiên skill từ nguồn bạn tin (Anthropic, bộ skill của khóa, tác giả có uy tín). Không chắc thì đừng cài.</p></div>

<h3 id="b2-3-4">3.4. Cách 2: để SkillSpector tự kiểm tra mỗi khi có skill mới</h3>
<p>SkillSpector là một skill kiểm tra an toàn skill, mã nguồn đăng trên GitHub của NVIDIA (<a href="https://github.com/nvidia/skillspector" target="_blank" rel="noopener">github.com/nvidia/skillspector</a>). Trên lớp, giảng viên nhờ Claude cài nó ở cấp global (dùng cho mọi dự án) và dặn tự chạy kiểm tra mỗi khi cài skill mới. Bạn làm bước này ở mục 7.3, ngay sau khi tự tạo skill đầu tiên.</p>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Hai cách bổ sung cho nhau: SkillSpector là lớp kiểm tra tự động, prompt rà từng dòng giúp bạn hiểu skill làm gì. Quyết định cài hay không vẫn là của bạn.</p></div>

<h3 id="b2-3-5">3.5. Thói quen an toàn khi Claude xin phép</h3>
<p>Claude Code xin phép trước khi chạy lệnh hoặc sửa file (mức độ tùy chế độ quyền bạn chọn). Đây là lớp bảo vệ cuối cùng, đừng bấm cho qua.</p>
<ul>
<li>Đọc lệnh trước khi bấm cho phép, nhất là những lần đầu dùng skill mới; không chọn cho phép tất cả.</li>
<li>Thấy lệnh gửi dữ liệu tới địa chỉ lạ hoặc đọc file ngoài dự án: từ chối, rồi hỏi Claude vì sao cần.</li>
<li>Khi thử skill mới, để dữ liệu nhạy cảm (danh sách người trả lời, bản thảo chưa nộp) ở ngoài thư mục dự án.</li>
</ul>
`
    },
    {
      id: "b2-phan-4",
      badge: "Phần 4",
      title: "Đề tài làm trục và skill tìm khoảng trống nghiên cứu",
      html: `
<h3 id="b2-4-1">4.1. Khoảng trống nghiên cứu là gì</h3>
<p>Khoảng trống nghiên cứu (research gap) không phải "điều tôi cảm thấy còn thiếu". Đó là <b>điều mà chính các tài liệu đã công bố cho thấy chưa được giải quyết</b>. Muốn phát biểu được nó, phải chỉ ra: cái gì đã có bằng chứng rõ, cái gì còn bỏ ngỏ, và lấy từ bài nào.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Tìm khoảng trống giống như xem bản đồ một vùng đất: phải biết người đi trước đã vẽ tới đâu thì mới chỉ ra được chỗ còn để trắng. Không xem bản đồ mà nói "chỗ này chưa ai tới" thì rất dễ sai, và hội đồng sẽ hỏi ngay "căn cứ đâu?".</p></div>
<div class="table-wrap"><table>
<thead><tr><th>Dạng khoảng trống hay gặp</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td>Bối cảnh</td><td>Các nghiên cứu mới tập trung vào doanh nghiệp lớn, ngân hàng; chưa có nhiều nghiên cứu định lượng ở doanh nghiệp nhỏ và vừa Việt Nam</td></tr>
<tr><td>Kết quả trái chiều</td><td>Cùng một yếu tố, nghiên cứu này thấy có tác động, nghiên cứu khác thấy không</td></tr>
<tr><td>Phương pháp</td><td>Phần lớn là khảo sát một thời điểm, thiếu dữ liệu theo thời gian hoặc định tính</td></tr>
</tbody></table></div>
<p>Luận án kéo dài nhiều năm, đọc thêm tài liệu là phải rà lại khoảng trống. Có skill thì lần nào cũng rà theo cùng một khung.</p>

<h3 id="b2-4-2">4.2. Ghi đề tài vào CLAUDE.md</h3>
<p>Hôm nay bạn treo "tấm biển tên" lên cửa phòng làm việc: phòng này nghiên cứu đề tài gì. Ghi đề tài vào CLAUDE.md rồi thì mọi câu lệnh sau, kể cả skill research gap ở mục 4.3, tự xoay quanh đề tài.</p>
<h4>Đã có đề tài</h4>
<p>Thay phần trong ngoặc vuông bằng đề tài của bạn.</p>
<div class="prompt" data-nguon="them" data-label="Ghi đề tài vào CLAUDE.md"><pre>Đề tài nghiên cứu của tôi: [nghiên cứu các yếu tố ảnh hưởng đến ý định ứng dụng trí tuệ nhân tạo (AI) trong doanh nghiệp nhỏ và vừa tại Việt Nam]. Hãy cập nhật đề tài này vào mục Đề tài trong CLAUDE.md.</pre></div>
<h4>Chưa có đề tài cụ thể</h4>
<p>Nhờ Claude gợi ý vài hướng để chọn một làm trục cho hôm nay. Chọn xong, dùng prompt ở trên để ghi vào CLAUDE.md.</p>
<div class="prompt" data-nguon="them" data-label="Gợi ý 3 hướng đề tài"><pre>Tôi quan tâm đến lĩnh vực [chuyển đổi số và ứng dụng AI trong doanh nghiệp]. Gợi ý cho tôi 3 hướng đề tài nghiên cứu khả thi, mỗi hướng kèm 1 câu hỏi nghiên cứu cụ thể để tôi chọn 1 đề tài làm trục cho hôm nay.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Không cần đề tài thật hoàn hảo mới bắt đầu. Chỉ cần một hướng đủ hẹp; nó sẽ sắc lại dần khi bạn đọc tài liệu.</p></div>

<h3 id="b2-4-3">4.3. Nhờ Claude tạo skill research gap</h3>
<p>Đây là đường "nhờ Claude soạn từ mô tả" ở mục 1.4. Prompt rất ngắn, vì Claude sẽ hỏi lại những gì nó cần.</p>
<ol class="steps">
<li><b>Gửi prompt bên dưới.</b></li>
<li><b>Trả lời câu hỏi của Claude</b> (ngành, loại công trình, phương pháp dự định...). Trả lời càng cụ thể, skill càng sát với bạn.</li>
<li><b>Xem Claude tạo gì.</b> Một thư mục mới trong <code>.claude/skills/</code> (ví dụ <code>research-gap/</code>) chứa SKILL.md. Ghi lại tên skill để dùng ở Phần 8.</li>
</ol>
<div class="prompt" data-nguon="lop" data-label="Tạo skill research gap"><pre>Tôi muốn bạn tạo giúp tôi 1 skill research gap cho đề tài nghiên cứu khoa học, luận án của tôi trong 4 năm tới</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Thư mục skill mới trong <code>.claude/skills/</code>, có SKILL.md với description nói rõ dùng khi nào và phần thân gồm các bước làm.</p></div>

<h3 id="b2-4-4">4.4. Soát lại skill vừa tạo</h3>
<p>Mở SKILL.md vừa tạo và soát 4 điểm. Đây cũng là thói quen cho mọi skill bạn tạo sau này.</p>
<ul>
<li><b>Đúng chỗ, đúng tên:</b> <code>.claude/skills/[tên-skill]/SKILL.md</code>, tên thư mục chữ thường, không dấu.</li>
<li><b>Description rõ:</b> bắt đầu bằng "Dùng khi...", có từ khóa "khoảng trống nghiên cứu" và "research gap".</li>
<li><b>Có quy tắc chống bịa:</b> chỉ dùng bằng chứng từ tài liệu, ghi rõ lấy từ bài nào, thiếu thì ghi "Tài liệu không đề cập".</li>
<li><b>Có mẫu kết quả:</b> mỗi khoảng trống kèm bằng chứng và một câu hỏi nghiên cứu.</li>
</ul>
<p>Thiếu điểm nào thì nhờ Claude bổ sung (mục 7.4). Skill này chạy thật ở Phần 8, khi đã có đủ tài liệu.</p>
`
    },
    {
      id: "b2-phan-5",
      badge: "Phần 5",
      title: "Kỷ luật chống bịa số liệu, bịa nguồn",
      html: `
<h3 id="b2-5-1">5.1. Vì sao AI hay bịa</h3>
<p>AI viết câu trả lời bằng cách đoán phần chữ tiếp theo nghe hợp lý nhất. Khi tài liệu không có thông tin, nó vẫn có xu hướng điền vào chỗ trống một thứ "nghe có vẻ đúng": một cỡ mẫu, một hệ số, một tên tác giả, một năm xuất bản. Trong đời thường, sai một chút có thể bỏ qua. Trong nghiên cứu khoa học, một con số hay một trích dẫn bịa đủ làm hỏng uy tín cả công trình.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Hình dung một trợ lý rất muốn làm vừa lòng sếp: hỏi gì cũng trả lời trơn tru, kể cả khi không biết. Muốn dùng được trợ lý này, sếp phải ra luật: không biết thì nói không biết, và con số nào cũng phải chỉ được lấy từ trang nào.</p></div>
<div class="table-wrap"><table>
<thead><tr><th>Kiểu bịa</th><th>Ví dụ</th><th>Cách bắt</th></tr></thead>
<tbody>
<tr><td>Bịa số liệu</td><td>Bài không nêu cỡ mẫu, AI vẫn ghi một con số N</td><td>Hỏi "số này nằm ở mục nào?", mở bài gốc dò lại</td></tr>
<tr><td>Bịa nguồn</td><td>Tên tác giả, năm, tạp chí hoặc DOI không có thật</td><td>Tra trên Google Scholar và doi.org</td></tr>
<tr><td>Nói quá lời</td><td>Bài viết "có mối liên hệ", AI viết thành "gây ra"</td><td>Yêu cầu dẫn nguyên văn câu gốc trong ngoặc kép</td></tr>
</tbody></table></div>

<h3 id="b2-5-2">5.2. Ba nguyên tắc thép</h3>
<div class="cards">
  <div class="card"><h4>1. Chỉ dùng dữ liệu có thật</h4><p>Mọi kết luận, số liệu, tên tác giả phải lấy trực tiếp từ tài liệu bạn đưa. Không lấy thông tin trôi nổi trên mạng đắp vào khi chưa kiểm chứng.</p></div>
  <div class="card"><h4>2. Thiếu thì ghi rõ</h4><p>Tài liệu không nêu thì ghi "Tài liệu không đề cập". Thà để trống còn hơn đoán. Trong bài viết học thuật, ý nào chưa có nguồn xác minh thì đánh dấu [CẦN NGUỒN].</p></div>
  <div class="card"><h4>3. Dẫn nguyên văn, có vị trí</h4><p>Phát hiện chính, định nghĩa, hạn chế, con số quan trọng: dẫn nguyên văn trong ngoặc kép, kèm vị trí (tên bài, mục hoặc trang).</p></div>
</div>
<p>Nguyên tắc 3 biến câu trả lời của AI thành thứ <b>kiểm tra được</b>: mỗi ý có một địa chỉ, mở bài gốc ra là dò được trong vài giây. Câu trả lời không có vị trí thì coi như chưa dùng được.</p>

<h3 id="b2-5-3">5.3. Ghi kỷ luật vào CLAUDE.md để phiên nào cũng theo</h3>
<p>Dặn trong từng prompt thì dễ quên. Ghi một lần vào CLAUDE.md của dự án, Claude đọc nó ở đầu mỗi phiên làm việc.</p>
<div class="prompt" data-nguon="them" data-label="Ghi kỷ luật chống bịa vào CLAUDE.md"><pre>Bổ sung vào CLAUDE.md một mục "Kỷ luật chống bịa" gồm 3 quy tắc:
1. Chỉ dùng số liệu, kết luận, tên tác giả có trong tài liệu tôi cung cấp; không lấy thông tin bên ngoài khi chưa kiểm chứng.
2. Chỗ nào tài liệu không nêu thì ghi rõ "Tài liệu không đề cập", không tự đoán. Trong bài viết học thuật, ý nào chưa có nguồn xác minh thì đánh dấu [CẦN NGUỒN].
3. Phát hiện chính, định nghĩa, hạn chế và con số quan trọng phải dẫn nguyên văn trong ngoặc kép, kèm vị trí: tên tài liệu, mục hoặc trang.
Giữ nguyên các nội dung khác của CLAUDE.md.</pre></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Nhãn <code>[CẦN NGUỒN]</code> là nhãn thật để Claude dùng, không phải chỗ bạn tự điền. Giữ nguyên khi gửi prompt.</p></div>

<h3 id="b2-5-4">5.4. Tự kiểm chứng nguồn trên Google Scholar và DOI</h3>
<p>Kỷ luật trong prompt giúp giảm bịa, nhưng người chịu trách nhiệm cuối cùng là bạn. Mỗi file có trích dẫn (research-gap.md, báo cáo tổng quan...) đều qua 4 bước sau.</p>
<ol class="steps">
<li><b>Nhờ Claude chỉ ra nguồn chưa chắc.</b> Gửi prompt bên dưới, thay phần trong ngoặc vuông bằng đường dẫn file cần rà.</li>
<li><b>Tra DOI.</b> Mở <a href="https://doi.org" target="_blank" rel="noopener">doi.org</a>, dán DOI vào ô tra cứu. DOI thật dẫn tới trang bài báo của nhà xuất bản; không ra gì là dấu hiệu nguồn có vấn đề.</li>
<li><b>Tra Google Scholar.</b> Mở <a href="https://scholar.google.com" target="_blank" rel="noopener">scholar.google.com</a>, dán tên bài trong ngoặc kép, đối chiếu tác giả, năm, tạp chí.</li>
<li><b>Xử lý.</b> Nguồn sai hoặc không tìm thấy: xóa ý đó hoặc đánh dấu [CẦN NGUỒN], đừng giữ lại cho bài trông đầy đặn.</li>
</ol>
<div class="prompt" data-nguon="them" data-label="Rà soát nguồn chưa chắc chắn"><pre>Hãy rà soát lại toàn bộ các nguồn, tên tác giả, năm và DOI vừa dùng trong file [tong-quan-tai-lieu/research-gap.md].
Chỉ ra nguồn nào bạn chưa chắc chắn 100% hoặc có dấu hiệu thiếu dữ liệu để tôi tự đối chiếu lại trên Google Scholar/DOI.</pre></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Bài báo mẫu của khóa là tài liệu luyện tập, DOI trong đó có thể không tra ra bài thật. Đó cũng là bài học: luôn tra lại trước khi trích dẫn, kể cả khi nguồn trông rất "chuẩn".</p></div>
`
    },
    {
      id: "b2-phan-6",
      badge: "Phần 6",
      title: "Làm tay: bóc tách bài báo qua 5 lượt hỏi",
      html: `
<h3 id="b2-6-1">6.1. Vì sao phải làm tay trước</h3>
<p>Skill tốt sinh ra từ làm tay (mục 1.3). Bây giờ bạn làm đúng vòng đó với bài báo 01. Đừng cố viết prompt hoàn hảo ngay từ đầu: cứ hỏi tự nhiên, thấy thiếu gì thì đòi thêm. Mỗi lần "đòi thêm" là một dòng sẽ đi vào skill.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Giống dạy một người mới vào phòng thí nghiệm: hôm đầu bạn đứng cạnh, chỉnh từng bước. Chỉnh xong, bạn viết lại thành quy trình dán lên tường để lần sau họ tự làm.</p></div>
<div class="flow"><span>Lượt 1: Tóm tắt</span><span>Lượt 2: Bố cục học thuật</span><span>Lượt 3: Con số</span><span>Lượt 4: Hạn chế</span><span>Lượt 5: Chống bịa</span></div>

<h3 id="b2-6-2">6.2. Chuẩn bị bài báo 01</h3>
<ol class="steps">
<li><b>Kiểm tra bài báo 01 đã nằm trong du-lieu/</b> (tải ở mục 0.2), đúng tên <code>du-lieu/Bài báo 01 - Chuyển đổi số và AI ở doanh nghiệp nhỏ và vừa.docx</code>.</li>
<li><b>Làm cả 5 lượt trong cùng một phiên chat.</b> Claude cần nhớ toàn bộ cuộc trao đổi để đến Phần 7 đóng gói được cả 5 lượt.</li>
</ol>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Claude có thể xin phép chạy một lệnh nhỏ để lấy chữ ra từ file Word. Việc đó bình thường: đọc lệnh rồi cho phép.</p></div>

<h3 id="b2-6-3">6.3. Lượt 1: tóm tắt chung</h3>
<p>Kéo file bài báo 01 từ thư mục <code>du-lieu/</code> vào khung chat (hoặc gõ <code>@</code> rồi chọn file), gửi cùng lúc với prompt.</p>
<div class="prompt" data-nguon="lop" data-label="Tóm tắt bài báo" data-file="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/Bài báo 01 - Chuyển đổi số và AI ở doanh nghiệp nhỏ và vừa.docx"><pre>Tóm tắt giúp tôi bài báo nghiên cứu này</pre></div>
<p><b>Bạn sẽ thấy:</b> một đoạn tóm tắt gọn, đúng ý chung nhưng thiếu nhiều thứ một nhà nghiên cứu cần: phương pháp, cỡ mẫu, con số, hạn chế. Đó là chuyện bình thường của lượt 1.</p>

<h3 id="b2-6-4">6.4. Lượt 2 đến 4: đòi đúng thứ nhà nghiên cứu cần</h3>
<h4>Lượt 2: bóc theo bố cục học thuật</h4>
<p>Để có khung đọc thống nhất cho mọi bài báo: bối cảnh, lý thuyết, phương pháp, phát hiện, hạn chế.</p>
<div class="prompt" data-nguon="lop" data-label="Bóc tách theo bố cục học thuật"><pre>Chưa đủ. Hãy bóc tách theo các mục: Bối cảnh, Cơ sở lý thuyết, Phương pháp &amp; Cỡ mẫu, Phát hiện chính, Hạn chế.</pre></div>
<h4>Lượt 3: bóc mọi con số thống kê</h4>
<p>Con số là thứ hay bị bịa nhất và cũng là thứ bạn cần nhất khi so sánh các nghiên cứu: <b>N</b> là cỡ mẫu, <b>Cronbach's Alpha</b> đo độ tin cậy thang đo, <b>p-value</b> cho biết kết quả có ý nghĩa thống kê không, <b>R-squared</b> cho biết mô hình giải thích được bao nhiêu phần biến động của biến phụ thuộc. Buổi 3 sẽ đi sâu các chỉ số này.</p>
<div class="prompt" data-nguon="lop" data-label="Bóc mọi con số thống kê"><pre>Bóc ra mọi con số thống kê, cỡ mẫu N, hệ số tin cậy Cronbach's Alpha, p-value và R-squared trong bài.</pre></div>
<h4>Lượt 4: hạn chế và kết quả trái chiều</h4>
<p>Hạn chế do chính tác giả thừa nhận và chỗ kết quả ngược với nghiên cứu trước là nguồn khoảng trống nghiên cứu có căn cứ nhất.</p>
<div class="prompt" data-nguon="lop" data-label="Tìm hạn chế và kết quả trái chiều"><pre>Tác giả tự thừa nhận hạn chế gì? Có chỗ nào kết quả trái ngược với các nghiên cứu trước đây không?</pre></div>

<h3 id="b2-6-5">6.5. Lượt 5: bắt Claude tự soát chỗ suy đoán</h3>
<p>Lượt này áp kỷ luật ở Phần 5 lên toàn bộ những gì Claude vừa trả lời, rồi rút ra 3 ý cốt lõi để dùng ngay vào đề cương.</p>
<div class="prompt" data-nguon="lop" data-label="Chống bịa, rút 3 ý cốt lõi"><pre>Trong những gì bạn vừa trả lời, có chỗ nào bạn tự suy đoán mà bài báo không nói không? Từ giờ chỉ dùng thông tin có trong tài liệu, chỗ nào bài báo không nói thì ghi rõ "Tài liệu không đề cập", KHÔNG được tự đoán. Tóm tắt lại 3 gạch đầu dòng cốt lõi nhất để tôi dùng vào đề cương.</pre></div>
<p><b>Bạn sẽ thấy:</b> Claude rà lại các câu trả lời trước, sửa chỗ đã suy diễn (nếu có), ghi rõ mục nào bài không đề cập, rồi trả về 3 gạch đầu dòng cốt lõi.</p>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Câu hỏi "có chỗ nào bạn tự suy đoán không" không phải phép màu, Claude vẫn có thể bỏ sót. Với con số bạn định đưa vào luận án, luôn mở bài gốc dò lại.</p></div>

<h3 id="b2-6-6">6.6. Nhìn lại: 5 lượt trở thành 5 mục của skill</h3>
<div class="table-wrap"><table>
<thead><tr><th>Lượt</th><th>Bạn đã đòi</th><th>Thành mục trong skill</th></tr></thead>
<tbody>
<tr><td>1</td><td>Tóm tắt bài báo</td><td>TÓM TẮT NHANH (3 gạch đầu dòng)</td></tr>
<tr><td>2</td><td>Bối cảnh, lý thuyết, phương pháp, mẫu, kết quả</td><td>Ý CHÍNH CHI TIẾT</td></tr>
<tr><td>3</td><td>N, Cronbach's Alpha, p-value, R-squared</td><td>SỐ LIỆU &amp; CHỈ SỐ THỐNG KÊ</td></tr>
<tr><td>4</td><td>Hạn chế, kết quả trái chiều</td><td>KHOẢNG TRỐNG NGHIÊN CỨU &amp; HẠN CHẾ</td></tr>
<tr><td>5</td><td>Không suy đoán, thiếu thì ghi rõ</td><td>QUY TẮC CHỐNG BỊA</td></tr>
</tbody></table></div>
`
    },
    {
      id: "b2-phan-7",
      badge: "Phần 7",
      title: "Đóng gói skill phan-tich-bai-bao và kiểm tra an toàn",
      html: `
<h3 id="b2-7-1">7.1. Đóng gói 5 lượt thành một skill</h3>
<p>Vẫn ở phiên chat vừa làm 5 lượt (để Claude còn nhớ cả cuộc trao đổi), gửi prompt dưới đây. Đây là đúng bước "đóng gói" trong vòng làm tay ở mục 1.3.</p>
<div class="prompt" data-nguon="lop" data-label="Đóng gói thành skill phan-tich-bai-bao"><pre>Tôi thấy kết quả bóc tách rất tốt. Hãy đóng gói toàn bộ quy trình 5 bước vừa rồi thành một Skill tên "phan-tich-bai-bao" đặt trong thư mục hiện tại
- Cấu trúc xuất ra đủ 5 phần:
1. TÓM TẮT NHANH (3 gạch đầu dòng)
2. Ý CHÍNH CHI TIẾT (Bối cảnh, Lý thuyết, Phương pháp, Mẫu, Kết quả)
3. SỐ LIỆU &amp; CHỈ SỐ THỐNG KÊ (N, p-value, Alpha, R2)
4. KHOẢNG TRỐNG NGHIÊN CỨU &amp; HẠN CHẾ (Research Gap)
5. QUY TẮC CHỐNG BỊA: Chỗ nào không có thì ghi "Tài liệu không đề cập", cấm đoán.

Kết quả trả về cho tôi sau khi dùng skill là 1 file pdf chuẩn văn bản hành chính, có đầy đủ nội dung, biểu đồ, so sánh,...</pre></div>
<ol class="steps">
<li><b>Kiểm tra vị trí.</b> Skill phải nằm ở <code>.claude/skills/phan-tich-bai-bao/SKILL.md</code>. Claude đặt chỗ khác (ví dụ ngay gốc dự án) thì nhờ nó chuyển vào đúng chỗ, nếu không skill sẽ không được tự tìm thấy.</li>
<li><b>Mở SKILL.md và soát</b> theo 4 điểm ở mục 4.4, thêm điểm thứ năm: mẫu kết quả có đủ 5 phần.</li>
</ol>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Để làm file PDF có biểu đồ, Claude có thể xin phép cài thêm thư viện hoặc chạy script. Đọc lệnh trước khi cho phép (mục 3.5).</p></div>

<h3 id="b2-7-2">7.2. Thử skill trên bài báo 02</h3>
<ol class="steps">
<li><b>Tải bài báo 02 và chép vào du-lieu/</b> (nếu chưa làm ở Phần 0).</li>
<li><b>Mở một phiên chat mới.</b> Phiên mới không nhớ 5 lượt vừa rồi, nên kết quả tốt là nhờ skill chứ không nhờ trí nhớ của cuộc trò chuyện.</li>
<li><b>Kéo file bài báo 02 vào khung chat</b> (hoặc gõ <code>@</code> rồi chọn file) và gửi đúng một câu bên dưới.</li>
<li><b>Claude không dùng skill?</b> Gọi đích danh "Dùng skill phan-tich-bai-bao để phân tích bài báo này". Skill mới có thể chưa được nhận ngay: đóng mở lại Claude Code rồi thử lại.</li>
</ol>
<div class="files">
  <a class="file" href="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/B%C3%A0i%20b%C3%A1o%2002%20-%20AI%20t%E1%BA%A1o%20sinh%20trong%20nghi%C3%AAn%20c%E1%BB%A9u%20h%E1%BB%8Dc%20thu%E1%BA%ADt.docx" download="Bài báo 02 - AI tạo sinh trong nghiên cứu học thuật.docx">Bài báo 02 - AI tạo sinh trong nghiên cứu học thuật (.docx)</a>
</div>
<div class="prompt" data-nguon="lop" data-label="Thử skill trên bài báo 02" data-file="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/Bài báo 02 - AI tạo sinh trong nghiên cứu học thuật.docx"><pre>Phân tích bài báo này</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude gọi skill phan-tich-bai-bao và tạo file PDF đủ 5 phần cho bài báo 02; mục nào bài không nêu thì ghi "Tài liệu không đề cập". Bạn chỉ gõ một câu, không phải dặn lại bố cục hay quy tắc nào.</p></div>

<h3 id="b2-7-3">7.3. Cài SkillSpector để tự kiểm tra skill mới</h3>
<p>Đã có skill của riêng mình, giờ dựng thêm lớp kiểm tra tự động ở mục 3.4. Chính SkillSpector cũng là skill tải từ ngoài: chắc chắn link đúng là repo của NVIDIA như trong prompt, và nếu muốn, rà nó bằng prompt ở mục 3.3 trước khi cài.</p>
<ol class="steps">
<li><b>Gửi prompt bên dưới.</b> Claude đọc repo và cài SkillSpector ở cấp global (thư mục skill chung của máy).</li>
<li><b>Đọc kỹ Claude báo lại:</b> cài ở đâu, và thiết lập việc tự kiểm tra skill mới bằng cách nào, ghi ở file nào. Chưa rõ thì hỏi lại.</li>
<li><b>Thử ngay trên skill của bạn:</b> nhờ Claude dùng SkillSpector kiểm tra skill phan-tich-bai-bao vừa tạo, rồi đọc kết quả.</li>
</ol>
<div class="prompt" data-nguon="lop" data-label="Cài SkillSpector kiểm tra skill mới"><pre>https://github.com/nvidia/skillspector
Cài skill này cho tôi, ở cấp global, mỗi khi tôi cài skill mới thì tự động kích hoạt skill này để kiểm tra an toàn</pre></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Đọc README trong repo SkillSpector để biết nó kiểm tra những gì.</p></div>

<h3 id="b2-7-4">7.4. Nâng cấp skill khi kết quả chưa ưng</h3>
<p>Skill không đóng băng. Chạy trên vài bài báo thật, thấy thiếu thì thêm, thừa thì bỏ. Thay phần trong ngoặc vuông bằng điều bạn muốn sửa.</p>
<div class="prompt" data-nguon="them" data-label="Nâng cấp một skill"><pre>Mở skill phan-tich-bai-bao, bổ sung vào cấu trúc kết quả mục [Ý kiến đóng góp cho thực tiễn]. Giữ nguyên các mục và quy tắc cũ, chỉ thêm phần mới, rồi cho tôi xem đoạn đã sửa.</pre></div>
<ul>
<li><b>Claude hay quên dùng skill, hoặc dùng nhầm lúc:</b> sửa dòng description theo mẹo ở mục 2.3.</li>
<li><b>Sau mỗi lần sửa lớn:</b> chạy lại trên một bài báo bạn đã nắm rõ để so kết quả trước và sau.</li>
</ul>
`
    },
    {
      id: "b2-phan-8",
      badge: "Phần 8",
      title: "Ma trận tổng quan tài liệu và dàn ý theo chủ đề",
      html: `
<h3 id="b2-8-1">8.1. Tổng quan tài liệu là tổng hợp theo chủ đề</h3>
<p>Tổng quan tài liệu học thuật <b>không phải bản danh sách tóm tắt nối tiếp</b> kiểu "Bài 1 nói về cái này, Bài 2 nói về cái kia". Tổng quan thực sự là <b>tổng hợp theo chủ đề</b> (thematic synthesis): gom các nghiên cứu cùng bàn một khía cạnh lại để thấy họ đồng thuận ở đâu, mâu thuẫn ở đâu, và còn bỏ ngỏ điều gì. Viết theo cách đó thì khoảng trống tự hiện ra và dẫn thẳng vào câu hỏi nghiên cứu.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Liệt kê từng bài giống kể lại lần lượt từng người nói gì trong cuộc họp. Tổng hợp theo chủ đề giống một biên bản tốt: về vấn đề A, ai đồng ý, ai phản đối, và điều gì chưa ai bàn tới.</p></div>
<p>Công cụ để tổng hợp là <b>ma trận tài liệu</b> (synthesis matrix): một bảng mà mỗi dòng là một nghiên cứu, mỗi cột là một khía cạnh học thuật. Nhìn dọc một cột là thấy các nghiên cứu giống và khác nhau ở đâu.</p>
<div class="flow"><span>Tài liệu trong du-lieu/</span><span>Khoảng trống</span><span>Ma trận</span><span>Dàn ý theo chủ đề</span><span>Báo cáo APA 7</span></div>

<h3 id="b2-8-2">8.2. Gom tài liệu vào du-lieu/</h3>
<ol class="steps">
<li><b>Chép 3-5 bài báo thật của đề tài</b> (PDF hoặc Word) vào <code>du-lieu/</code>.</li>
<li><b>Chưa có bài thật thì dùng bộ mẫu.</b> Bài báo 01 và 02 là bài đầy đủ khoảng 6 trang; bài 03 đến 05 là bản tóm tắt 1 trang (tiêu đề, tác giả, tóm tắt), đủ để luyện lập ma trận. Bài báo 02 đến 05 cùng xoay quanh AI tạo sinh trong giáo dục đại học và học thuật. Bài báo 01 (doanh nghiệp nhỏ và vừa) khác chủ đề: khi luyện với bộ mẫu, nói rõ trong prompt chỉ dùng bài 02 đến 05.</li>
<li><b>Kiểm tra danh sách nguồn đầu vào</b> bằng prompt bên dưới.</li>
</ol>
<div class="files">
  <a class="file" href="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/B%C3%A0i%20b%C3%A1o%2003%20-%20ChatGPT%20v%E1%BB%9Bi%20%C4%91%E1%BB%99ng%20l%E1%BB%B1c%20v%C3%A0%20k%E1%BA%BFt%20qu%E1%BA%A3%20h%E1%BB%8Dc%20t%E1%BA%ADp.docx" download="Bài báo 03 - ChatGPT với động lực và kết quả học tập.docx">Bài báo 03 - ChatGPT với động lực và kết quả học tập (.docx)</a>
  <a class="file" href="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/B%C3%A0i%20b%C3%A1o%2004%20-%20ChatGPT%20v%C3%A0%20t%E1%BB%B1%20h%E1%BB%8Dc%20c%C3%B3%20%C4%91i%E1%BB%81u%20ch%E1%BB%89nh.docx" download="Bài báo 04 - ChatGPT và tự học có điều chỉnh.docx">Bài báo 04 - ChatGPT và tự học có điều chỉnh (.docx)</a>
  <a class="file" href="02-buoi-02-tong-quan-tai-lieu-va-skill/demo/bai-bao-toan-van/B%C3%A0i%20b%C3%A1o%2005%20-%20Li%C3%AAm%20ch%C3%ADnh%20h%E1%BB%8Dc%20thu%E1%BA%ADt%20th%E1%BB%9Di%20ChatGPT.docx" download="Bài báo 05 - Liêm chính học thuật thời ChatGPT.docx">Bài báo 05 - Liêm chính học thuật thời ChatGPT (.docx)</a>
</div>
<div class="prompt" data-nguon="them" data-label="Liệt kê tài liệu trong du-lieu"><pre>Liệt kê các tài liệu nghiên cứu hiện có trong thư mục du-lieu/ để tôi kiểm tra danh sách nguồn đầu vào.</pre></div>

<h3 id="b2-8-3">8.3. Tìm khoảng trống nghiên cứu có căn cứ</h3>
<h4>Bước 1: tách cái đã biết và cái còn bỏ ngỏ</h4>
<div class="prompt" data-nguon="them" data-label="Bóc tách cái đã biết và cái còn bỏ ngỏ"><pre>Dựa trên tài liệu bài báo trong du-lieu/Bài báo 01 - Chuyển đổi số và AI ở doanh nghiệp nhỏ và vừa.docx (hoặc thư mục du-lieu/ của tôi), hãy phân tích và cho tôi biết:
1. Những vấn đề nào ĐÃ CÓ BẰNG CHỨNG rõ ràng từ tài liệu?
2. Những điểm nào CÒN BỎ NGỎ hoặc chưa có sự đồng thuận giữa các tác giả?

Áp dụng kỷ luật chống bịa: Chỉ trích xuất từ tài liệu được cung cấp, chỗ nào tài liệu không nhắc tới thì ghi rõ "Tài liệu không đề cập". Mỗi nhận định phải chỉ rõ lấy từ tác giả/bài báo nào.</pre></div>
<h4>Bước 2: phát biểu khoảng trống bằng skill của bạn</h4>
<p>Thay phần trong ngoặc vuông bằng tên skill research gap bạn đã tạo ở Phần 4. Chưa tạo thì dùng skill literature-review của khóa.</p>
<div class="prompt" data-nguon="them" data-label="Phát biểu 3 khoảng trống nghiên cứu"><pre>Dùng skill [tên skill research gap đã tạo ở Phần 4]. Từ các điểm còn bỏ ngỏ ở trên, hãy tổng hợp thành 3-4 theme lớn và phát biểu 3 Research Gap (khoảng trống nghiên cứu) cụ thể, mỗi gap kèm theo 1 câu hỏi nghiên cứu tương ứng. Chỉ dùng bằng chứng từ tài liệu thật, lưu kết quả vào file tong-quan-tai-lieu/research-gap.md.</pre></div>
<h4>Bước 3: kiểm chứng nguồn (bắt buộc)</h4>
<p>Chạy prompt "Rà soát nguồn chưa chắc chắn" ở mục 5.4 cho file <code>tong-quan-tai-lieu/research-gap.md</code>, rồi tự tra những nguồn Claude chỉ ra.</p>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p><code>research-gap.md</code> có 3-4 theme và 3 khoảng trống, mỗi khoảng trống có bằng chứng ghi rõ lấy từ bài nào và một câu hỏi nghiên cứu.</p></div>

<h3 id="b2-8-4">8.4. Lập ma trận tổng quan tài liệu</h3>
<div class="prompt" data-nguon="them" data-label="Lập ma trận tổng quan tài liệu"><pre>Dùng skill literature-review. Hãy đọc các bài nghiên cứu đã có và lập một Ma trận trích xuất tài liệu dạng bảng Markdown.
Các cột bắt buộc:
1. Mã tài liệu &amp; Tác giả (Năm)
2. Bối cảnh nghiên cứu / Quốc gia
3. Cơ sở lý thuyết nền tảng
4. Thiết kế nghiên cứu &amp; Phương pháp phân tích
5. Quy mô mẫu (Cỡ mẫu N)
6. Phát hiện chính
7. Hạn chế nghiên cứu

Tuân thủ nghiêm ngặt: Chỉ điền thông tin có thật trong bài, chỗ nào tài liệu không nêu cỡ mẫu hay phương pháp thì ghi rõ "Tài liệu không đề cập", tuyệt đối không tự suy đoán. Lưu vào file tong-quan-tai-lieu/ma-tran-tai-lieu.md.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo kiểm tra nhanh</p><p>Chọn ngẫu nhiên 2-3 ô có con số (cỡ mẫu, phương pháp), mở bài gốc dò lại. Sai một ô thì yêu cầu Claude rà lại cả cột đó.</p></div>

<h3 id="b2-8-5">8.5. Dựng dàn ý theo chủ đề</h3>
<div class="prompt" data-nguon="them" data-label="Dựng dàn ý tổng quan theo chủ đề"><pre>Từ bảng ma-tran-tai-lieu.md vừa lập, hãy chuyển đổi và xây dựng thành một Dàn ý tổng quan tài liệu theo chủ đề (Thematic Outline) cho đề tài của tôi:
- Chia thành 3-4 chủ đề lớn (Themes)
- Mỗi chủ đề ghi rõ luận điểm chính, các tác giả đồng thuận, các tác giả có quan điểm trái chiều
- Phác thảo vị trí làm nổi bật Research Gap đã xác định trong file tong-quan-tai-lieu/research-gap.md
Lưu kết quả vào file tong-quan-tai-lieu/dan-y-tong-quan.md.</pre></div>
<p>Đối chiếu với mẫu dàn ý đầy đủ của khóa (có cả chuỗi tìm kiếm, tiêu chí chọn lọc theo tinh thần PRISMA):</p>
<div class="files">
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/02-buoi-02-tong-quan-tai-lieu-va-skill/demo/mau-outline/MAU_OUTLINE_TONG_QUAN_TAI_LIEU.md" target="_blank" rel="noopener">Mẫu dàn ý tổng quan tài liệu (.md)</a>
</div>
`
    },
    {
      id: "b2-phan-9",
      badge: "Phần 9",
      title: "Báo cáo tổng quan tài liệu chuẩn APA 7 và xuất Word",
      html: `
<h3 id="b2-9-1">9.1. Văn phong và trích dẫn APA 7</h3>
<p>Báo cáo tổng quan học thuật cần văn phong khách quan, trung tính, không cảm thán; mọi khẳng định có trích dẫn đi kèm. APA 7 gồm hai nửa phải khớp nhau: trích dẫn trong bài và danh mục tài liệu tham khảo cuối bài. Nguồn có trong bài thì phải có trong danh mục, và ngược lại.</p>
<div class="table-wrap"><table>
<thead><tr><th>Trường hợp</th><th>Trích dẫn trong bài (APA 7)</th></tr></thead>
<tbody>
<tr><td>Một tác giả</td><td>(Smith, 2023) hoặc Smith (2023)</td></tr>
<tr><td>Hai tác giả</td><td>(Smith &amp; Lee, 2023) hoặc Smith và Lee (2023)</td></tr>
<tr><td>Ba tác giả trở lên</td><td>(Smith et al., 2024) ngay từ lần trích đầu tiên</td></tr>
<tr><td>Danh mục tài liệu tham khảo (bài tạp chí)</td><td>Tác giả, A. A., &amp; Tác giả, B. B. (Năm). Tên bài. <i>Tên tạp chí, tập</i>(số), trang. https://doi.org/...</td></tr>
</tbody></table></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Tên tác giả Việt Nam: nhiều trường giữ nguyên họ tên đầy đủ, ví dụ (Nguyễn Văn An, 2020). Theo quy định của trường bạn; skill citation-manager của khóa có hướng dẫn cho nguồn tiếng Việt.</p></div>

<h3 id="b2-9-2">9.2. Viết bản nháp tổng quan khoảng 1.200 từ</h3>
<div class="prompt" data-nguon="them" data-label="Viết tổng quan tài liệu APA 7"><pre>Dùng skill academic-writing. Hãy viết phần "Tổng quan tài liệu" khoảng 1.200 từ dựa trên dàn ý trong file tong-quan-tai-lieu/dan-y-tong-quan.md:
- Văn phong học thuật tiếng Việt chuẩn mực, khách quan, lập luận chặt chẽ.
- Viết theo chủ đề (Thematic), đối thoại giữa các nghiên cứu, không liệt kê từng bài.
- Trích dẫn trong bài theo chuẩn APA 7 dạng (Tác giả, năm) hoặc Tác giả (năm).
- Nguồn nào chưa được xác minh 100% thì đánh dấu [CẦN NGUỒN], tuyệt đối cấm bịa trích dẫn.
- Cuối bài có mục "Tài liệu tham khảo" theo chuẩn APA 7.
Lưu bài viết vào file tong-quan-tai-lieu/bao-cao-tong-quan-tai-lieu.md.</pre></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Đây là bản nháp. Bạn là tác giả và chịu trách nhiệm về nội dung: đọc lại từng đoạn, kiểm tra từng trích dẫn, và khai báo việc dùng AI theo quy định của trường hoặc tạp chí.</p></div>

<h3 id="b2-9-3">9.3. Rà trích dẫn hai chiều</h3>
<div class="prompt" data-nguon="them" data-label="Rà trích dẫn hai chiều"><pre>Dùng skill citation-manager. Hãy rà soát lại file tong-quan-tai-lieu/bao-cao-tong-quan-tai-lieu.md:
1. Đối soát hai chiều: Mọi nguồn được trích trong bài có đầy đủ trong mục Tài liệu tham khảo không? Và ngược lại?
2. Kiểm tra định dạng APA 7 của từng tài liệu tham khảo.
3. Liệt kê danh sách các vị trí còn đánh dấu [CẦN NGUỒN] để tôi xử lý.</pre></div>
<p>Với từng vị trí [CẦN NGUỒN]: tìm nguồn thật trên Google Scholar rồi bổ sung, hoặc bỏ hẳn ý đó. Không để Claude tự "lấp" bằng một nguồn bạn chưa kiểm tra.</p>

<h3 id="b2-9-4">9.4. Xuất ra Word đúng thể thức</h3>
<div class="prompt" data-nguon="them" data-label="Xuất báo cáo ra Word"><pre>Hãy xuất file tong-quan-tai-lieu/bao-cao-tong-quan-tai-lieu.md thành file Word (.docx) với tên tong-quan-tai-lieu/Bao-cao-tong-quan-luan-an.docx theo đúng thể thức báo cáo học thuật chuẩn Việt Nam:
- Phông chữ: 100% bắt buộc dùng Times New Roman.
- Tiêu đề chính: Cỡ 16, in đậm, căn giữa.
- Tiêu đề mục (Heading 1, 2): Cỡ 14, in đậm.
- Thân bài (Body text): Cỡ 13, căn đều hai bên (Justified), thụt đầu dòng 1.27cm, giãn dòng 1.5 lines, giãn đoạn Before 3pt, After 3pt.
- Căn lề trang A4 chuẩn: Lề trên 2cm, lề dưới 2cm, lề trái 3cm, lề phải 2cm.
- Bảng biểu (nếu có): Đóng khung rõ ràng, tiêu đề bảng in đậm phía trên.
Tự động cài đặt thư viện cần thiết (như python-docx) nếu máy chưa có và báo đường dẫn file hoàn thành.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude tạo file <code>tong-quan-tai-lieu/Bao-cao-tong-quan-luan-an.docx</code> và báo đường dẫn. Mở bằng Microsoft Word, kiểm tra phông chữ, cỡ chữ, giãn dòng và lề trang.</p></div>

<h3 id="b2-9-5">9.5. Đóng gói quy trình xuất Word thành skill</h3>
<p>Luận án còn nhiều chương. Lần nào xuất Word cũng gõ lại cả tràng yêu cầu phông chữ, lề, giãn dòng thì tốn công và dễ sót. Bạn vừa làm tay xong ở mục 9.4, giờ đóng gói nó thành skill.</p>
<div class="prompt" data-nguon="them" data-label="Đóng gói skill xuat-word-luan-van"><pre>Tôi vừa thấy cách bạn xuất file Word chuẩn thể thức luận văn Việt Nam rất tốt. Bây giờ hãy đóng gói toàn bộ quy trình và quy chuẩn định dạng đó thành một Skill riêng đặt tên là "xuat-word-luan-van":
1. Tạo thư mục mới tại .claude/skills/xuat-word-luan-van/
2. Tạo file SKILL.md có đầy đủ frontmatter:
   - name: xuat-word-luan-van
   - description: Dùng khi người dùng muốn xuất văn bản, báo cáo nghiên cứu hoặc chương luận án từ Markdown (.md) sang Microsoft Word (.docx) đúng chuẩn thể thức Việt Nam (Times New Roman 13, giãn dòng 1.5, lề 2-2-3-2).
3. Phần thân hướng dẫn chi tiết các bước cài đặt python-docx, đọc file md, áp dụng chuẩn định dạng (font, cỡ chữ, dãn dòng, lề, bảng biểu) và lưu file docx.
Khi tạo xong, giải thích ngắn gọn cho tôi.</pre></div>
<p>Mở phiên mới (hoặc đóng mở lại Claude Code), hỏi <code>Hãy liệt kê các skill của bạn xem đã có skill xuat-word-luan-van chưa?</code>, rồi chạy thử bằng đúng một câu, không nhắc lại quy tắc phông chữ hay lề:</p>
<div class="prompt" data-nguon="them" data-label="Thử skill xuat-word-luan-van"><pre>Dùng skill xuat-word-luan-van để xuất lại file tong-quan-tai-lieu/research-gap.md ra file Word (.docx) cho tôi.</pre></div>
<div class="callout result"><p class="callout-title">Kết quả mong đợi</p><p>Claude gọi skill xuat-word-luan-van và tạo file Word đúng thể thức mà bạn không phải dặn lại quy tắc nào.</p></div>
`
    },
    {
      id: "b2-mo-rong",
      badge: "Mở rộng",
      title: "Làm slide đề cương bằng skill slidemotion",
      html: `
<h3 id="b2-mr-1">1. Cài slidemotion và làm slide đề cương</h3>
<p>slidemotion là skill làm slide thuyết trình của tác giả andyluu98 trên GitHub, có nhiều style để chọn. Đây là skill bên ngoài, nên giữ thói quen an toàn ở Phần 3. Nên làm sau Phần 8, khi dự án đã có đề tài, research-gap.md và dàn ý, để Claude có đủ chất liệu cho slide.</p>
<ol class="steps">
<li><b>Kiểm tra an toàn</b> bằng SkillSpector (nếu đã cài) hoặc prompt ở mục 3.3 kèm link <code>https://github.com/andyluu98/slidemotion</code>.</li>
<li><b>Xem trước các style.</b> Muốn chọn style cụ thể thì sửa cụm "style bạn tự chọn" trong prompt thành tên style đó.</li>
<li><b>Gửi prompt bên dưới</b>, rồi mở file slide theo đường dẫn Claude báo. Muốn chỉnh thì nói bằng lời: đổi style, thêm bớt slide, sửa nội dung.</li>
</ol>
<div class="files">
  <a class="file" href="https://andyluu98.github.io/slidemotion/#style" target="_blank" rel="noopener">Xem các style của slidemotion</a>
</div>
<div class="prompt" data-nguon="lop" data-label="Cài slidemotion, làm slide đề cương"><pre>https://github.com/andyluu98/slidemotion

Cài skill này cho tôi, sau đó tạo giúp tôi slide thuyết trình về đề cương nghiên cứu của tôi, 20 slide, style bạn tự chọn, tông sáng xanh</pre></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Slide đẹp không có nghĩa là đúng. Soát lại mọi con số và trích dẫn trên slide theo kỷ luật chống bịa ở Phần 5, như với mọi sản phẩm khác.</p></div>
`
    },
    {
      id: "b2-bai-tap",
      badge: "Bài tập",
      title: "Bài tập về nhà và chuẩn bị buổi sau",
      html: `
<h3 id="b2-bt-1">1. Kiểm kê sản phẩm Buổi 2</h3>
<div class="prompt" data-nguon="them" data-label="Kiểm kê sản phẩm Buổi 2"><pre>Hãy liệt kê tất cả các file sản phẩm mới đã được tạo ra trong buổi hôm nay trong thư mục tong-quan-tai-lieu/ và thư mục .claude/skills/.</pre></div>
<p>Đối chiếu với danh sách sau:</p>
<ul>
<li><b>CLAUDE.md</b> có đề tài nghiên cứu và mục "Kỷ luật chống bịa".</li>
<li><b>Skill tìm khoảng trống nghiên cứu</b> trong <code>.claude/skills/</code>, đã soát đủ 4 điểm ở mục 4.4.</li>
<li><b>Skill phan-tich-bai-bao</b>, đã chạy thử trên bài báo 02 ra file PDF đủ 5 phần.</li>
<li><b>SkillSpector</b> đã cài ở cấp global và đã kiểm tra thử một skill.</li>
<li>Trong <code>tong-quan-tai-lieu/</code>: <b>research-gap.md</b> (nguồn đã kiểm chứng), <b>ma-tran-tai-lieu.md</b>, <b>dan-y-tong-quan.md</b>, <b>bao-cao-tong-quan-tai-lieu.md</b> và <b>Bao-cao-tong-quan-luan-an.docx</b>.</li>
<li>Tùy chọn: skill <b>xuat-word-luan-van</b> (mục 9.5) và slide đề cương (phần Mở rộng).</li>
</ul>

<h3 id="b2-bt-2">2. Bài tập về nhà</h3>
<h4>Bài 1: bổ sung bài mới vào ma trận</h4>
<p>Thêm 2 bài báo nghiên cứu mới vào <code>du-lieu/</code>, rồi nhờ Claude cập nhật ma trận mà không làm thay đổi các dòng cũ.</p>
<div class="prompt" data-nguon="them" data-label="Bổ sung bài mới vào ma trận"><pre>Tôi vừa thêm 2 bài báo mới vào thư mục du-lieu/. Hãy cập nhật file tong-quan-tai-lieu/ma-tran-tai-lieu.md: thêm 2 dòng cho 2 bài mới theo đúng các cột hiện có, không thay đổi các dòng cũ. Chỉ điền thông tin có trong bài, chỗ nào bài không nêu thì ghi "Tài liệu không đề cập".</pre></div>
<h4>Bài 2: tự tạo skill thứ hai</h4>
<p>Tạo skill <code>tom-tat-nhanh-bai-bao</code>: đọc một bài báo bất kỳ, xuất ra 5 gạch đầu dòng quan trọng nhất, tuân thủ kỷ luật chống bịa. Làm đúng vòng ở Phần 6-7: hỏi tay vài lượt đến khi ưng, rồi nhờ Claude đóng gói, soát theo mục 4.4 và cho SkillSpector kiểm tra.</p>
<h4>Bài 3: chạy skill trên bài báo thật</h4>
<p>Chạy skill phan-tich-bai-bao trên ít nhất 2 bài báo thật của đề tài. Ghi lại chỗ nào kết quả chưa ưng, rồi nâng cấp skill bằng prompt ở mục 7.4.</p>
<h4>Bài 4 (tùy chọn): luyện sàng lọc tài liệu</h4>
<p>Đọc 10 abstract mẫu, quyết định Nhận hoặc Loại theo tiêu chí trong đề bài, rồi tự chấm bằng đáp án. Đây là bước sàng lọc trước khi đưa bài vào ma trận.</p>
<div class="files">
  <a class="file" href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/tree/main/02-buoi-02-tong-quan-tai-lieu-va-skill/demo/abstracts" target="_blank" rel="noopener">10 abstract mẫu, đề bài và đáp án tự chấm</a>
</div>

<h3 id="b2-bt-3">3. Chuẩn bị Buổi 3</h3>
<p>Buổi 3 chuyển từ một trợ lý làm việc đơn lẻ sang hệ thống kết nối với dữ liệu và công cụ của bạn: CLAUDE.md hai tầng (quy tắc chung của nhà nghiên cứu và quy tắc riêng của từng đề tài), chuyển PDF, Word, Excel sang Markdown bằng MarkItDown, kết nối MCP với Notion, Google Drive, và phân tích dữ liệu khảo sát (làm sạch, thống kê mô tả, Cronbach's Alpha, hồi quy, kiểm định trung gian).</p>
<ul>
<li>Giữ nguyên dự án hôm nay, Buổi 3 làm tiếp trong cùng thư mục.</li>
<li>Có dữ liệu khảo sát của đề tài thì chuẩn bị sẵn file Excel hoặc CSV, xóa thông tin định danh người trả lời trước. Chưa có thì dùng bộ dữ liệu mẫu của khóa.</li>
<li>Muốn kết nối Notion hoặc Google Drive thì kiểm tra trước rằng bạn đăng nhập được tài khoản đó.</li>
</ul>
`
    }
  ]
});

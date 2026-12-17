/*
 * Nội dung Buổi 4 - Agent Team và Agent Office cho workbook học viên.
 * Nguồn: lộ trình trên landing page, bài giảng 04-buoi-04-he-thong-hoa-va-portfolio/buoi-04-he-thong-hoa-va-portfolio.md,
 * prompt giảng viên gõ trên lớp CESK7 (mục 4.1 - 4.7).
 */
(window.WORKBOOK_SESSIONS = window.WORKBOOK_SESSIONS || []).push({
  id: "buoi-4",
  number: 4,
  navTitle: "Agent Team và Agent Office",
  title: "Agent Team và Agent Office cho nhà nghiên cứu",
  lead: "Từ một trợ lý duy nhất đến đội agent nghiên cứu cá nhân, phân công rõ ràng và chạy song song. Buổi cuối cũng là lúc hoàn thiện bản thảo và chuẩn bị bảo vệ trước hội đồng.",
  deliverable: "Đội agent chuyên trách cho đề tài, Agent Office để theo dõi đội, bản thảo đã rà văn phong và sạch ký tự ẩn, bộ câu hỏi phản biện dự kiến của hội đồng và quy trình nghiên cứu cá nhân với AI Agent.",
  docs: [
    { label: "Bài giảng Buổi 4", href: "https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/04-buoi-04-he-thong-hoa-va-portfolio/buoi-04-he-thong-hoa-va-portfolio.md" },
    { label: "Slide Buổi 4", href: "04-buoi-04-he-thong-hoa-va-portfolio/buoi-04-slide-subagents-humanizer-dashboard.html" }
  ],
  sections: [
    {
      id: "b4-phan-0",
      badge: "Phần 0",
      title: "Buổi này giúp bạn làm được gì",
      html: `
<p>Ba buổi trước, bạn làm việc với một trợ lý duy nhất. Khi việc lớn dần (đọc hàng chục bài báo, kiểm số liệu, viết, phản biện), một trợ lý ôm hết sẽ chậm và dễ rối. Buổi này bạn chia việc cho nhiều agent, mỗi agent một vai, rồi dùng chính đội đó để hoàn thiện bản thảo và chuẩn bị bảo vệ.</p>

<h3 id="b4-0-1">0.1. Bốn việc bạn làm được sau buổi này</h3>
<div class="cards">
  <div class="card"><h4>Gọi đúng tên 4 khái niệm</h4><p>Phân biệt Workflow, Agent, Subagent và Agent Team. Biết việc nào giao cho loại nào, việc nào giữ lại tự làm cùng Claude.</p></div>
  <div class="card"><h4>Cho subagent đọc song song</h4><p>5 subagent đọc 5 bài báo cùng lúc, gom kết quả về một file Word. Thêm subagent lập ma trận lý thuyết và kiểm toán số liệu.</p></div>
  <div class="card"><h4>Dựng đội agent và Agent Office</h4><p>Tạo agent chuyên trách (phân tích số liệu, viết học thuật, phản biện), vẽ sơ đồ đội có model và effort, dựng văn phòng 3D để nhìn đội làm việc.</p></div>
  <div class="card"><h4>Hoàn thiện và bảo vệ</h4><p>Rà văn phong với humanizer và vn-humanize, làm sạch ký tự ẩn, soạn bộ câu hỏi phản biện của hội đồng và câu trả lời mẫu.</p></div>
</div>

<h3 id="b4-0-2">0.2. Mạch của buổi học</h3>
<div class="flow"><span>Video giới thiệu đề tài</span><span>Phân biệt 4 khái niệm</span><span>Subagent đọc 5 bài báo</span><span>Agent chuyên trách</span><span>Agent Team</span><span>Agent Office</span><span>Rà văn phong</span><span>Làm sạch ký tự ẩn</span><span>Câu hỏi phản biện</span><span>Quy trình cá nhân</span></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Làm theo thứ tự, đừng nhảy cóc. Agent Office ở Phần 6 dựng từ sơ đồ đội ở Phần 5; câu hỏi phản biện ở Phần 8 dùng agent phản biện tạo ở Phần 4.</p></div>

<h3 id="b4-0-3">0.3. Chuẩn bị trước buổi</h3>
<ul>
  <li>Dự án nghiên cứu từ Buổi 1 đến Buổi 3, mở bằng Claude Code trên ứng dụng Claude Desktop. Dự án có CLAUDE.md của đề tài, cây thư mục và <code>index.md</code>.</li>
  <li>Bộ skill của khóa đã cài (Buổi 1). Kiểm tra nhanh bằng câu "Hãy liệt kê các skill bạn đang có": cần thấy <code>humanizer</code>, <code>critical-review</code>, <code>defense-prep</code>.</li>
  <li>Máy có Python (Buổi 1 đã nhờ Claude kiểm tra). Script làm sạch ký tự ẩn ở Phần 7 cần Python.</li>
  <li>5 bài báo dạng PDF: dùng 5 bài mẫu tải ở Phần 2, hoặc 5 bài báo thật của đề tài bạn.</li>
  <li>Một đoạn bản thảo cần rà soát, ví dụ đoạn Thảo luận trong báo cáo phân tích dữ liệu Buổi 3.</li>
  <li>Một ảnh văn phòng 3D bạn thích (tìm trên mạng), dùng làm hình tham khảo khi dựng Agent Office.</li>
  <li>Tiện ích Claude in Chrome đã cài và tài khoản Google để tạo giọng đọc trên Google AI Studio (phần Mở đầu).</li>
</ul>
`
    },

    {
      id: "b4-video",
      badge: "Mở đầu",
      title: "Tạo video giới thiệu đề tài",
      html: `
<p>Mở đầu buổi bằng một sản phẩm nhìn thấy ngay: video 45 giây giới thiệu đề tài của bạn, có giọng đọc, hiệu ứng âm thanh và nhạc. Claude tự viết kịch bản từ CLAUDE.md, dựng hình bằng code theo một phong cách phim có sẵn, còn giọng đọc tạo trên Google AI Studio qua Claude in Chrome.</p>

<h3 id="b4-video-1">Cài bộ skill làm video lemo-opuscar</h3>
<p>Lemo-Opuscar là bộ skill làm phim hoàn toàn bằng code, có sẵn 99 phong cách để chọn (xem trước ở <a href="https://lemomo-ai.github.io/lemo-opuscar/" target="_blank" rel="noopener">trang giới thiệu</a>). Skill do bên thứ ba viết: như đã học ở Buổi 2, xem qua nội dung và mức độ an toàn trước khi cài.</p>
<div class="prompt" data-nguon="lop" data-label="Video 1. Cài bộ skill lemo-opuscar"><pre>https://github.com/lemomo-ai/lemo-opuscar
cài bộ skill này cho tôi nhé. Đặt tại thư mục skill cấp project</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Bộ skill chạy tốt nhất khi Claude làm ở mức suy nghĩ cao: gõ <code>/effort high</code> trước khi làm video. Cài xong, đóng và mở lại Claude Code để nạp skill mới.</p></div>

<h3 id="b4-video-2">Làm video 45 giây giới thiệu đề tài</h3>
<p>Cần cài sẵn tiện ích <b>Claude in Chrome</b> và có tài khoản Google để vào Google AI Studio tạo giọng đọc.</p>
<div class="prompt" data-nguon="lop" data-label="Video 2. Làm video 45 giây giới thiệu đề tài"><pre>Sử dụng skill vừa cài đặt, đọc nội dung trong CLAUDE.md và đề tài của tôi, dựa vào đây tự viết kịch bản và làm cho tôi video 45 giây để giới thiệu về đề tài này. Có giọng đọc, sound effect, nhạc,... sao cho thu hút. Phần voice thì bạn sẽ dùng AI Studio để tạo voice cho tôi. Bạn hãy dùng Claude in Chrome để tự thao tác tạo voice cho tôi. Nếu cần đăng nhập thì dừng lại hướng dẫn tôi. Dùng giọng đọc nam, sao cho phù hợp, nhanh nhẹn, thu hút</pre></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Trang đăng nhập Google thì bạn tự đăng nhập, không gửi mật khẩu cho Claude. Làm video tốn thời gian máy chạy hơn hẳn các việc khác, cứ để Claude làm đến khi xong. Nếu Claude xin cài thêm công cụ để dựng video, đọc kỹ đó là công cụ gì rồi mới đồng ý.</p></div>
`
    },

    {
      id: "b4-phan-1",
      badge: "Phần 1",
      title: "Workflow, Agent, Subagent và Agent Team",
      html: `
<h3 id="b4-1-1">1.1. Vì sao một trợ lý không gánh nổi cả luận án</h3>
<p>Một luận án có hàng chục bài báo, hàng trăm dòng dữ liệu, nhiều chương viết đi viết lại. Dồn hết vào một cuộc trò chuyện thì Claude phải ôm cùng lúc bài báo, số liệu, bản nháp và mọi lần bạn sửa. Nhóm nghiên cứu ngoài đời chia việc: người đọc tài liệu, người chạy số liệu, người phản biện. Với AI cũng vậy, nhưng trước hết cần gọi đúng tên 4 cách tổ chức công việc của AI.</p>

<h3 id="b4-1-2">1.2. Bốn khái niệm, giải thích bằng chuyện đời thường</h3>
<div class="cards">
  <div class="card"><h4>Workflow - quy trình cố định</h4><p>Các bước được định sẵn từ trước, AI đi đúng từng trạm như dây chuyền đóng gói. Ổn định, dễ đoán, nhưng gặp tình huống lạ thì không tự xoay xở được.</p></div>
  <div class="card"><h4>Agent - tác nhân tự chủ</h4><p>Bạn giao mục tiêu. AI tự suy nghĩ, tự chọn công cụ (đọc file, chạy Python), xem kết quả, thấy chưa đạt thì làm lại cho đến khi xong. Claude Code bạn trò chuyện mỗi ngày chính là một agent.</p></div>
  <div class="card"><h4>Subagent - trợ lý con tạm thời</h4><p>Một phiên Claude riêng do agent chính sinh ra để làm một việc con có phạm vi rõ. Nó có bộ nhớ làm việc riêng, làm xong thì nộp kết quả rồi kết thúc.</p></div>
  <div class="card"><h4>Agent Team - đội agent chuyên trách</h4><p>Nhiều agent, mỗi agent giữ một vai (phân tích số liệu, viết học thuật, phản biện...) với hướng dẫn riêng. Có một agent điều phối nhận việc từ bạn, chia cho đúng người và gom kết quả.</p></div>
</div>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Hình dung một nhóm đề tài. Bạn là chủ nhiệm đề tài. Claude Code là thư ký khoa học ngồi cùng phòng với bạn, nắm đề cương và CLAUDE.md. Subagent là trợ lý ở phòng lưu trữ bên cạnh: chỉ nhận một tờ giấy giao việc qua khe cửa, làm xong đẩy lại một trang tóm tắt. Agent Team là cả nhóm đề tài có biên chế: mỗi thành viên một chuyên môn, thư ký khoa học phân việc và thu bài. Workflow là bản quy trình dán trên tường: ai làm cũng theo đúng các bước đó.</p></div>

<h3 id="b4-1-3">1.3. Bảng so sánh bốn khái niệm</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Tiêu chí</th><th>Workflow</th><th>Agent</th><th>Subagent</th><th>Agent Team</th></tr></thead>
  <tbody>
    <tr><td><b>Ai quyết định bước tiếp theo</b></td><td>Người thiết kế, định sẵn từ trước</td><td>AI tự quyết theo mục tiêu</td><td>AI tự quyết, trong phạm vi tờ giấy giao việc</td><td>Agent điều phối chia việc, từng agent tự làm phần mình</td></tr>
    <tr><td><b>Bộ nhớ làm việc (ngữ cảnh)</b></td><td>Theo từng bước</td><td>Chung với cuộc trò chuyện của bạn</td><td>Riêng, bắt đầu trống, không thấy cuộc trò chuyện chính</td><td>Mỗi agent làm trên ngữ cảnh riêng, kết quả gom về điều phối</td></tr>
    <tr><td><b>Tồn tại bao lâu</b></td><td>Mỗi lần chạy</td><td>Suốt cuộc trò chuyện</td><td>Xong việc là kết thúc</td><td>Lưu thành file trong dự án, gọi lại nhiều lần</td></tr>
    <tr><td><b>Trao đổi với bạn giữa chừng</b></td><td>Không, chạy theo bước định sẵn</td><td>Có, hỏi lại và xin bạn duyệt</td><td>Không, chỉ nộp kết quả cuối</td><td>Qua agent điều phối</td></tr>
    <tr><td><b>Ví dụ trong nghiên cứu</b></td><td>Đổi mọi file sang Markdown rồi tóm tắt theo một mẫu cố định</td><td>Cùng bạn sửa từng đoạn Chương 2</td><td>Đọc 5 bài báo, trả về 1 bảng</td><td>Đội đọc tài liệu, phân tích số liệu, viết, phản biện cho cả luận án</td></tr>
  </tbody>
</table></div>

<h3 id="b4-1-4">1.4. Khi nào dùng loại nào</h3>
<ul>
  <li><b>Việc lặp lại y hệt, các bước đã rõ</b> -&gt; quy trình cố định. Bạn đã làm việc này ở Buổi 2: đóng gói quy trình thành skill để lần nào cũng chạy cùng các bước.</li>
  <li><b>Việc cần bàn bạc, sửa nhiều vòng, cần bạn duyệt</b> -&gt; giữ ở agent chính, tức cuộc trò chuyện của bạn với Claude.</li>
  <li><b>Việc đọc nhiều, kết luận gọn, làm độc lập được</b> -&gt; subagent, nhất là khi tách ra chạy song song được.</li>
  <li><b>Việc lặp lại theo vai trò suốt đề tài</b> (phân tích số liệu, viết, phản biện) -&gt; tạo agent chuyên trách, rồi gom thành Agent Team.</li>
</ul>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Đừng chia việc quá mức. Việc nhỏ làm trong một hai phút thì không cần subagent. Mỗi agent phải tự đọc lại tài liệu từ đầu nên tốn thêm lượt dùng.</p></div>
`
    },

    {
      id: "b4-phan-2",
      badge: "Phần 2",
      title: "Subagent đọc song song nhiều bài báo",
      html: `
<h3 id="b4-2-1">2.1. Context window: mặt bàn làm việc của Claude</h3>
<p>Context window (cửa sổ ngữ cảnh) là tất cả những gì Claude đang "để trên bàn" trong một cuộc trò chuyện: lời bạn dặn, CLAUDE.md, nội dung các file đã đọc, kết quả các lệnh đã chạy. Mặt bàn có giới hạn. Chỉ riêng toàn văn 5 bài báo đã chiếm hàng chục nghìn token.</p>
<p>Khi bàn quá đầy, Claude bắt đầu "mù sương": quên chỉ dẫn ban đầu trong CLAUDE.md, nhầm tên biến, dễ bịa số liệu. Ở Buổi 3 bạn đã chỉnh mức tự nén cuộc trò chuyện (autocompact): đó là cách dọn bàn khi bàn đã đầy. Subagent là cách giữ cho bàn khỏi đầy ngay từ đầu.</p>

<h3 id="b4-2-2">2.2. Ranh giới ngữ cảnh: mỗi subagent một bàn riêng</h3>
<ul>
  <li><b>Bắt đầu với bàn trống:</b> subagent không thấy cuộc trò chuyện giữa bạn và Claude, không biết các file agent chính đã mở.</li>
  <li><b>Phần ồn ào nằm lại bàn riêng:</b> toàn văn bài báo, các lần thử, thông báo trung gian không quay về cuộc trò chuyện chính.</li>
  <li><b>Chỉ kết quả cuối đi về:</b> agent chính nhận đúng phần subagent nộp, ví dụ một bảng 5 dòng. Bàn chính vẫn gọn.</li>
  <li><b>Chạy song song được:</b> năm subagent là năm bàn riêng, mỗi bàn một bài, làm cùng lúc. Mỗi bàn một bài nên cũng ít nhầm số liệu giữa các bài.</li>
</ul>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Chủ nhiệm đề tài và trợ lý qua khe cửa. Trợ lý ngồi ở phòng lưu trữ, không được vào phòng họp, không nghe thầy trò trao đổi từ sáng đến giờ. Trợ lý chỉ nhận một tờ giấy giao việc đẩy qua khe cửa, mở đúng 5 tập hồ sơ ra tra, ghi lại một trang tóm tắt rồi đẩy ngược ra. Phòng làm việc của chủ nhiệm lúc nào cũng gọn.</p></div>

<h3 id="b4-2-3">2.3. Hai giới hạn cần nhớ</h3>
<ol>
  <li><b>Subagent không sinh thêm subagent.</b> Không có chuyện giao tầng tầng lớp lớp. Subagent là cấp làm việc cuối cùng; việc chia nhỏ là của agent chính.</li>
  <li><b>Subagent không hỏi lại bạn giữa chừng.</b> Nó không trò chuyện qua lại với bạn. Subagent chạy nền còn tự từ chối những thao tác cần bạn bấm cho phép. Vì vậy mọi thứ nó cần (file ở đâu, lấy thông tin gì, nộp lại dạng gì) phải có sẵn trong tờ giấy giao việc.</li>
</ol>

<h3 id="b4-2-4">2.4. Quy tắc ngón tay cái: khi nào dùng subagent</h3>
<p>Nếu mô tả được việc là "đi đọc X rồi báo tôi kết quả" thì dùng subagent. Nếu việc cần bàn qua lại, cần bạn duyệt sửa file thì giữ ở cuộc trò chuyện chính.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Tình huống trong luận án</th><th>Nên dùng</th><th>Vì sao</th></tr></thead>
  <tbody>
    <tr><td>Đọc 5-10 bài báo toàn văn để rút lý thuyết, biến, phát hiện</td><td>Subagent</td><td>Đọc rất nhiều, chỉ cần lấy về một bảng</td></tr>
    <tr><td>Đối soát số liệu trong file CSV với báo cáo phân tích</td><td>Subagent</td><td>Dữ liệu lớn, chỉ cần báo về những chỗ lệch</td></tr>
    <tr><td>Đóng vai phản biện độc lập, soi điểm yếu đề tài</td><td>Subagent</td><td>Cần góc nhìn không bị ảnh hưởng bởi những gì đã bàn trước đó</td></tr>
    <tr><td>Viết và sửa từng đoạn Chương 1, Chương 2</td><td>Agent chính</td><td>Cần bạn đọc, góp ý, sửa nhiều vòng</td></tr>
    <tr><td>Đổi cấu trúc thư mục, lưu đè, xóa file</td><td>Agent chính</td><td>Cần bạn duyệt từng thao tác</td></tr>
  </tbody>
</table></div>

<h3 id="b4-2-5">2.5. Thực hành: 5 subagent đọc 5 bài báo cùng lúc</h3>
<p>Tải 5 bài báo mẫu (hoặc dùng 5 bài báo thật của đề tài bạn):</p>
<div class="files">
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-01-chuyen-doi-so-ai-dnnvv-2026.pdf" download>Bài báo 01 (.pdf)</a>
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-02-genai-hoc-thuat-nghiencuu-2026.pdf" download>Bài báo 02 (.pdf)</a>
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-03-dong-luc-ket-qua-hoc-tap-chatgpt.pdf" download>Bài báo 03 (.pdf)</a>
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-04-tu-hoc-co-dieu-chinh-chatgpt.pdf" download>Bài báo 04 (.pdf)</a>
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-05-liem-chinh-hoc-thuat-chatgpt.pdf" download>Bài báo 05 (.pdf)</a>
</div>
<ol class="steps">
  <li><b>Chép 5 file PDF vào thư mục dự án trước khi chạy.</b> Đặt vào thư mục tài liệu của đề tài (thư mục bạn dựng ở Buổi 1). Giữ bản gốc, không sửa thẳng lên file gốc.</li>
  <li><b>Gắn 5 file vào tin nhắn.</b> Trong Claude Code, kéo thả 5 file vào ô chat (hoặc gõ <code>@</code> rồi chọn tên file). Đây là "bài báo tôi gửi" trong prompt.</li>
  <li><b>Dán prompt dưới đây và gửi.</b>
<div class="prompt" data-nguon="lop" data-label="5 subagent đọc song song 5 bài báo" data-file="04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-01-chuyen-doi-so-ai-dnnvv-2026.pdf|04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-02-genai-hoc-thuat-nghiencuu-2026.pdf|04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-03-dong-luc-ket-qua-hoc-tap-chatgpt.pdf|04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-04-tu-hoc-co-dieu-chinh-chatgpt.pdf|04-buoi-04-he-thong-hoa-va-portfolio/demo/01-bai-bao-pdf/bai-bao-05-liem-chinh-hoc-thuat-chatgpt.pdf"><pre>Dùng 5 subagent chạy song song, mỗi subagent đọc 1 file PDF bài báo tôi gửi
Mỗi subagent trả: tác giả và năm, câu hỏi nghiên cứu, phương pháp, cỡ mẫu, kết quả chính, hạn chế.

Chỉ dùng thông tin trong bài; không có thì ghi "Tài liệu không đề cập".
Kết quả cho tôi file word báo cáo</pre></div></li>
  <li><b>Quan sát Claude chia việc.</b> Claude báo đang chạy nhiều agent, mỗi agent nhận một bài. Bạn chỉ cần chờ. Nếu Claude xin cài thư viện để tạo file Word, đọc mô tả rồi bấm cho phép.</li>
  <li><b>Mở file Word kết quả.</b> Kiểm tra mỗi bài có đủ 6 mục; mục nào bài không có phải ghi "Tài liệu không đề cập", không được tự điền cho đủ.</li>
  <li><b>Kiểm tra chéo 1-2 ô.</b> Mở PDF gốc, dò lại cỡ mẫu và một kết quả chính. Đây là kỷ luật chống bịa đã học ở Buổi 2.</li>
</ol>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Nếu Claude báo không tìm thấy file, thêm một dòng cuối prompt: "Các file nằm trong thư mục [tên thư mục]". Agent chính cần biết file ở đâu để ghi vào tờ giấy giao việc cho từng subagent.</p></div>
`
    },

    {
      id: "b4-phan-3",
      badge: "Phần 3",
      title: "Tờ giấy giao việc: ma trận lý thuyết và kiểm toán số liệu",
      html: `
<h3 id="b4-3-1">3.1. Tờ giấy giao việc tốt có 3 phần</h3>
<p>Subagent chỉ biết những gì ghi trên tờ giấy giao việc. Agent chính viết tờ giấy này dựa trên prompt của bạn, nên prompt càng rõ thì tờ giấy càng đủ ý.</p>
<div class="table-wrap"><table>
  <thead><tr><th>Phần</th><th>Trả lời câu hỏi</th><th>Ví dụ</th></tr></thead>
  <tbody>
    <tr><td><b>Nguồn</b></td><td>Đọc gì, nằm ở đâu?</td><td>Đường dẫn chính xác tới thư mục chứa 5 bài báo</td></tr>
    <tr><td><b>Tiêu chí</b></td><td>Lấy những thông tin gì?</td><td>Tác giả, năm, lý thuyết nền, cỡ mẫu, biến, phát hiện, hạn chế</td></tr>
    <tr><td><b>Đầu ra</b></td><td>Nộp lại dạng gì, dài bao nhiêu?</td><td>Một bảng 6 cột, dưới bảng là 3 khoảng trống nghiên cứu</td></tr>
  </tbody>
</table></div>
<p>Thêm một dòng <b>ràng buộc</b>: chỉ dùng thông tin có trong tài liệu, không có thì ghi rõ "không đề cập", không chép nguyên văn tài liệu vào cuộc trò chuyện chính.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Tờ giấy giao việc giống phiếu mượn sách gửi thủ thư. Ghi thiếu số kệ thì thủ thư không tìm được sách. Không ghi cần chương nào thì thủ thư mang về cả chồng.</p></div>

<h3 id="b4-3-2">3.2. Thực hành: ma trận lý thuyết từ 5 bài báo</h3>
<p>Prompt ở Phần 2 cho bạn bản tóm tắt từng bài. Prompt dưới đây đi thêm một bước: rút lý thuyết nền, các biến và khoảng trống chung để đưa thẳng vào chương tổng quan, nối tiếp ma trận tổng quan ở Buổi 2.</p>
<ol class="steps">
  <li><b>Dán prompt, thay đường dẫn trong ngoặc vuông.</b> Chưa chắc đường dẫn thì hỏi Claude: "5 file PDF bài báo đang nằm ở thư mục nào trong dự án?".
<div class="prompt" data-nguon="them" data-label="Subagent lập ma trận lý thuyết từ 5 bài báo"><pre>Hãy dùng một subagent độc lập để bóc tách tài liệu tổng quan:

1. NGUỒN TÀI LIỆU:
Đọc toàn bộ 5 bài báo PDF trong thư mục: [đường dẫn thư mục chứa 5 bài báo]

2. TIÊU CHÍ BÓC TÁCH:
Với mỗi bài báo, trích xuất 6 thông tin:
- Tác giả và năm xuất bản
- Lý thuyết nền được sử dụng
- Cỡ mẫu và đối tượng nghiên cứu
- Các biến chính trong mô hình
- Phát hiện quan trọng nhất
- Hạn chế và khoảng trống tác giả thừa nhận

3. ĐẦU RA:
- Một bảng ma trận tổng hợp tài liệu bằng Markdown, đúng 6 cột trên, mỗi bài một dòng.
- Dưới bảng: 3 khoảng trống nghiên cứu chung mà 5 bài chưa giải quyết.

RÀNG BUỘC: Chỉ dùng thông tin có trong bài, ghi số trang cho từng ý nếu có; không có thì ghi "Tài liệu không đề cập". Chỉ trả về bảng và 3 khoảng trống, không chép nguyên văn bài báo vào cuộc trò chuyện chính.</pre></div></li>
  <li><b>Lưu kết quả.</b> Bảng hiện ra trong cuộc trò chuyện chính. Muốn giữ lại, nói thêm: "Lưu bảng này thành file .md trong thư mục tổng quan tài liệu, cập nhật index.md".</li>
</ol>

<h3 id="b4-3-3">3.3. Thực hành: subagent kiểm toán số liệu độc lập</h3>
<p>Người viết khó tự bắt lỗi của mình. Subagent bắt đầu với bàn trống, không biết bạn kỳ vọng gì, nên hợp vai kiểm toán viên. Tải bộ mẫu (báo cáo ghi cỡ mẫu sạch N = 302, 4 thang đo DL, IP, DC, FP) hoặc dùng dữ liệu và báo cáo Buổi 3 của bạn.</p>
<div class="files">
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/02-du-lieu-va-bao-cao-kiem-toan/bao-cao-phan-tich-du-lieu.pdf" download>Báo cáo phân tích dữ liệu (.pdf)</a>
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/02-du-lieu-va-bao-cao-kiem-toan/khao-sat-doi-moi-dnnvv.csv" download>Dữ liệu khảo sát gốc (.csv)</a>
</div>
<ol class="steps">
  <li><b>Chép 2 file vào thư mục dữ liệu của dự án.</b> Theo quy tắc Buổi 3, dữ liệu gốc giữ nguyên, mọi bản sửa lưu thành file mới có đánh số.</li>
  <li><b>Dán prompt, thay đường dẫn trong ngoặc vuông.</b>
<div class="prompt" data-nguon="them" data-label="Subagent kiểm toán số liệu độc lập"><pre>Hãy khởi tạo một subagent đóng vai Kiểm toán viên dữ liệu độc lập:

1. NGUỒN DỮ LIỆU:
- Báo cáo phân tích: [đường dẫn file báo cáo, ví dụ bao-cao-phan-tich-du-lieu.pdf]
- Dữ liệu khảo sát gốc: [đường dẫn file dữ liệu, ví dụ khao-sat-doi-moi-dnnvv.csv]

2. NHIỆM VỤ KIỂM TOÁN:
- Đối soát: cỡ mẫu sạch, hệ số Cronbach's Alpha của từng thang đo và các hệ số hồi quy ghi trong báo cáo có khớp với dữ liệu gốc không.
- Kiểm tra cách diễn đạt: có câu nào quy kết nhân quả tuyệt đối với dữ liệu khảo sát cắt ngang (ví dụ "chứng minh ... gây ra", "chắc chắn dẫn đến") không.

3. ĐẦU RA:
Một bảng biên bản kiểm toán gồm 4 cột: Hạng mục kiểm tra, Trạng thái (Đạt / Cảnh báo), Chi tiết phát hiện, Đề xuất sửa.</pre></div></li>
  <li><b>Sửa báo cáo ở cuộc trò chuyện chính.</b> Đọc cột "Đề xuất sửa", chọn điểm cần sửa rồi nhờ Claude sửa. Việc sửa file cần bạn duyệt nên để agent chính làm, không giao cho subagent.</li>
</ol>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Dữ liệu khảo sát một thời điểm (cắt ngang) chỉ cho thấy mối liên hệ, không chứng minh nguyên nhân. Câu đúng mực: "Kết quả cho thấy chuyển đổi số có liên hệ thuận chiều với đổi mới sáng tạo", thay vì "chứng minh chuyển đổi số gây ra đổi mới sáng tạo".</p></div>
`
    },

    {
      id: "b4-phan-4",
      badge: "Phần 4",
      title: "Tạo agent chuyên trách đầu tiên",
      html: `
<h3 id="b4-4-1">4.1. Subagent tạm thời và agent chuyên trách</h3>
<p>Ở Phần 2 và 3, Claude tự sinh subagent cho từng việc rồi bỏ đi. Lần sau bạn lại phải mô tả từ đầu. Agent chuyên trách là subagent được "vào biên chế": vai trò, cách làm và công cụ được viết thành một file lưu trong dự án. Gọi lúc nào cũng được, lần nào cũng làm theo cùng một cách.</p>
<div class="callout analogy"><p class="callout-title">Ví von dễ hiểu</p><p>Subagent tạm thời giống cộng tác viên thuê theo vụ, lần nào cũng phải dặn lại. Agent chuyên trách giống nhân viên có bản mô tả công việc.</p></div>

<h3 id="b4-4-2">4.2. Một agent gồm những gì</h3>
<p>Mỗi agent là một file văn bản (.md) trong thư mục <code>.claude/agents/</code> của dự án. Bạn không cần tự viết file này, Claude viết giúp. Nhưng nên biết bên trong có gì để đọc và sửa khi cần:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Thành phần</th><th>Ý nghĩa</th><th>Ví dụ với agent phản biện</th></tr></thead>
  <tbody>
    <tr><td><b>Tên</b></td><td>Tên ngắn để gọi</td><td><code>phan-bien-ban-thao</code></td></tr>
    <tr><td><b>Mô tả</b></td><td>Khi nào nên giao việc cho agent này. Claude đọc dòng này để tự chọn agent</td><td>Dùng khi cần soi điểm yếu về phương pháp, lập luận, cách dùng số liệu trong một chương</td></tr>
    <tr><td><b>Công cụ</b></td><td>Agent được làm gì: chỉ đọc, hay được sửa file, chạy lệnh</td><td>Chỉ đọc file, không sửa</td></tr>
    <tr><td><b>Model</b></td><td>Bộ não nào làm việc (xem Phần 5)</td><td>Opus</td></tr>
    <tr><td><b>Hướng dẫn vai trò</b></td><td>Bản mô tả công việc: làm gì, theo chuẩn nào, nộp lại dạng gì</td><td>Đóng vai phản biện độc lập theo cách của skill critical-review, nộp bảng điểm yếu kèm vị trí trong bản thảo</td></tr>
  </tbody>
</table></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Phần mô tả quyết định agent có được gọi đúng lúc không, giống mô tả của skill ở Buổi 2. Mô tả càng cụ thể (việc gì, đầu vào gì, đầu ra gì) thì Claude càng giao đúng việc.</p></div>

<h3 id="b4-4-3">4.3. Ba agent nên có cho đề tài</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Agent</th><th>Gợi ý điền vào chỗ [mô tả việc agent cần làm]</th><th>Skill nên đi kèm</th></tr></thead>
  <tbody>
    <tr><td><b>Phân tích số liệu</b></td><td>phân tích số liệu khảo sát: kiểm tra dữ liệu, độ tin cậy thang đo, hồi quy, kiểm định trung gian, báo cáo theo APA 7, mọi con số phải lấy từ dữ liệu, không bịa</td><td><code>data-analysis</code></td></tr>
    <tr><td><b>Viết học thuật</b></td><td>viết và chỉnh các chương luận án bằng văn phong học thuật tiếng Việt, đúng mức khẳng định với dữ liệu cắt ngang, giữ nguyên số liệu và trích dẫn APA 7</td><td><code>academic-writing</code>, <code>citation-manager</code></td></tr>
    <tr><td><b>Phản biện bản thảo</b></td><td>đóng vai phản biện độc lập, chỉ đọc không sửa file, soi điểm yếu về phương pháp, lập luận và số liệu, ghi rõ vị trí trong bản thảo</td><td><code>critical-review</code></td></tr>
  </tbody>
</table></div>

<h3 id="b4-4-4">4.4. Thực hành: tạo agent đầu tiên</h3>
<ol class="steps">
  <li><b>Chọn một vai từ bảng trên.</b> Gợi ý: bắt đầu với agent phản biện, vì nó chỉ đọc nên an toàn nhất cho dữ liệu.</li>
  <li><b>Dán prompt, thay phần trong ngoặc vuông bằng mô tả của bạn.</b>
<div class="prompt" data-nguon="lop" data-label="Tạo một agent theo việc của bạn"><pre>Tôi muốn bạn tạo giúp tôi 1 agent [mô tả việc agent cần làm], bạn tạo giúp tôi agent đó</pre></div></li>
  <li><b>Trả lời câu hỏi của Claude nếu có.</b> Claude có thể hỏi lại agent cần công cụ gì, lưu ở dự án này hay dùng chung cho cả máy. Với đề tài, chọn lưu trong dự án.</li>
  <li><b>Đọc file agent Claude vừa tạo.</b> Đối chiếu 5 thành phần ở mục 4.2. Chỗ nào chưa đúng ý, nói Claude sửa.</li>
  <li><b>Gọi thử agent.</b>
<div class="prompt" data-nguon="them" data-label="Gọi agent vừa tạo để làm một việc"><pre>Dùng agent [tên agent vừa tạo] để [việc cần làm], đầu vào là file [tên file]. Nộp lại kết quả theo đúng định dạng đã ghi trong agent.</pre></div></li>
</ol>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Giao quyền tối thiểu. Agent chỉ đọc và nhận xét thì chỉ cho đọc. Agent được sửa file vẫn phải theo quy tắc an toàn dữ liệu của Buổi 1 và Buổi 3: lưu bản cũ, đánh số file mới, không xóa hàng loạt.</p></div>
`
    },

    {
      id: "b4-phan-5",
      badge: "Phần 5",
      title: "Dựng Agent Team cho đề tài",
      html: `
<h3 id="b4-5-1">5.1. Agent Team vận hành thế nào</h3>
<p>Một agent chuyên trách lo một loại việc. Đề tài thì cần nhiều loại việc nối nhau: đọc tài liệu, phân tích số liệu, viết, phản biện, rà văn phong. Agent Team gom các agent đó thành một đội:</p>
<ul>
  <li><b>Mỗi agent một vai</b>, có hướng dẫn và công cụ riêng.</li>
  <li><b>Có agent điều phối.</b> Trong khóa này, điều phối là Claude ở cuộc trò chuyện chính: nhận việc lớn từ bạn, chia cho đúng agent, cho chạy song song những phần độc lập, rồi gom kết quả.</li>
  <li><b>Bạn làm việc với điều phối</b>, không phải nhắc từng agent một.</li>
</ul>
<div class="flow"><span>Bạn giao việc lớn</span><span>Điều phối chia việc</span><span>Các agent làm phần mình</span><span>Điều phối gom kết quả</span><span>Bạn duyệt</span></div>
<p>Giống chủ nhiệm đề tài chỉ nói với thư ký khoa học "Tháng này hoàn thiện Chương 2", rồi thư ký tự chia việc, thu bài và nộp lại một bản đã ghép.</p>

<h3 id="b4-5-2">5.2. Chọn model và effort cho từng agent</h3>
<p>Mỗi agent có thể chạy bằng một model khác nhau và một mức effort khác nhau. Chọn đúng giúp đội vừa làm tốt vừa tiết kiệm lượt dùng.</p>
<ul>
  <li><b>Model là "bộ não".</b> Claude có ba dòng: Opus (mạnh nhất, suy luận sâu, chậm và tốn lượt hơn), Sonnet (cân bằng giữa chất lượng và tốc độ), Haiku (nhanh, nhẹ, hợp việc đơn giản).</li>
  <li><b>Effort là mức "nghĩ kỹ" trước khi làm.</b> Effort cao: suy nghĩ lâu hơn, cẩn thận hơn, tốn lượt hơn. Effort thấp: làm nhanh.</li>
</ul>
<div class="table-wrap"><table>
  <thead><tr><th>Vai trò</th><th>Model gợi ý</th><th>Effort gợi ý</th><th>Lý do</th></tr></thead>
  <tbody>
    <tr><td>Điều phối, phản biện</td><td>Opus</td><td>Cao</td><td>Cần suy luận nhiều bước, soi điểm yếu</td></tr>
    <tr><td>Phân tích số liệu</td><td>Sonnet hoặc Opus</td><td>Vừa đến cao</td><td>Cần chính xác, có bước tự kiểm tra lại</td></tr>
    <tr><td>Viết học thuật</td><td>Sonnet hoặc Opus</td><td>Vừa</td><td>Viết nhiều, sửa nhiều vòng</td></tr>
    <tr><td>Đọc lướt, tra cứu, định dạng, rà chính tả</td><td>Haiku</td><td>Thấp</td><td>Việc đơn giản, cần nhanh</td></tr>
  </tbody>
</table></div>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Bảng trên chỉ là điểm xuất phát; model và mức effort chọn được còn tùy gói Claude và phiên bản Claude Code. Để Claude đề xuất, chạy thử, rồi chỉnh theo kết quả thật.</p></div>

<h3 id="b4-5-3">5.3. Thực hành: đề xuất đội và vẽ sơ đồ</h3>
<ol class="steps">
  <li><b>Kiểm tra CLAUDE.md.</b> File cần có đề tài, mục tiêu, phương pháp, công việc hằng ngày của bạn. Claude dựa vào file này để đề xuất đội hợp với đề tài.</li>
  <li><b>Dán prompt dưới đây.</b>
<div class="prompt" data-nguon="lop" data-label="Đề xuất agent team và vẽ sơ đồ HTML"><pre>Bây giờ bạn đọc lại file claude.md trong thư mục này giúp tôi
Bạn đề xuất và tạo giúp tôi agent team để hỗ trợ cho công việc nghiên cứu học thuật của tôi
Bạn tạo giúp tôi sơ đồ html các agent phối hợp hoạt động, ghi rõ vai trò nhiệm vụ của từng agent và cách các agent phối hợp với nhau
Animation đẹp</pre></div></li>
  <li><b>Mở file sơ đồ HTML.</b> Claude báo đường dẫn file; mở bằng trình duyệt. Đọc vai trò từng agent và đường phối hợp giữa các agent.</li>
  <li><b>Góp ý cho đội.</b> Thiếu vai nào, thừa vai nào, vai nào trùng nhau. Đội đầu tiên nên gọn, khoảng 4-6 agent, và nên có ba vai ở Phần 4: phân tích số liệu, viết học thuật, phản biện.</li>
</ol>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>"Animation đẹp" chỉ là phần trình bày. Chỗ cần soi kỹ là vai trò và cách phối hợp có đúng với cách bạn thật sự làm nghiên cứu không.</p></div>

<h3 id="b4-5-4">5.4. Thực hành: thêm model, effort và tạo agent thật trong dự án</h3>
<p>Sơ đồ mới là bản thiết kế. Prompt dưới đây bổ sung model và effort vào sơ đồ, rồi tạo các agent thật trong thư mục dự án.</p>
<ol class="steps">
  <li><b>Dán prompt ngay trong cuộc trò chuyện vừa tạo sơ đồ.</b>
<div class="prompt" data-nguon="lop" data-label="Ghi model, effort và tạo agent trong dự án"><pre>Tôi chưa thấy bạn bổ sung model và effort của từng agent vào trong sơ đồ, bạn bổ sung vào sơ đồ html vừa tạo giúp tôi
Sau đó bạn tạo agent tương ứng trong thư mục dự án hiện tại giúp tôi</pre></div></li>
  <li><b>Xem lại sơ đồ.</b> Mỗi agent phải ghi model và effort. Đối chiếu với bảng gợi ý ở mục 5.2, chỗ nào chưa hợp lý thì hỏi Claude vì sao chọn như vậy.</li>
  <li><b>Kiểm tra thư mục <code>.claude/agents/</code>.</b> Mỗi agent trong sơ đồ có một file tương ứng.</li>
  <li><b>Giao thử một việc lớn cho cả đội.</b>
<div class="prompt" data-nguon="them" data-label="Giao một việc lớn cho cả agent team"><pre>Dùng agent team trong dự án này để [việc lớn, ví dụ: rà soát toàn bộ Chương 2]. Bạn điều phối: chia việc cho đúng agent, cho chạy song song các phần độc lập, gom kết quả thành một báo cáo và cho tôi biết agent nào đã làm phần nào.</pre></div></li>
</ol>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Không thấy thư mục <code>.claude</code>? Trên máy Mac, thư mục bắt đầu bằng dấu chấm bị ẩn. Cách nhanh nhất là hỏi Claude: "Liệt kê các agent đang có trong dự án này".</p></div>
`
    },

    {
      id: "b4-phan-6",
      badge: "Phần 6",
      title: "Agent Office: nhìn thấy đội agent làm việc",
      html: `
<h3 id="b4-6-1">6.1. Agent Office là gì và giúp gì</h3>
<p>Sơ đồ HTML ở Phần 5 là bản thiết kế đội trên giấy. Agent Office dựng chính đội đó thành một văn phòng 3D: mỗi agent là một nhân vật có tên ngắn (agent phân tích số liệu, agent tổng hợp...), làm việc trong một văn phòng giống văn phòng người thật, kèm hoạt cảnh mô phỏng cách các agent giao việc và tương tác với nhau.</p>
<ul>
  <li><b>Thấy ai làm gì:</b> mỗi nhân vật gắn với một vai trong đội, tên theo đúng sơ đồ.</li>
  <li><b>Thấy việc đi từ ai sang ai:</b> hoạt cảnh cho thấy điều phối chia việc thế nào, kết quả quay về đâu.</li>
  <li><b>Dễ giải thích cho người khác:</b> thầy cô hướng dẫn hiểu đội agent của bạn trong một phút, không cần đọc file cấu hình.</li>
  <li><b>Phát hiện chỗ chưa hợp lý:</b> một agent không bao giờ nhận việc, hoặc một agent ôm quá nhiều việc, thì quay lại chỉnh đội ở Phần 5.</li>
</ul>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Agent Office trong buổi này là trang mô phỏng, dựng theo sơ đồ đội của bạn. Nó giúp hình dung và theo dõi cách đội được thiết kế để làm việc. Còn việc agent nào đang thật sự chạy ở thời điểm này thì Claude Code vẫn báo ngay trong cuộc trò chuyện.</p></div>

<h3 id="b4-6-2">6.2. Thực hành: dựng Agent Office 3D</h3>
<ol class="steps">
  <li><b>Chuẩn bị hình tham khảo.</b> Kèm một ảnh văn phòng 3D bạn thích để Claude tham khảo. Gắn ảnh vào tin nhắn: đây là "hình đính kèm" trong prompt.</li>
  <li><b>Dán prompt trong cùng cuộc trò chuyện vừa tạo sơ đồ.</b> Claude cần biết "file html vừa rồi" là file nào. Nếu đã sang cuộc trò chuyện mới, thêm tên file sơ đồ vào cuối prompt.
<div class="prompt" data-nguon="lop" data-label="Dựng Agent Office 3D từ sơ đồ đội"><pre>Tôi muốn bạn dựa vào file html vừa rồi
dựng giúp tôi agent office 3d, có các agent mỗi agent là 1 nhân vật 3d hoạt động tương tác với các agent khác trong đội, có animation đẹp dễ thương
văn phòng như của con người
mô phỏng cách các agent hoạt động giao việc,...
Mỗi agent có tên ngắn gọn ví dụ agent phân tích số liệu, agent tổng hợp,... theo tên và sơ đồ html vừa tạo, tham khảo hình đính kèm</pre></div></li>
  <li><b>Mở file Agent Office bằng trình duyệt.</b> Kiểm tra: đủ nhân vật, đúng tên theo sơ đồ, hoạt cảnh giao việc đi đúng đường phối hợp trong sơ đồ.</li>
  <li><b>Chỉnh theo vòng.</b> Mỗi lần nêu 2-3 thay đổi cụ thể, ví dụ: "Nhân vật điều phối ngồi giữa phòng; thêm bảng tên trên bàn mỗi agent; chậm hoạt cảnh giao việc lại".</li>
</ol>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Trang 3D nặng hơn trang thường. Nếu máy chạy chậm, nhờ Claude giảm bớt chi tiết trang trí, giữ lại nhân vật và hoạt cảnh giao việc.</p></div>

<h3 id="b4-6-3">6.3. Dùng Agent Office khi vận hành đội</h3>
<ul>
  <li><b>Mở cạnh cửa sổ Claude Code</b> khi giao việc lớn cho đội. Claude báo đang gọi agent nào thì nhìn vị trí agent đó trong văn phòng để biết việc đang ở khâu nào.</li>
  <li><b>Giữ bản đồ khớp với đội thật:</b> thêm, bớt hoặc đổi vai agent thì cập nhật cả sơ đồ và Agent Office.</li>
</ul>
<div class="prompt" data-nguon="them" data-label="Cập nhật sơ đồ và Agent Office khi đội thay đổi"><pre>Đội agent vừa thay đổi: [thêm / bớt / đổi vai agent nào]. Cập nhật sơ đồ html và Agent Office theo đúng các agent hiện có trong thư mục .claude/agents/ của dự án, giữ nguyên phong cách cũ.</pre></div>
`
    },

    {
      id: "b4-phan-7",
      badge: "Phần 7",
      title: "Hoàn thiện bản thảo: rà văn phong và làm sạch ký tự ẩn",
      html: `
<h3 id="b4-7-1">7.1. Vì sao văn do AI viết đọc lên là nhận ra</h3>
<p>AI chọn từ tiếp theo theo xác suất: từ nào phổ biến nhất thì dễ được chọn nhất. Kết quả là câu văn trơn tru nhưng na ná nhau, thiếu giọng riêng của tác giả. Các dấu hiệu hay gặp trong bản thảo học thuật:</p>
<div class="table-wrap"><table>
  <thead><tr><th>Dấu hiệu</th><th>Ví dụ</th><th>Cách sửa</th></tr></thead>
  <tbody>
    <tr><td>Từ hoa mỹ rỗng</td><td>"bức tranh toàn cảnh", "minh chứng sống động", "đóng vai trò then chốt"</td><td>Dùng từ trung tính: phân tích, mối quan hệ, tác động</td></tr>
    <tr><td>Cụm ba vế gượng ép</td><td>"toàn diện, sâu sắc và bền vững"</td><td>Chỉ nêu đúng số ý mà dữ liệu cho phép</td></tr>
    <tr><td>Câu chốt kịch tính</td><td>"Và đó mới chính là chìa khóa thành công."</td><td>Kết đoạn bằng hàm ý lý luận hoặc thực tiễn cụ thể</td></tr>
    <tr><td>"Không chỉ... mà còn" lặp lại</td><td>"Đây không chỉ là chuyển đổi số mà là một cuộc cách mạng"</td><td>Nói thẳng luận điểm</td></tr>
    <tr><td>Dẫn nguồn vô danh</td><td>"Nhiều chuyên gia cho rằng..."</td><td>Ghi tác giả và năm cụ thể</td></tr>
    <tr><td>Định dạng kiểu khung chat</td><td>In đậm tràn lan, emoji, câu "Dưới đây là..."</td><td>Bỏ hết trước khi đưa vào bản thảo</td></tr>
  </tbody>
</table></div>
<details class="acc"><summary>Ví dụ một đoạn Thảo luận trước và sau khi rà</summary><div class="acc-body">
<p><b>Trước:</b> "Nghiên cứu này là một minh chứng sống động cho thấy chuyển đổi số đóng vai trò then chốt trong việc mở ra một kỷ nguyên mới cho doanh nghiệp. Đây không chỉ đơn thuần là việc áp dụng công nghệ, mà là một bước nhảy vọt giúp thúc đẩy đổi mới một cách toàn diện, sâu sắc và bền vững."</p>
<p><b>Sau:</b> "Kết quả cho thấy mối tương quan thuận chiều có ý nghĩa thống kê giữa chuyển đổi số và đổi mới sáng tạo (β = 0.428, p &lt; 0.001). Phát hiện này phù hợp với lý thuyết năng lực động (Teece, 2007): việc tích hợp công cụ số hỗ trợ doanh nghiệp nhỏ và vừa cải tiến quy trình phát triển sản phẩm."</p>
<p>Bản sau ngắn hơn, có số liệu, có nguồn, và không khẳng định quá điều dữ liệu cho phép.</p>
</div></details>

<h3 id="b4-7-2">7.2. Hai skill rà văn phong: humanizer và vn-humanize</h3>
<div class="table-wrap"><table>
  <thead><tr><th></th><th>humanizer</th><th>vn-humanize</th></tr></thead>
  <tbody>
    <tr><td><b>Nguồn</b></td><td>Bộ skill của khóa, đã cài ở Buổi 1</td><td>Kho GitHub <a href="https://github.com/andyluu98/vn-humanize" target="_blank" rel="noopener">andyluu98/vn-humanize</a>, cài thêm trong buổi này</td></tr>
    <tr><td><b>Cài ở đâu</b></td><td>Trong dự án</td><td>Global: dùng được ở mọi dự án trên máy</td></tr>
    <tr><td><b>Làm gì</b></td><td>Rà 25 mẫu văn phong máy móc theo chuẩn học thuật, quy trình 3 vòng, giữ nguyên số liệu và trích dẫn APA 7</td><td>Viết lại văn tiếng Việt cho bớt giọng AI, giữ nguyên nội dung</td></tr>
  </tbody>
</table></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Thứ tự hợp lý: humanizer trước để sửa theo chuẩn học thuật, vn-humanize sau để câu tiếng Việt tự nhiên hơn, cuối cùng đối soát số liệu (mục 7.4).</p></div>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Rà văn phong là để bản thảo rõ ràng và đúng giọng của bạn, không phải để qua mặt máy dò AI. Bạn vẫn chịu trách nhiệm toàn bộ nội dung khoa học và vẫn kèm bản khai báo sử dụng AI (mục 7.7).</p></div>

<h3 id="b4-7-3">7.3. Thực hành: cài skill vn-humanize</h3>
<ol class="steps">
  <li><b>Kiểm tra an toàn trước khi cài.</b> Như Buổi 2: đọc qua kho trên GitHub và nhờ Claude soát nội dung skill trước khi đưa vào máy.</li>
  <li><b>Dán prompt cài đặt.</b>
<div class="prompt" data-nguon="lop" data-label="Cài skill vn-humanize ở mức global"><pre>Cài skill từ https://github.com/andyluu98/vn-humanize ở global skill cho tôi</pre></div></li>
  <li><b>Kiểm tra đã cài.</b> Hỏi "Hãy liệt kê các skill bạn đang có". Nếu chưa thấy vn-humanize, mở cuộc trò chuyện mới rồi hỏi lại.</li>
</ol>

<h3 id="b4-7-4">7.4. Thực hành: rà đoạn Thảo luận bằng hai skill</h3>
<ol class="steps">
  <li><b>Chọn một đoạn bản thảo và lưu bản gốc.</b> Ví dụ đoạn Thảo luận trong báo cáo phân tích Buổi 3. Bản gốc giữ nguyên để đối soát.</li>
  <li><b>Rà theo chuẩn học thuật với humanizer.</b>
<div class="prompt" data-nguon="them" data-label="Rà đoạn Thảo luận bằng skill humanizer"><pre>Dùng skill humanizer. Viết lại đoạn thảo luận kết quả dưới đây.
Yêu cầu:
1. Bỏ các từ ngữ sáo rỗng (như "bức tranh toàn cảnh", "then chốt", "minh chứng sống động").
2. Bỏ cấu trúc ba vế gượng ép và các câu cảm thán.
3. Giữ nguyên 100% các con số thống kê và trích dẫn tác giả.
4. Giọng văn học thuật tự nhiên, khiêm tốn, đúng chuẩn APA 7.
5. Không khẳng định quan hệ nhân quả nếu dữ liệu là khảo sát cắt ngang.

[Dán đoạn thảo luận của bạn vào đây]</pre></div></li>
  <li><b>Làm câu tiếng Việt tự nhiên hơn với vn-humanize.</b>
<div class="prompt" data-nguon="them" data-label="Làm tự nhiên câu tiếng Việt bằng vn-humanize"><pre>Dùng skill vn-humanize cho đoạn văn vừa sửa: viết lại cho câu tiếng Việt tự nhiên, bớt giọng AI, giữ nguyên nội dung, thuật ngữ, con số và trích dẫn.</pre></div></li>
  <li><b>Đối soát với bản gốc.</b>
<div class="prompt" data-nguon="them" data-label="Đối soát số liệu và trích dẫn sau khi rà"><pre>So sánh đoạn gốc và đoạn cuối cùng. Lập bảng mọi con số, ký hiệu thống kê, tên tác giả và năm trong đoạn gốc, đánh dấu chỗ nào bị đổi, bị mất hoặc được thêm vào.</pre></div></li>
  <li><b>Đọc lại thành tiếng.</b> Câu nào bạn không bao giờ nói như vậy thì sửa tay. Giọng cuối cùng phải là giọng của bạn.</li>
</ol>

<h3 id="b4-7-5">7.5. Ký tự ẩn: rác vô hình trong bản thảo</h3>
<p>Ký tự vô hình là những ký tự máy tính vẫn lưu nhưng màn hình không hiện, ví dụ U+200B (khoảng trắng độ rộng 0), U+200C, U+200D (ký tự nối), U+2060, U+FEFF và nhóm điều khiển chiều chữ U+202A đến U+202E. Chúng có thể lọt vào bản thảo khi bạn sao chép từ trang web, file PDF hay khung chat. Hậu quả: Word ngắt dòng giữa chữ, Ctrl+F không tìm thấy từ có thật; LaTeX báo lỗi ký tự Unicode và không biên dịch được; một số hệ thống nộp bài có thể báo lỗi mã hóa.</p>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>Script làm sạch chỉ dọn ký tự vô hình. Nó không đổi câu chữ, nên không thay được bước rà văn phong ở trên.</p></div>

<h3 id="b4-7-6">7.6. Thực hành: quét và làm sạch bằng watermark-tool</h3>
<p>Tải script và file mẫu (file mẫu đã cài sẵn ký tự ẩn để bạn chạy thử):</p>
<div class="files">
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/watermark-tool/clean_unicode_watermarks.py" download>Script làm sạch ký tự ẩn (.py)</a>
  <a class="file" href="04-buoi-04-he-thong-hoa-va-portfolio/demo/watermark-tool/sample_watermark_text.md" download>File mẫu có ký tự ẩn (.md)</a>
</div>
<ol class="steps">
  <li><b>Chép 2 file vào một thư mục công cụ trong dự án.</b></li>
  <li><b>Chạy thử trên file mẫu.</b> Thay tên thư mục và tên file trong prompt.
<div class="prompt" data-nguon="them" data-label="Chạy script làm sạch ký tự ẩn"><pre>Chạy script clean_unicode_watermarks.py trong thư mục [thư mục chứa script] để quét file [tên file cần làm sạch].
Báo lại cho tôi: loại ký tự ẩn và số lượng tìm thấy, tên file sao lưu, rồi chạy lại lần hai để xác nhận file đã sạch.</pre></div></li>
  <li><b>Đọc kết quả.</b> Script liệt kê từng loại ký tự ẩn và số lần xuất hiện, tạo bản sao lưu có đuôi <code>_backup</code>, rồi ghi bản sạch đè lên file đang quét. Lần chạy thứ hai phải báo file đã sạch.</li>
  <li><b>Làm với bản thảo thật</b> sau khi đã rà văn phong ở mục 7.4.</li>
</ol>
<p>Nếu quen dùng Terminal, lệnh tương đương là <code>python clean_unicode_watermarks.py [đường dẫn file]</code>.</p>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Script đọc file văn bản UTF-8 như .md, .txt. Bản thảo Word (.docx) thì đổi sang Markdown bằng MarkItDown (Buổi 3) trước, hoặc nói rõ với Claude đây là file Word để Claude chọn cách xử lý phù hợp. Script tự tạo bản sao lưu, nhưng bạn vẫn giữ bản gốc của riêng mình theo quy tắc lưu bản cũ.</p></div>

<h3 id="b4-7-7">7.7. Khai báo sử dụng AI</h3>
<p>Làm sạch ký tự ẩn là để file in, biên dịch và nộp không lỗi. Minh bạch học thuật vẫn cần bản khai báo sử dụng AI đã học ở Buổi 3, đặt ở mục Lời cảm ơn, Phương pháp hoặc mục tuyên bố riêng theo quy định của trường, tạp chí. Ví dụ:</p>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>"Tác giả đã sử dụng Claude Code để hỗ trợ rà soát chính tả, định dạng bảng biểu và gợi ý cách diễn đạt. Toàn bộ số liệu, thiết kế mô hình và kết luận khoa học do tác giả kiểm chứng độc lập và chịu trách nhiệm."</p></div>
`
    },

    {
      id: "b4-phan-8",
      badge: "Phần 8",
      title: "Chuẩn bị bảo vệ trước hội đồng",
      html: `
<h3 id="b4-8-1">8.1. Bảo vệ là trình bày một hệ thống lập luận</h3>
<p>Hội đồng không chấm từng slide riêng lẻ. Họ xem khoảng trống, khung lý thuyết, phương pháp, kết quả và đóng góp có nối với nhau không. Skill <code>defense-prep</code> trong bộ skill của khóa giúp bạn chuẩn bị theo đúng tinh thần đó:</p>
<ul>
  <li><b>Slide minh họa cho lời nói</b>, không phải bản để đọc. Một slide một thông điệp.</li>
  <li><b>Trả lời theo khung PREP:</b> ý chính trong một câu, lý do, bằng chứng (số liệu, bảng, chương), rồi chốt về đóng góp của luận án.</li>
  <li><b>Không giấu hạn chế</b>; chuẩn bị sẵn cách giải thích trung thực.</li>
  <li><b>Không biết thì nói chưa khảo sát sâu</b> và nêu hướng kiểm tra tiếp. Không bịa số liệu hay trích dẫn.</li>
</ul>
<div class="table-wrap"><table>
  <thead><tr><th>Nhóm slide</th><th>Nội dung</th><th>Thời lượng (bài 20-30 phút)</th></tr></thead>
  <tbody>
    <tr><td>Mở đầu</td><td>Tên đề tài, bố cục, lý do chọn đề tài</td><td>2 phút</td></tr>
    <tr><td>Vấn đề</td><td>Bối cảnh, khoảng trống, mục tiêu, câu hỏi nghiên cứu</td><td>4 phút</td></tr>
    <tr><td>Khung lý thuyết</td><td>Lý thuyết nền, mô hình, giả thuyết</td><td>4 phút</td></tr>
    <tr><td>Phương pháp</td><td>Thiết kế, mẫu, công cụ đo, cách phân tích</td><td>5 phút</td></tr>
    <tr><td>Kết quả</td><td>Kết quả chính theo từng câu hỏi nghiên cứu</td><td>7 phút</td></tr>
    <tr><td>Thảo luận</td><td>Đóng góp, hàm ý</td><td>4 phút</td></tr>
    <tr><td>Kết thúc</td><td>Hạn chế, hướng nghiên cứu tiếp, kết luận</td><td>2 phút</td></tr>
    <tr><td>Dự phòng</td><td>Bảng phụ, kiểm định thêm, đạo đức nghiên cứu</td><td>Dùng khi hỏi đáp</td></tr>
  </tbody>
</table></div>

<h3 id="b4-8-2">8.2. Thực hành: khung slide bảo vệ</h3>
<div class="prompt" data-nguon="them" data-label="Khung slide bảo vệ với defense-prep"><pre>Dùng skill defense-prep.
Dựa trên toàn bộ kết quả nghiên cứu trong dự án này (CLAUDE.md, tổng quan tài liệu, báo cáo phân tích dữ liệu, bản thảo) của đề tài:
"[tên đề tài của bạn]"

Thiết kế cấu trúc 15 slide bảo vệ trước hội đồng [bảo vệ đề cương / cấp cơ sở / cấp trường], thời lượng trình bày [số phút] phút.
Mỗi slide ghi rõ:
- Tiêu đề slide.
- 3 đến 4 gạch đầu dòng nội dung cốt lõi (ngắn, không để đọc chữ).
- Biểu đồ hoặc bảng nên đưa vào slide, lấy từ file nào trong dự án.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Bảo vệ luận án ở Việt Nam thường qua nhiều cấp (cơ sở, phản biện độc lập, cấp trường hoặc học viện). Ghi rõ cấp bảo vệ và quy định của trường để defense-prep chuẩn bị đúng. Có khung slide rồi, bạn có thể dựng slide bằng công cụ làm slide đã học ở Buổi 2.</p></div>

<h3 id="b4-8-3">8.3. Thực hành: dự đoán câu hỏi phản biện của hội đồng</h3>
<p>Đây là việc hợp để giao cho agent phản biện đã tạo ở Phần 4, hoặc một subagent: nó đọc bản thảo với cái đầu trống, không bị ảnh hưởng bởi những gì bạn đã giải thích cho Claude trước đó, nên hỏi giống người ngoài hơn.</p>
<div class="prompt" data-nguon="them" data-label="Dự đoán 15 câu hỏi phản biện của hội đồng"><pre>Dùng skill defense-prep. Giao cho agent phản biện (hoặc một subagent độc lập) đóng vai Chủ tịch hội đồng khó tính, đọc bản thảo [tên file bản thảo]:
1. Đặt 15 câu hỏi chất vấn khó nhất, tập trung vào:
   - Tính đại diện của mẫu và cách chọn mẫu.
   - Thiên lệch phương pháp chung (CMV) khi mọi biến đo bằng cùng một bảng hỏi.
   - Kiểm định trung gian và cách diễn đạt kết quả với dữ liệu cắt ngang.
   - [điểm bạn lo nhất trong đề tài]
2. Với 5 câu nguy hiểm nhất, soạn câu trả lời mẫu theo khung PREP: khiêm tốn, cầu thị, chặt chẽ về phương pháp, dẫn đúng số liệu trong dự án, không bịa.
3. Lưu thành file bộ câu hỏi phản biện trong thư mục dự án.</pre></div>

<h3 id="b4-8-4">8.4. Luyện trả lời từng câu</h3>
<p>Đọc câu trả lời mẫu chưa đủ. Hãy tập trả lời bằng lời của chính bạn, từng câu một:</p>
<div class="prompt" data-nguon="them" data-label="Bảo vệ thử: hỏi từng câu, chờ tôi trả lời"><pre>Dùng skill defense-prep, tổ chức buổi bảo vệ thử. Hỏi tôi từng câu một trong bộ câu hỏi phản biện vừa soạn, chờ tôi trả lời rồi mới nhận xét: câu trả lời đã đủ ý chính, lý do, bằng chứng và phần chốt chưa, dài hay ngắn, có chỗ nào nói quá điều dữ liệu cho phép không.</pre></div>
<div class="callout tip"><p class="callout-title">Mẹo</p><p>Hội đồng có thể hỏi bạn đã dùng AI thế nào. Skill defense-prep có sẵn phần soạn tuyên bố sử dụng AI; nhờ Claude dùng nó để soạn cả tuyên bố lẫn câu trả lời ngắn, dựa trên quy định của trường hoặc tạp chí.</p></div>
`
    },

    {
      id: "b4-phan-9",
      badge: "Phần 9",
      title: "Tổng kết: Quy trình nghiên cứu cá nhân với AI Agent",
      html: `
<h3 id="b4-9-1">9.1. Bản đồ quy trình của cả khóa</h3>
<p>Bốn buổi học ghép lại thành một quy trình nghiên cứu hoàn chỉnh, từ lúc có đề tài đến lúc đứng trước hội đồng:</p>
<div class="flow"><span>Đề tài</span><span>CLAUDE.md</span><span>Tài liệu</span><span>Skill phân tích</span><span>Ma trận tổng quan</span><span>Khoảng trống nghiên cứu</span><span>Phương pháp</span><span>Dữ liệu</span><span>Agent Team</span><span>Bản thảo</span><span>Phản biện</span><span>Bảo vệ</span></div>

<h3 id="b4-9-2">9.2. Mỗi bước dùng gì, ra sản phẩm gì</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Bước</th><th>Học ở</th><th>Công cụ, skill, agent</th><th>Sản phẩm</th></tr></thead>
  <tbody>
    <tr><td>1. Đề tài</td><td>Buổi 1</td><td>Claude Code, <code>research-framework</code></td><td>Tên đề tài, mục tiêu, câu hỏi nghiên cứu</td></tr>
    <tr><td>2. CLAUDE.md</td><td>Buổi 1, Buổi 3</td><td>CLAUDE.md của đề tài và CLAUDE.md chung trên máy</td><td>Bối cảnh và quy tắc làm việc cho AI</td></tr>
    <tr><td>3. Tài liệu</td><td>Buổi 1, Buổi 3</td><td>Cây thư mục chuẩn, MarkItDown</td><td>Kho tài liệu đã đổi sang Markdown, có index.md</td></tr>
    <tr><td>4. Skill phân tích</td><td>Buổi 2</td><td>Skill phân tích bài báo do bạn đóng gói, <code>literature-review</code></td><td>Bản phân tích từng bài, có vị trí trích dẫn</td></tr>
    <tr><td>5. Ma trận tổng quan</td><td>Buổi 2, Buổi 4</td><td>Subagent đọc song song</td><td>Ma trận tổng quan tài liệu</td></tr>
    <tr><td>6. Khoảng trống nghiên cứu</td><td>Buổi 2</td><td>Skill tìm khoảng trống, <code>critical-review</code></td><td>Khoảng trống và đóng góp dự kiến</td></tr>
    <tr><td>7. Phương pháp</td><td>Bộ skill của khóa</td><td><code>methodology-design</code></td><td>Thiết kế, mẫu, thang đo</td></tr>
    <tr><td>8. Dữ liệu</td><td>Buổi 3</td><td><code>data-analysis</code>, subagent kiểm toán</td><td>Dữ liệu sạch, từ điển biến, báo cáo phân tích</td></tr>
    <tr><td>9. Agent Team</td><td>Buổi 4</td><td>Agent chuyên trách, sơ đồ đội, Agent Office</td><td>Đội agent cho đề tài</td></tr>
    <tr><td>10. Bản thảo</td><td>Buổi 2, Buổi 4</td><td><code>academic-writing</code>, <code>humanizer</code>, vn-humanize, watermark-tool</td><td>Bản thảo chuẩn APA 7, đã rà văn phong, sạch ký tự ẩn</td></tr>
    <tr><td>11. Phản biện</td><td>Buổi 4</td><td>Agent phản biện, <code>critical-review</code></td><td>Danh sách điểm yếu cần sửa</td></tr>
    <tr><td>12. Bảo vệ</td><td>Buổi 4</td><td><code>defense-prep</code></td><td>Khung slide, bộ câu hỏi phản biện, câu trả lời mẫu</td></tr>
  </tbody>
</table></div>
<p>Bảng tra nhanh "việc nào mở công cụ nào": <a href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/04-buoi-04-he-thong-hoa-va-portfolio/demo/cheat-sheet/CHEAT_SHEET_HE_SINH_THAI.md" target="_blank" rel="noopener">Cheat sheet hệ sinh thái công cụ AI cho nghiên cứu</a>.</p>

<h3 id="b4-9-3">9.3. Thực hành: ghi quy trình thành file của riêng bạn</h3>
<p>Quy trình trên là bản chung. Nhờ Claude viết lại theo đề tài và thói quen của bạn, lưu ngay trong dự án để lần sau mở ra là biết mình đang ở bước nào.</p>
<div class="prompt" data-nguon="them" data-label="Viết file quy trình nghiên cứu cá nhân"><pre>Đọc CLAUDE.md, index.md, danh sách skill và agent trong dự án này. Viết cho tôi file "quy-trinh-nghien-cuu-ca-nhan.md" theo 12 bước: Đề tài, CLAUDE.md, Tài liệu, Skill phân tích, Ma trận tổng quan, Khoảng trống nghiên cứu, Phương pháp, Dữ liệu, Agent Team, Bản thảo, Phản biện, Bảo vệ.
Mỗi bước ghi: việc cần làm, skill hoặc agent dùng, file đầu vào, file đầu ra nằm ở thư mục nào trong dự án, và tôi đang ở mức nào (xong / đang làm / chưa làm).
Cập nhật index.md sau khi tạo file.</pre></div>

<h3 id="b4-9-4">9.4. Checklist toàn khóa</h3>
<ul>
  <li>Dự án nghiên cứu trên Claude Code có CLAUDE.md cho đề tài, cây thư mục chuẩn và index.md.</li>
  <li>CLAUDE.md chung trên máy với quy tắc an toàn dữ liệu: không xóa hàng loạt, giữ một file và cất bản cũ vào <code>_backup</code>, đánh số thứ tự file mới.</li>
  <li>Bộ skill nghiên cứu đã cài; biết kiểm tra an toàn một skill trước khi cài.</li>
  <li>Skill phân tích bài báo và skill tìm khoảng trống nghiên cứu do chính bạn đóng gói.</li>
  <li>Ma trận tổng quan tài liệu và bản nháp tổng quan chuẩn APA 7, mọi thông tin có vị trí trích dẫn.</li>
  <li>Tài liệu đã đổi sang Markdown bằng MarkItDown; Claude đã kết nối MCP với công cụ làm việc hằng ngày.</li>
  <li>Bộ dữ liệu đã làm sạch kèm từ điển biến; báo cáo phân tích có Cronbach's Alpha, hồi quy, kiểm định trung gian, diễn đạt đúng mức với dữ liệu cắt ngang.</li>
  <li>Phân biệt được Workflow, Agent, Subagent, Agent Team và giao việc đúng loại.</li>
  <li>Đội agent chuyên trách cho đề tài, có sơ đồ đội ghi model, effort, và Agent Office.</li>
  <li>Bản thảo đã rà văn phong bằng humanizer và vn-humanize, đã làm sạch ký tự ẩn, có khai báo sử dụng AI.</li>
  <li>Khung slide bảo vệ, bộ câu hỏi phản biện dự kiến và câu trả lời mẫu.</li>
  <li>File quy trình nghiên cứu cá nhân với AI Agent nằm trong dự án.</li>
</ul>
<div class="callout note"><p class="callout-title">Ghi nhớ</p><p>AI làm nhanh phần đọc, tính, soạn. Phần quyết định vẫn là của bạn: chọn câu hỏi nghiên cứu, kiểm chứng số liệu và nguồn, chịu trách nhiệm trước hội đồng.</p></div>
`
    },

    {
      id: "b4-mo-rong",
      badge: "Phần 10",
      title: "Mở rộng: đổi giao diện Claude Code",
      html: `
<h3 id="b4-10-1">10.1. Đổi giao diện bằng lệnh /mod</h3>
<p>Phần này không bắt buộc. Claude Code trên ứng dụng Claude Desktop cho phép đổi giao diện làm việc bằng lệnh <code>/mod</code>. Đổi giao diện không ảnh hưởng tới dự án, skill hay agent của bạn; chỉ là cho chỗ ngồi làm việc dễ chịu hơn.</p>
<ol class="steps">
  <li><b>Mở Claude Code trên Claude Desktop.</b></li>
  <li><b>Gõ lệnh dưới đây</b> để mở phần đổi giao diện, rồi làm theo hướng dẫn hiện ra.
<div class="prompt" data-nguon="lop" data-label="Mở phần đổi giao diện Claude Code"><pre>/mod</pre></div></li>
  <li><b>Tham khảo bộ giao diện có sẵn</b> nếu chưa biết chọn gì: <a href="https://github.com/andyluu93/claude-code-desktop-mods" target="_blank" rel="noopener">Bộ 30 giao diện có hình nền chuyển động</a>.</li>
</ol>
<div class="callout warn"><p class="callout-title">Lưu ý</p><p>Giao diện tải từ kho của người khác cũng là mã chạy trên máy bạn. Giữ thói quen của Buổi 2: đọc qua và nhờ Claude kiểm tra trước khi cài.</p></div>
`
    },

    {
      id: "b4-bai-tap",
      badge: "Phần 11",
      title: "Bài tập về nhà và bước tiếp theo sau khóa học",
      html: `
<h3 id="b4-11-1">11.1. Bài tập về nhà</h3>
<ol>
  <li>Cho subagent đọc 5-10 bài báo thật của đề tài, lưu ma trận lý thuyết vào thư mục tổng quan tài liệu.</li>
  <li>Hoàn thiện đội agent: ít nhất 3 agent (phân tích số liệu, viết học thuật, phản biện), sơ đồ đội ghi rõ model và effort.</li>
  <li>Dựng Agent Office cho đội và cập nhật mỗi khi đội thay đổi.</li>
  <li>Rà một chương hoặc một bài báo đang viết theo đủ vòng: humanizer, vn-humanize, đối soát số liệu, làm sạch ký tự ẩn.</li>
  <li>Soạn bộ 15 câu hỏi phản biện và tập trả lời 5 câu khó nhất với defense-prep.</li>
  <li>Viết file quy trình nghiên cứu cá nhân và cập nhật mỗi khi xong một bước.</li>
</ol>

<h3 id="b4-11-2">11.2. Bước tiếp theo sau khóa (tùy chọn)</h3>
<ul>
  <li><a href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/04-buoi-04-he-thong-hoa-va-portfolio/demo/brief-capstone/BRIEF_CAPSTONE_PORTFOLIO.md" target="_blank" rel="noopener">Brief dựng trang portfolio nghiên cứu</a>: mô tả bằng lời để Claude Code dựng một trang giới thiệu đề tài, kết quả và công bố của bạn. Nhớ làm checklist an toàn trước khi công khai.</li>
  <li><a href="https://github.com/cesglobal-vn/ai-agent-for-research-hocvien/blob/main/04-buoi-04-he-thong-hoa-va-portfolio/demo/huong-dan-ebook/HUONG_DAN_VIET_EBOOK.md" target="_blank" rel="noopener">Hướng dẫn viết một chương ebook từ kết quả nghiên cứu</a>: đưa phát hiện của luận án đến người đọc không chuyên.</li>
</ul>

<h3 id="b4-11-3">11.3. Tự kiểm tra cuối buổi</h3>
<ul>
  <li>Giải thích được bằng lời của mình khác nhau giữa Workflow, Agent, Subagent và Agent Team.</li>
  <li>Có file Word tổng hợp 5 bài báo do 5 subagent đọc song song.</li>
  <li>Có agent chuyên trách trong <code>.claude/agents/</code>, sơ đồ đội ghi model, effort và Agent Office mở được.</li>
  <li>Có một đoạn bản thảo đã rà văn phong, đối soát số liệu và sạch ký tự ẩn.</li>
  <li>Có bộ câu hỏi phản biện dự kiến kèm câu trả lời mẫu, và file quy trình nghiên cứu cá nhân.</li>
</ul>
`
    }
  ]
});

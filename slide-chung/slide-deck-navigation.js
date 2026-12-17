/*
 * Bộ điều khiển slide dùng chung (đi kèm slide-blueprint-theme.css).
 * Tự thêm đầu trang, chân trang (thanh chương + số trang), nút sao chép cho ô prompt, hiệu ứng chạy lần lượt,
 * co khung 1600x900 vừa màn hình. Phím: mũi tên / Space / PageUp / PageDown chuyển trang, O tổng quan,
 * N ghi chú giảng viên, F toàn màn hình, Esc đóng. Địa chỉ #n mở đúng trang n.
 *
 * Cách viết một trang:
 *   <section class="slide" data-chapter="I. Mở đầu" data-title="Tên trang ngắn">
 *     <div class="s-head"><div><p class="eyebrow">...</p><h2>...</h2><p class="lead">...</p></div><span class="tag-box">...</span></div>
 *     <div class="rule"></div>
 *     <div class="s-body">...</div>
 *     <p class="take"><span class="mono">Cầm về</span><span>...</span></p>   (tùy chọn, tự chuyển xuống chân trang)
 *     <aside class="speaker-note">Lời dẫn của giảng viên</aside>          (tùy chọn, hiện khi bấm N)
 *   Ô prompt: data-nguon="lop" (chạy trên lớp) hoặc "them" (thực hành thêm) để hiện nhãn nguồn; class "prompt cmd" cho ô lệnh ngắn.
 *   Ô prompt có ngoặc vuông không phải chỗ cần điền (vd [CẦN NGUỒN]): thêm data-no-fill để không tô vàng.
 *   Ô prompt cần gửi kèm file: data-file="tên file 1|tên file 2" hiện dòng "Gửi kèm" ở đáy ô (ô lệnh ngắn: ngay dưới ô).
 *   Khối có data-step="1", "2"... ẩn lúc vào trang, mỗi lần bấm sang phải hiện thêm một lượt, hết lượt mới sang trang.
 *   </section>
 */
(function () {
  const DESIGN_W = 1600;
  const DESIGN_H = 900;
  const SWIPE_PX = 50;

  const deck = document.querySelector(".deck");
  const slides = [...deck.querySelectorAll(".slide")];
  const total = slides.length;
  const topLeft = deck.dataset.course || "";
  const topRight = deck.dataset.sessionTitle || "";
  const pad = (n) => String(n).padStart(2, "0");
  const escapeHtml = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Danh sách chương theo thứ tự xuất hiện, kèm trang đầu tiên của mỗi chương
  const chapters = [];
  slides.forEach((s, i) => {
    const c = s.dataset.chapter;
    if (c && !chapters.some((x) => x.name === c)) chapters.push({ name: c, first: i });
  });

  // ---- Dựng phần chung cho từng trang ----
  slides.forEach((s, i) => {
    if (!s.querySelector(".s-top")) {
      s.insertAdjacentHTML("afterbegin", `<div class="s-top"><span>${escapeHtml(topLeft)}</span><span>${escapeHtml(topRight)}</span></div>`);
    }
    const take = s.querySelector(".take");
    const foot = document.createElement("div");
    foot.className = "s-foot";
    if (take) foot.appendChild(take);
    foot.insertAdjacentHTML("beforeend", `
      <div class="foot-row">
        <div class="chapters">${chapters.map((c) => `<button type="button" data-go="${c.first}" class="${c.name === s.dataset.chapter ? "on" : ""}">${escapeHtml(c.name)}</button>`).join("")}</div>
        <span class="page-no">Tr. ${pad(i + 1)} / ${pad(total)}</span>
      </div>`);
    s.appendChild(foot);

    // Hiệu ứng chạy lần lượt: khối tiêu đề, các khối thân bài, các thẻ trong lưới
    let k = 0;
    s.querySelectorAll(".s-head > *, .s-body > *, .s-body .grid > *, .s-body .steps > li").forEach((el) => {
      if (el.closest("[data-step]")) return; // khối bấm mới hiện có hiệu ứng riêng
      el.classList.add("reveal");
      el.style.setProperty("--i", k++);
    });
  });

  // ---- Ô prompt có nút sao chép ----
  const NGUON = {
    lop: { text: "Trên lớp", hint: "Prompt giảng viên chạy trong buổi học" },
    them: { text: "Thực hành thêm", hint: "Prompt luyện thêm, không chạy trên lớp" },
  };
  deck.querySelectorAll(".prompt").forEach((p) => {
    const pre = p.querySelector("pre");
    const text = pre ? pre.textContent.replace(/^\n+|\s+$/g, "") : "";
    // Tô nổi chỗ học viên tự điền, dạng [tên của bạn]. Ô có data-no-fill: ngoặc vuông là chữ của prompt, không tô
    // Ngoặc vuông viết IN HOA (vd [CẦN NGUỒN]) là nhãn cố định của prompt, không phải chỗ điền, nên giữ nguyên
    if (pre && !p.hasAttribute("data-no-fill")) pre.innerHTML = escapeHtml(text).replace(/\[[^\]\n]{2,80}\]/g, (m) => (m === m.toUpperCase() ? m : `<mark class="fill">${m}</mark>`));
    // Nhãn nguồn: prompt giảng viên chạy trên lớp hay prompt luyện thêm
    const nguon = NGUON[p.dataset.nguon] ? `<span class="src ${p.dataset.nguon}" title="${NGUON[p.dataset.nguon].hint}">${NGUON[p.dataset.nguon].text}</span>` : "";
    const tools = `<span class="prompt-tools">${nguon}<button type="button" class="btn-copy">Sao chép</button></span>`;
    if (p.classList.contains("cmd")) p.insertAdjacentHTML("beforeend", tools); // ô lệnh ngắn: không có đầu ô, công cụ nằm bên phải
    else p.insertAdjacentHTML("afterbegin", `<div class="prompt-head"><span>${escapeHtml(p.dataset.label || "Prompt")}</span>${tools}</div>`);
    p.querySelector(".btn-copy").addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      let ok = true;
      try { await navigator.clipboard.writeText(text); } catch {
        const a = document.createElement("textarea");
        a.value = text; document.body.appendChild(a); a.select(); ok = document.execCommand("copy"); a.remove();
      }
      btn.textContent = ok ? "Đã chép" : "Chưa chép được";
      btn.classList.toggle("done", ok);
      setTimeout(() => { btn.textContent = "Sao chép"; btn.classList.remove("done"); }, 1500);
    });
    // File học viên kéo vào khung chat cùng prompt
    const files = (p.dataset.file || "").split("|").map((f) => f.trim()).filter(Boolean);
    if (files.length) {
      const attach = document.createElement("p");
      attach.className = "prompt-attach";
      attach.innerHTML = `<span class="mono">Gửi kèm</span>${files.map((f) => `<code>${escapeHtml(f)}</code>`).join("")}`;
      if (p.classList.contains("cmd")) p.after(attach); // ô lệnh ngắn là một hàng ngang: đặt dòng gửi kèm bên dưới
      else p.appendChild(attach); // ô thường: nằm ở đáy ô, không làm vỡ lưới bên ngoài
    }
  });

  // ---- Co khung theo màn hình ----
  const fit = () => {
    const scale = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
    deck.style.transform = `translate(-50%, -50%) scale(${scale})`;
  };
  window.addEventListener("resize", fit);
  fit();

  // ---- Chuyển trang ----
  const progress = document.createElement("div");
  progress.className = "progress";
  document.body.appendChild(progress);
  const notesBox = document.createElement("div");
  notesBox.className = "notes";
  notesBox.hidden = true;
  document.body.appendChild(notesBox);

  let current = 0;
  // Lượt bấm mới hiện trong một trang: đi tới thì ẩn hết để bấm dần, lùi lại thì hiện sẵn hết
  const stepsOf = (s) => [...s.querySelectorAll("[data-step]")].sort((a, b) => Number(a.dataset.step) - Number(b.dataset.step));
  const show = (i, revealAll = false) => {
    current = Math.max(0, Math.min(total - 1, i));
    slides.forEach((s, k) => s.classList.toggle("active", k === current));
    stepsOf(slides[current]).forEach((el) => el.classList.toggle("shown", revealAll));
    progress.style.width = `${((current + 1) / total) * 100}%`;
    const note = slides[current].querySelector(".speaker-note");
    notesBox.innerHTML = `<b>Ghi chú giảng viên - trang ${current + 1}</b>${note ? note.innerHTML : "Trang này không có ghi chú."}`;
    if (location.hash !== `#${current + 1}`) history.replaceState(null, "", `#${current + 1}`);
    document.title = `${slides[current].dataset.title || "Slide"} - ${topRight}`;
  };
  const next = () => {
    const hidden = stepsOf(slides[current]).filter((el) => !el.classList.contains("shown"));
    if (hidden.length) {
      const n = hidden[0].dataset.step;
      hidden.filter((el) => el.dataset.step === n).forEach((el) => el.classList.add("shown"));
    } else show(current + 1);
  };
  const prev = () => show(current - 1, true);

  document.body.insertAdjacentHTML("beforeend",
    '<button type="button" class="edge prev" aria-label="Trang trước">&lt;</button><button type="button" class="edge next" aria-label="Trang sau">&gt;</button>');
  document.querySelector(".edge.prev").addEventListener("click", prev);
  document.querySelector(".edge.next").addEventListener("click", next);
  deck.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) show(Number(go.dataset.go));
  });

  // ---- Tổng quan (O) ----
  const overview = document.createElement("div");
  overview.className = "overview";
  overview.hidden = true;
  overview.innerHTML = `<div class="overview-grid">${slides.map((s, i) => `<button type="button" data-i="${i}"><small>Tr. ${pad(i + 1)} / ${escapeHtml(s.dataset.chapter || "")}</small>${escapeHtml(s.dataset.title || "")}</button>`).join("")}</div>`;
  document.body.appendChild(overview);
  overview.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (b) { show(Number(b.dataset.i)); overview.hidden = true; }
  });
  const toggleOverview = () => {
    overview.hidden = !overview.hidden;
    overview.querySelectorAll("button").forEach((b) => b.classList.toggle("on", Number(b.dataset.i) === current));
  };

  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea")) return;
    const k = e.key;
    if (k === "ArrowRight" || k === "PageDown" || k === " ") { e.preventDefault(); next(); }
    else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); prev(); }
    else if (k === "Home") show(0);
    else if (k === "End") show(total - 1);
    else if (k === "o" || k === "O") toggleOverview();
    else if (k === "n" || k === "N") notesBox.hidden = !notesBox.hidden;
    else if (k === "f" || k === "F") { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
    else if (k === "Escape") { overview.hidden = true; notesBox.hidden = true; }
  });

  // Vuốt trên điện thoại / máy tính bảng
  let startX = null;
  document.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > SWIPE_PX) { if (dx < 0) next(); else prev(); }
    startX = null;
  });

  window.addEventListener("hashchange", () => {
    const n = parseInt(location.hash.slice(1), 10);
    if (n && n - 1 !== current) show(n - 1);
  });
  show((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();

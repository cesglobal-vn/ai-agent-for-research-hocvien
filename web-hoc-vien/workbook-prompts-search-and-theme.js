/*
 * Workbook học viên: biến <div class="prompt"> thành ô prompt có nút Sao chép, dựng tab "Kho prompt",
 * tìm kiếm không cần gõ dấu (Ctrl K), đổi giao diện sáng/tối. Chạy sau workbook-render-tabs-and-sidebar.js.
 */
(function () {
  const wb = window.Workbook;
  if (!wb) return;

  const THEME_KEY = "ces-aafr-theme";
  const MAX_RESULTS = 12;
  const TOAST_MS = 1600;

  const ICON_COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h9a3 3 0 0 1 3 3v11h-2V6a1 1 0 0 0-1-1H8V3Zm-3 4h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm0 2v10h9V9H5Z"/></svg>';
  const escapeHtml = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ---- Ô prompt ----
  // Nhãn nguồn (data-nguon): prompt giảng viên chạy trên lớp, hay prompt để học viên luyện thêm
  const NGUON = {
    lop: { text: "Trên lớp", hint: "Prompt giảng viên chạy trong buổi học" },
    them: { text: "Thực hành thêm", hint: "Prompt để bạn luyện thêm sau buổi, không chạy trên lớp" },
    btvn: { text: "BTVN", hint: "Bài tập về nhà: tự chạy lần lượt sau buổi học, không làm trên lớp" },
  };
  // File cần gửi kèm (data-file="đường/dẫn/1|đường/dẫn/2", tính từ gốc web): học viên kéo file vào khung chat cùng prompt
  const buildAttach = (files) => !files.length ? "" : `
      <div class="prompt-attach"><span class="prompt-attach-label">Gửi kèm file</span>${files.map((f) => {
        const name = f.split("/").pop();
        return `<a class="file" href="${encodeURI(f)}" download="${escapeHtml(name)}">${escapeHtml(name)}</a>`;
      }).join("")}<span class="prompt-attach-hint">Kéo file vào khung chat cùng prompt.</span></div>`;
  const buildPromptBox = (label, text, nguon, files = []) => {
    const box = document.createElement("div");
    box.className = "prompt-container";
    const src = NGUON[nguon] ? `<span class="prompt-src ${nguon}" title="${NGUON[nguon].hint}">${NGUON[nguon].text}</span>` : "";
    box.innerHTML = `
      <div class="prompt-header">
        <span class="prompt-label">${escapeHtml(label)}</span>
        <span class="prompt-tools">${src}<button type="button" class="btn-copy">${ICON_COPY}<span>Sao chép</span></button></span>
      </div>
      <pre>${escapeHtml(text).replace(/\[[^\]\n]{2,80}\]/g, (m) => `<mark class="fill">${m}</mark>`)}</pre>${buildAttach(files)}`;
    box._promptText = text;
    return box;
  };

  const prompts = []; // { label, text, nguon, files, tabId, sessionNumber, sessionTitle, sectionId, sectionTitle, anchorId }
  let promptCounter = 0;
  wb.sessions.forEach((s) => {
    document.querySelectorAll(`#tab-${s.id} .content-section`).forEach((sec) => {
      const sectionTitle = sec.querySelector(".section-header h2").textContent;
      sec.querySelectorAll("div.prompt").forEach((el) => {
        const pre = el.querySelector("pre");
        const text = (pre ? pre.textContent : el.textContent).replace(/^\n+|\s+$/g, "");
        const label = el.dataset.label || "Prompt";
        const nguon = el.dataset.nguon || "";
        const files = (el.dataset.file || "").split("|").map((f) => f.trim()).filter(Boolean);
        const box = buildPromptBox(label, text, nguon, files);
        promptCounter += 1;
        box.id = `prompt-${promptCounter}`;
        el.replaceWith(box);
        prompts.push({ label, text, nguon, files, tabId: s.id, sessionNumber: s.number, sessionTitle: s.title, sectionId: sec.id, sectionTitle, anchorId: box.id });
      });
    });
  });

  // ---- Tab Kho prompt ----
  const bank = document.getElementById("prompt-bank");
  wb.sessions.forEach((s) => {
    const list = prompts.filter((p) => p.tabId === s.id);
    if (!list.length) return;
    const group = document.createElement("section");
    group.className = "content-section prompt-bank-group";
    group.id = `kho-${s.id}`;
    group.innerHTML = `<div class="section-header"><span class="section-badge">Buổi ${s.number}</span><h2>${escapeHtml(s.title)}</h2></div><div class="section-body"></div>`;
    const body = group.querySelector(".section-body");
    // Nhãn đã mang số riêng (vd "3.2a. ...", "BTVN 3. ...", số khớp slide) thì giữ nguyên, còn lại đánh số theo thứ tự trong buổi
    const hasOwnNumber = (label) => /^(\d+\.\d+[a-z]?|(BTVN( thêm)?|Video) \d+)\. /.test(label);
    let autoNo = 0;
    list.forEach((p) => {
      const item = document.createElement("div");
      item.className = "prompt-bank-item";
      item.dataset.nguon = p.nguon;
      item.appendChild(buildPromptBox(hasOwnNumber(p.label) ? p.label : `${s.number}.${++autoNo}. ${p.label}`, p.text, p.nguon, p.files));
      const source = document.createElement("p");
      source.className = "prompt-bank-source";
      source.innerHTML = `<a href="#${p.anchorId}">Xem trong bài: ${escapeHtml(p.sectionTitle)}</a>`;
      item.appendChild(source);
      body.appendChild(item);
    });
    bank.appendChild(group);
  });

  // ---- Sao chép ----
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), TOAST_MS);
  };
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    }
  };
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".btn-copy");
    if (!btn) return;
    const ok = await copyText(btn.closest(".prompt-container")._promptText);
    const label = btn.querySelector("span");
    label.textContent = ok ? "Đã chép" : "Chưa chép được";
    btn.classList.toggle("copied", ok);
    showToast(ok ? "Đã chép prompt, dán vào Claude Code để dùng" : "Trình duyệt chặn sao chép, hãy bôi đen rồi chép tay");
    setTimeout(() => { label.textContent = "Sao chép"; btn.classList.remove("copied"); }, TOAST_MS);
  });

  // ---- Tìm kiếm: chuẩn hóa từng ký tự để vị trí khớp trên chữ có dấu và không dấu trùng nhau ----
  // Mỗi ký tự gốc ra đúng 1 ký tự đã chuẩn hóa, để vị trí trên chuỗi gốc và chuỗi chuẩn hóa khớp nhau
  const foldChar = (ch) => (ch === "đ" || ch === "Đ" ? "d" : (ch.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()[0] || ch));
  const fold = (text) => [...text].map(foldChar);
  const makeEntry = (type, title, text, targetId, where) => {
    const chars = [...text];
    return { type, title, where, targetId, chars, folded: fold(text).join(""), foldedTitle: fold(title).join("") };
  };
  const index = [];
  wb.sessions.forEach((s) => {
    document.querySelectorAll(`#tab-${s.id} .content-section`).forEach((sec) => {
      const title = sec.querySelector(".section-header h2").textContent;
      const body = sec.querySelector(".section-body").cloneNode(true);
      body.querySelectorAll(".prompt-container").forEach((p) => p.remove());
      index.push(makeEntry("Bài học", title, body.textContent.replace(/\s+/g, " "), sec.id, `Buổi ${s.number}`));
      sec.querySelectorAll("h3[id]").forEach((h) => index.push(makeEntry("Mục", h.textContent, "", h.id, `Buổi ${s.number} - ${title}`)));
    });
  });
  prompts.forEach((p) => index.push(makeEntry("Prompt", p.label, p.text.replace(/\s+/g, " "), p.anchorId, `Buổi ${p.sessionNumber} - ${p.sectionTitle}`)));

  const snippet = (entry, term) => {
    const at = entry.folded.indexOf(term);
    if (at < 0) return entry.chars.slice(0, 110).join("");
    const start = Math.max(0, at - 40);
    return (start ? "..." : "") + entry.chars.slice(start, at + 90).join("") + "...";
  };

  const input = document.getElementById("search-input");
  const results = document.getElementById("search-results");
  let hits = [];
  let selected = -1;

  const closeResults = () => { results.hidden = true; input.setAttribute("aria-expanded", "false"); selected = -1; };
  const renderResults = () => {
    const terms = fold(input.value.trim()).join("").split(/\s+/).filter(Boolean);
    if (!terms.length) { closeResults(); return; }
    hits = index
      .map((e) => {
        const inTitle = terms.every((t) => e.foldedTitle.includes(t));
        const inAll = terms.every((t) => e.foldedTitle.includes(t) || e.folded.includes(t));
        return inAll ? { e, score: (inTitle ? 2 : 0) + (e.type === "Prompt" ? 1 : 0) } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_RESULTS);
    selected = hits.length ? 0 : -1;
    results.innerHTML = hits.length
      ? hits.map((h, i) => `
        <button type="button" class="search-hit${i === 0 ? " selected" : ""}" data-i="${i}" role="option">
          <span class="search-hit-type">${h.e.type} - ${escapeHtml(h.e.where)}</span>
          <span class="search-hit-title">${escapeHtml(h.e.title)}</span>
          ${h.e.chars.length ? `<span class="search-hit-snippet">${escapeHtml(snippet(h.e, terms[0]))}</span>` : ""}
        </button>`).join("")
      : `<p class="search-empty">Không thấy nội dung nào khớp "${escapeHtml(input.value.trim())}". Thử từ khác, ví dụ: skill, notion, alpha.</p>`;
    results.hidden = false;
    input.setAttribute("aria-expanded", "true");
  };

  const openHit = (i) => {
    const hit = hits[i];
    if (!hit) return;
    closeResults();
    input.blur();
    wb.goTo(hit.e.targetId);
    const el = document.getElementById(hit.e.targetId);
    if (el) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  };

  input.addEventListener("input", renderResults);
  input.addEventListener("focus", () => { if (input.value.trim()) renderResults(); });
  results.addEventListener("click", (e) => { const b = e.target.closest(".search-hit"); if (b) openHit(Number(b.dataset.i)); });
  document.addEventListener("click", (e) => { if (!e.target.closest("#search")) closeResults(); });
  input.addEventListener("keydown", (e) => {
    const buttons = [...results.querySelectorAll(".search-hit")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!buttons.length) return;
      e.preventDefault();
      selected = (selected + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
      buttons.forEach((b, i) => b.classList.toggle("selected", i === selected));
      buttons[selected].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      openHit(selected);
    } else if (e.key === "Escape") {
      input.value = "";
      closeResults();
      input.blur();
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      input.focus();
      input.select();
    }
  });

  // ---- Giao diện sáng / tối ----
  document.getElementById("theme-btn").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* không lưu được thì chỉ đổi tạm */ }
  });

  // Mở lại đúng chỗ nếu địa chỉ trỏ vào một ô prompt vừa được dựng
  if (/^#prompt-\d+$/.test(location.hash)) wb.goTo(location.hash.slice(1));
})();

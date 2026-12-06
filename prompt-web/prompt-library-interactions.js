/*
 * Tương tác của trang "Prompt trên lớp": sao chép prompt, đánh dấu "Đã làm" (lưu localStorage),
 * thu gọn / mở prompt dài, tìm kiếm không phân biệt dấu, tô sáng buổi đang xem.
 * Chạy sau prompt-library-render.js.
 */
(function () {
  const data = window.PROMPT_LIBRARY;
  const view = window.PromptLibraryView;
  if (!data || !view) return;

  const STORAGE_KEY = "ces-ai-agent-research:prompt-done:k7";
  const COPIED_LABEL_MS = 1600;

  const itemsById = new Map();
  data.sessions.forEach((s) => s.items.forEach((item) => itemsById.set(item.id, { item, session: s })));

  // ---- Lưu trạng thái "Đã làm" (trình duyệt chặn localStorage thì vẫn chạy, chỉ không nhớ) ----
  const loadDone = () => {
    try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")); }
    catch { return new Set(); }
  };
  const done = loadDone();
  const saveDone = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...done])); } catch { /* không lưu được thì bỏ qua */ }
  };

  const renderProgress = () => {
    let total = 0;
    data.sessions.forEach((s) => {
      const ids = s.items.filter((i) => i.type !== "note").map((i) => i.id);
      const count = ids.filter((id) => done.has(id)).length;
      total += count;
      const el = document.querySelector(`[data-count="${s.id}"]`);
      if (el) {
        el.textContent = `${count}/${ids.length}`;
        el.classList.toggle("complete", count === ids.length);
      }
    });
    document.getElementById("progress-done").textContent = total;
    document.getElementById("progress-fill").style.width = `${(total / view.totalPrompts) * 100}%`;
  };

  const renderDoneState = (id) => {
    const entry = document.querySelector(`.entry[data-id="${id}"]`);
    const button = entry && entry.querySelector(".btn-done");
    if (!button) return;
    const isDone = done.has(id);
    entry.classList.toggle("done", isDone);
    button.setAttribute("aria-pressed", String(isDone));
  };

  // ---- Sao chép: dùng Clipboard API, không được thì dùng textarea tạm ----
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    }
  };

  const showCopied = (button, ok) => {
    const label = button.querySelector("span");
    label.textContent = ok ? "Đã chép" : "Không chép được, hãy bôi đen để chép";
    button.classList.toggle("copied", ok);
    clearTimeout(button._resetTimer);
    button._resetTimer = setTimeout(() => {
      label.textContent = "Sao chép";
      button.classList.remove("copied");
    }, ok ? COPIED_LABEL_MS : COPIED_LABEL_MS * 2);
  };

  document.getElementById("sessions").addEventListener("click", async (event) => {
    const copyBtn = event.target.closest("[data-copy]");
    if (copyBtn) {
      const found = itemsById.get(copyBtn.dataset.copy);
      if (found) showCopied(copyBtn, await copyText(found.item.prompt));
      return;
    }
    const doneBtn = event.target.closest("[data-done]");
    if (doneBtn) {
      const id = doneBtn.dataset.done;
      if (done.has(id)) done.delete(id); else done.add(id);
      saveDone();
      renderDoneState(id);
      renderProgress();
      return;
    }
    const expandBtn = event.target.closest("[data-expand]");
    if (expandBtn) {
      const text = expandBtn.previousElementSibling;
      const collapsed = text.classList.toggle("collapsed");
      expandBtn.setAttribute("aria-expanded", String(!collapsed));
      expandBtn.textContent = collapsed ? "Xem đủ prompt" : "Thu gọn";
    }
  });

  // ---- Tìm kiếm không phân biệt dấu ----
  const normalize = (text) => String(text).normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const haystacks = new Map();
  itemsById.forEach(({ item }, id) => {
    haystacks.set(id, normalize([item.id, item.title, item.prompt, item.hint || ""].join(" ")));
  });

  const searchInput = document.getElementById("search-input");
  const statusEl = document.getElementById("search-status");
  const emptyEl = document.getElementById("empty-state");

  const applySearch = () => {
    const raw = searchInput.value.trim();
    const terms = normalize(raw).split(/\s+/).filter(Boolean);
    let shown = 0;
    data.sessions.forEach((s) => {
      let sessionShown = 0;
      s.items.forEach((item) => {
        const match = terms.every((t) => haystacks.get(item.id).includes(t));
        document.querySelector(`.entry[data-id="${item.id}"]`).hidden = !match;
        if (match) sessionShown += 1;
      });
      document.getElementById(s.id).hidden = sessionShown === 0;
      shown += sessionShown;
    });
    statusEl.textContent = raw && shown ? `Tìm thấy ${shown} mục khớp "${raw}".` : "";
    document.getElementById("empty-query").textContent = raw;
    emptyEl.hidden = !(raw && shown === 0);
  };

  searchInput.addEventListener("input", applySearch);
  emptyEl.addEventListener("click", (event) => {
    const suggest = event.target.closest("[data-suggest]");
    if (!suggest) return;
    searchInput.value = suggest.dataset.suggest;
    applySearch();
    searchInput.focus();
  });

  document.addEventListener("keydown", (event) => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    } else if (event.key === "/" && !typing) {
      event.preventDefault();
      searchInput.focus();
    } else if (event.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = "";
      applySearch();
      searchInput.blur();
    }
  });

  // ---- Tô sáng buổi đang xem ở thanh bên và thanh chọn buổi ----
  // Buổi đang xem = buổi cuối cùng có mép trên đã qua mốc 35% chiều cao màn hình
  const ACTIVE_LINE_RATIO = 0.35;
  const navLinks = document.querySelectorAll("[data-nav]");
  const sectionEls = data.sessions.map((s) => document.getElementById(s.id));
  let activeId = null;
  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === id));
    // Cuộn ngang riêng thanh chip (không dùng scrollIntoView để khỏi làm khựng trang đang cuộn)
    const chip = document.querySelector(`#session-chips [data-nav="${id}"]`);
    if (chip && chip.offsetParent) chip.parentElement.scrollTo({ left: chip.offsetLeft - 16, behavior: "smooth" });
  };
  const updateActive = () => {
    const line = window.innerHeight * ACTIVE_LINE_RATIO;
    const visible = sectionEls.filter((el) => !el.hidden);
    if (!visible.length) return;
    let current = visible[0];
    visible.forEach((el) => { if (el.getBoundingClientRect().top <= line) current = el; });
    setActive(current.id);
  };
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateActive(); });
  }, { passive: true });
  searchInput.addEventListener("input", updateActive);
  updateActive();

  itemsById.forEach((_, id) => renderDoneState(id));
  renderProgress();
})();

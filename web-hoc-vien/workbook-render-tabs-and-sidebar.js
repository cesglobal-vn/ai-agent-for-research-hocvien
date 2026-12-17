/*
 * Workbook học viên: dựng tab từng buổi (thẻ mở đầu + các phần) và thanh bên (buổi + mục lục),
 * chuyển tab theo địa chỉ #, tô sáng mục đang đọc, mở/đóng thanh bên trên điện thoại.
 * Dữ liệu lấy từ window.WORKBOOK_SESSIONS do các file noi-dung-buoi-*.js nạp vào.
 */
(function () {
  const sessions = (window.WORKBOOK_SESSIONS || []).slice().sort((a, b) => a.number - b.number);
  const PROMPT_TAB = "kho-prompt";
  const ACTIVE_LINE_PX = 140; // mép trên của mục đã qua mốc này thì coi là đang đọc

  const ICON_DOC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V9h5.5L13 3.5ZM8 12v2h8v-2H8Zm0 4v2h8v-2H8Z"/></svg>';
  const ICON_GIFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7h-2.2A3 3 0 0 0 12 4.2 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8h1a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1Zm-5-1a1 1 0 1 1 0 2h-2V7a1 1 0 0 1 2-1ZM9 6a1 1 0 0 1 1 1v1H8a1 1 0 0 1 0-2Zm-4 4V9h6v1H5Zm2 2h4v7H7v-7Zm10 7h-4v-7h4v7Zm2-9h-6V9h6v1Z"/></svg>';

  const escapeHtml = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const stripTags = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
  const isExternal = (href) => /^https?:\/\//.test(href);

  // Mục con trong mục lục lấy từ các thẻ <h3 id="..."> của từng phần
  const subHeadings = (html) => [...html.matchAll(/<h3[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h3>/g)]
    .map((m) => ({ id: m[1], title: stripTags(m[2]) }));
  const tocLabel = (section) => {
    const num = /^Phần\s+(\d+|[A-Z])$/.exec(section.badge || "");
    if (num) return `${num[1]}. ${section.title}`;
    // Phần bài tập về nhà: gắn chữ BTVN trước tên để học viên nhận ra trong mục lục
    return section.badge === "BTVN" ? `BTVN: ${section.title}` : section.title;
  };

  const renderHero = (s) => `
    <header class="hero">
      <div class="hero-meta">
        <span class="hero-tag">Buổi ${s.number}</span>
        ${(s.docs || []).map((d) => `<a class="hero-doc" href="${escapeHtml(d.href)}"${isExternal(d.href) ? ' target="_blank" rel="noopener"' : ' target="_blank"'}>${ICON_DOC}${escapeHtml(d.label)}</a>`).join("")}
      </div>
      <h1>${escapeHtml(s.title)}</h1>
      <p class="hero-lead">${escapeHtml(s.lead)}</p>
      <div class="deliverable">${ICON_GIFT}<span><b>Sản phẩm mang về:</b> ${escapeHtml(s.deliverable)}</span></div>
    </header>`;

  const renderSection = (sec) => `
    <section class="content-section" id="${sec.id}">
      <div class="section-header">
        <span class="section-badge">${escapeHtml(sec.badge || "")}</span>
        <h2>${escapeHtml(sec.title)}</h2>
      </div>
      <div class="section-body">${sec.html}</div>
    </section>`;

  const renderToc = (s) => `
    <ul class="toc" data-toc="${s.id}" hidden>
      ${s.sections.map((sec) => `
        <li><a href="#${sec.id}">${escapeHtml(tocLabel(sec))}</a></li>
        ${subHeadings(sec.html).map((h) => `<li class="toc-sub" data-parent="${sec.id}"><a href="#${h.id}">${escapeHtml(h.title)}</a></li>`).join("")}
      `).join("")}
    </ul>`;

  document.getElementById("tabs").innerHTML = sessions.map((s) => `
    <div class="tab-pane" id="tab-${s.id}" data-tab="${s.id}" hidden>
      ${renderHero(s)}
      ${s.sections.map(renderSection).join("")}
    </div>`).join("") + `
    <div class="tab-pane" id="tab-${PROMPT_TAB}" data-tab="${PROMPT_TAB}" hidden>
      <header class="hero">
        <div class="hero-meta"><span class="hero-tag">Tra cứu nhanh</span></div>
        <h1>Kho prompt</h1>
        <p class="hero-lead">Tất cả prompt của 4 buổi, xếp theo thứ tự trong bài. Nhãn <b>Trên lớp</b> là prompt giảng viên chạy trong buổi học, <b>Thực hành thêm</b> là prompt để bạn luyện thêm sau buổi, <b>BTVN</b> là bài tập về nhà: tự chạy lần lượt theo thứ tự. Bấm Sao chép để dán vào Claude Code, bấm "Xem trong bài" để đọc phần lý thuyết đi kèm.</p>
      </header>
      <div id="prompt-bank"></div>
    </div>`;

  document.getElementById("session-list").innerHTML = sessions.map((s) => `
    <li>
      <button type="button" class="session-btn" data-tab="${s.id}">
        <span class="session-num">${s.number}</span>
        <span class="session-name">${escapeHtml(s.navTitle)}<small>Buổi ${s.number}</small></span>
      </button>
      ${renderToc(s)}
    </li>`).join("");

  // ---- Chuyển tab ----
  const panes = [...document.querySelectorAll(".tab-pane")];
  const tabButtons = [...document.querySelectorAll(".session-btn[data-tab]")];
  let activeTab = null;

  const showTab = (tabId) => {
    if (!panes.some((p) => p.dataset.tab === tabId)) tabId = sessions.length ? sessions[0].id : PROMPT_TAB;
    activeTab = tabId;
    panes.forEach((p) => { p.hidden = p.dataset.tab !== tabId; });
    tabButtons.forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
    document.querySelectorAll(".toc").forEach((t) => { t.hidden = t.dataset.toc !== tabId; });
    document.title = `${tabId === PROMPT_TAB ? "Kho prompt" : "Buổi " + tabId.split("-")[1]} - Workbook AI Agent for Research | CES Global`;
  };

  // Địa chỉ # có thể là tên tab (#buoi-2, #kho-prompt) hoặc id một phần/mục bên trong tab
  const route = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const pane = panes.find((p) => p.dataset.tab === id);
    if (!id || pane) {
      showTab(id);
      window.scrollTo(0, 0);
      updateActiveToc();
      return;
    }
    const target = document.getElementById(id);
    const owner = target && target.closest(".tab-pane");
    if (!owner) { showTab(activeTab || ""); return; }
    showTab(owner.dataset.tab);
    target.scrollIntoView({ block: "start" });
    updateActiveToc();
  };

  const goTo = (id) => {
    if (location.hash === `#${id}`) route(); else location.hash = id;
  };

  tabButtons.forEach((b) => b.addEventListener("click", () => { goTo(b.dataset.tab); closeMenu(); }));
  window.addEventListener("hashchange", route);

  // ---- Tô sáng mục đang đọc; chỉ mở các mục con của phần đang đọc để thanh bên gọn ----
  const updateActiveToc = () => {
    const toc = document.querySelector(`.toc[data-toc="${activeTab}"]`);
    if (!toc) return;
    const links = [...toc.querySelectorAll("a")];
    let current = links[0];
    links.forEach((a) => {
      const el = document.getElementById(a.getAttribute("href").slice(1));
      if (el && el.getBoundingClientRect().top <= ACTIVE_LINE_PX) current = a;
    });
    links.forEach((a) => a.classList.toggle("active", a === current));
    const currentLi = current && current.parentElement;
    const openSection = currentLi && (currentLi.dataset.parent || current.getAttribute("href").slice(1));
    toc.querySelectorAll(".toc-sub").forEach((li) => li.classList.toggle("open", li.dataset.parent === openSection));
  };
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateActiveToc(); });
  }, { passive: true });

  // ---- Thanh bên trên điện thoại ----
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("backdrop");
  const menuBtn = document.getElementById("menu-btn");
  const setMenu = (open) => {
    sidebar.classList.toggle("open", open);
    backdrop.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  const closeMenu = () => setMenu(false);
  menuBtn.addEventListener("click", () => setMenu(!sidebar.classList.contains("open")));
  backdrop.addEventListener("click", closeMenu);
  sidebar.addEventListener("click", (e) => { if (e.target.closest(".toc a")) closeMenu(); });

  window.Workbook = { sessions, goTo, showTab, PROMPT_TAB };
  route();
})();

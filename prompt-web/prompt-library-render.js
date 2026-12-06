/*
 * Dựng HTML cho trang "Prompt trên lớp" từ window.PROMPT_LIBRARY (prompt-library-data.js).
 * Chỉ lo phần hiển thị; sao chép, đánh dấu, tìm kiếm nằm ở prompt-library-interactions.js.
 */
(function () {
  const data = window.PROMPT_LIBRARY;
  if (!data) return;

  // Prompt dài hơn mức này thì thu gọn, có nút "Xem đủ prompt"
  const COLLAPSE_AFTER_CHARS = 560;

  const ICONS = {
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h9a3 3 0 0 1 3 3v11h-2V6a1 1 0 0 0-1-1H8V3Zm-3 4h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm0 2v10h9V9H5Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.1 8.4 18.7 7z"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4h2v8.6l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4 3.3 3.3V4ZM5 18h14v2H5v-2Z"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6h-2V7.4l-7.3 7.3-1.4-1.4L16.6 6H14V4ZM5 6h6v2H6v10h10v-5h2v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.5V9h5.5L13 3.5ZM8 12v2h8v-2H8Zm0 4v2h8v-2H8Z"/></svg>'
  };

  const escapeHtml = (text) => String(text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  // Tô nổi chỗ học viên cần tự điền, dạng [tên của bạn]
  const renderPromptText = (text) =>
    escapeHtml(text).replace(/\[[^\]\n]{2,80}\]/g, (m) => `<mark class="fill">${m}</mark>`);

  const anchorId = (itemId) => `p-${itemId.replace(".", "-")}`;
  const isExternal = (href) => /^https?:\/\//.test(href);

  const renderAttachment = (a) => {
    const external = isExternal(a.href);
    const attrs = external ? ' target="_blank" rel="noopener"' : (a.kind === "file" ? " download" : "");
    const icon = a.kind === "file" ? ICONS.download : ICONS.external;
    const cls = a.kind === "file" ? "chip chip-file" : "chip chip-link";
    return `<a class="${cls}" href="${escapeHtml(a.href)}"${attrs}>${icon}${escapeHtml(a.label)}</a>`;
  };

  const renderItem = (item, index) => {
    const isNote = item.type === "note";
    const collapsible = !isNote && item.prompt.length > COLLAPSE_AFTER_CHARS;
    const actions = isNote ? "" : `
          <div class="entry-actions">
            <button type="button" class="btn-copy" data-copy="${item.id}">${ICONS.copy}<span>Sao chép</span></button>
            <button type="button" class="btn-done" data-done="${item.id}" aria-pressed="false"><span class="box">${ICONS.check}</span>Đã làm</button>
          </div>`;
    const expand = collapsible
      ? `<button type="button" class="btn-expand" data-expand aria-expanded="false">Xem đủ prompt</button>` : "";
    const hint = item.hint ? `<p class="entry-hint"><b>Mẹo</b>${escapeHtml(item.hint)}</p>` : "";
    const files = item.attachments && item.attachments.length
      ? `<div class="entry-files">${item.attachments.map(renderAttachment).join("")}</div>` : "";

    return `
      <li class="entry${isNote ? " entry-note" : ""}" id="${anchorId(item.id)}" data-id="${item.id}" style="--i:${Math.min(index, 8)}">
        <div class="entry-time"><time>${escapeHtml(item.time)}</time></div>
        <span class="entry-dot" aria-hidden="true"></span>
        <article class="entry-card">
          <div class="entry-head">
            <span class="entry-id">${item.id}</span>
            <h3>${escapeHtml(item.title)}</h3>${actions}
          </div>
          <div class="prompt-text${collapsible ? " collapsed" : ""}">${renderPromptText(item.prompt)}</div>
          ${expand}${hint}${files}
        </article>
      </li>`;
  };

  const countPrompts = (session) => session.items.filter((i) => i.type !== "note").length;

  const renderSession = (session) => `
    <section class="session" id="${session.id}" aria-labelledby="${session.id}-title">
      <header class="session-head">
        <p class="session-eyebrow">Buổi ${session.number} <span>${escapeHtml(session.date)} - ${countPrompts(session)} prompt</span></p>
        <h2 id="${session.id}-title">${escapeHtml(session.title)}</h2>
        <p class="session-summary">${escapeHtml(session.summary)}</p>
        <div class="session-docs">
          ${session.docs.map((d) => `<a class="doc-link" href="${escapeHtml(d.href)}" target="_blank" rel="noopener">${ICONS.doc}${escapeHtml(d.label)}</a>`).join("")}
        </div>
      </header>
      <ol class="timeline">${session.items.map(renderItem).join("")}</ol>
    </section>`;

  const renderNavItem = (session) => `
    <li><a href="#${session.id}" data-nav="${session.id}">
      <span class="nav-num">${session.number}</span>
      <span class="nav-title">${escapeHtml(session.title)}<span class="nav-date">${escapeHtml(session.date)}</span></span>
      <span class="nav-count" data-count="${session.id}">0/${countPrompts(session)}</span>
    </a></li>`;

  const totalPrompts = data.sessions.reduce((sum, s) => sum + countPrompts(s), 0);

  document.getElementById("sessions").innerHTML = data.sessions.map(renderSession).join("");
  document.getElementById("session-nav").innerHTML = data.sessions.map(renderNavItem).join("");
  document.getElementById("session-chips").innerHTML = data.sessions
    .map((s) => `<a href="#${s.id}" data-nav="${s.id}">Buổi ${s.number}</a>`).join("");

  document.getElementById("hero-eyebrow").textContent = `${data.classLabel} - ${data.classRange}`;
  document.getElementById("hero-lead").textContent =
    `${totalPrompts} prompt giảng viên gõ trên lớp, xếp đúng thứ tự và giờ gõ trong từng buổi. Mỗi prompt đã bỏ phần hỏi đáp, chỉ giữ câu lệnh để bạn làm lại ở nhà.`;
  document.getElementById("progress-total").textContent = totalPrompts;
  document.getElementById("footer-class").textContent = `${data.classLabel} (${data.classRange})`;
  document.getElementById("repo-link").href = data.repoUrl;
  document.getElementById("footer-repo").href = data.repoUrl;

  window.PromptLibraryView = { totalPrompts, countPrompts };
})();

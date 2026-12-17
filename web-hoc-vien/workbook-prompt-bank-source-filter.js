/*
 * Bộ lọc nguồn prompt trong tab "Kho prompt": Tất cả / Trên lớp / Thực hành thêm / BTVN.
 * Đọc data-nguon trên từng .prompt-bank-item (do workbook-prompts-search-and-theme.js gắn), nên phải chạy sau file đó.
 */
(function () {
  const bank = document.getElementById("prompt-bank");
  if (!bank) return;
  const items = [...bank.querySelectorAll(".prompt-bank-item")];
  if (!items.length) return;

  const FILTERS = [
    { key: "", text: "Tất cả" },
    { key: "lop", text: "Trên lớp" },
    { key: "them", text: "Thực hành thêm" },
    { key: "btvn", text: "BTVN" },
  ];
  const countOf = (key) => (key ? items.filter((it) => it.dataset.nguon === key).length : items.length);

  const bar = document.createElement("div");
  bar.className = "prompt-filter";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Lọc prompt theo nguồn");
  bar.innerHTML = FILTERS.map((f, i) =>
    `<button type="button" data-nguon="${f.key}" aria-pressed="${i === 0}">${f.text}<span>${countOf(f.key)}</span></button>`).join("");
  bank.before(bar);

  const apply = (key) => {
    items.forEach((it) => { it.hidden = Boolean(key) && it.dataset.nguon !== key; });
    // Ẩn cả nhóm buổi khi nhóm không còn prompt nào hiện
    bank.querySelectorAll(".prompt-bank-group").forEach((g) => {
      g.hidden = !g.querySelector(".prompt-bank-item:not([hidden])");
    });
    bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.nguon === key)));
  };
  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-nguon]");
    if (btn) apply(btn.dataset.nguon);
  });
})();

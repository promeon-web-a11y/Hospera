/* =========================================================
   Hospera — site scripts
   ========================================================= */

/* 相談フォーム（Googleフォーム）の URL。変更するときはここだけ直せば、すべての相談ボタンに反映されます */
const CONTACT_FORM_URL = "https://forms.gle/h7gdNmcjVGDcHCSz9";

(() => {
  // 相談フォームのリンク
  document.querySelectorAll("[data-form-url]").forEach((a) => {
    const url = a.dataset.formUrl || CONTACT_FORM_URL;
    if (url) {
      a.href = url;
    } else {
      a.removeAttribute("target");
      a.addEventListener("click", (e) => {
        e.preventDefault();
        console.warn("[Hospera] 相談フォームのURLが未設定です（assets/js/main.js の CONTACT_FORM_URL）");
      });
    }
  });

  // モバイルメニュー
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  // サンプル資料のタブ
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        let n = null;
        if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(tabs[n], true); }
      });
    });
  });

  // 著作権表記の年
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();

// 写真が未配置のときは、画像を隠して色付きの背景だけを表示
document.querySelectorAll(".photo img").forEach((img) => {
  const mark = () => img.closest(".photo").classList.add("is-missing");
  if (img.complete && img.naturalWidth === 0) mark();
  else img.addEventListener("error", mark);
});

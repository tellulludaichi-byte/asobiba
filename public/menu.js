// スマホ用メニューの開け閉め。全ページの <head> で読み込む。
// このファイルが動かない環境では、メニューをたたまずにそのまま見せる(style.css の .has-menu)
document.documentElement.classList.add("has-menu");

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const button = document.querySelector(".menu-button");
  const nav = document.getElementById("site-nav");

  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  }

  button.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  // パネルの外の、透けている部分(ヘッダーの ::after)を押しても閉じる
  document.querySelector(".site-header").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !root.classList.contains("menu-open")) return;
    setMenu(false);
    button.focus();
  });
  // 画面を広げて PC 用の並びに変わったら、開いたままにしない
  window.matchMedia("(min-width: 761px)").addEventListener("change", () => setMenu(false));
});

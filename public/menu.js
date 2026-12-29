// スマホ用メニューの開け閉め。全ページの <head> で読み込む。
// 開いている間も、後ろのページはそのままスクロールできる。
// このファイルが動かない環境では、メニューをたたまずにそのまま見せる(style.css の .has-menu)
document.documentElement.classList.add("has-menu");

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const button = document.querySelector(".menu-button");
  const nav = document.getElementById("site-nav");
  const isOpen = () => root.classList.contains("menu-open");

  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  }

  // 指で押したときは、触れた瞬間に開け閉めする。
  // スクロールの勢いが残っている間のタップは、スマホでは click が届かないことがあるため
  let touchedAt = -Infinity;
  button.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;
    touchedAt = event.timeStamp;
    setMenu(!isOpen());
  });
  button.addEventListener("click", (event) => {
    if (event.timeStamp - touchedAt < 1000) return; // 上で済んでいる
    setMenu(!isOpen());
  });

  // メニューの外を押したら閉じる。後ろのリンクを誤って開かないよう、その1回は閉じるだけにする
  document.addEventListener("click", (event) => {
    if (!isOpen() || button.contains(event.target)) return;
    if (nav.contains(event.target)) {
      if (event.target.closest("a")) setMenu(false);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    setMenu(false);
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setMenu(false);
    button.focus();
  });
  // 画面を広げて PC 用の並びに変わったら、開いたままにしない
  window.matchMedia("(min-width: 761px)").addEventListener("change", () => setMenu(false));
});

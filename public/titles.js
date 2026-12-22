// 大きな英字見出しを、1文字ずつ動かして登場させる。全ページの <head> で読み込む。
// 動きを減らす設定の人には、普通の文字のまま見せる
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  // 文字を分ける前に一瞬見えてしまわないよう、準備が済むまで隠しておく(style.css)
  document.documentElement.classList.add("title-motion");

  // 試作の見比べ用: ?title=1〜15(動きの中身は style.css の「案1」〜「案15」)。選んだ案はページを移っても続く。
  // 採用する案が決まったら、この切り替えと使わない方の CSS を消す
  let plan = new URLSearchParams(location.search).get("title");
  try {
    if (plan) sessionStorage.setItem("title-plan", plan);
    plan = plan || sessionStorage.getItem("title-plan");
  } catch {}
  document.documentElement.dataset.title = /^([1-9]|1[0-5])$/.test(plan) ? plan : "2";

  document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("is-in");
      }
    }, { threshold: 0.6 });

    for (const title of document.querySelectorAll(".pg-top .section .kicker, .page-title .kicker")) {
      const text = title.textContent;

      // 読み上げ用には元の単語を残し、動かす文字は読み上げの対象から外す
      const label = document.createElement("span");
      label.className = "visually-hidden";
      label.textContent = text;

      const letters = document.createElement("span");
      letters.className = "title-letters";
      letters.setAttribute("aria-hidden", "true");
      letters.dataset.text = text;
      [...text].forEach((char, index, all) => {
        const letter = document.createElement("span");
        letter.textContent = char;
        const fromCenter = index - (all.length - 1) / 2;
        letter.style.setProperty("--i", index);
        letter.style.setProperty("--center", fromCenter);
        letter.style.setProperty("--side", fromCenter < 0 ? -1 : 1);
        letters.appendChild(letter);
      });

      title.replaceChildren(label, letters);
      title.classList.add("is-split");
      observer.observe(title);
    }
  });
}

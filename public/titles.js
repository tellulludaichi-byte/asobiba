// 大きな見出しを、1文字ずつ動かして登場させる。全ページの <head> で読み込む。
// 動きを減らす設定の人には、普通の文字のまま見せる
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  // 文字を分ける前に一瞬見えてしまわないよう、準備が済むまで隠しておく(style.css)
  document.documentElement.classList.add("title-motion");

  document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("is-in");
      }
    }, { threshold: 0.6 });

    for (const title of document.querySelectorAll(".pg-top .section h2, .page-title h1")) {
      const text = title.textContent;

      // 読み上げ用には元の単語を残し、動かす文字は読み上げの対象から外す
      const label = document.createElement("span");
      label.className = "visually-hidden";
      label.textContent = text;

      const letters = document.createElement("span");
      letters.className = "title-letters";
      letters.setAttribute("aria-hidden", "true");
      [...text].forEach((char, index) => {
        const letter = document.createElement("span");
        letter.textContent = char === " " ? "\u00a0" : char;
        letter.style.setProperty("--i", index);
        letters.appendChild(letter);
      });

      title.replaceChildren(label, letters);
      title.classList.add("is-split");
      observer.observe(title);
    }
  });
}

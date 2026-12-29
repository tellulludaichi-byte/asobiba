// 思い出ボード(ポラロイド写真)の共通処理。トップと /events の <head> で読み込む。
// 動きを減らす設定の人には、写真を最初から貼った状態で見せる

const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 写真1枚分を作る。base は public/ までの相対パス(トップは ""、下層ページは "../")
function createPolaroid(activity, base, eager) {
  const figure = document.createElement("figure");
  figure.className = "polaroid";

  if (activity.src) {
    figure.dataset.photo = activity.src;
    const img = document.createElement("img");
    img.loading = eager ? "eager" : "lazy";
    img.src = base + activity.src;
    img.alt = activity.alt;
    if (activity.position) img.style.objectPosition = activity.position;
    figure.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "polaroid-placeholder";
    placeholder.textContent = "写真準備中";
    figure.appendChild(placeholder);
  }

  const caption = document.createElement("figcaption");
  const date = document.createElement("span");
  date.className = "date";
  date.textContent = activity.date;
  caption.append(date, activity.title);
  figure.appendChild(caption);
  return figure;
}

// 画面に入った写真から順に、ペタッと貼る
function pasteOnScroll(list) {
  if (!motionOk || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!entry.target.classList.contains("is-waiting")) continue;
      entry.target.style.setProperty("--paste-delay", `${order * 90}ms`);
      entry.target.classList.replace("is-waiting", "is-pasted");
      order += 1;
    }
  }, { threshold: 0.15 });
  for (const photo of list.children) {
    photo.classList.add("is-waiting");
    observer.observe(photo);
  }
}

// 横スクロールのボードに、前後へ送るボタンの動きを付ける
function setupBoardButtons(board, prev, next) {
  const update = () => {
    prev.disabled = board.scrollLeft <= 4;
    next.disabled = board.scrollLeft >= board.scrollWidth - board.clientWidth - 4;
  };
  const move = (direction) => board.scrollBy({
    left: direction * board.clientWidth * 0.7,
    behavior: motionOk ? "smooth" : "auto",
  });
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  board.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

// ページ移動のとき、両方のページで見えている同じ写真をつなぐ(未対応のブラウザでは何も起きない)
function nameVisiblePhotos() {
  const named = [];
  for (const photo of document.querySelectorAll(".polaroid[data-photo]")) {
    const box = photo.getBoundingClientRect();
    const visible = box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
    if (!visible) continue;
    photo.style.viewTransitionName = "photo-" + photo.dataset.photo.replace(/[^a-zA-Z0-9]/g, "-");
    photo.classList.remove("is-waiting", "is-pasted");
    named.push(photo);
  }
  return named;
}

function linkPhotos(event) {
  if (!event.viewTransition) return;
  const named = nameVisiblePhotos();
  const clear = () => named.forEach((photo) => { photo.style.viewTransitionName = ""; });
  event.viewTransition.finished.then(clear, clear);
}

window.addEventListener("pageswap", linkPhotos);
window.addEventListener("pagereveal", linkPhotos);

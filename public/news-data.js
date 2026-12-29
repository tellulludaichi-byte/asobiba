// お知らせ(メディア掲載・プレスリリースなど)のデータ
//
// ■ お知らせを追加する
//   NEWS に1ブロック追加すれば、トップの「お知らせ」に載ります。日付の新しい順に自動で並び、最新5件だけを表示します。
//   date:  "YYYY-MM-DD"(記事が出た日・発表した日)
//   label: "メディア掲載"(他社の記事や番組で取り上げられた)/"プレスリリース"(自分たちが出した発表文)/"お知らせ"
//   title: 見出し。媒体名を入れると伝わりやすい
//   url:   記事のページ。テレビや紙面などでページがなければ、この行ごと削除
//   image: 自分たちのフライヤーや写真を添えるとき(任意)。{ src: "images/ファイル名", alt: "画像の説明" }
//   media: 1つの話題が複数の媒体に載ったとき、見出しの下に媒体名を並べる(任意)。[分類, [[媒体名, URL], ...]] の形で書く。
//          ページが消えた媒体は URL を書かず ["媒体名"] だけにすると、リンクなしで名前が残る
//
//   記事の写真・本文・媒体のロゴは、許可なく転載しないこと(媒体名・見出し・リンクだけを載せる)。
//   このファイルは誰でも読めるので、公開前の情報は書かないこと。

const NEWS = [
  // 例(コピーして使う):
  // {
  //   date: "2026-12-14",
  //   label: "メディア掲載",
  //   title: "○○新聞に「AI ART FES 2026」が掲載されました",
  //   url: "https://example.com/article",
  // },
  {
    date: "2026-12-14",
    label: "メディア掲載",
    title: "「AI ART FES 2026」が12のWebサイトで紹介されました",
    image: { src: "images/flyer-1212-ai-art-fes.jpg", alt: "AI ART FES 2026 のフライヤー。2026年12月12日(土)〜14日(月)、デザインフェスタギャラリー原宿 EAST 201" },
    media: [
      ["紹介記事", [
        ["QUI", "https://qui.tokyo/news/2612-ai-art-fes-2026"],
        ["VIDEO SALON.web", "https://videosalon.jp/news/ai-art-fes/"],
        ["POPAP", "https://www.popap.biz/popup-list/aiartfes-261212"],
        ["TokyoArt.jp", "https://www.tokyoart.jp/ai-art-fes-2026-harajuku/"],
        ["シブヤルーペ", "https://shibuyaloupe.tokyo.jp/archives/2047"],
      ]],
      ["イベント掲載", [
        ["Tokyo Art Beat", "https://www.tokyoartbeat.com/events/-/AI-Art-Fes-2026/C50-F944-C/2026-12-12"],
        ["全日本美術", "https://www.all-japan-arts.com/exhibition/info/index.html"],
        ["ToWeGo", "https://weekendtokyo.app/ja/e/evt-1lyktd21d521v0"],
        ["Roam Tokyo"], // 会期後にページがなくなった
        ["CoMuse"], // 会期後にページがなくなった
      ]],
      ["記事内での紹介", [
        ["CATALOGUE", "https://catalogue.gallery/dispatch/2026-12-08/"],
        ["AICU", "https://www.aicu.blog/post/261212"],
      ]],
    ],
  },
];

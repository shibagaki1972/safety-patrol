// 初めて開いた端末に自動で登録される内容です。
// 行を足すと、すでに使っている端末にも、次に開いたとき追加されます（id はほかと重ならないようにする）。
// 端末側で編集・削除したものは、ここから上書きされません。
// このファイルは誰でも見られる場所に置かれるため、電話番号は書かないでください。
window.INITIAL_DATA = {
  holidays: [
    { id: "init-h1", name: "年末年始休暇" },
    { id: "init-h2", name: "長期休暇" },
    { id: "init-h3", name: "夏季長期休暇" }
  ],
  people: [
    { id: "init-p1", name: "柴垣　健太郎", tel: "", agent: true, patrol: true },
    { id: "init-p2", name: "石田　憲太郎", tel: "", agent: true, patrol: true },
    { id: "init-p3", name: "石田　克己", tel: "", agent: true, patrol: true },
    { id: "init-p4", name: "深田　竜一", tel: "", agent: true, patrol: true },
    { id: "init-p5", name: "結城　龍", tel: "", agent: true, patrol: true }
  ],
  checks: [
    { id: "init-c1", order: 1, text: "現場休憩所の施錠はされているか\n内部に人が入った形跡はないか" },
    { id: "init-c2", order: 2, text: "工事看板・安全看板の固定は良いか" },
    { id: "init-c3", order: 3, text: "覆工板・舗装の段差はないか" },
    { id: "init-c4", order: 4, text: "その他" }
  ]
};

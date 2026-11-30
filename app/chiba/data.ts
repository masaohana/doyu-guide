/*
 * DOYU! 千葉版の中身。
 * 「サンプル」の行事・FAQ・会員の声・映像は、v4（Codex版）の文言とURL、掲載許可を確かめた素材に
 * 差し替えるまでの仮の枠。千葉の行事・窓口・会員の話は推測で書かない。
 */

export const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,500;0,700;1,300&family=Zen+Kaku+Gothic+New:wght@500;700&display=swap";

// 見本を含むあいだは true。公式の文言・映像に差し替え終わったら false にして公開する。
export const DRAFT_NOTICE = true;

// サイトのページ（並び順がメニューの順）
export const PAGES = [
  { href: "/chiba/", no: "00", en: "Top", title: "トップ" },
  { href: "/chiba/first/", no: "01", en: "First visit", title: "初めての方へ" },
  { href: "/chiba/posts/", no: "02", en: "Posts", title: "みんなの投稿" },
  { href: "/chiba/events/", no: "03", en: "Events", title: "見学できる行事" },
  { href: "/chiba/faq/", no: "04", en: "FAQ", title: "よくある質問" },
  { href: "/chiba/official/", no: "05", en: "Official", title: "公式窓口" },
] as const;

// 依頼の導線：初めての方へ → 見学できる行事 → 公式の詳細・登録
export const ROUTE = [
  { href: "/chiba/first/", title: "初めての方へ" },
  { href: "/chiba/events/", title: "見学できる行事" },
  { href: "/chiba/official/", title: "公式で申込み" },
] as const;

export type Mode = "listen" | "talk" | "take";

export const MODES: { value: Mode; label: string; caption: string }[] = [
  { value: "listen", label: "聞く", caption: "一人の経営者が、成功も失敗も含めた経営体験を報告します。" },
  { value: "talk", label: "話す", caption: "グループに分かれて、自分の会社に重ねて話し合います。" },
  { value: "take", label: "持ち帰る", caption: "気づきを自社に持ち帰り、やってみます。" },
];

export const SEATS = [
  { x: 86, y: 136, label: "左上の席に座る", tx: 0, ty: -26, anchor: "middle" },
  { x: 314, y: 136, label: "右上の席に座る", tx: 0, ty: -26, anchor: "middle" },
  { x: 86, y: 240, label: "左下の席に座る", tx: 0, ty: 38, anchor: "middle" },
  { x: 200, y: 280, label: "下の席に座る", tx: 28, ty: 5, anchor: "start" },
  { x: 314, y: 240, label: "右下の席に座る", tx: 0, ty: 38, anchor: "middle" },
] as const;

export const FACTS = [
  { no: "01", key: "何の会", text: "経営の悩みや実践を持ち寄り、ともに考える" },
  { no: "02", key: "集まる人", text: "業種も規模もさまざまな、中小企業の経営者" },
  { no: "03", key: "最初の一歩", text: "例会をひとつ、見学してみる" },
];

export const STEPS = [
  { title: "行事をひとつ選ぶ", text: "「見学できる行事」から、日にちと場所が合うものを選びます。" },
  { title: "公式ページで確かめる", text: "参加の条件・費用・申込み方法は、各行事の公式ページに載っています。" },
  { title: "当日、席に座る", text: "報告を聞いて、グループで話す。気づきを自分の会社に持ち帰ります。" },
];

// サンプル：v4の初参加FAQに差し替える
export const FAQ = [
  { q: "投稿はすぐに載りますか？", a: "いいえ。送っていただいた投稿は、担当者が読んで承認したものだけが載ります。写真は写っている全員の掲載許可が必要です。" },
  { q: "会員でなくても参加できますか？", a: "行事によって違います。各行事の公式ページにある参加条件を確認してください。" },
  { q: "例会では何をするのですか？", a: "一人の経営者が自分の経営体験を報告し、そのあとグループに分かれて話し合います。" },
  { q: "費用はかかりますか？", a: "行事ごとに公式ページに載っています。分からないときは公式の窓口に問い合わせてください。" },
];

// サンプル：v4にある千葉の公式行事（名称・日付・会場・URL）に差し替える
export const EVENTS = [
  { date: "12.◯", href: "https://www.doyu.jp/eventlists" },
  { date: "01.◯", href: "https://www.doyu.jp/eventlists" },
  { date: "02.◯", href: "https://www.doyu.jp/eventlists" },
];

/*
 * みんなの投稿（承認制）。
 * 支部・地域の名前は千葉県同友会の正式な呼び方を確かめてから入れる。今は見本の名前。
 * 投稿は「承認済み」だけをここに入れる。個人の名前・電話・住所・メールは載せない。
 * media は掲載許可（写っている全員の同意）を確かめた写真・動画だけ。public/chiba/posts/ に置く。
 */
export const AREAS = [
  { id: "area1", name: "地域1（見本）" },
  { id: "area2", name: "地域2（見本）" },
] as const;
export type AreaId = (typeof AREAS)[number]["id"];

export const BRANCHES = [
  { id: "a", name: "見本支部A", area: "area1" },
  { id: "b", name: "見本支部B", area: "area1" },
  { id: "c", name: "見本支部C", area: "area2" },
  { id: "d", name: "見本支部D", area: "area2" },
] as const satisfies readonly { id: string; name: string; area: AreaId }[];
export type BranchId = (typeof BRANCHES)[number]["id"];

export const KINDS = [
  { value: "reikai", label: "例会の様子" },
  { value: "event", label: "行事のお知らせ" },
  { value: "hitokoto", label: "ひとこと" },
  { value: "scene", label: "写真・動画" },
] as const;
export type PostKind = (typeof KINDS)[number]["value"];

// 写真・動画。動画は音なし・数秒〜30秒、poster は最初に見せる静止画。w・h は元の縦横（並べるときの比率に使う）
export type Media = {
  type: "image" | "video";
  src: string;
  poster?: string;
  w: number;
  h: number;
  alt: string;
};

export type Post = {
  id: string;
  date: string; // YYYY-MM-DD（承認して載せた日）
  branch: BranchId;
  kind: PostKind;
  title: string;
  body: string;
  by: string; // 表示名：支部名・業種など。個人の名前は入れない
  media: Media[]; // 掲載許可（写っている全員の同意）を確かめたものだけ
  link?: string; // 行事なら公式ページのURL（推測で入れない）
  sample?: boolean;
};

const M = "/chiba/media/";
const img = (f: string, w: number, h: number, alt: string): Media => ({ type: "image", src: `${M}${f}.webp`, w, h, alt });
const vid = (f: string, w: number, h: number, alt: string): Media => ({ type: "video", src: `${M}${f}.mp4`, poster: `${M}${f}.webp`, w, h, alt });

// 見本データ。中身は架空、写真・動画は人の写らない作りもの。本物の投稿に置き換えたら sample を外す。
export const POSTS: Post[] = [
  {
    id: "p10",
    date: "2026-11-28",
    branch: "a",
    kind: "reikai",
    title: "討論のあと、机の上はこうなる",
    body: "グループ討論が始まると、付箋がどんどん増えていきます。最後は一人ずつ「明日から自社でやること」を1枚に書いて持ち帰りました。",
    by: "見本支部A・製造業",
    media: [vid("v01-notes", 540, 676, "付箋が机の上に一枚ずつ増えていく様子"), img("s01-notes", 900, 1125, "付箋とメモでいっぱいの机")],
    sample: true,
  },
  {
    id: "p09",
    date: "2026-11-26",
    branch: "a",
    kind: "reikai",
    title: "採用の失敗談から始まった、11月の例会",
    body: "報告者が、人が定着しなかった3年間を正直に話してくれました。グループ討論では「自分の会社なら何から変えるか」を一人ずつ。帰り道、うちの面接の質問を見直そうと決めました。",
    by: "見本支部A・建設業",
    media: [img("s02-chairs", 900, 600, "開始前の会場。椅子が並んでいる"), img("s05-board", 900, 600, "討論の内容を書いたホワイトボード")],
    sample: true,
  },
  {
    id: "p08",
    date: "2026-11-24",
    branch: "b",
    kind: "scene",
    title: "開場前、窓から光が入ってくる時間",
    body: "準備の当番で早めに着くと、この時間の会場が好きです。もうすぐ、ここがにぎやかになります。",
    by: "見本支部B・サービス業",
    media: [vid("v02-light", 640, 426, "誰もいない会場に光が差し込む")],
    sample: true,
  },
  {
    id: "p07",
    date: "2026-11-21",
    branch: "c",
    kind: "hitokoto",
    title: "初めて見学した日のこと",
    body: "知っている人が一人もいない会場で緊張していましたが、同じテーブルの方が「うちも最初はそうでした」と声をかけてくれて、気づけば自分の悩みを話していました。",
    by: "見本支部C・小売業",
    media: [img("s03-cups", 900, 900, "テーブルに置かれた4つのコーヒーカップ")],
    sample: true,
  },
  {
    id: "p06",
    date: "2026-11-18",
    branch: "b",
    kind: "event",
    title: "12月の例会、見学できます",
    body: "テーマは事業承継。日時・会場・申込みは公式ページに載っています。初めての方も見学できます。",
    by: "見本支部B・事務局",
    media: [img("s04-mic", 900, 1125, "照明の当たったマイク")],
    link: "https://www.doyu.jp/eventlists",
    sample: true,
  },
  {
    id: "p05",
    date: "2026-11-14",
    branch: "d",
    kind: "scene",
    title: "例会のあとの、やわらかい灯り",
    body: "話し足りなかった続きは、このあとの席で。",
    by: "見本支部D・飲食業",
    media: [vid("v03-lights", 540, 540, "ぼんやりとした暖かい灯り")],
    sample: true,
  },
  {
    id: "p04",
    date: "2026-11-12",
    branch: "d",
    kind: "reikai",
    title: "数字が苦手な社長たちの、決算書の読み方",
    body: "報告者が自社の決算書を見せながら、どこを毎月見ているかを話してくれました。グループでは「自分が一番見ていない数字」を打ち明け合いました。",
    by: "見本支部D・サービス業",
    media: [img("s07-docs", 900, 675, "重ねた資料とグラフ")],
    sample: true,
  },
  {
    id: "p03",
    date: "2026-11-05",
    branch: "a",
    kind: "hitokoto",
    title: "持ち帰って、やってみたこと",
    body: "例会で聞いた「朝の5分ミーティング」を、うちでも始めました。最初はぎこちなかったけれど、3週目から社員の方が話し始めるようになりました。",
    by: "見本支部A・建設業",
    media: [img("s09-notes2", 900, 900, "朝のミーティングで使った付箋")],
    sample: true,
  },
  {
    id: "p02",
    date: "2026-11-02",
    branch: "c",
    kind: "scene",
    title: "例会のあと、会場の窓から",
    body: "終わって窓の外を見たら、ちょうど日が沈むところでした。",
    by: "見本支部C・不動産業",
    media: [img("s08-window", 900, 1125, "窓の外の夕焼けとビル")],
    sample: true,
  },
  {
    id: "p01",
    date: "2026-10-29",
    branch: "c",
    kind: "event",
    title: "新しく入った方の歓迎会",
    body: "10月に入会した方を囲んで、小さな歓迎会をしました。次は例会で、同じテーブルに座りましょう。",
    by: "見本支部C・事務局",
    media: [img("s06-lights", 900, 900, "暖かい色の灯り")],
    sample: true,
  },
];

export const branchOf = (id: BranchId) => BRANCHES.find((b) => b.id === id)!;
export const areaOf = (id: BranchId) => AREAS.find((a) => a.id === branchOf(id).area)!;
export const kindOf = (k: PostKind) => KINDS.find((x) => x.value === k)!;
export const fmtDate = (d: string) => d.replaceAll("-", ".");

// TOPの短い映像：音なし・6〜8秒のループ。scripts/make-hero-loop.sh で軽くして public/chiba/ に置く。
// 今は人の写らない見本映像（やわらかい光）。許可済みの例会映像ができたら差し替えて sample を false に。
export const HERO_LOOP = {
  webm: "/chiba/sample-hero.webm",
  mp4: "/chiba/sample-hero.mp4",
  poster: "/chiba/sample-hero.jpg",
  sample: true,
};

// 公式窓口（全国の公式サイト）。千葉の窓口・登録リンクは v4 の表記とURLをそのまま使う。
export const OFFICIAL = [
  { href: "https://www.doyu.jp/eventlists", label: "公式の行事一覧", main: true },
  { href: "https://www.doyu.jp/org/links", label: "各地の同友会", main: false },
];

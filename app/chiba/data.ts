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
  { href: "/chiba/events/", no: "02", en: "Events", title: "見学できる行事" },
  { href: "/chiba/voices/", no: "03", en: "Voices", title: "会員の声" },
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

// 会員の声は写真と一言。photo に許可済みの写真（public/chiba/ 配下）を入れると枠が写真に変わる。
export type Voice = { label: string; text: string; photo?: string; who?: string };
export const VOICES: Voice[] = [
  { label: "First day", text: "「初めて例会に行った日の気持ち」を、本人の言葉で一言。" },
  { label: "Took home", text: "例会で持ち帰って、自分の会社でやってみたこと。" },
  { label: "To you", text: "これから見学に来る人への一言。" },
];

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

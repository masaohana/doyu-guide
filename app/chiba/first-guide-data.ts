import { CHIBA_EVENTS } from "./data";

// 公開情報（千葉同友会の公式サイト）をもとにした、初めての方向けの案内。
// 本番の1ページ版（main）にある文言を、複数ページ版の「初めての方へ」に移したもの。
const CONTACT = "https://chiba.doyu.jp/guestionform";
const INTRODUCTION = "https://chibadoyu.com/index.php";

export const LEARNING_PATHS = [
  { question: "会社の方向性を、社員と共有したい", title: "経営指針をつくる", description: "何のために会社を続けるのか。理念や将来像を、自社の言葉にしていく学びがあります。", url: "https://chiba.doyu.jp/managementguidelines", label: "経営指針づくりの案内を見る" },
  { question: "社員が育つ仕組みを考えたい", title: "社員教育を学ぶ", description: "自社だけでは用意しにくい学びを、ほかの企業と一緒に。千葉同友会には、社員が参加できる合同研修などがあります。", url: "https://chiba.doyu.jp/kyouiku", label: "社員教育の活動を見る" },
  { question: "経営の悩みを話せる相手がほしい", title: "例会で話してみる", description: "仕事の進め方や社員との関係など、経営者が実際に悩んだことを聞き、自社ならどうするかを話し合います。", url: "#flow", label: "例会の流れを見る" },
];

export const FIRST_QUESTIONS = [
  { question: "入会を決めていなくても、参加できますか？", answer: "はい。ゲストとして参加できる例会があります。日程やテーマだけでなく、参加条件や費用、受付状況を各行事の案内で確認してください。", url: CHIBA_EVENTS, label: "公開行事を確認する" },
  { question: "会員に知り合いがいなくても大丈夫？", answer: "まずは事務局に相談できます。どの支部が合いそうか、紹介者がいない場合にどう進めるかも相談できます。", url: CONTACT, label: "事務局に相談する" },
  { question: "入会したら、毎回出ないといけませんか？", answer: "すべての例会への出席は必須ではありません。仕事の都合や、自社で考えているテーマに合わせて参加する回を選べます。", url: INTRODUCTION, label: "公式サイトの案内を見る" },
  { question: "社員と一緒に参加できますか？", answer: "社員が参加できる勉強会や研修もあります。対象は行事によって異なるので、参加したい回の案内を確認するか、事務局にお尋ねください。", url: CONTACT, label: "事務局に参加条件を聞く" },
];

// 入会までの4ステップ。入会金・会費・提出書類・電話番号は公式の入会案内（chiba.doyu.jp/nyukai）の本文で確認（2026-12-04）。
// 「理事会での承認」「資料の郵送」は本文になく、同ページの「入会の流れ」の図（①問い合わせ〜④入会完了）にある。
// 図の文字を目で読んで確認済み（2026-12-04）：④「理事会承認を経て正式会員となります」「事務局より入会関連資料を郵送でお送りします」。
// 図が変わったら、ここも合わせて直すこと。
export const OFFICE_TEL = { href: "tel:0432221031", label: "043-222-1031" };
export const JOIN_STEPS = [
  { title: "お問い合わせ", text: "まずは千葉同友会の事務局へ。電話でも、公式フォームでも相談できます。", contact: true },
  { title: "説明・体験", text: "事務局の担当者から説明を聞くか、例会にゲストとして参加して、会の雰囲気を確かめます。", link: { href: CHIBA_EVENTS, label: "ゲスト参加できる行事を探す" } },
  { title: "入会申し込み", text: "所属する支部を決め、入会申込書と口座振替依頼書を事務局に提出します。", fees: ["入会金：15,000円", "月会費：6,000円"], feeNote: "会費は3か月ごとに18,000円を前納" },
  { title: "入会完了", text: "理事会での承認後、正式会員になります。入会に関する資料は事務局から郵送されます。", after: "案内が届いたら、関心のある行事から参加してみましょう。" },
];
export const JOIN_CONTACT = CONTACT;

export const JOIN_LINK = "https://chiba.doyu.jp/nyukai";

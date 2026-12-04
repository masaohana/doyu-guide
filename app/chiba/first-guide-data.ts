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

export const JOIN_STEPS = [
  { title: "事務局に相談する", text: "活動内容や、地域・関心に合いそうな支部を聞いてみます。" },
  { title: "説明を聞く・例会を体験する", text: "会の説明を受けたり、ゲスト参加できる回の雰囲気を見たりします。" },
  { title: "続けたいと思ったら申し込む", text: "所属する支部を決め、必要書類を事務局へ提出します。" },
  { title: "承認後に会員になる", text: "理事会での承認後、正式に入会となります。" },
];

export const JOIN_LINK = "https://chiba.doyu.jp/nyukai";

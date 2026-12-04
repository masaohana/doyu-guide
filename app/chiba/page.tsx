import type { Metadata } from "next";
import Link from "next/link";
import { BranchStories, FeaturedStoryPhotos } from "./branch-stories";
import { approvedStoryPhotos } from "./story-photos";
import { ActivityPhotos } from "./activity-photos";

export const metadata: Metadata = {
  title: "千葉の同友会へ、はじめの一歩｜DOYU!",
  description: "千葉の経営者の取り組みから、例会へのゲスト参加と入会まで。千葉県中小企業家同友会を知るための非公式ガイドです。",
  alternates: { canonical: "https://doyu.ohanahome.jp/chiba/" },
};

const official = {
  events: "https://chiba.e-doyu.jp/s.event/",
  members: "https://chiba.e-doyu.jp/login.html",
  membership: "https://chiba.doyu.jp/nyukai",
  contact: "https://chiba.doyu.jp/guestionform",
  introduction: "https://chibadoyu.com/index.php",
};

const learningPaths = [
  { question: "会社の方向性を、社員と共有したい", title: "経営指針をつくる", description: "何のために会社を続けるのか。理念や将来像を、自社の言葉にしていく学びがあります。", url: "https://chiba.doyu.jp/managementguidelines", label: "経営指針づくりの案内を見る" },
  { question: "社員が育つ仕組みを考えたい", title: "社員教育を学ぶ", description: "自社だけでは用意しにくい学びを、ほかの企業と一緒に。千葉同友会には、社員が参加できる合同研修などがあります。", url: "https://chiba.doyu.jp/kyouiku", label: "社員教育の活動を見る" },
  { question: "経営の悩みを話せる相手がほしい", title: "例会で話してみる", description: "仕事の進め方や社員との関係など、経営者が実際に悩んだことを聞き、自社ならどうするかを話し合います。", url: "#visit", label: "はじめての例会を見る" },
];

const firstVisitQuestions = [
  { question: "入会を決めていなくても、参加できますか？", answer: "はい。ゲストとして参加できる例会があります。日程やテーマだけでなく、参加条件や費用、受付状況を各行事の案内で確認してください。", url: official.events, label: "公開行事を確認する" },
  { question: "会員に知り合いがいなくても大丈夫？", answer: "まずは事務局に相談できます。どの支部が合いそうか、紹介者がいない場合にどう進めるかも相談できます。", url: official.contact, label: "事務局に相談する" },
  { question: "入会したら、毎回出ないといけませんか？", answer: "すべての例会への出席は必須ではありません。仕事の都合や、自社で考えているテーマに合わせて参加する回を選べます。", url: official.introduction, label: "公式サイトの案内を見る" },
  { question: "社員と一緒に参加できますか？", answer: "社員が参加できる勉強会や研修もあります。対象は行事によって異なるので、参加したい回の案内を確認するか、事務局にお尋ねください。", url: official.contact, label: "事務局に参加条件を聞く" },
];

const activitySources = [
  { channel: "Facebook", title: "千葉同友会の発信", description: "千葉同友会の公式サイトが案内しているFacebookページです。閲覧時にログインを求められる場合があります。", url: "https://www.facebook.com/chibadoyu/", label: "Facebookのページを開く" },
  { channel: "note · 船橋支部", title: "経営者の話を読む", description: "船橋支部の取材で、会員がどんなきっかけで事業を始め、何を大切にしているかが見えてきます。", url: "https://note.com/doyu_fhunabashi", label: "船橋支部のnoteを読む" },
  { channel: "千葉同友会公式サイト", title: "支部や委員会の活動を追う", description: "例会報告や千葉同友会からのお知らせを、公式サイトの新着一覧で確認できます。", url: "https://chiba.doyu.jp/category/news", label: "公式の新着一覧を開く" },
  { channel: "千葉同友会公式サイト", title: "会員企業の現場をのぞく", description: "地域で事業を育てる経営者に、どんな工夫を重ねてきたかを聞いた訪問記です。", url: "https://chiba.doyu.jp/category/visits", label: "企業訪問記を読む" },
  { channel: "千葉同友会公式サイト", title: "入会した人の声を読む", description: "入会のきっかけや、グループ討論を通じて学んだこと、会社に持ち帰った変化を紹介しています。", url: "https://chibadoyu.com/voice-index.php", label: "会員の声を読む" },
  { channel: "YouTube", title: "初めての方向けの動画", description: "例会や入会に興味がある方、新しく会員になった方向けの千葉同友会の紹介です。", url: "https://www.youtube.com/watch?v=IHaj84kPAvQ", label: "公式の入会案内動画を見る" },
];

const stories = [
  {
    area: "安房支部",
    subject: "川名 展弘さん · 安房住宅（株）代表取締役",
    title: "世代を越えて、支部をつくる",
    description:
      "川名さんが支部長就任時に語ったのは、若い会員が役割に挑戦し、先輩が支える組織づくり。高校生との交流や、会員企業を訪ねて現場で学ぶ取り組みも紹介されています。",
    url: "https://www.doyu.jp/topics/topics-44799",
    label: "川名さんのインタビューを読む",
  },
  {
    area: "東総支部",
    subject: "支部を立ち上げた地域の経営者たち",
    title: "「同友会を知る会」から、地域に仲間が増えた",
    description:
      "近隣の支部の協力を得て、経営者が同友会を知る機会をつくり、東総支部の設立につなげた事例。地域に学びの場が生まれるまでの経緯を読めます。",
    url: "https://www.doyu.jp/topics/20220509-131134",
    label: "東総支部の立ち上げを読む",
  },
];

export default function ChibaPage() {
  return (
    <main className="chiba-page" id="top">
      <header className="site-header">
        <Link className="logo" href="/" aria-label="DOYU! 入門トップ">
          DOYU<span>!</span>
        </Link>
        <nav className="desktop-nav" aria-label="千葉の同友会ガイド">
          <a href="#people">人と取り組み</a>
          <a href="#updates">活動を追う</a>
          <a href="#visit">初めての例会</a>
          <a href="#join">入会を考える</a>
        </nav>
        <a className="header-button" href="#visit">例会に行ってみる</a>
      </header>

      <section className="chiba-hero section-shell">
        <div>
          <p className="chiba-kicker">千葉県中小企業家同友会 非公式ガイド</p>
          <h1>千葉で、<br />経営を語れる<br /><em>仲間に会う。</em></h1>
          <p className="chiba-lead">
            社員との向き合い方や、これからの会社づくり。
            千葉の経営者が、迷ったことも試したことも持ち寄る場があります。
            まずは、どんな人がいるのかのぞいてみませんか。
          </p>
          <div className="chiba-actions">
            <a className="primary-button" href="#visit">例会に行ってみる</a>
            <a className="chiba-text-link" href="#people">人と取り組みを読む</a>
            <a className="chiba-text-link" href="#activity-photos">活動写真を見る</a>
            <a className="chiba-text-link" href="#first-questions">初めての方のQ&A</a>
          </div>
        </div>
        {approvedStoryPhotos.some((photo) => photo.featured) ? <FeaturedStoryPhotos /> : <aside className="chiba-feature">
          <p className="chiba-kicker">千葉の支部から · 安房</p>
          <h2>会社を訪ねて、<br />現場で学び合う。</h2>
          <p>例会に加え、高校生との交流や会員企業の視察にも取り組む安房支部。地域で何をしているか、支部長インタビューから見えてきます。</p>
          <a className="chiba-text-link" href={stories[0].url}>中同協の記事を読む</a>
        </aside>}
      </section>

      <section className="chiba-section section-shell" id="learning" aria-labelledby="learning-title">
        <p className="chiba-kicker">同友会で、何ができる？</p>
        <h2 id="learning-title">今の経営の悩みから、選んでみる。</h2>
        <ul className="chiba-stories chiba-source-grid chiba-learning-grid">
          {learningPaths.map((path) => (
            <li className="chiba-story" key={path.title}>
              <p className="chiba-kicker">{path.question}</p>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <a className="chiba-text-link" href={path.url}>{path.label}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="chiba-section section-shell" id="people">
        <h2>千葉で動く、人の話。</h2>
        <div className="chiba-stories">
          {stories.map((story) => (
            <article className="chiba-story" key={story.url}>
              <p className="chiba-kicker">{story.area}</p>
              <h3>{story.title}</h3>
              <p className="chiba-subject">{story.subject}</p>
              <p>{story.description}</p>
              <a className="chiba-text-link" href={story.url}>{story.label}</a>
            </article>
          ))}
        </div>
        <BranchStories eventsUrl={official.events} />
        <div className="chiba-actions">
          <a className="chiba-text-link" href="#updates">会員の記事や支部の発信をもっと見る</a>
        </div>
      </section>

      <section className="chiba-section section-shell" id="updates" aria-labelledby="updates-title">
        <p className="chiba-kicker">写真・動画・SNS・活動記録</p>
        <h2 id="updates-title">千葉の活動を、もっとのぞく。</h2>
        <p>例会の雰囲気を写真で見たり、気になった経営者の話を読んだり。ここから支部や千葉同友会の発信へ進めます。</p>
        <div className="chiba-actions chiba-updates-actions">
          <a className="primary-button" href="#activity-photos">活動写真を見る</a>
          <a className="chiba-text-link" href={official.events}>e.doyuで公開行事を見る</a>
        </div>
        <ul className="chiba-stories chiba-source-grid">
          {activitySources.map((source) => (
            <li className="chiba-story" key={source.url}>
              <p className="chiba-kicker">{source.channel}</p>
              <h3>{source.title}</h3>
              <p>{source.description}</p>
              <a className="chiba-text-link" href={source.url}>{source.label}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="chiba-section chiba-visit section-shell" id="visit">
        <h2>はじめてなら、例会から。</h2>
        <p>千葉の同友会では、会員になる前にゲストとして例会を体験できます。行事ごとにテーマや参加条件が異なるので、気になる回の案内を確認しましょう。</p>
        <div className="chiba-actions">
          <a className="primary-button" href={official.events}>公開行事の日程・参加条件を見る</a>
          <a className="chiba-text-link" href={official.contact}>事務局に参加や支部選びを相談する</a>
        </div>
        <ol className="chiba-steps">
          <li><strong>経営の実体験を聴く</strong><p>会員が経営の中で迷ったこと、試したことを話します。</p></li>
          <li><strong>少人数で話す</strong><p>グループ討論がある回では、報告をきっかけに自分ならどうするかを話し合います。</p></li>
          <li><strong>自社で試すことを考える</strong><p>他の参加者の話から、仕事に持ち帰れそうな一歩を見つけます。</p></li>
        </ol>
        <div className="chiba-actions">
          <a className="chiba-text-link" href="https://www.youtube.com/watch?v=XVzhDtpZMkw">千葉同友会の活動紹介動画を見る</a>
          <a className="chiba-text-link" href="https://chiba.doyu.jp/news/%E5%90%84%E6%94%AF%E9%83%A8%EF%BC%92%E6%9C%88%E4%BE%8B%E4%BC%9A%E5%A0%B1%E5%91%8A.html">八街・東総の合同例会の開催報告を読む</a>
          <a className="chiba-text-link" href="https://chiba.doyu.jp/reikai">例会の仕組みを公式サイトで読む</a>
        </div>
        <ActivityPhotos />
        <h3 className="chiba-visit-heading">見学・支部選びの相談</h3>
        <p>行事案内で、気になるテーマや日程を探せます。会場・費用・ゲスト参加条件・受付状況は各行事の詳細をご確認ください。どの支部から始めるか迷ったら、事務局に相談できます。</p>
      </section>

      <section className="chiba-section section-shell" id="first-questions" aria-labelledby="first-questions-title">
        <p className="chiba-kicker">一歩目の不安に</p>
        <h2 id="first-questions-title">初めての方のQ&A</h2>
        <div className="chiba-first-questions">
          {firstVisitQuestions.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
              <a className="chiba-text-link" href={item.url}>{item.label}</a>
            </details>
          ))}
        </div>
      </section>

      <section className="chiba-section chiba-join section-shell" id="join">
        <h2>入会の流れ</h2>
        <p className="chiba-subject">入会まで、4つのステップ。</p>
        <p>まずは話を聞くところから。見学や相談だけで入会になるわけではありません。</p>
        <ol className="chiba-steps chiba-join-steps" aria-label="入会までの流れ">
          <li>
            <strong>お問い合わせ</strong>
            <p>まずは千葉同友会の事務局へ。電話でも、公式フォームでも相談できます。</p>
            <p><a className="chiba-text-link" href="tel:0432221031">043-222-1031</a><br />
              <a className="chiba-text-link" href={official.contact}>公式お問い合わせフォーム</a></p>
          </li>
          <li>
            <strong>説明・体験</strong>
            <p>事務局の担当者から説明を聞くか、例会にゲストとして参加して、会の雰囲気を確かめます。</p>
            <a className="chiba-text-link" href={official.events}>ゲスト参加できる行事を探す</a>
          </li>
          <li>
            <strong>入会申し込み</strong>
            <p>所属する支部を決め、入会申込書と口座振替依頼書を事務局に提出します。</p>
            <p>
              <strong>入会金：15,000円</strong><br />
              <strong>月会費：6,000円</strong><br />
              会費は3か月ごとに18,000円を前納
            </p>
          </li>
          <li>
            <strong>入会完了</strong>
            <p>理事会での承認後、正式会員になります。入会に関する資料は事務局から郵送されます。</p>
            <p>案内が届いたら、関心のある行事から参加してみましょう。</p>
          </li>
        </ol>
        <div className="chiba-actions">
          <a className="primary-button dark-button" href={official.membership}>公式の入会資格・費用・手続きを見る</a>
          <Link className="chiba-text-link" href="/guide">同友会の理念を詳しく読む</Link>
        </div>
      </section>

      <footer>
        <Link className="logo footer-logo" href="/">DOYU<span>!</span></Link>
        <p>このページは、<a href={official.introduction}>千葉同友会の公式案内</a>などの公開情報をもとにまとめた非公式ガイドです。</p>
        <a href={official.members}>会員の方：e.doyuにログイン</a>
        <a href="#top">ページの先頭へ</a>
      </footer>
    </main>
  );
}

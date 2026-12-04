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
  membership: "https://chiba.doyu.jp/nyukai",
  contact: "https://chiba.doyu.jp/guestionform",
};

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
          </div>
        </div>
        {approvedStoryPhotos.some((photo) => photo.featured) ? <FeaturedStoryPhotos /> : <aside className="chiba-feature">
          <p className="chiba-kicker">千葉の支部から · 安房</p>
          <h2>会社を訪ねて、<br />現場で学び合う。</h2>
          <p>例会に加え、高校生との交流や会員企業の視察にも取り組む安房支部。地域で何をしているか、支部長インタビューから見えてきます。</p>
          <a className="chiba-text-link" href={stories[0].url}>中同協の記事を読む</a>
        </aside>}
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
          <a className="chiba-text-link" href="https://chiba.doyu.jp/category/visits">千葉同友会の企業訪問記を読む</a>
          <a className="chiba-text-link" href="https://chibadoyu.com/voice-index.php">千葉同友会の会員の声を読む</a>
        </div>
      </section>

      <section className="chiba-section chiba-visit section-shell" id="visit">
        <h2>はじめてなら、例会から。</h2>
        <p>千葉の同友会では、会員になる前にゲストとして例会を体験できます。行事ごとにテーマや参加条件が異なるので、気になる回の案内を確認しましょう。</p>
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
        <div className="chiba-actions">
          <a className="primary-button" href={official.events}>公開行事の日程・参加条件を見る</a>
          <a className="chiba-text-link" href={official.contact}>事務局に参加や支部選びを相談する</a>
        </div>
      </section>

      <section className="chiba-section chiba-join section-shell" id="join">
        <h2>入会を考えている方へ</h2>
        <p>活動を続けてみたいと思ったら、公式案内で入会資格・費用・手続きを確認できます。所属する支部や紹介について分からないことは、事務局に相談できます。</p>
        <div className="chiba-actions">
          <a className="primary-button dark-button" href={official.membership}>公式の入会案内を見る</a>
          <Link className="chiba-text-link" href="/guide">同友会の理念を詳しく読む</Link>
        </div>
      </section>

      <footer>
        <Link className="logo footer-logo" href="/">DOYU<span>!</span></Link>
        <p>このページは、公開情報をもとにまとめた非公式ガイドです。</p>
        <a href="#top">ページの先頭へ</a>
      </footer>
    </main>
  );
}

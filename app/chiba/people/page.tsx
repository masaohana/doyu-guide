import type { Metadata } from "next";
import { ActivityPhotos } from "../activity-photos";
import { BranchStories } from "../branch-stories";
import { CHIBA_EVENTS } from "../data";
import { PageHead } from "../parts";
import { PEOPLE_STORIES } from "../people-data";

export const metadata: Metadata = {
  title: "人と取り組み｜DOYU! 千葉",
  description: "千葉の支部で、経営者が何に取り組んでいるか。公開されている記事と、活動の写真から。",
  alternates: { canonical: "/chiba/people/" },
};

// 公開されている発信先（千葉同友会の公式サイトの案内などから）
const SOURCES = [
  { channel: "Facebook", title: "千葉同友会の発信", description: "千葉同友会の公式サイトが案内しているFacebookページです。閲覧時にログインを求められる場合があります。", url: "https://www.facebook.com/chibadoyu/", label: "Facebookのページを開く" },
  { channel: "note · 船橋支部", title: "経営者の話を読む", description: "船橋支部の取材で、会員がどんなきっかけで事業を始め、何を大切にしているかが見えてきます。", url: "https://note.com/doyu_fhunabashi", label: "船橋支部のnoteを読む" },
  { channel: "千葉同友会公式サイト", title: "支部や委員会の活動を追う", description: "例会報告や千葉同友会からのお知らせを、公式サイトの新着一覧で確認できます。", url: "https://chiba.doyu.jp/category/news", label: "公式の新着一覧を開く" },
  { channel: "千葉同友会公式サイト", title: "会員企業の現場をのぞく", description: "地域で事業を育てる経営者に、どんな工夫を重ねてきたかを聞いた訪問記です。", url: "https://chiba.doyu.jp/category/visits", label: "企業訪問記を読む" },
  { channel: "千葉同友会公式サイト", title: "入会した人の声を読む", description: "入会のきっかけや、グループ討論を通じて学んだこと、会社に持ち帰った変化を紹介しています。", url: "https://chibadoyu.com/voice-index.php", label: "会員の声を読む" },
  { channel: "YouTube", title: "初めての方向けの動画", description: "例会や入会に興味がある方、新しく会員になった方向けの千葉同友会の紹介です。", url: "https://www.youtube.com/watch?v=IHaj84kPAvQ", label: "公式の入会案内動画を見る" },
];

const MORE = [
  { href: "https://chiba.doyu.jp/reikai", label: "例会の仕組みを公式サイトで読む" },
  { href: "https://www.youtube.com/watch?v=XVzhDtpZMkw", label: "千葉同友会の活動紹介動画を見る" },
  {
    href: "https://chiba.doyu.jp/news/%E5%90%84%E6%94%AF%E9%83%A8%EF%BC%92%E6%9C%88%E4%BE%8B%E4%BC%9A%E5%A0%B1%E5%91%8A.html",
    label: "八街・東総の合同例会の開催報告を読む",
  },
];


export default function PeoplePage() {
  return (
    <section className="band" id="people">
      <div className="wrap">
        <PageHead
          n="03"
          en="People"
          title="人と取り組み"
          intro="千葉の支部で、経営者が何に迷い、何を試しているか。公開されている記事と、活動の写真から紹介します。"
        />
        <ul className="chiba-stories">
          {PEOPLE_STORIES.map((s) => (
            <li className="chiba-story" key={s.url}>
              <p className="chiba-kicker">{s.area}</p>
              <h3>{s.title}</h3>
              <p className="chiba-subject">{s.subject}</p>
              <p>{s.description}</p>
              <a className="chiba-text-link" href={s.url}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <BranchStories eventsUrl={CHIBA_EVENTS} />
        <div className="chiba-actions">
          <a className="chiba-text-link" href="#updates">会員の記事や支部の発信をもっと見る</a>
          <a className="chiba-text-link" href="#activity-photos">活動写真を見る</a>
        </div>
        <div id="updates">
          <p className="chiba-kicker">写真・動画・SNS・活動記録</p>
          <h3 className="chiba-visit-heading">千葉の活動を、もっとのぞく</h3>
          <ul className="chiba-stories chiba-source-grid">
            {SOURCES.map((s) => (
              <li className="chiba-story" key={s.url}>
                <p className="chiba-kicker">{s.channel}</p>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <a className="chiba-text-link" href={s.url}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="chiba-actions">
          {MORE.map((m) => (
            <a key={m.href} className="chiba-text-link" href={m.href}>
              {m.label}
            </a>
          ))}
        </div>
        <ActivityPhotos />
        <p className="note">このページは、公開情報をもとにまとめた非公式ガイドです。写真は、撮影した方と写っている方の了承を一人ずつ確かめたものだけを載せます。</p>
      </div>
    </section>
  );
}

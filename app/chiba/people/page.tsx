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

const MORE = [
  { href: "https://chiba.doyu.jp/category/visits", label: "千葉同友会の企業訪問記を読む" },
  { href: "https://chibadoyu.com/voice-index.php", label: "千葉同友会の会員の声を読む" },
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
          {MORE.map((m) => (
            <a key={m.href} className="chiba-text-link" href={m.href}>
              {m.label}
            </a>
          ))}
        </div>
        <ActivityPhotos />
        <p className="note">このページは、公開情報をもとにまとめた非公式ガイドです。写真は掲載の許可と出典を確かめたものだけを載せています。</p>
      </div>
    </section>
  );
}

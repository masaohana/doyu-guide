import type { Metadata } from "next";
import { EVENTS } from "../data";
import { Arrow, NextStep, PageHead, Route } from "../parts";

export const metadata: Metadata = {
  title: "見学できる行事｜DOYU! 千葉",
  description: "千葉で見学できる例会・行事。詳細と申込みは公式ページで確かめてください。",
  alternates: { canonical: "/chiba/events/" },
};

export default function EventsPage() {
  return (
    <section className="band">
      <div className="wrap">
        <Route />
        <PageHead n="02" en="Events" title="見学できる行事" intro="気になる日があれば、公式ページで詳細を見てください。" />
        <ul className="events">
          {EVENTS.map((ev) => (
            <li key={ev.date}>
              <a href={ev.href} target="_blank" rel="noreferrer">
                <span className="d">
                  {ev.date}
                  <small>曜日</small>
                </span>
                <span>
                  <span className="t">
                    <span className="tag">サンプル</span>支部の例会（名称は公式どおり）
                  </span>
                  <span className="m">会場・時間は公式の表記をそのまま入れる</span>
                </span>
                <Arrow out />
              </a>
            </li>
          ))}
        </ul>
        <p className="note">サンプル：日付・行事名・リンクは、v4にある千葉の公式行事に差し替えます。推測では書きません。</p>
        <NextStep href="/chiba/official/" en="Official" title="公式で申込み" text="参加の条件・費用・申込みは公式ページで" />
      </div>
    </section>
  );
}

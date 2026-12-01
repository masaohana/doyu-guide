import type { Metadata } from "next";
import { EVENTS } from "../data";
import { NextStep, PageHead, Route } from "../parts";
import { EventList } from "./list";

export const metadata: Metadata = {
  title: "見学できる行事｜DOYU! 千葉",
  description: "千葉県中小企業家同友会の、会員以外も参加できる行事。同友会を知る会、新会員オリエンテーションなど。",
  alternates: { canonical: "/chiba/events/" },
};

export default function EventsPage() {
  return (
    <section className="band">
      <div className="wrap">
        <Route />
        <PageHead n="03" en="Events" title="見学できる行事" intro="入会を考えている方も参加できる、千葉の行事です。気になる日があれば、公式の行事案内から申し込めます。" />
        <EventList events={EVENTS} />
        <p className="note">
          内容は各行事の案内（2026年12月1日時点）から。会員以外も参加できると案内に書いてある行事だけを載せています。変わることがあるので、申込みの前に公式の行事案内で確かめてください。
        </p>
        <NextStep href="/chiba/official/" en="Official" title="公式で申込み" text="参加の条件・費用・申込みは公式ページで" />
      </div>
    </section>
  );
}

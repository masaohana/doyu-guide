import type { Metadata } from "next";
import { VOICES } from "../data";
import { NextStep, PageHead, VoicePhoto } from "../parts";

export const metadata: Metadata = {
  title: "会員の声｜DOYU! 千葉",
  description: "実際に例会に参加している経営者の言葉。",
  alternates: { canonical: "/chiba/voices/" },
};

export default function VoicesPage() {
  return (
    <section className="band">
      <div className="wrap">
        <PageHead
          n="03"
          en="Voices"
          title="会員の声"
          intro="実際に参加している経営者の顔と言葉を、許可をいただいたものだけ載せます。横にめくって読めます。"
        />
        <ul className="voices">
          {VOICES.map((v) => (
            <li className="vc" key={v.label}>
              <VoicePhoto v={v} />
              <p className="q">{v.label}</p>
              <blockquote>{v.text}</blockquote>
              <p className="who">{v.who ?? "名前の出し方は本人が選ぶ／業種・支部"}</p>
            </li>
          ))}
        </ul>
        <p className="note">枠です。掲載許可を書面かメッセージで確かめた写真と言葉だけを入れます。</p>
        <NextStep href="/chiba/events/" en="Events" title="見学できる行事" text="同じテーブルに、一度座ってみる" />
      </div>
    </section>
  );
}

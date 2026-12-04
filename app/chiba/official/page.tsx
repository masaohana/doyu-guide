import type { Metadata } from "next";
import { OFFICIAL } from "../data";
import { Arrow, Route } from "../parts";

export const metadata: Metadata = {
  title: "公式窓口｜DOYU! 千葉",
  description: "申込み・入会・お問い合わせは、同友会の公式窓口で。",
  alternates: { canonical: "/chiba/official/" },
};

export default function OfficialPage() {
  return (
    <section className="band last">
      <div className="wrap">
        <Route />
        <p className="en">06 — Official（公式窓口）</p>
        <h1 className="big">
          最後は、
          <br />
          公式ページで。
        </h1>
        <p>申込み・入会・お問い合わせは、同友会の公式窓口で受け付けています。</p>
        <div className="cta">
          {OFFICIAL.map((o) => (
            <a key={o.href} className={`btn ${o.main ? "main" : "line"}`} href={o.href} target="_blank" rel="noreferrer">
              {o.label}
              <Arrow out />
            </a>
          ))}
        </div>
        <p className="note">行事への申込みは「千葉の行事案内」から。入会資格・費用・手続きは公式の入会案内で、どの支部から始めるか迷ったら事務局に相談できます。</p>
      </div>
    </section>
  );
}

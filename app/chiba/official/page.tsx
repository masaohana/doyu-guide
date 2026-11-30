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
        <p className="en">05 — Official（公式窓口）</p>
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
        <p className="note">サンプル：千葉の公式窓口と登録リンクは、v4の表記とURLをそのまま使います。</p>
      </div>
    </section>
  );
}

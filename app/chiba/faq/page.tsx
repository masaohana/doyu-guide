import type { Metadata } from "next";
import { FAQ } from "../data";
import { NextStep, PageHead } from "../parts";

export const metadata: Metadata = {
  title: "よくある質問｜DOYU! 千葉",
  description: "初めて例会に参加する方からよくいただく質問。",
  alternates: { canonical: "/chiba/faq/" },
};

export default function FaqPage() {
  return (
    <section className="band">
      <div className="wrap">
        <PageHead n="05" en="FAQ" title="よくある質問" intro="初めての方からよくいただく質問です。最新の条件は公式ページで確かめてください。" />
        <div className="cb-faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <p className="note">サンプル：FAQの答えは、v4の初参加FAQと公式情報に合わせて差し替えます。</p>
        <NextStep href="/chiba/official/" en="Official" title="公式窓口" text="ここにない質問は、公式の窓口へ" />
      </div>
    </section>
  );
}

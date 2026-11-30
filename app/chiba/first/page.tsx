import type { Metadata } from "next";
import Link from "next/link";
import { FAQ, STEPS } from "../data";
import { NextStep, PageHead, Route, TablePlan } from "../parts";

export const metadata: Metadata = {
  title: "初めての方へ｜DOYU! 千葉",
  description: "例会では何をするのか。聞く・話す・持ち帰るの流れと、見学までの3ステップ。",
  alternates: { canonical: "/chiba/first/" },
};

export default function FirstPage() {
  return (
    <section className="band">
      <div className="wrap">
        <Route />
        <PageHead
          n="01"
          en="First visit"
          title="初めての方へ"
          intro="入会を決める前に、まず例会の空気を見てみるのがいちばんの近道です。"
        />
        <div className="split">
          <div>
            <h2 className="h2s">例会の流れ</h2>
            <p className="sub">例会は「聞く・話す・持ち帰る」の3つでできています。下の図の席に触れたり、流れを切り替えたりしてみてください。</p>
          </div>
          <TablePlan />
        </div>
        <h2 className="h2s gap">見学までの3ステップ</h2>
        <ol className="cb-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="n">Step {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="more">
          <Link href="/chiba/faq/">よくある質問（{FAQ.length}件）を見る</Link>
        </p>
        <NextStep href="/chiba/events/" en="Events" title="見学できる行事" text="日にちと場所が合う例会を探す" />
      </div>
    </section>
  );
}

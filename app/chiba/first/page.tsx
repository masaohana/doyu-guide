import type { Metadata } from "next";
import Link from "next/link";
import { FAQ, STEPS } from "../data";
import { FIRST_QUESTIONS, JOIN_CONTACT, JOIN_LINK, JOIN_STEPS, LEARNING_PATHS, OFFICE_TEL } from "../first-guide-data";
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
        <div className="split" id="flow">
          <div>
            <h2 className="h2s">例会の流れ</h2>
            <p className="sub">例会は「聞く・話す・持ち帰る」の3つでできています。下の図の席に触れたり、流れを切り替えたりしてみてください。</p>
          </div>
          <TablePlan />
        </div>
        <div id="learning">
          <h2 className="h2s gap">今の経営の悩みから、選んでみる</h2>
          <ul className="chiba-stories chiba-source-grid chiba-learning-grid">
            {LEARNING_PATHS.map((p) => (
              <li className="chiba-story" key={p.title}>
                <p className="chiba-kicker">{p.question}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <a className="chiba-text-link" href={p.url}>
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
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
        <div id="first-questions">
          <h2 className="h2s gap">初めての方のQ&amp;A</h2>
          <div className="chiba-first-questions">
            {FIRST_QUESTIONS.map((q) => (
              <details key={q.question}>
                <summary>{q.question}</summary>
                <p>{q.answer}</p>
                <a className="chiba-text-link" href={q.url}>
                  {q.label}
                </a>
              </details>
            ))}
          </div>
        </div>
        <div id="join">
          <h2 className="h2s gap">入会の流れ</h2>
          <p className="chiba-subject">入会まで、4つのステップ。</p>
          <p className="sub">まずは話を聞くところから。見学や相談だけで入会になるわけではありません。</p>
          <ol className="chiba-steps chiba-join-steps" aria-label="入会までの流れ">
            {JOIN_STEPS.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
                {s.contact ? (
                  <p>
                    <a className="chiba-text-link" href={OFFICE_TEL.href}>{OFFICE_TEL.label}</a>
                    <br />
                    <a className="chiba-text-link" href={JOIN_CONTACT}>公式お問い合わせフォーム</a>
                  </p>
                ) : null}
                {s.link ? <a className="chiba-text-link" href={s.link.href}>{s.link.label}</a> : null}
                {s.fees ? (
                  <p>
                    {s.fees.map((f) => (
                      <span key={f}>
                        <strong>{f}</strong>
                        <br />
                      </span>
                    ))}
                    {s.feeNote}
                  </p>
                ) : null}
                {s.after ? <p>{s.after}</p> : null}
              </li>
            ))}
          </ol>
          <div className="chiba-actions">
            <a className="primary-button dark-button" href={JOIN_LINK}>
              公式の入会資格・費用・手続きを見る
            </a>
          </div>
        </div>
        <p className="more">
          <Link href="/chiba/faq/">よくある質問（{FAQ.length}件）を見る</Link>
        </p>
        <NextStep href="/chiba/events/" en="Events" title="見学できる行事" text="日にちと場所が合う例会を探す" />
      </div>
    </section>
  );
}

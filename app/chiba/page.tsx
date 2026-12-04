import type { Metadata } from "next";
import Link from "next/link";
import { FACTS, PAGES, POSTS } from "./data";
import { Arrow, HeroLoop, WordsBand } from "./parts";
import { ActivityPhotos } from "./activity-photos";
import { LatestGallery } from "./posts";
import { LegacyHash } from "./legacy-hash";

export const metadata: Metadata = {
  title: "DOYU! 千葉｜同友会って、どんな会？",
  description: "千葉の中小企業の経営者が集まり、自分の経営を話し、仲間の経験に学ぶ会。初めての方への入門サイトです。",
  alternates: { canonical: "/chiba/" },
  openGraph: {
    title: "DOYU! 千葉｜同友会って、どんな会？",
    description: "まずは例会をひとつ、見学してみる。初めての方への入門サイトです。",
    url: "/chiba/",
  },
};

export default function ChibaTop() {
  return (
    <>
      <section className="band cb-hero">
        <div className="wrap">
          <HeroLoop />
          <p className="en">For first-timers（はじめての方へ）</p>
          <h1 className="big">
            同友会って、
            <br />
            どんな会？
          </h1>
          <p className="lead">千葉の中小企業の経営者が集まり、自分の経営を話し、仲間の経験に学ぶ会です。</p>
          <ul className="facts">
            {FACTS.map((f) => (
              <li key={f.no}>
                <span className="no">{f.no}</span>
                <b>{f.key}</b>
                <span>{f.text}</span>
              </li>
            ))}
          </ul>
          <div className="cta">
            <Link className="btn main" href="/chiba/first/">
              初めての方へ
              <Arrow />
            </Link>
            <Link className="btn line" href="/chiba/posts/">
              みんなの投稿を見る
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <LegacyHash />
      <WordsBand />

      <section className="band" id="activity">
        <div className="wrap">
          <ActivityPhotos />
          <div className="cta">
            <Link className="btn line" href="/chiba/people/">
              人と取り組みを読む
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {POSTS.length > 0 && <section className="band" aria-labelledby="latestH">
        <div className="wrap">
          <p className="en">Latest posts（千葉県内のいろんな支部から）</p>
          <h2 className="idxH" id="latestH">
            いま、千葉の例会では。
          </h2>
          <LatestGallery />
          <div className="cta">
            <Link className="btn line" href="/chiba/posts/">
              投稿をもっと見る
              <Arrow />
            </Link>
            <Link className="btn line" href="/chiba/share/">
              投稿する
              <Arrow />
            </Link>
          </div>
        </div>
      </section>}

      <section className="band">
        <div className="wrap">
          <p className="en">Index（このサイトの中身）</p>
          <h2 className="idxH">知りたいところから、どうぞ。</h2>
          <ul className="idx">
            {PAGES.slice(1).map((p) => (
              <li key={p.href}>
                <Link href={p.href}>
                  <span className="no">{p.no}</span>
                  <span className="t">{p.title}</span>
                  <span className="en">{p.en}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, areaOf, branchOf } from "../../data";
import { Arrow, NextStep } from "../../parts";
import { Gallery, MediaStrip, PostMeta } from "../../posts";

export const dynamicParams = false;
// 静的書き出しは1ページ以上必要。承認済みの投稿がまだ無いときは、案内だけの1ページを書き出す
const EMPTY_ID = "none";
export function generateStaticParams() {
  return POSTS.length ? POSTS.map((p) => ({ id: p.id })) : [{ id: EMPTY_ID }];
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = POSTS.find((x) => x.id === id);
  if (!p) return { title: "みんなの投稿｜DOYU! 千葉", robots: { index: false } };
  return {
    title: `${p.title}｜みんなの投稿｜DOYU! 千葉`,
    description: p.body.slice(0, 80),
    alternates: { canonical: `/chiba/posts/${p.id}/` },
    openGraph: {
      title: p.title,
      url: `/chiba/posts/${p.id}/`,
      images: [{ url: p.media[0].poster ?? p.media[0].src, width: p.media[0].w, height: p.media[0].h }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const p = POSTS.find((x) => x.id === id);
  if (!p && id === EMPTY_ID && POSTS.length === 0) {
    return (
      <section className="band">
        <div className="wrap narrow">
          <p className="sub">まだ載っている投稿はありません。</p>
          <Link href="/chiba/posts/">みんなの投稿へ戻る</Link>
        </div>
      </section>
    );
  }
  if (!p) notFound();
  const same = POSTS.filter((x) => x.branch === p.branch && x.id !== p.id).slice(0, 3);

  return (
    <section className="band">
      <div className="wrap narrow">
        <p className="crumb">
          <Link href="/chiba/posts/">みんなの投稿</Link>
          <span aria-hidden="true">／</span>
          {areaOf(p.branch).name}
          <span aria-hidden="true">／</span>
          {branchOf(p.branch).name}
        </p>
        <article className="post">
          <PostMeta p={p} />
          <h1 className="pH">
            {p.sample && <span className="tag">見本</span>}
            {p.title}
          </h1>
          <MediaStrip p={p} />
          <p className="pFull">{p.body}</p>
          <p className="pBy">{p.by}</p>
          {p.link && (
            <a className="btn main" href={p.link} target="_blank" rel="noopener noreferrer">
              公式ページで日時と申込みを見る
              <Arrow out />
            </a>
          )}
          <p className="note">
            この投稿は、担当者が確かめて載せたものです。訂正・削除のご依頼の窓口は準備中です。
          </p>
        </article>

        {same.length > 0 && (
          <>
            <h2 className="h2s gap">{`${branchOf(p.branch).name}の、ほかの投稿`}</h2>
            <Gallery posts={same} />
          </>
        )}
        <NextStep href="/chiba/posts/" en="Posts" title="投稿の一覧へ" text="ほかの支部の様子も見てみる" />
      </div>
    </section>
  );
}

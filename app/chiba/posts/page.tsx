import type { Metadata } from "next";
import Link from "next/link";
import { NextStep, PageHead, Arrow } from "../parts";
import { POSTS, SHOW_SAMPLES } from "../data";
import { PostsBrowser } from "../posts";

export const metadata: Metadata = {
  title: "みんなの投稿｜DOYU! 千葉",
  description: "千葉県内の同友会の会員が投稿した、例会の様子・行事・ひとこと。地域・支部・種類で絞り込めます。",
  alternates: { canonical: "/chiba/posts/" },
  openGraph: { title: "みんなの投稿｜DOYU! 千葉", url: "/chiba/posts/" },
};

export default function PostsPage() {
  return (
    <section className="band">
      <div className="wrap">
        <PageHead
          n="02"
          en="Posts"
          title="みんなの投稿"
          intro="千葉県内のいろんな支部から届いた、例会の様子や行事、ひとこと。担当者が確かめたものだけを載せています。"
        />
        <div className="cta tight">
          <Link className="btn line" href="/chiba/share/">
            投稿する
            <Arrow />
          </Link>
        </div>
        {POSTS.length ? <PostsBrowser /> : <p className="sub">まだ載っている投稿はありません。最初の投稿をお待ちしています。</p>}
        {SHOW_SAMPLES && <p className="note">今は見本の投稿です。支部・地域の名前も見本で、正式な呼び方を確かめてから入れます。</p>}
        <NextStep href="/chiba/events/" en="Events" title="見学できる行事" text="気になる支部の例会を、一度のぞいてみる" />
      </div>
    </section>
  );
}

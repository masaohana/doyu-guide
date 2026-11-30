import type { Metadata } from "next";
import { PageHead } from "../parts";
import { ShareForm } from "../posts";

export const metadata: Metadata = {
  title: "投稿する｜DOYU! 千葉",
  description: "例会の様子や、持ち帰ってやってみたことを投稿してください。担当者が確かめたものだけが載ります。",
  alternates: { canonical: "/chiba/share/" },
};

export default function SharePage() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <PageHead
          n="+"
          en="Share"
          title="投稿する"
          intro="例会の様子、持ち帰ってやってみたこと、これから来る人へのひとこと。担当者が読んで承認したものだけが載ります。"
        />
        <p className="draftNote" role="note">
          見本のフォームです。まだ送信はされません。
        </p>
        <ShareForm />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { PageHead } from "../parts";
import { SHARE_ENDPOINT } from "../data";
import { ShareForm } from "./form";
import { endpointOf } from "./send";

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
        {!endpointOf(SHARE_ENDPOINT) && (
          <p className="draftNote" role="note">
            受付の準備中です。いまは「確かめる」画面までお試しいただけます（送信はされません）。
          </p>
        )}
        <ShareForm />
      </div>
    </section>
  );
}

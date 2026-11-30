import type { Metadata } from "next";
import ChibaPage from "./ChibaPage";
import "./chiba.css";

export const metadata: Metadata = {
  title: "DOYU! 千葉｜同友会って、どんな会？",
  description:
    "千葉の中小企業の経営者が集まり、自分の経営を話し、仲間の経験に学ぶ会。初めての方へ、見学できる行事、公式の窓口まで。",
  alternates: { canonical: "/chiba/" },
  openGraph: {
    title: "DOYU! 千葉｜同友会って、どんな会？",
    description: "まずは例会をひとつ、見学してみる。初めての方への入門ページです。",
    url: "/chiba/",
  },
};

export default function Page() {
  return <ChibaPage />;
}

import type { ReactNode } from "react";
import Link from "next/link";
import { DRAFT_NOTICE, FONT_HREF, PAGES } from "./data";
import { SiteHeader, StickyBar } from "./parts";
import "./chiba.css";

export default function ChibaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="chiba" id="top">
      {/* React 19 は rel=stylesheet + precedence を head に移す */}
      <link rel="stylesheet" href={FONT_HREF} precedence="default" />
      {DRAFT_NOTICE && (
        <p className="draftBar" role="note">
          下書き：投稿・支部名・よくある質問・映像は見本です（行事は実際の案内から）
        </p>
      )}
      <SiteHeader />
      <main>{children}</main>
      <footer className="foot">
        <div className="wrap">
          <nav className="fnav" aria-label="サイトの全ページ">
            {PAGES.map((p) => (
              <Link key={p.href} href={p.href}>
                <span className="no">{p.no}</span>
                {p.title}
              </Link>
            ))}
            <Link href="/chiba/share/">
              <span className="no">+</span>
              投稿する
            </Link>
          </nav>
          <p>
            このサイトは、同友会を初めて知る方のための非公式な入門サイトです。正式な情報は各地同友会の公式サイトをご確認ください。
            <Link href="/" className="u">
              同友会の全体を3分で知る
            </Link>
          </p>
        </div>
      </footer>
      <StickyBar />
    </div>
  );
}

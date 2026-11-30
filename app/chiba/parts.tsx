"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HERO_LOOP, MODES, PAGES, ROUTE, SEATS, type Mode, type Voice } from "./data";

const norm = (p: string | null) => (p ?? "/chiba/").replace(/\/?$/, "/");

export function useReducedMotion() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return still;
}

export function Arrow({ out = false }: { out?: boolean }) {
  const glyph = out ? "↗" : "→";
  return (
    <span className={`go${out ? " out" : ""}`} aria-hidden="true">
      <b>{glyph}</b>
      <b>{glyph}</b>
    </span>
  );
}

/* ヘッダー：ロゴ＋広い画面ではページの並び、スマホではメニューボタン */
export function SiteHeader() {
  const path = norm(usePathname());
  // 開いたときのページを覚えておき、ページが変わったら自然に閉じる
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="head">
      <Link className="mark" href="/chiba/">
        DOYU<i>!</i>
        <span>Chiba</span>
      </Link>
      <nav className="pnav" aria-label="サイト内">
        {PAGES.slice(1).map((p) => (
          <Link key={p.href} href={p.href} aria-current={path === p.href ? "page" : undefined}>
            {p.title}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="menuBtn"
        aria-expanded={open}
        aria-controls="chiba-menu"
        onClick={() => setOpenAt(open ? null : path)}
      >
        <span aria-hidden="true" className={`burger${open ? " x" : ""}`}>
          <i />
          <i />
        </span>
        {open ? "閉じる" : "メニュー"}
      </button>
      <div id="chiba-menu" className={`menu${open ? " open" : ""}`} hidden={!open}>
        <ul>
          {PAGES.map((p) => (
            <li key={p.href}>
              <Link href={p.href} aria-current={path === p.href ? "page" : undefined} onClick={() => setOpenAt(null)}>
                <span className="no">{p.no}</span>
                <span className="t">{p.title}</span>
                <span className="en">{p.en}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

/* 道しるべ：初めての方へ → 見学できる行事 → 公式で申込み */
export function Route() {
  const path = norm(usePathname());
  return (
    <ol className="route" aria-label="見学までの道のり">
      {ROUTE.map((r) => {
        const on = path === r.href;
        return (
          <li key={r.href} className={on ? "on" : undefined}>
            <Link href={r.href} aria-current={on ? "step" : undefined}>
              {r.title}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

function RollNum({ n }: { n: string }) {
  const still = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(() => setRolled(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRolled(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span className="num" ref={ref} aria-hidden="true">
      {[...n].map((d, i) => (
        <span className="col" key={i} style={{ transform: rolled || still ? `translateY(-${d}em)` : "translateY(0)" }}>
          {"0123456789".split("").map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

/* ページの見出し：転がる番号＋英語ラベル＋日本語の題（各ページの h1） */
export function PageHead({ n, en, title, intro }: { n: string; en: string; title: string; intro: string }) {
  return (
    <div className="sh">
      <div className="shT">
        <RollNum n={n} />
        <div>
          <p className="en">{en}</p>
          <h1>{title}</h1>
        </div>
      </div>
      <p className="intro">{intro}</p>
    </div>
  );
}

/* 次の一歩：ページの終わりに置く大きなリンク */
export function NextStep({ href, en, title, text }: { href: string; en: string; title: string; text: string }) {
  return (
    <Link className="next" href={href}>
      <span className="en">Next — {en}</span>
      <span className="t">{title}</span>
      <span className="x">{text}</span>
      <Arrow />
    </Link>
  );
}

/* TOPの短い映像 */
export function HeroLoop() {
  const still = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const has = Boolean(HERO_LOOP.poster && (HERO_LOOP.webm || HERO_LOOP.mp4));

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (still || paused) v.pause();
    else v.play().catch(() => {});
  }, [still, paused]);

  if (!has) {
    return (
      <div className="loop empty" aria-hidden="true">
        <span className="tag">映像待ち：例会の様子 6〜8秒・音なし</span>
      </div>
    );
  }
  return (
    <div className="loop">
      <video ref={ref} muted loop playsInline preload="metadata" poster={HERO_LOOP.poster} aria-hidden="true" tabIndex={-1}>
        {HERO_LOOP.webm && <source src={HERO_LOOP.webm} type="video/webm" />}
        {HERO_LOOP.mp4 && <source src={HERO_LOOP.mp4} type="video/mp4" />}
      </video>
      {HERO_LOOP.sample && <span className="tag">見本映像</span>}
      {!still && (
        <button type="button" className="loopBtn" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "▶ 動かす" : "❚❚ 止める"}
        </button>
      )}
    </div>
  );
}

/* 言葉の帯：スクロールに合わせて動く。自分からは動かない */
export function WordsBand() {
  const still = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const words = ref.current;
    if (!words) return;
    if (still) {
      words.style.transform = "";
      return;
    }
    let ticking = false;
    const move = () => {
      const box = words.parentElement!.getBoundingClientRect();
      const p = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      words.style.transform = `translateX(${-Math.max(0, Math.min(1, p)) * 40}%)`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(move);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    move();
    return () => window.removeEventListener("scroll", onScroll);
  }, [still]);
  return (
    <div className="words" aria-hidden="true">
      <p ref={ref}>
        Listen<i></i>Talk<i></i>Take home<i></i>
        <em>聞く・話す・持ち帰る</em>
        <i></i>Listen<i></i>Talk<i></i>Take home<i></i>
        <em>聞く・話す・持ち帰る</em>
      </p>
    </div>
  );
}

/* 例会のテーブル：席に触れる・聞く／話す／持ち帰るを切り替える */
export function TablePlan() {
  const [mode, setMode] = useState<Mode>("listen");
  const [seat, setSeat] = useState<number | null>(null);
  const current = MODES.find((m) => m.value === mode)!;
  const toggleSeat = (i: number) => setSeat((s) => (s === i ? null : i));

  return (
    <div className="plan">
      <div className="planHead">
        <p className="en">Reikai — a table plan</p>
        <p className="en">席に触れてみて</p>
      </div>
      <div className="fig" data-mode={mode}>
        <svg viewBox="0 0 400 344" role="img" aria-labelledby="sceneT">
          <title id="sceneT">例会のテーブルの見取り図。報告者の席と、5つの席がある。</title>
          <g className="g listen">
            <path d="M200 62 L120 196 A90 50 0 0 0 280 196 Z" fill="var(--acc)" opacity=".3" />
          </g>
          <ellipse className="ln" cx="200" cy="186" rx="118" ry="70" />
          <ellipse cx="200" cy="186" rx="96" ry="52" fill="none" stroke="var(--hair)" strokeWidth="1" />
          <g className="g talk">
            <path className="hl draw" d="M98 140 Q150 168 200 290" />
            <path className="hl draw" d="M302 140 Q250 170 98 236" />
            <path className="hl draw" d="M302 236 Q240 200 98 140" />
          </g>
          <g className="g take">
            <path className="hl draw" d="M74 128 L26 84" />
            <path className="hl draw" d="M326 128 L374 84" />
            <path className="hl draw" d="M76 250 L28 300" />
            <path className="hl draw" d="M324 250 L372 300" />
            <path className="hl draw" d="M200 316 L200 340" />
            <g className="ln">
              <rect x="10" y="62" width="22" height="22" />
              <rect x="368" y="62" width="22" height="22" />
              <rect x="12" y="300" width="22" height="22" />
              <rect x="366" y="300" width="22" height="22" />
            </g>
            <text className="lbl" x="44" y="72">
              自社へ
            </text>
          </g>
          <g>
            <circle cx="200" cy="58" r="17" fill="var(--ink)" />
            <rect x="176" y="80" width="48" height="4" fill="var(--ink)" />
            <text className="lbl" x="226" y="46">
              報告者
            </text>
          </g>
          {SEATS.map((s, i) => (
            <g
              key={s.label}
              className={`seat${seat === i ? " you" : ""}`}
              tabIndex={0}
              role="button"
              aria-label={s.label}
              aria-pressed={seat === i}
              transform={`translate(${s.x} ${s.y})`}
              onClick={() => toggleSeat(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleSeat(i);
                }
              }}
            >
              {/* 押せる範囲を44px以上にするための透明な円 */}
              <circle r="24" fill="transparent" stroke="none" className="hit" />
              <circle r="17" />
              <text x={s.tx} y={s.ty} textAnchor={s.anchor}>
                あなた
              </text>
            </g>
          ))}
        </svg>
      </div>
      <fieldset className="tabs">
        <legend>例会の流れ</legend>
        {MODES.map((m) => (
          <label key={m.value}>
            <input
              type="radio"
              name="reikai-mode"
              value={m.value}
              checked={mode === m.value}
              onChange={() => {
                setMode(m.value);
                setSeat(null);
              }}
            />
            {m.label}
          </label>
        ))}
      </fieldset>
      <p className="cap" aria-live="polite">
        {seat !== null ? (
          <>
            <b>あなたの席</b>　見学の日は、このテーブルのどこかに座ります。
          </>
        ) : (
          <>
            <b>{current.label}</b>　{current.caption}
          </>
        )}
      </p>
    </div>
  );
}

export function VoicePhoto({ v }: { v: Voice }) {
  if (v.photo) {
    return (
      <div className="ph photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={v.photo} alt="" loading="lazy" />
      </div>
    );
  }
  return (
    <div className="ph" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="46" r="20" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
        <path d="M22 112 Q60 70 98 112" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      </svg>
      <span className="tag">写真待ち</span>
    </div>
  );
}

/* スマホ下の固定バー：少しスクロールしたら、そのページの次の一歩を出す */
export function StickyBar() {
  const path = norm(usePathname());
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  if (path === "/chiba/official/") return null;
  const idx = ROUTE.findIndex((r) => r.href === path);
  const next = idx >= 0 ? ROUTE[idx + 1] : ROUTE[0];
  return (
    <nav className={`bar${show ? " show" : ""}`} aria-label="次の一歩">
      <Link className="btn main" href={next.href}>
        {next.title}
        <Arrow />
      </Link>
      {path !== "/chiba/events/" && (
        <Link className="btn line" href="/chiba/events/">
          行事
        </Link>
      )}
    </nav>
  );
}

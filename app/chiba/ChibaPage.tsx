"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/*
 * DOYU! 千葉版。
 * 「サンプル」と書いた行事・FAQ・会員の声は、v4（Codex版）の文言とURLに差し替えるまでの仮の枠。
 * 千葉の行事・窓口・会員の話は推測で書かない。
 */

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,500;0,700;1,300&family=Zen+Kaku+Gothic+New:wght@500;700&display=swap";

type Mode = "listen" | "talk" | "take";

const MODES: { value: Mode; label: string; caption: string }[] = [
  { value: "listen", label: "聞く", caption: "一人の経営者が、成功も失敗も含めた経営体験を報告します。" },
  { value: "talk", label: "話す", caption: "グループに分かれて、自分の会社に重ねて話し合います。" },
  { value: "take", label: "持ち帰る", caption: "気づきを自社に持ち帰り、やってみます。" },
];

const SEATS = [
  { x: 86, y: 136, label: "左上の席に座る", tx: 0, ty: -26, anchor: "middle" },
  { x: 314, y: 136, label: "右上の席に座る", tx: 0, ty: -26, anchor: "middle" },
  { x: 86, y: 240, label: "左下の席に座る", tx: 0, ty: 38, anchor: "middle" },
  { x: 200, y: 280, label: "下の席に座る", tx: 28, ty: 5, anchor: "start" },
  { x: 314, y: 240, label: "右下の席に座る", tx: 0, ty: 38, anchor: "middle" },
] as const;

const FACTS = [
  { no: "01", key: "何の会", text: "経営の悩みや実践を持ち寄り、ともに考える" },
  { no: "02", key: "集まる人", text: "業種も規模もさまざまな、中小企業の経営者" },
  { no: "03", key: "最初の一歩", text: "例会をひとつ、見学してみる" },
];

const STEPS = [
  { title: "行事をひとつ選ぶ", text: "「見学できる行事」から、日にちと場所が合うものを選びます。" },
  { title: "公式ページで確かめる", text: "参加の条件・費用・申込み方法は、各行事の公式ページに載っています。" },
  { title: "当日、席に座る", text: "報告を聞いて、グループで話す。気づきを自分の会社に持ち帰ります。" },
];

// サンプル：v4の初参加FAQに差し替える
const FAQ = [
  { q: "会員でなくても参加できますか？", a: "行事によって違います。各行事の公式ページにある参加条件を確認してください。" },
  { q: "例会では何をするのですか？", a: "一人の経営者が自分の経営体験を報告し、そのあとグループに分かれて話し合います。" },
  { q: "費用はかかりますか？", a: "行事ごとに公式ページに載っています。分からないときは公式の窓口に問い合わせてください。" },
];

// サンプル：v4にある千葉の公式行事（名称・日付・会場・URL）に差し替える
const EVENTS = [
  { date: "12.◯", href: "https://www.doyu.jp/eventlists" },
  { date: "01.◯", href: "https://www.doyu.jp/eventlists" },
  { date: "02.◯", href: "https://www.doyu.jp/eventlists" },
];

// 枠：掲載許可を確かめた写真・動画と本人の言葉だけを入れる
// 会員の声は写真と一言。photo に許可済みの写真（public/chiba/ 配下）を入れると枠が写真に変わる。
type Voice = { label: string; text: string; photo?: string; who?: string };
const VOICES: Voice[] = [
  { label: "First day", text: "「初めて例会に行った日の気持ち」を、本人の言葉で一言。" },
  { label: "Took home", text: "例会で持ち帰って、自分の会社でやってみたこと。" },
  { label: "To you", text: "これから見学に来る人への一言。" },
];

function VoicePhoto({ v }: { v: Voice }) {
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

// TOPの短い映像：音なし・6〜8秒のループ。軽くした webm/mp4 と最初のコマ（poster）を public/chiba/ に置き、
// ここにパスを入れるだけで出る。空のあいだは「映像待ち」の枠。動きを減らす設定では止めた1枚だけ見せる。
// 今は人の写らない見本映像（やわらかい光）。許可済みの例会映像ができたら差し替えて sample を false に。
const HERO_LOOP = {
  webm: "/chiba/sample-hero.webm",
  mp4: "/chiba/sample-hero.mp4",
  poster: "/chiba/sample-hero.jpg",
  sample: true,
};

// 見本を含むあいだは true。公式の文言・映像に差し替え終わったら false にして公開する。
const DRAFT_NOTICE = true;

function HeroLoop({ still }: { still: boolean }) {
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
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster={HERO_LOOP.poster}
        aria-hidden="true"
        tabIndex={-1}
      >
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

function useReducedMotion() {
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

function Arrow({ out = false }: { out?: boolean }) {
  const glyph = out ? "↗" : "→";
  return (
    <span className={`go${out ? " out" : ""}`} aria-hidden="true">
      <b>{glyph}</b>
      <b>{glyph}</b>
    </span>
  );
}

function RollNum({ n, still }: { n: string; still: boolean }) {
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
        <span
          className="col"
          key={i}
          style={{ transform: rolled || still ? `translateY(-${d}em)` : "translateY(0)" }}
        >
          {"0123456789".split("").map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

function Route({ on, id }: { on: 0 | 1 | 2; id?: string }) {
  const items = ["初めての方へ", "見学できる行事", "公式で申込み"];
  return (
    <ol className="route" aria-label="いまいる場所" id={id}>
      {items.map((t, i) => (
        <li key={t} className={i === on ? "on" : undefined} aria-current={i === on ? "step" : undefined}>
          {t}
        </li>
      ))}
    </ol>
  );
}

function SectionHead({
  n,
  en,
  title,
  intro,
  still,
}: {
  n: string;
  en: string;
  title: string;
  intro: string;
  still: boolean;
}) {
  return (
    <div className="sh">
      <div className="shT">
        <RollNum n={n} still={still} />
        <div>
          <p className="en">{en}</p>
          <h2>{title}</h2>
        </div>
      </div>
      <p className="intro">{intro}</p>
    </div>
  );
}

export default function ChibaPage() {
  const [mode, setMode] = useState<Mode>("listen");
  const [seat, setSeat] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const still = useReducedMotion();
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const wordsRef = useRef<HTMLParagraphElement>(null);

  const current = MODES.find((m) => m.value === mode)!;

  // 主ボタンが画面から出たら、下の固定バーを出す
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => setShowBar(!e.isIntersecting)),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 言葉の帯はスクロールに合わせて動く。自分からは動かない
  useEffect(() => {
    const words = wordsRef.current;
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

  const toggleSeat = (i: number) => setSeat((s) => (s === i ? null : i));

  return (
    <div className="chiba" id="top">
      {/* React 19 は rel=stylesheet + precedence を head に移す */}
      <link rel="stylesheet" href={FONT_HREF} precedence="default" />

      {DRAFT_NOTICE && (
        <p className="draftBar" role="note">
          下書き：行事・よくある質問・映像・会員の声は見本です
        </p>
      )}

      <header className="head">
        <a className="mark" href="#top">
          DOYU<i>!</i>
          <span>Chiba</span>
        </a>
        <nav aria-label="ページ内">
          <a href="#first">初めての方へ</a>
          <a className="wide" href="#events">
            行事
          </a>
          <a className="wide" href="#official">
            公式窓口
          </a>
        </nav>
      </header>

      <main>
        <section className="band cb-hero">
          <div className="wrap">
            <HeroLoop still={still} />
          </div>
          <div className="wrap heroGrid">
            <div>
              <p className="en">For first-timers（はじめての方へ）</p>
              <h1>
                同友会って、
                <br />
                どんな会？
              </h1>
              <p className="lead">
                千葉の中小企業の経営者が集まり、自分の経営を話し、仲間の経験に学ぶ会です。
              </p>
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
                <a className="btn main" href="#first" ref={ctaRef}>
                  初めての方へ
                  <Arrow />
                </a>
              </div>
            </div>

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
          </div>
        </section>

        <div className="words" aria-hidden="true">
          <p ref={wordsRef}>
            Listen<i></i>Talk<i></i>Take home<i></i>
            <em>聞く・話す・持ち帰る</em>
            <i></i>Listen<i></i>Talk<i></i>Take home<i></i>
            <em>聞く・話す・持ち帰る</em>
          </p>
        </div>

        <section className="band" id="first">
          <div className="wrap">
            <Route on={0} />
            <SectionHead
              still={still}
              n="01"
              en="First visit"
              title="初めての方へ"
              intro="入会を決める前に、まず例会の空気を見てみるのがいちばんの近道です。"
            />
            <ol className="cb-steps">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="n">Step {i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="cb-faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <p className="note">サンプル：FAQの答えは、v4の初参加FAQと公式情報に合わせて差し替えます。</p>
          </div>
        </section>

        <section className="band" id="events">
          <div className="wrap">
            <Route on={1} />
            <SectionHead
              still={still}
              n="02"
              en="Events"
              title="見学できる行事"
              intro="気になる日があれば、公式ページで詳細を見てください。"
            />
            <ul className="events">
              {EVENTS.map((ev) => (
                <li key={ev.date}>
                  <a href={ev.href} target="_blank" rel="noreferrer">
                    <span className="d">
                      {ev.date}
                      <small>曜日</small>
                    </span>
                    <span>
                      <span className="t">
                        <span className="tag">サンプル</span>支部の例会（名称は公式どおり）
                      </span>
                      <span className="m">会場・時間は公式の表記をそのまま入れる</span>
                    </span>
                    <Arrow out />
                  </a>
                </li>
              ))}
            </ul>
            <p className="note">
              サンプル：日付・行事名・リンクは、v4にある千葉の公式行事に差し替えます。推測では書きません。
            </p>
          </div>
        </section>

        <section className="band" id="voices">
          <div className="wrap">
            <SectionHead
              still={still}
              n="03"
              en="Voices"
              title="会員の声"
              intro="実際に参加している経営者の顔と言葉を、許可をいただいたものだけ載せます。横にめくって読めます。"
            />
            <ul className="voices">
              {VOICES.map((v) => (
                <li className="vc" key={v.label}>
                  <VoicePhoto v={v} />
                  <p className="q">{v.label}</p>
                  <blockquote>{v.text}</blockquote>
                  <p className="who">{v.who ?? "名前の出し方は本人が選ぶ／業種・支部"}</p>
                </li>
              ))}
            </ul>
            <p className="note">
              枠です。掲載許可を書面かメッセージで確かめた写真と言葉だけを入れます。
            </p>
          </div>
        </section>

        <section className="band last" id="official">
          <div className="wrap">
            <Route on={2} />
            <p className="en">Official（公式窓口）</p>
            <h2>
              最後は、
              <br />
              公式ページで。
            </h2>
            <p>申込み・入会・お問い合わせは、同友会の公式窓口で受け付けています。</p>
            <div className="cta">
              <a className="btn main" href="https://www.doyu.jp/eventlists" target="_blank" rel="noreferrer">
                公式の行事一覧
                <Arrow out />
              </a>
              <a className="btn line" href="https://www.doyu.jp/org/links" target="_blank" rel="noreferrer">
                各地の同友会
                <Arrow out />
              </a>
            </div>
            <p className="note">サンプル：千葉の公式窓口と登録リンクは、v4の表記とURLをそのまま使います。</p>
          </div>
        </section>
      </main>

      <footer className="band foot">
        <div className="wrap">
          このページは、同友会を初めて知る方のための非公式な入門ページです。正式な情報は各地同友会の公式サイトをご確認ください。
          <Link href="/" style={{ marginLeft: 8, textDecoration: "underline" }}>
            同友会の全体を3分で知る
          </Link>
        </div>
      </footer>

      <nav className={`bar${showBar ? " show" : ""}`} aria-label="次の一歩">
        <a className="btn main" href="#first">
          初めての方へ
          <Arrow />
        </a>
        <a className="btn line" href="#events">
          行事
        </a>
      </nav>
    </div>
  );
}

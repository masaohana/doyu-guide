"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type MouseEvent, type PointerEvent } from "react";
import {
  AREAS,
  BRANCHES,
  KINDS,
  POSTS,
  areaOf,
  branchOf,
  fmtDate,
  kindOf,
  type Media,
  type Post,
  type PostKind,
} from "./data";
import { Arrow, useReducedMotion } from "./parts";

const sortNew = (list: Post[]) => [...list].sort((a, b) => b.date.localeCompare(a.date));

/* 大きく見る画面が開いているか（開いているあいだは背後の一覧の動画を止める） */
/* 詳細ページで自動再生してよい動画は1本だけ。いちばん大きく見えているものを選ぶ */
const strips = new Map<HTMLVideoElement, { ratio: number; sync: () => void }>();
let stripOwner: HTMLVideoElement | null = null;
function pickStrip() {
  let best: HTMLVideoElement | null = null;
  let top = 0;
  for (const [v, s] of strips) {
    if (s.ratio > top) {
      top = s.ratio;
      best = v;
    }
  }
  if (best === stripOwner) return;
  stripOwner = best;
  strips.forEach((s) => s.sync());
}

let viewerOpen = false;
const viewerSubs = new Set<() => void>();
function setViewerOpen(v: boolean) {
  viewerOpen = v;
  viewerSubs.forEach((f) => f());
}
const subscribeViewer = (f: () => void) => {
  viewerSubs.add(f);
  return () => viewerSubs.delete(f);
};

/* 写真・動画1つ。
   tile  = 一覧用。見えていて、拡大表示が開いていないときだけ音なしで動く
   strip = 詳細ページ用。画面に大きく見えている1本だけ動く
   full  = 大きく見る画面用
   どれも、タブが隠れたら止まり、動きを減らす設定と、手で止めた操作を尊重する */
export function MediaView({ m, mode }: { m: Media; mode: "tile" | "strip" | "full" }) {
  const still = useReducedMotion();
  const behind = useSyncExternalStore(subscribeViewer, () => viewerOpen, () => false) && mode !== "full";
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const ours = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || m.type !== "video") return;
    let seen = mode === "full";
    const stop = () => {
      if (v.paused) return;
      ours.current = true;
      v.pause();
    };
    const sync = () => {
      const mine = mode !== "strip" || stripOwner === v;
      if (still || behind || document.hidden || !seen || !mine || userPaused.current) stop();
      else v.play().catch(() => {});
    };
    const onPause = () => {
      if (ours.current) ours.current = false;
      else if (mode !== "tile" && !document.hidden) userPaused.current = true;
    };
    const onPlay = () => {
      userPaused.current = false;
    };
    v.addEventListener("pause", onPause);
    v.addEventListener("play", onPlay);
    document.addEventListener("visibilitychange", sync);
    let io: IntersectionObserver | undefined;
    if (mode !== "full" && "IntersectionObserver" in window) {
      const need = mode === "strip" ? 0.7 : 0.5;
      if (mode === "strip") strips.set(v, { ratio: 0, sync });
      io = new IntersectionObserver(
        ([e]) => {
          seen = e.isIntersecting && e.intersectionRatio >= need;
          if (mode === "strip") {
            strips.set(v, { ratio: seen ? e.intersectionRatio : 0, sync });
            pickStrip();
          }
          sync();
        },
        { threshold: [0, need, 1] },
      );
      io.observe(v);
    } else sync();
    return () => {
      io?.disconnect();
      if (strips.delete(v)) {
        if (stripOwner === v) stripOwner = null;
        pickStrip();
      }
      document.removeEventListener("visibilitychange", sync);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("play", onPlay);
      stop();
    };
  }, [still, behind, mode, m.type]);

  if (m.type === "video") {
    return (
      <video
        ref={ref}
        src={m.src}
        poster={m.poster}
        width={m.w}
        height={m.h}
        muted
        loop
        playsInline
        preload="none"
        controls={mode !== "tile"}
        aria-label={m.alt}
        tabIndex={mode === "tile" ? -1 : undefined}
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={m.src} width={m.w} height={m.h} alt={mode === "tile" ? "" : m.alt} loading="lazy" decoding="async" />;
}

export function PostMeta({ p }: { p: Post }) {
  return (
    <p className="pMeta">
      <span className="kind">{kindOf(p.kind).label}</span>
      <span>{branchOf(p.branch).name}</span>
      <time dateTime={p.date}>{fmtDate(p.date)}</time>
    </p>
  );
}

const hasVideo = (p: Post) => p.media.some((m) => m.type === "video");

/* 一覧のタイル。JSがなければ詳細ページへ、あれば大きく見る画面を開く */
function Tile({ p, onOpen }: { p: Post; onOpen: (from: HTMLElement) => void }) {
  const first = p.media[0];
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(e.currentTarget);
  };
  return (
    <li
      className="tile"
      data-id={p.id}
      data-area={areaOf(p.branch).id}
      data-branch={p.branch}
      data-kind={p.kind}
      data-types={[...new Set(p.media.map((m) => m.type))].join(" ")}
    >
      <a href={`/chiba/posts/${p.id}/`} onClick={click} aria-label={`${p.title}（${kindOf(p.kind).label}・${branchOf(p.branch).name}）を大きく見る`}>
        <span className="tMedia" style={{ aspectRatio: `${first.w} / ${first.h}` }}>
          <MediaView m={first} mode="tile" />
          <span className="tBadges" aria-hidden="true">
            {p.sample && <span className="tag">見本</span>}
            {hasVideo(p) && <span className="badge">▶ 動画</span>}
            {p.media.length > 1 && <span className="badge">{p.media.length}枚</span>}
          </span>
        </span>
        <span className="tCap">
          <span className="tMeta">
            {kindOf(p.kind).label}・{branchOf(p.branch).name}
          </span>
          <span className="tTitle">{p.title}</span>
        </span>
      </a>
    </li>
  );
}

type Item = { p: Post; m: Media; j: number };

/* 大きく見る画面：スワイプ・矢印キー・ボタンで送る。Escか✕で閉じる */
function Viewer({ items, at, onMove, onClose }: { items: Item[]; at: number; onMove: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const it = items[at];
  const go = (d: number) => onMove((at + d + items.length) % items.length);

  useEffect(() => {
    const dlg = ref.current;
    if (dlg && !dlg.open) dlg.showModal();
    setViewerOpen(true);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      setViewerOpen(false);
    };
  }, []);

  /* 動画の操作バー（下の帯）に触れたときはスワイプにしない。シークや音量の操作で別の投稿に飛ばないように */
  const down = (e: PointerEvent) => {
    const t = e.target as HTMLElement;
    if (t instanceof HTMLVideoElement && e.clientY > t.getBoundingClientRect().bottom - 64) return;
    startX.current = e.clientX;
  };
  const up = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label="写真と動画を大きく見る"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest("video, input, select, textarea")) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="vTop">
        <p className="vCount" aria-live="polite">
          {at + 1} / {items.length}
        </p>
        <button type="button" className="vClose" onClick={() => ref.current?.close()} aria-label="閉じる">
          ✕
        </button>
      </div>
      <div className="vStage" onPointerDown={down} onPointerUp={up} onPointerCancel={() => (startX.current = null)}>
        <MediaView key={`${it.p.id}-${it.j}`} m={it.m} mode="full" />
      </div>
      <div className="vNav">
        <button type="button" onClick={() => go(-1)} aria-label="前へ">
          ←
        </button>
        <button type="button" onClick={() => go(1)} aria-label="次へ">
          →
        </button>
      </div>
      <div className="vCap">
        <PostMeta p={it.p} />
        <p className="vTitle">
          {it.p.sample && <span className="tag">見本</span>}
          {it.p.title}
          {it.p.media.length > 1 && (
            <span className="vSub">
              （{it.j + 1}/{it.p.media.length}）
            </span>
          )}
        </p>
        <Link className="vMore" href={`/chiba/posts/${it.p.id}/`}>
          この投稿を読む
          <Arrow />
        </Link>
      </div>
    </dialog>
  );
}

export function Gallery({ posts }: { posts: Post[] }) {
  const items = useMemo(() => posts.flatMap((p) => p.media.map((m, j) => ({ p, m, j }))), [posts]);
  const [at, setAt] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = (p: Post, from: HTMLElement) => {
    opener.current = from;
    setAt(items.findIndex((x) => x.p.id === p.id));
  };
  const close = () => {
    setAt(null);
    opener.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <ul className="gallery">
        {posts.map((p) => (
          <Tile key={p.id} p={p} onOpen={(from) => open(p, from)} />
        ))}
      </ul>
      {at !== null && items[at] && <Viewer items={items} at={at} onMove={setAt} onClose={close} />}
    </>
  );
}

/* TOP用：新しい投稿から少しだけ */
export function LatestGallery({ n = 6 }: { n?: number }) {
  return <Gallery posts={sortNew(POSTS).slice(0, n)} />;
}

/* 詳細ページ用：その投稿の写真・動画を横にめくる */
export function MediaStrip({ p }: { p: Post }) {
  return (
    <div className="strip" role="group" aria-label={`写真と動画 ${p.media.length}点`}>
      {p.media.map((m, j) => (
        <figure key={j} style={{ aspectRatio: `${m.w} / ${m.h}` }}>
          <MediaView m={m} mode="strip" />
        </figure>
      ))}
    </div>
  );
}

type Opt = { value: string; label: string };
function Chips({ legend, all, opts, value, onChange }: { legend: string; all: string; opts: Opt[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="chips" role="group" aria-label={legend} data-g={legend}>
      <span className="en">{legend}</span>
      {[{ value: "", label: all }, ...opts].map((o) => (
        <button key={o.value || "all"} type="button" data-v={o.value} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* 一覧：地域・支部・種類・写真/動画で絞り込む */
export function PostsBrowser() {
  const [area, setArea] = useState("");
  const [branch, setBranch] = useState("");
  const [kind, setKind] = useState("");
  const [type, setType] = useState("");

  const branchOpts = BRANCHES.filter((b) => !area || b.area === area).map((b) => ({ value: b.id, label: b.name }));
  const list = useMemo(
    () =>
      sortNew(
        POSTS.filter(
          (p) =>
            (!area || areaOf(p.branch).id === area) &&
            (!branch || p.branch === branch) &&
            (!kind || p.kind === kind) &&
            (!type || p.media.some((m) => m.type === type)),
        ),
      ),
    [area, branch, kind, type],
  );
  const filtered = Boolean(area || branch || kind || type);
  const clear = () => {
    setArea("");
    setBranch("");
    setKind("");
    setType("");
  };

  return (
    <>
      <div className="filters">
        <Chips
          legend="地域"
          all="千葉県内すべて"
          opts={AREAS.map((a) => ({ value: a.id, label: a.name }))}
          value={area}
          onChange={(v) => {
            setArea(v);
            setBranch("");
          }}
        />
        <Chips legend="支部" all="すべての支部" opts={branchOpts} value={branch} onChange={setBranch} />
        <Chips legend="種類" all="すべて" opts={KINDS.map((k) => ({ value: k.value, label: k.label }))} value={kind} onChange={setKind} />
        <Chips
          legend="見る"
          all="写真も動画も"
          opts={[
            { value: "image", label: "写真" },
            { value: "video", label: "動画" },
          ]}
          value={type}
          onChange={setType}
        />
      </div>
      <p className="count" aria-live="polite">
        <b>{list.length}</b>件の投稿
        {filtered && (
          <button type="button" className="clear" onClick={clear}>
            絞り込みを外す
          </button>
        )}
      </p>
      {list.length > 0 ? <Gallery posts={list} /> : <p className="empty">この条件の投稿は、まだありません。</p>}
    </>
  );
}

/* 投稿フォームの見本。送信はしない（受付の仕組みが決まるまで） */
const PHONE = /0\d{1,4}[-ー−‐\s]?\d{1,4}[-ー−‐\s]?\d{3,4}/;
const MAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const MAX_BODY = 400;
const MAX_FILES = 4;

type Picked = { name: string; video: boolean; url: string; w: number; h: number };

export function ShareForm() {
  const uid = useId();
  const [kind, setKind] = useState<PostKind>("reikai");
  const [branch, setBranch] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [by, setBy] = useState("");
  const [files, setFiles] = useState<Picked[]>([]);
  const [tooMany, setTooMany] = useState(false);
  const [preview, setPreview] = useState<Post | null>(null);

  const published = `${title}\n${body}\n${by}`;
  const leak = PHONE.test(published) ? "電話番号" : MAIL.test(published) ? "メールアドレス" : "";

  const pick = (list: FileList | null) => {
    files.forEach((f) => URL.revokeObjectURL(f.url));
    const arr = Array.from(list ?? []);
    setTooMany(arr.length > MAX_FILES);
    // 選んだ写真・動画はこの画面の中だけで見せる（どこにも送らない）
    setFiles(
      arr.slice(0, MAX_FILES).map((f) => ({ name: f.name, video: f.type.startsWith("video/"), url: URL.createObjectURL(f), w: 4, h: 3 })),
    );
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (leak) return;
    setPreview({
      id: "preview",
      date: new Date().toISOString().slice(0, 10),
      branch: branch as Post["branch"],
      kind,
      title,
      body,
      by,
      media: files.map((f) => ({ type: f.video ? "video" : "image", src: f.url, w: f.w, h: f.h, alt: "" })),
      sample: true,
    });
  };

  if (preview) {
    return (
      <div className="sent" role="status">
        <p className="en">Preview（見本のため、送信していません）</p>
        <h2 className="h2s">承認されると、こう載ります。</h2>
        <div className="pv">
          {preview.media.length > 0 && <MediaStrip p={preview} />}
          <PostMeta p={preview} />
          <p className="pvTitle">{preview.title}</p>
          <p className="pFull">{preview.body}</p>
          <p className="pBy">{preview.by}</p>
        </div>
        <p className="note">実際の受付が始まったら、ここで送信されて、担当者の確認待ちになります。</p>
        <button type="button" className="btn line" onClick={() => setPreview(null)}>
          書き直す
          <Arrow />
        </button>
      </div>
    );
  }

  return (
    <form className="share" onSubmit={submit}>
      <label className="fld drop">
        <span className="lb">写真・動画（4つまで。動画は30秒まで・音は消して載せます）</span>
        <input type="file" accept="image/*,video/*" multiple onChange={(e) => pick(e.target.files)} />
        {files.length > 0 && (
          <span className="thumbs">
            {files.map((f) => (
              <span key={f.url} className="th">
                {f.video ? (
                  <video src={f.url} muted playsInline preload="metadata" aria-hidden="true" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.url} alt="" />
                )}
                <span className="thN">{f.video ? "動画" : "写真"}</span>
              </span>
            ))}
          </span>
        )}
        {tooMany && <span className="hint">5つ目からは載せられないので、最初の4つにしました。</span>}
      </label>
      {files.length > 0 && (
        <label className="check must">
          <input type="checkbox" required />
          <span>写っている全員から、このサイトに載せる許可をもらいました（必須）</span>
        </label>
      )}

      <fieldset>
        <legend>種類</legend>
        <div className="seg">
          {KINDS.map((k) => (
            <label key={k.value}>
              <input type="radio" name="kind" value={k.value} checked={kind === k.value} onChange={() => setKind(k.value)} />
              <span>{k.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="fld">
        <span className="lb">支部</span>
        <select required value={branch} onChange={(e) => setBranch(e.target.value)}>
          <option value="">選んでください</option>
          {AREAS.map((a) => (
            <optgroup key={a.id} label={a.name}>
              {BRANCHES.filter((b) => b.area === a.id).map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <label className="fld">
        <span className="lb">タイトル</span>
        <input required maxLength={40} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="例：討論のあと、机の上はこうなる" />
      </label>

      <label className="fld">
        <span className="lb">
          ひとこと <small>{body.length}/{MAX_BODY}字</small>
        </span>
        <textarea required rows={5} maxLength={MAX_BODY} value={body} onChange={(e) => setBody(e.target.value)} placeholder="例会で印象に残ったこと、持ち帰ってやってみたこと" />
      </label>

      <label className="fld">
        <span className="lb">表示名</span>
        <input required maxLength={30} value={by} onChange={(e) => setBy(e.target.value)} placeholder="例：◯◯支部・建設業" aria-describedby={`${uid}-by`} />
        <span className="hint" id={`${uid}-by`}>
          個人の名前は載せません。支部名と業種くらいがおすすめです。
        </span>
      </label>

      {leak && (
        <p className="warn" role="alert">
          {leak}のような文字が入っています。投稿には載せられないので、消してください。
        </p>
      )}

      <label className="fld">
        <span className="lb">連絡先メール（公開しません）</span>
        <input type="email" required autoComplete="email" aria-describedby={`${uid}-mail`} />
        <span className="hint" id={`${uid}-mail`}>
          確認したいことがあるときだけ、担当者から連絡します。
        </span>
      </label>

      <label className="check">
        <input type="checkbox" required />
        <span>写真・動画・文章に、ほかの人の名前・電話番号・住所など個人の情報は入っていません</span>
      </label>

      <p className="note">送っていただいた投稿は、担当者が読んで承認したものだけが載ります。</p>
      <button type="submit" className="btn main">
        内容を確かめる
        <Arrow />
      </button>
    </form>
  );
}

"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AREAS, BRANCHES, KINDS, SHARE_ENDPOINT, type Post, type PostKind } from "../data";
import { Arrow } from "../parts";
import { MediaStrip, PostMeta } from "../posts";
import { MAIL, MAX_BODY, MAX_FILES, PHONE, endpointOf, prepare, send, type Problem, type Ready } from "./send";

const ENDPOINT = endpointOf(SHARE_ENDPOINT);

type Step = { at: "edit" } | { at: "check"; post: Post } | { at: "sending" } | { at: "done"; id: string } | { at: "error"; why: string };

/* サイト内の投稿フォーム。担当者が承認したものだけがサイトに載る。
   受付の送り先が決まっていない間は、確かめる画面までで送らない */
export function ShareForm() {
  const uid = useId();
  const started = useRef(0);
  const [kind, setKind] = useState<PostKind>("reikai");
  const [branch, setBranch] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [by, setBy] = useState("");
  const [mail, setMail] = useState("");
  const [pass, setPass] = useState("");
  const [hp, setHp] = useState("");
  const [peopleOk, setPeopleOk] = useState(false);
  const [noPersonal, setNoPersonal] = useState(false);
  const [files, setFiles] = useState<Ready[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [reading, setReading] = useState(false);
  const [step, setStep] = useState<Step>({ at: "edit" });

  useEffect(() => {
    started.current = Date.now();
  }, []);

  const published = `${title}\n${body}\n${by}`;
  const leak = PHONE.test(published) ? "電話番号" : MAIL.test(published) ? "メールアドレス" : "";
  const blocked = Boolean(leak) || reading || problems.some((p) => p.stop);

  const pick = async (list: FileList | null) => {
    files.forEach((f) => URL.revokeObjectURL(f.url));
    const arr = Array.from(list ?? []);
    setFiles([]);
    setReading(true);
    const { ready, problems: found } = await prepare(arr);
    if (arr.length > MAX_FILES) found.unshift({ name: "", why: `${MAX_FILES + 1}つ目からは載せられないので、最初の${MAX_FILES}つにしました。` });
    setFiles(ready);
    setProblems(found);
    setReading(false);
  };

  const check = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (blocked) return;
    setStep({
      at: "check",
      post: {
        id: "preview",
        date: new Date().toISOString().slice(0, 10),
        branch: branch as Post["branch"],
        kind,
        title,
        body,
        by,
        media: files.map((f) => ({ type: f.video ? "video" : "image", src: f.url, w: f.w, h: f.h, alt: "" })),
      },
    });
  };

  const go = async () => {
    if (!ENDPOINT) return;
    setStep({ at: "sending" });
    const r = await send(ENDPOINT, { pass, hp, startedAt: started.current, kind, branch, title, body, by, mail, peopleOk, noPersonal }, files);
    setStep(r.ok ? { at: "done", id: r.id } : { at: "error", why: r.why });
  };

  if (step.at === "done") {
    return (
      <div className="sent" role="status">
        <p className="en">Thank you</p>
        <h2 className="h2s">受け付けました。</h2>
        <p>
          受付番号は <b>{step.id}</b> です。担当者が読んで、承認したものから載ります。確かめたいことがあるときだけ、メールでご連絡します。
        </p>
      </div>
    );
  }

  if (step.at !== "edit") {
    const post = step.at === "check" ? step.post : null;
    return (
      <div className="sent" role="status" aria-busy={step.at === "sending"}>
        {post && (
          <>
            <p className="en">Check</p>
            <h2 className="h2s">承認されると、こう載ります。</h2>
            <div className="pv">
              {post.media.length > 0 && <MediaStrip p={post} />}
              <PostMeta p={post} />
              <p className="pvTitle">{post.title}</p>
              <p className="pFull">{post.body}</p>
              <p className="pBy">{post.by}</p>
            </div>
            <p className="note">連絡先メールと合言葉は載りません。</p>
          </>
        )}
        {step.at === "sending" && <p className="note">送っています。画面を閉じずにお待ちください。</p>}
        {step.at === "error" && (
          <p className="warn" role="alert">
            {step.why}
          </p>
        )}
        {post && ENDPOINT && (
          <button type="button" className="btn main" onClick={go}>
            この内容で送る
            <Arrow />
          </button>
        )}
        {post && !ENDPOINT && <p className="note">いまは受付の準備中です。準備ができたら、ここから送れるようになります。</p>}
        {step.at !== "sending" && (
          <button type="button" className="btn line" onClick={() => setStep({ at: "edit" })}>
            書き直す
            <Arrow />
          </button>
        )}
      </div>
    );
  }

  return (
    <form className="share" onSubmit={check}>
      <label className="fld drop">
        <span className="lb">写真・動画（4つまで。動画は30秒・25MBまで、音は消して載せます）</span>
        <input type="file" accept="image/*,video/mp4,video/quicktime" multiple onChange={(e) => pick(e.target.files)} />
        {reading && <span className="hint">読み込んでいます…</span>}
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
        {problems.map((p, i) => (
          <span key={i} className="hint" role="alert">
            {p.name ? `${p.name}：` : ""}
            {p.why}
          </span>
        ))}
        <span className="hint">写真は軽くしてから送ります。撮った場所などの情報は消えます。</span>
      </label>
      {files.length > 0 && (
        <label className="check must">
          <input type="checkbox" required checked={peopleOk} onChange={(e) => setPeopleOk(e.target.checked)} />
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
        <input type="email" required autoComplete="email" maxLength={120} value={mail} onChange={(e) => setMail(e.target.value)} aria-describedby={`${uid}-mail`} />
        <span className="hint" id={`${uid}-mail`}>
          確認したいことがあるときだけ、担当者から連絡します。
        </span>
      </label>

      <label className="fld">
        <span className="lb">合言葉（会員向けにお知らせしています）</span>
        <input required maxLength={40} autoComplete="off" value={pass} onChange={(e) => setPass(e.target.value)} aria-describedby={`${uid}-pass`} />
        <span className="hint" id={`${uid}-pass`}>
          いたずらの投稿を防ぐためのものです。わからないときは、支部の担当の方に聞いてください。
        </span>
      </label>

      <label className="trap" aria-hidden="true">
        ホームページ
        <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </label>

      <label className="check">
        <input type="checkbox" required checked={noPersonal} onChange={(e) => setNoPersonal(e.target.checked)} />
        <span>写真・動画・文章に、ほかの人の名前・電話番号・住所など個人の情報は入っていません</span>
      </label>

      <p className="note">送っていただいた投稿は、担当者が読んで承認したものだけが載ります。</p>
      <button type="submit" className="btn main" disabled={blocked}>
        内容を確かめる
        <Arrow />
      </button>
    </form>
  );
}

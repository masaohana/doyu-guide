/* 投稿フォームの送信まわり（ブラウザだけで動く）
   - 写真は長い辺1600pxのJPEGに縮めて送る（位置情報などの埋め込み情報も消える）
   - 動画は30秒・25MBまで。最初の画面を静止画にして一緒に送る
   - 送り先（受付の仕組み）が決まっていないときは送らない */

export const MAX_FILES = 4;
export const MAX_BODY = 400;
export const MAX_VIDEO_SEC = 30;
export const MAX_VIDEO_BYTES = 25 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 30 * 1024 * 1024;
const LONG_SIDE = 1600;

// 個人の電話番号・メールらしい文字（投稿の公開部分には載せない）
export const PHONE = /0\d{1,4}[-ー−‐\s]?\d{1,4}[-ー−‐\s]?\d{3,4}/;
export const MAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;

// 受付の送り先。Google Apps Script のウェブアプリだけを受け付ける（それ以外の値は送らない）
export function endpointOf(raw: string | undefined): string {
  const v = (raw ?? "").trim();
  return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(v) ? v : "";
}

export type Ready = {
  name: string;
  type: string; // 送るときの種類（image/jpeg, video/mp4 など）
  video: boolean;
  w: number;
  h: number;
  blob: Blob;
  poster?: Blob; // 動画の最初の画面
  url: string; // この画面で見せるためだけのURL
};

export type Problem = { name: string; why: string; stop?: boolean }; // stop：直すまで送れない

function toJpeg(src: CanvasImageSource, w: number, h: number, long = LONG_SIDE): Promise<{ blob: Blob; w: number; h: number }> {
  const k = Math.min(1, long / Math.max(w, h));
  const cw = Math.round(w * k);
  const ch = Math.round(h * k);
  const c = document.createElement("canvas");
  c.width = cw;
  c.height = ch;
  c.getContext("2d")!.drawImage(src, 0, 0, cw, ch);
  return new Promise((ok, ng) => c.toBlob((b) => (b ? ok({ blob: b, w: cw, h: ch }) : ng(new Error("jpeg"))), "image/jpeg", 0.82));
}

async function readImage(f: File): Promise<Ready> {
  const bmp = await createImageBitmap(f, { imageOrientation: "from-image" });
  const out = await toJpeg(bmp, bmp.width, bmp.height);
  bmp.close();
  return { name: f.name, type: "image/jpeg", video: false, w: out.w, h: out.h, blob: out.blob, url: URL.createObjectURL(out.blob) };
}

function readVideo(f: File): Promise<Ready | Problem> {
  if (f.size > MAX_VIDEO_BYTES) return Promise.resolve({ name: f.name, why: "動画が大きすぎます（25MBまで）。短くしてから選んでください。" });
  if (!/^video\/(mp4|quicktime)$/.test(f.type)) return Promise.resolve({ name: f.name, why: "この形式の動画は送れません（MP4かMOVにしてください）。" });
  const url = URL.createObjectURL(f);
  return new Promise((done) => {
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    const fail = (why: string) => {
      URL.revokeObjectURL(url);
      done({ name: f.name, why });
    };
    v.onerror = () => fail("この動画は読み込めませんでした。");
    v.onloadedmetadata = () => {
      if (!(v.duration <= MAX_VIDEO_SEC + 0.5)) return fail("動画は30秒までです。短くしてから選んでください。");
      v.currentTime = Math.min(0.2, v.duration / 2);
    };
    v.onseeked = async () => {
      try {
        const p = await toJpeg(v, v.videoWidth, v.videoHeight, 1200);
        done({ name: f.name, type: f.type, video: true, w: v.videoWidth, h: v.videoHeight, blob: f, poster: p.blob, url });
      } catch {
        fail("この動画は読み込めませんでした。");
      }
    };
    v.src = url;
  });
}

export async function prepare(list: File[]): Promise<{ ready: Ready[]; problems: Problem[] }> {
  const ready: Ready[] = [];
  const problems: Problem[] = [];
  for (const f of list.slice(0, MAX_FILES)) {
    if (f.type.startsWith("video/")) {
      const r = await readVideo(f);
      if ("why" in r) problems.push(r);
      else ready.push(r);
    } else if (f.type.startsWith("image/")) {
      try {
        ready.push(await readImage(f));
      } catch {
        problems.push({ name: f.name, why: "この写真は読み込めませんでした（JPEGかPNGにしてください）。" });
      }
    } else problems.push({ name: f.name, why: "写真か動画だけ選べます。" });
  }
  const total = ready.reduce((s, r) => s + r.blob.size + (r.poster?.size ?? 0), 0);
  if (total > MAX_TOTAL_BYTES) {
    problems.push({ name: "", why: "全部で30MBをこえています。動画を短くするか、数を減らしてください。", stop: true });
  }
  return { ready, problems };
}

const b64 = async (b: Blob) => {
  const bytes = new Uint8Array(await b.arrayBuffer());
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
};

export type Entry = {
  pass: string;
  hp: string; // 人には見えない欄。機械の送信よけ
  startedAt: number;
  kind: string;
  branch: string;
  title: string;
  body: string;
  by: string;
  mail: string;
  peopleOk: boolean;
  noPersonal: boolean;
};

export type Result = { ok: true; id: string } | { ok: false; why: string };

export async function send(endpoint: string, entry: Entry, files: Ready[]): Promise<Result> {
  const payload = {
    v: 1,
    ...entry,
    files: await Promise.all(
      files.map(async (f) => ({
        type: f.type,
        w: f.w,
        h: f.h,
        data: await b64(f.blob),
        poster: f.poster ? await b64(f.poster) : undefined,
      })),
    ),
  };
  try {
    // text/plain にすると、ブラウザの事前確認なしで Apps Script に届く
    const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
    const j = (await res.json()) as { ok?: boolean; id?: string; error?: string };
    if (j.ok && j.id) return { ok: true, id: j.id };
    return { ok: false, why: j.error || "受付でエラーになりました。" };
  } catch {
    return { ok: false, why: "通信がうまくいきませんでした。電波のよい所で、もう一度お試しください。" };
  }
}

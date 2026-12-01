#!/usr/bin/env node
// 受付シートの「公開用に書き出す」で作ったフォルダを取り込み、サイトに載せる準備をする。
//   node scripts/import-approved-posts.mjs <公開用_YYYYMMDD-HHMM フォルダ>
// ・写真・動画を public/chiba/posts/ にコピー
// ・app/chiba/approved-posts.ts に投稿を足す（同じ id は上書き）
// 公開してよい項目だけを扱い、電話番号・メールらしい文字があれば止まる。
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const dir = process.argv[2];
if (!dir || !existsSync(join(dir, "approved.json"))) {
  console.error("使い方: node scripts/import-approved-posts.mjs <approved.json の入ったフォルダ>");
  process.exit(1);
}
const root = resolve(import.meta.dirname, "..");
const dataTs = readFileSync(join(root, "app/chiba/data.ts"), "utf8");
const block = (name) => dataTs.slice(dataTs.indexOf(`export const ${name} = [`), dataTs.indexOf("] as const", dataTs.indexOf(`export const ${name} = [`)));
const branches = new Set([...block("BRANCHES").matchAll(/id: "([^"]+)"/g)].map((m) => m[1]));
const kinds = new Set([...block("KINDS").matchAll(/value: "([^"]+)"/g)].map((m) => m[1]));
const PHONE = /0\d{1,4}[-ー−‐\s]?\d{1,4}[-ー−‐\s]?\d{3,4}/;
const MAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const SAFE_FILE = /^[\w-]+\.(jpg|png|mp4|mov)$/;

const { posts } = JSON.parse(readFileSync(join(dir, "approved.json"), "utf8"));
const outMedia = join(root, "public/chiba/posts");
mkdirSync(outMedia, { recursive: true });

const fail = (id, why) => {
  console.error(`止めました（${id}）：${why}`);
  process.exit(1);
};
const str = (v, max) => (typeof v === "string" && v.trim() && v.length <= max ? v.trim() : null);

const fresh = posts.map((p) => {
  const id = typeof p.id === "string" && /^u\d{6,}$/.test(p.id) ? p.id : fail(p.id, "id の形がちがいます");
  const title = str(p.title, 40) ?? fail(id, "タイトル");
  const body = str(p.body, 400) ?? fail(id, "ひとこと");
  const by = str(p.by, 30) ?? fail(id, "表示名");
  if (PHONE.test(`${title}\n${body}\n${by}`) || MAIL.test(`${title}\n${body}\n${by}`)) fail(id, "電話番号かメールらしい文字があります");
  if (!kinds.has(p.kind)) fail(id, `種類「${p.kind}」がありません`);
  if (!branches.has(p.branch)) fail(id, `支部「${p.branch}」が data.ts の BRANCHES にありません`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) fail(id, "日付");
  const media = (p.media ?? []).map((m, i) => {
    const take = (f) => {
      if (!SAFE_FILE.test(f) || !existsSync(join(dir, f))) fail(id, `ファイル ${f} が見つかりません`);
      copyFileSync(join(dir, f), join(outMedia, basename(f)));
      const mb = statSync(join(dir, f)).size / 1024 / 1024;
      if (mb > 8) console.warn(`注意（${id}）：${f} は ${mb.toFixed(1)}MB。サイトが重くなるので短く・軽くしてから入れ直すのがおすすめです`);
      if (f.endsWith(".mov")) console.warn(`注意（${id}）：${f} はMOV形式。Chromeで再生できないことがあるのでMP4に変えるのがおすすめです`);
      return `/chiba/posts/${basename(f)}`;
    };
    const w = Number(m.w) > 0 ? Math.round(m.w) : 4;
    const h = Number(m.h) > 0 ? Math.round(m.h) : 3;
    const alt = `${title}（${i + 1}）`;
    return m.type === "video"
      ? { type: "video", src: take(m.file), ...(m.poster ? { poster: take(m.poster) } : {}), w, h, alt }
      : { type: "image", src: take(m.file), w, h, alt };
  });
  return { id, date: p.date, branch: p.branch, kind: p.kind, title, body, by, media };
});

const file = join(root, "app/chiba/approved-posts.ts");
const cur = readFileSync(file, "utf8");
const json = cur.slice(cur.indexOf("= [") + 2, cur.lastIndexOf("]") + 1);
const before = JSON.parse(json.trim() === "[]" ? "[]" : json);
const byId = new Map(before.map((p) => [p.id, p]));
fresh.forEach((p) => byId.set(p.id, p));
const all = [...byId.values()].sort((a, b) => b.date.localeCompare(a.date));

writeFileSync(
  file,
  `// このファイルは scripts/import-approved-posts.mjs が書き出します。手で直さないでください。
// 中身は、担当者2人が「公開OK」にした投稿だけ（個人の名前・電話・メール・連絡先は入らない）。
import type { Post } from "./data";

export const APPROVED_POSTS: Post[] = ${JSON.stringify(all, null, 2)};
`,
);
console.log(`${fresh.length}件を取り込みました（合計 ${all.length}件）。npm test で確かめてから下書きに入れてください。`);

import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("keeps coral accents vivid while using readable text colors", async () => {
  const css = await readFile(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );

  assert.match(css, /--coral: #ff6a5b;/);
  assert.match(css, /--coral-text: #c94237;/);
  assert.match(css, /--on-coral: #15243a;/);
  assert.match(css, /\.logo span \{[\s\S]*?color: var\(--coral-text\);/);
  assert.match(css, /\.learning-quote \{[\s\S]*?color: var\(--on-coral\);/);
  assert.match(css, /\.management-triad article:nth-of-type\(2\) \{[\s\S]*?color: var\(--on-coral\);/);
});

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the Doyukai introduction page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="ja">/);
  assert.match(html, /DOYU!｜3分でわかる中小企業家同友会/);
  assert.match(html, /rel="shortcut icon" href="https:\/\/doyu\.ohanahome\.jp\/favicon\.png\?v=8d3ca59f"/);
  assert.match(html, /rel="icon" href="https:\/\/doyu\.ohanahome\.jp\/favicon\.png\?v=8d3ca59f"/);
  assert.match(html, /経営者が、/);
  assert.match(html, /ひとりで悩まない/);
  assert.match(html, /hero-title-line hero-title-emphasis/);
  assert.match(html, /title-line">教わる会、/);
  assert.match(html, /title-line">ではなく。/);
  assert.match(html, /title-line title-accent">学び合う会。/);
  assert.match(html, /よい会社を/);
  assert.match(html, /よい経営者に/);
  assert.match(html, /よい経営環境を/);
  assert.match(html, /自主/);
  assert.match(html, /民主/);
  assert.match(html, /連帯/);
  assert.match(html, /title-line">力を合わせて。/);
  assert.match(html, /会員一人ひとりが、/);
  assert.match(html, /class="phrase">先生であり、/);
  assert.match(html, /class="phrase">生徒である。/);
  assert.match(
    html,
    /href="\/guide" class="header-button"[^>]*>深掘りガイド/,
  );
  assert.match(
    html,
    /class="deep-dive-heading-line">「何をする会？」から、<\/span>/,
  );
  assert.match(
    html,
    /class="deep-dive-heading-line deep-dive-heading-accent">「なぜ、そうする？」へ。<\/span>/,
  );
  assert.match(html, /同友会の考え方を、6つのテーマで掘り下げます。/);

  const deepDiveHeading = html.match(
    /<h2 class="deep-dive-heading">([\s\S]*?)<\/h2>/,
  );
  assert.ok(deepDiveHeading);
  assert.doesNotMatch(deepDiveHeading[1], /<br\s*\/?>/);

  assert.match(html, /中同協公式サイト/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Your site is taking shape/);
  await access(new URL("../public/favicon.png", import.meta.url));
});

test("keeps official external links safe and explicit", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /https:\/\/www\.doyu\.jp\/org\/links/);
  assert.match(html, /https:\/\/www\.doyu\.jp\/eventlists/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noreferrer"/);
  assert.match(html, /非公式な入門ページ/);
});

test("connects first-time Chiba visitors to stories, events, and membership", async () => {
  const home = await (await render()).text();
  assert.match(home, /href="\/chiba\/?">千葉で参加する/);

  // 千葉版は複数ページ：人と取り組み（/chiba/people/）と公式窓口（/chiba/official/）に分けて載せる
  const top = await (await render("/chiba")).text();
  assert.match(top, /href="\/chiba\/people\/"/);
  assert.match(top, /chiba-activity-grid/);
  const pages = await Promise.all(["/chiba/people", "/chiba/official"].map(async (p) => {
    const r = await render(p);
    assert.equal(r.status, 200, p);
    return r.text();
  }));
  const html = pages.join("\n");
  assert.ok(pages[0].includes('id="people"'));
  for (const section of ["updates", "activity-photos"]) {
    assert.ok(pages[0].includes(`href="#${section}"`), section);
    assert.ok(pages[0].includes(`id="${section}"`), section);
  }
  for (const url of [
    "https://www.doyu.jp/topics/topics-44799",
    "https://www.doyu.jp/topics/20220509-131134",
    "https://chiba.doyu.jp/reikai",
    "https://chiba.e-doyu.jp/s.event/",
    "https://chiba.doyu.jp/nyukai",
    "https://chiba.doyu.jp/guestionform",
    "https://chiba.doyu.jp/category/visits",
  ]) {
    assert.ok(html.includes(`href="${url}"`), url);
  }
  assert.match(html, /非公式ガイド/);
});

test("links to Chiba member stories and e.doyu without embedding social feeds", async () => {
  // 発信先と活動写真は「人と取り組み」、e.doyuのログインは公式窓口のページに載せる
  const people = await (await render("/chiba/people")).text();
  const html = people + (await (await render("/chiba/official")).text());
  for (const url of [
    "https://www.facebook.com/chibadoyu/",
    "https://note.com/doyu_fhunabashi",
    "https://chiba.doyu.jp/category/news",
    "https://chibadoyu.com/voice-index.php",
    "https://www.youtube.com/watch?v=IHaj84kPAvQ",
    "https://chiba.e-doyu.jp/login.html",
  ]) {
    assert.ok(html.includes(`href="${url}"`), url);
  }
  assert.doesNotMatch(html, /<(?:iframe|form)\b/i);
  assert.equal(new Set([...people.matchAll(/<img[^>]*\bsrc="(\/chiba-photos\/[^"]+)"/g)].map((match) => match[1])).size, 8);
});

test("shows Chiba learning options, guest questions and four membership steps", async () => {
  // 複数ページ版では「初めての方へ」（/chiba/first/）にまとめて載せる
  const html = await (await render("/chiba/first")).text();
  assert.match(html, /id="learning"/);
  assert.match(html, /href="https:\/\/chiba\.doyu\.jp\/managementguidelines"/);
  assert.match(html, /href="https:\/\/chiba\.doyu\.jp\/kyouiku"/);
  assert.match(html, /id="first-questions"/);
  const questions = html.match(/<div[^>]*id="first-questions"[\s\S]*?<div[^>]*id="join"/)?.[0] ?? "";
  assert.equal([...questions.matchAll(/<details\b/g)].length, 4);
  assert.match(questions, /href="https:\/\/chiba\.e-doyu\.jp\/s\.event\/"/);
  const steps = html.match(/<ol[^>]*aria-label="入会までの流れ"[\s\S]*?<\/ol>/)?.[0] ?? "";
  assert.equal([...steps.matchAll(/<li\b/g)].length, 4);
  for (const value of [
    "tel:0432221031", "https://chiba.doyu.jp/guestionform", "https://chiba.e-doyu.jp/s.event/",
    "入会申込書", "口座振替依頼書", "15,000円", "6,000円", "18,000円を前納",
    "理事会での承認後", "事務局から郵送",
  ]) assert.ok(steps.includes(value), value);
});

test("renders the detailed guide with progressive learning sections", async () => {
  const response = await render("/guide");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /深掘りガイド｜DOYU!/);
  assert.match(html, /理念の3層/);
  assert.match(html, /同友会運動とは/);
  assert.match(html, /例会の学び/);
  assert.match(html, /人を生かす経営/);
  assert.match(html, /組織づくり/);
  assert.match(html, /理念の歩み/);
  assert.match(html, /class="guide-page" id="top"/);
  assert.match(html, /href="#organization">組織<\/a>/);
  assert.match(
    html,
    /class="guide-section organization-guide section-shell" id="organization"/,
  );
  assert.match(html, /<span>05<\/span> 組織づくり/);
  assert.match(html, /<span>06<\/span> 理念の歩み/);
  assert.match(html, /<span>07<\/span> 冊子から探す/);
  assert.match(html, /その考え方を、6つのテーマから掘り下げます。/);
  assert.match(html, /冊子から、さらに詳しく/);
  assert.match(html, /同友会理念を読み解く/);
  assert.match(html, /例会での学び方を深める/);
  assert.match(html, /資料編から原点を確かめる/);
  assert.match(html, /冊子 4–9頁/);
  assert.match(html, /冊子 41–74頁/);
  assert.match(html, /<details class="booklet-item" open="">/);
  assert.match(html, /正式な表現や資料の全文は、冊子の該当頁/);
  assert.match(
    html,
    /class="guide-heading-line">理念は、<\/span>/,
  );
  assert.match(
    html,
    /class="guide-heading-line guide-heading-accent">3つの問いで<\/span>/,
  );
  assert.match(
    html,
    /class="guide-heading-line">できている。<\/span>/,
  );
  assert.match(
    html,
    /class="guide-heading-line">わかった、<\/span>/,
  );
  assert.match(
    html,
    /class="guide-heading-line">で終わらせない。<\/span>/,
  );

  const guideHeadings = [
    ...html.matchAll(
      /<h2 class="guide-heading(?: guide-heading--wide)?">([\s\S]*?)<\/h2>/g,
    ),
  ];
  assert.equal(guideHeadings.length, 8);
  for (const [, heading] of guideHeadings) {
    assert.doesNotMatch(heading, /<br\s*\/?>/);
  }

  const triad = html.match(
    /<div class="management-triad">([\s\S]*?)<\/div><div class="management-flow">/,
  );
  assert.ok(triad);
  assert.ok(
    triad[1].indexOf('class="triad-center"') <
      triad[1].indexOf("<article>"),
  );

  assert.match(html, /1957/);
  assert.match(html, /1990/);
});

test("includes a site-specific social preview image", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /property="og:image"/);
  assert.match(
    html,
    /https:\/\/doyu\.ohanahome\.jp\/og\.png/,
  );
  assert.match(html, /summary_large_image/);
});

test("renders the Chiba top page", async () => {
  const response = await render("/chiba");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /DOYU! 千葉｜同友会って、どんな会？/);
  assert.match(html, /何の会/);
  assert.match(html, /集まる人/);
  assert.match(html, /最初の一歩/);
  assert.match(html, /href="\/chiba\/first\/"/);
  assert.match(html, /<video[^>]*muted/);
  assert.match(html, /sample-hero\.jpg/);
  assert.match(html, /下書き：/);
  assert.match(html, /href="\/chiba\/posts\/p10\/"/);
  assert.match(html, /href="\/chiba\/share\/"/);
});

for (const [path, title, must] of [
  ["/chiba/first", "初めての方へ｜DOYU! 千葉", /例会の流れ/],
  ["/chiba/events", "見学できる行事｜DOYU! 千葉", /https:\/\/chiba\.e-doyu\.jp\/s\.event\//],
  ["/chiba/posts", "みんなの投稿｜DOYU! 千葉", /class="gallery"[\s\S]*<video[^>]*preload="none"/],
  ["/chiba/posts/p09", "採用の失敗談から始まった、11月の例会｜みんなの投稿｜DOYU! 千葉", /見本支部Aの、ほかの投稿/],
  ["/chiba/share", "投稿する｜DOYU! 千葉", /このサイトに載せる許可|個人の情報は入っていません/],
  ["/chiba/faq", "よくある質問｜DOYU! 千葉", /会員でなくても参加できますか/],
  ["/chiba/official", "公式窓口｜DOYU! 千葉", /https:\/\/www\.doyu\.jp\/org\/links/],
]) {
  test(`renders the Chiba page ${path}`, async () => {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes(title), `title ${title}`);
    assert.match(html, must);
    // どのページにもメニューと全ページへのリンクがある
    for (const href of ["/chiba/", "/chiba/first/", "/chiba/posts/", "/chiba/events/", "/chiba/faq/", "/chiba/official/"]) {
      assert.ok(html.includes(`href="${href}"`), `link ${href} on ${path}`);
    }
  });
}

test("Chiba hero loop sample files exist and stay light", async () => {
  const { stat } = await import("node:fs/promises");
  for (const f of ["sample-hero.webm", "sample-hero.mp4", "sample-hero.jpg"]) {
    const s = await stat(new URL(`../public/chiba/${f}`, import.meta.url));
    assert.ok(s.size < 1_500_000, `${f} is ${s.size} bytes`);
  }
});

test("Chiba accessibility fixes from the independent review", async () => {
  const html = await (await render("/chiba/first")).text();
  // ① 隠れている固定バーはTab移動と読み上げから外れている
  assert.match(html, /<nav class="bar" aria-label="次の一歩" inert="" aria-hidden="true">/);
  // ③ 席の押せる範囲は半径28（390px幅で直径約49px）、見取り図は操作できるグループ
  assert.match(html, /<svg viewBox="0 0 400 344" role="group"/);
  assert.match(html, /<circle r="28" fill="transparent"/);
  assert.ok(!/role="img" aria-labelledby="sceneT"/.test(html));
  // ② 最初の描画では映像を自動再生しない（動きを減らす設定の判定が済むまで静止）
  const top = await (await render("/chiba")).text();
  assert.ok(!/<video[^>]*autoplay/i.test(top), "no autoplay attribute in the first render");
});

test("Chiba events are real, open to non-members and carry no personal contacts", async () => {
  const html = await (await render("/chiba/events")).text();
  for (const t of ["銚子エリア 同友会を知る会", "新会員オリエンテーション", "東総支部例会「望年会とゴルフ」", "同友会大学（スポット参加）"]) {
    assert.ok(html.includes(t), `${t} is listed`);
  }
  assert.ok(!/class="tag">サンプル/.test(html), "no sample tag on events");
  // 個人の電話・メール・報告者名は載せない（事務局の代表番号も載せず、申込みは公式の行事案内へ）
  assert.ok(!/(?<![\w-])0\d{1,3}-\d{2,4}-\d{4}(?![\w-])/.test(html), "no phone numbers");
  assert.ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(html), "no email addresses");
  for (const name of ["和泉", "根本", "棟", "石塚", "眞山"]) assert.ok(!html.includes(name), `no personal name ${name}`);
  const official = await (await render("/chiba/official")).text();
  assert.match(official, /href="https:\/\/chiba\.e-doyu\.jp\/s\.event\/"/);
  assert.match(official, /href="https:\/\/chiba\.doyu\.jp\/"/);
});

test("Chiba video playback follows the second independent review", async () => {
  // 詳細ページの動画は操作バーつき、自動再生の属性なし（見えている1本だけをスクリプトで動かす）
  const html = await (await render("/chiba/posts/p10")).text();
  const vids = html.match(/<video[^>]*>/g) ?? [];
  assert.ok(vids.length > 0, "p10 has a video");
  for (const v of vids) {
    assert.ok(!/autoplay/i.test(v), "no autoplay attribute");
    assert.match(v, /controls=""/);
    assert.match(v, /preload="none"/);
  }
  const src = await readFile(new URL("../app/chiba/posts.tsx", import.meta.url), "utf8");
  // ① 詳細の横めくりは strip（見えている1本だけ）、拡大中は背後を止め、タブが隠れたら止める
  assert.match(src, /mode="strip"/);
  assert.match(src, /e\.isIntersecting && e\.intersectionRatio >= need/);
  assert.match(src, /const mine = mode !== "strip" \|\| stripOwner === v/);
  assert.match(src, /setViewerOpen\(true\)/);
  assert.match(src, /visibilitychange/);
  assert.match(src, /userPaused/);
  // ② 動画の上の矢印キーと、操作バーでの指の動きは、投稿の送りにしない
  assert.match(src, /closest\("video, input, select, textarea"\)/);
  assert.match(src, /getBoundingClientRect\(\)\.bottom - 64/);
  // ③ 閉じたら、開いたタイルそのものへ戻る（スクロール位置は動かさない）
  assert.match(src, /onOpen\(e\.currentTarget\)/);
  assert.match(src, /focus\(\{ preventScroll: true \}\)/);
});

test("Chiba post media stay light and every sample post has media", async () => {
  const { stat, readdir } = await import("node:fs/promises");
  const dir = new URL("../public/chiba/media/", import.meta.url);
  const files = await readdir(dir);
  let total = 0;
  for (const f of files) {
    const s = await stat(new URL(f, dir));
    total += s.size;
    assert.ok(s.size < 300_000, `${f} is ${s.size} bytes`);
  }
  assert.ok(total < 1_500_000, `all post media ${total} bytes`);
  const data = await readFile(new URL("../app/chiba/data.ts", import.meta.url), "utf8");
  const posts = data.split("export const POSTS")[1];
  assert.equal((posts.match(/id: "p\d+"/g) ?? []).length, (posts.match(/media: \[/g) ?? []).length);
});

test("Chiba share form sends only to an Apps Script endpoint and keeps secrets out of the repo", async () => {
  const { readFile } = await import("node:fs/promises");
  const html = await (await render("/chiba/share")).text();
  assert.match(html, /合言葉/);
  assert.match(html, /class="trap" aria-hidden="true"/);
  assert.match(html, /受付の準備中です/);
  assert.doesNotMatch(html, /action="http/);
  const send = await readFile(new URL("../app/chiba/share/send.ts", import.meta.url), "utf8");
  assert.ok(send.includes(String.raw`/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/`));
  assert.match(send, /"image\/jpeg", 0\.82/);
  const gs = await readFile(new URL("../receiver/share-receiver.gs", import.meta.url), "utf8");
  assert.match(gs, /getScriptProperties\(\)/);
  assert.doesNotMatch(gs, /PASSCODE\s*=\s*['"]/);
  assert.match(gs, /a === b/);
  const approved = await readFile(new URL("../app/chiba/approved-posts.ts", import.meta.url), "utf8");
  assert.doesNotMatch(approved, /@[\w-]+\.|(?<![\w-])0\d{1,3}-\d{2,4}-\d{4}(?![\w-])/);
});

test("Chiba publish mode drops the made-up posts and old one-page links still land", async () => {
  // 下書きの注意帯を外すと、架空の見本投稿と見本映像は出ない
  const data = await readFile(new URL("../app/chiba/data.ts", import.meta.url), "utf8");
  assert.match(data, /export const SHOW_SAMPLES = DRAFT_NOTICE;/);
  assert.match(data, /POSTS: Post\[\] = SHOW_SAMPLES \? \[\.\.\.APPROVED_POSTS, \.\.\.SAMPLE_POSTS\] : APPROVED_POSTS;/);
  const detail = await readFile(new URL("../app/chiba/posts/[id]/page.tsx", import.meta.url), "utf8");
  assert.match(detail, /POSTS\.length \? POSTS\.map/);
  // 以前の1ページ版の見出しリンクと記事リンクを、新しいページへつなぐ
  const legacy = await readFile(new URL("../app/chiba/legacy-hash.tsx", import.meta.url), "utf8");
  for (const id of ["people", "updates", "learning", "visit", "first-questions", "join"]) {
    assert.match(legacy, new RegExp(`"?${id}"?: "/chiba/`), id);
  }
  assert.match(legacy, /\/chiba\/people\/#\$\{id\}/);
  const top = await (await render("/chiba")).text();
  for (const target of ["/chiba/people/", "/chiba/first/"]) assert.ok(top.includes(target), target);
});

test("Chiba photos without one-by-one consent are marked in the draft and left out when published", async () => {
  // 事務局の返事（2026-12-04）：写真は撮影した方・写っている方に一人ずつ了承を得てから
  const photos = await readFile(new URL("../app/chiba/story-photos.ts", import.meta.url), "utf8");
  assert.match(photos, /shownStoryPhotos = approvedStoryPhotos\.filter\(\(photo\) => SHOW_SAMPLES \|\| consentConfirmed\(photo\)\)/);
  assert.match(photos, /shownActivityPhotos = approvedActivityPhotos\.filter\(\(photo\) => SHOW_SAMPLES \|\| consentConfirmed\(photo\)\)/);
  const pending = [...photos.matchAll(/src: "(\/chiba-photos\/[^"]+)"/g)].length - [...photos.matchAll(/consentConfirmedOn: "/g)].length;
  const people = await (await render("/chiba/people")).text();
  assert.equal([...people.matchAll(/<span class="tag">掲載の了承：未確認（下書きのみ）<\/span>/g)].length, pending);
  assert.doesNotMatch(people, /掲載の許可と出典を確かめたもの/);
});

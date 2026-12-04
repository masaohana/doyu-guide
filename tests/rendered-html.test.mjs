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

  const response = await render("/chiba");
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const section of ["people", "updates", "activity-photos", "visit", "join"]) {
    assert.ok(html.includes(`href="#${section}"`));
    assert.ok(html.includes(`id="${section}"`));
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
  const html = await (await render("/chiba")).text();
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
  assert.equal(new Set([...html.matchAll(/<img[^>]*\bsrc="(\/chiba-photos\/[^"]+)"/g)].map((match) => match[1])).size, 8);
});

test("shows Chiba learning options, guest questions and four membership steps", async () => {
  const html = await (await render("/chiba")).text();
  assert.match(html, /id="learning"/);
  assert.match(html, /href="https:\/\/chiba\.doyu\.jp\/managementguidelines"/);
  assert.match(html, /href="https:\/\/chiba\.doyu\.jp\/kyouiku"/);
  assert.match(html, /href="#first-questions"/);
  const questions = html.match(/<section[^>]*id="first-questions"[\s\S]*?<\/section>/)?.[0] ?? "";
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

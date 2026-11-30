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
});

for (const [path, title, must] of [
  ["/chiba/first", "初めての方へ｜DOYU! 千葉", /例会の流れ/],
  ["/chiba/events", "見学できる行事｜DOYU! 千葉", /https:\/\/www\.doyu\.jp\/eventlists/],
  ["/chiba/voices", "会員の声｜DOYU! 千葉", /写真待ち/],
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
    for (const href of ["/chiba/", "/chiba/first/", "/chiba/events/", "/chiba/voices/", "/chiba/faq/", "/chiba/official/"]) {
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

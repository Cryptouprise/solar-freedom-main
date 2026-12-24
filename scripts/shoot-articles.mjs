/**
 * Screenshot articles so they can be looked at rather than inferred.
 *
 * The owner's complaint, twice: "you could just see they were all crammed together,
 * paragraphs on top of each other." A word count and a heading count cannot see that.
 * Only the rendered page can. This captures the dev server at desktop width, full
 * page, so spacing, rhythm and CTA placement are visible.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE || "http://localhost:3000";
const OUT = "/home/ubuntu/shots";

const SLUGS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "you-did-nothing-wrong",
      "solar-contract-regret-what-to-do",
      "momentum-solar-complaints",
      "what-happens-if-i-stop-paying-solar-loan",
      "titan-solar-power-complaints",
      "las-vegas-solar-contract-trouble",
    ];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

for (const slug of SLUGS) {
  const url = `${BASE}/blog/${slug}`;
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(1200);
    // trigger lazy images and reveal-on-scroll animations down the whole page
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 160));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(900);

    const full = `${OUT}/${slug}--full.png`;
    await page.screenshot({ path: full, fullPage: true });

    // first screen only, which is what a text-message recipient sees
    await page.screenshot({ path: `${OUT}/${slug}--fold.png` });

    const metrics = await page.evaluate(() => {
      // The real container. There is no <article> and no [data-article-body] on
      // this page: the body copy lives in .article-content, and the whole page
      // is a <div>. The first version of this script matched nothing and
      // reported words:0 for every article, which reads like "the pages are
      // empty" when it actually meant "the selector was wrong". Same failure
      // mode as the [a-z-]+ regex that hid every h2: a scanner that reports on
      // a document by reading a slice of it.
      const body = document.querySelector('.article-content');
      const text = body ? body.innerText : "";
      const paras = body ? body.querySelectorAll("p") : [];
      const gaps = [];
      for (let i = 1; i < paras.length; i += 1) {
        const a = paras[i - 1].getBoundingClientRect();
        const b = paras[i].getBoundingClientRect();
        const gap = Math.round(b.top - a.bottom);
        if (gap >= 0 && gap < 200) gaps.push(gap);
      }
      gaps.sort((x, y) => x - y);
      return {
        words: text.split(/\s+/).filter(Boolean).length,
        paragraphs: paras.length,
        h2: body ? body.querySelectorAll("h2").length : 0,
        images: body ? body.querySelectorAll("img").length : 0,
        videos: body ? body.querySelectorAll("video, iframe").length : 0,
        ctaBlocks: document.querySelectorAll('[data-article-mid-cta], [data-article-end-cta]').length,
        audioPlayers: document.querySelectorAll('[data-article-audio]').length,
        medianGap: gaps.length ? gaps[Math.floor(gaps.length / 2)] : null,
        pageHeight: document.body.scrollHeight,
      };
    });
    console.log(`${slug}\n  ${JSON.stringify(metrics)}`);
  } catch (err) {
    console.log(`${slug}\n  FAILED: ${err.message}`);
  }
}

await browser.close();
console.log(`\nshots in ${OUT}`);

/**
 * Capture the MIDDLE of an article at readable scale.
 *
 * Why: a full-page screenshot of a 9,000px article gets scaled down so far that
 * paragraph spacing is invisible, which is the exact thing being checked. This
 * scrolls to a fraction of the article and captures a single viewport, so the
 * gap between paragraphs, the callout blocks, and the inline CTA are all at 1:1.
 *
 * Usage: node scripts/shoot-midarticle.mjs <slug> <fraction> [label]
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE || "http://localhost:3000";
const OUT = "/home/ubuntu/shots";
const [slug, fracArg, label] = process.argv.slice(2);
const frac = Number(fracArg ?? "0.5");
const tag = label ? `-${label}` : "";

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${BASE}/blog/${slug}`, { waitUntil: "networkidle", timeout: 45000 });
await page.waitForTimeout(1000);

// Scroll the whole page once so lazy images and scroll-reveal animations fire.
await page.evaluate(async () => {
  const step = window.innerHeight * 0.8;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 140));
  }
});

// Then park at the requested fraction of the article body.
await page.evaluate((f) => {
  const body = document.querySelector(".article-content");
  const top = body ? body.getBoundingClientRect().top + window.scrollY : 0;
  const h = body ? body.getBoundingClientRect().height : document.body.scrollHeight;
  window.scrollTo(0, Math.round(top + h * f - 120));
}, frac);

await page.waitForTimeout(700);
const out = `${OUT}/${slug}--mid${tag}.png`;
await page.screenshot({ path: out });
console.log(out);

await browser.close();

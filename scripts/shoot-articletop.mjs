/**
 * Capture the very top of the article body, where the audio player sits.
 * Positions the viewport so the first body element is just under the fixed nav.
 *
 * Usage: node scripts/shoot-articletop.mjs <slug> [label]
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE || "http://localhost:3000";
const OUT = "/home/ubuntu/shots";
const [slug, label] = process.argv.slice(2);
const tag = label ? `-${label}` : "";

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${BASE}/blog/${slug}`, { waitUntil: "networkidle", timeout: 45000 });
await page.waitForTimeout(1000);

await page.evaluate(async () => {
  const step = window.innerHeight * 0.8;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
});

// Park so the excerpt paragraph is just below the nav.
await page.evaluate(() => {
  const el = document.querySelector(".article-content");
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo(0, Math.max(0, Math.round(y - 210)));
});

await page.waitForTimeout(600);
const out = `${OUT}/${slug}--top${tag}.png`;
await page.screenshot({ path: out });
console.log(out);

await browser.close();

#!/usr/bin/env node
/**
 * Does the live site actually emit a GA4 page_view?
 *
 * Opens a real page in Chromium and records every network request to Google
 * Analytics, plus the dataLayer contents. This is the only way to settle it:
 * reading the source cannot distinguish "the tag fires" from "the tag is
 * configured not to fire".
 */
import { chromium } from 'playwright';

const URL = process.argv[2] || "https://breakyoursolarcontract.com/blog/blue-raven-solar-complaints";
const browser = await chromium.launch();
const ctx = await browser.newContext({ userAgent: "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36" });
const page = await ctx.newPage();

const gaHits = [];
page.on("request", req => {
  const u = req.url();
  if (u.includes("google-analytics.com") || u.includes("analytics.google.com") || u.includes("/g/collect")) {
    gaHits.push({ method: req.method(), url: u.slice(0, 300), post: (req.postData() || "").slice(0, 400) });
  }
});

console.log(`Opening ${URL}\n`);
await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(5000); // let GA flush

console.log(`=== network hits to Google Analytics: ${gaHits.length} ===`);
for (const h of gaHits) {
  console.log(`\n  ${h.method} ${h.url}`);
  if (h.post) {
    const params = h.post.split("&").slice(0, 25);
    for (const p of params) console.log(`      ${p}`);
  }
}

const state = await page.evaluate(() => ({
  gtagType: typeof window.gtag,
  dataLayerLen: (window.dataLayer || []).length,
  dataLayer: (window.dataLayer || []).slice(0, 12).map(x => {
    try { return JSON.stringify(x).slice(0, 220); } catch { return String(x).slice(0, 220); }
  }),
}));
console.log(`\n=== window.gtag: ${state.gtagType}, dataLayer entries: ${state.dataLayerLen} ===`);
for (const e of state.dataLayer) console.log(`  ${e}`);

await browser.close();

console.log("\n=== VERDICT ===");
if (gaHits.length === 0) {
  console.log("  NO request reached Google Analytics. Pageviews are NOT being recorded.");
} else {
  const hasPageView = gaHits.some(h => (h.post || "").includes("en=page_view"));
  console.log(`  ${gaHits.length} request(s) reached Google Analytics.`);
  console.log(`  an explicit page_view event was ${hasPageView ? "PRESENT" : "NOT FOUND"} in the payloads.`);
}

#!/usr/bin/env node
/**
 * Does the live site actually emit a GA4 page_view?
 *
 * Opens a real page in Chromium and records every network request to Google
 * Analytics, plus the dataLayer contents. This is the only way to settle it:
 * reading the source cannot distinguish "the tag fires" from "the tag is
 * configured not to fire".
 *
 * Two false negatives were produced by earlier versions of this file, both from
 * truncating the payload before checking it. Keep the FULL url and the FULL post
 * body for the verdict; the slices are display only.
 *   - `tid` (the measurement ID) arrives in the request URL query string.
 *   - `en` (the event name) arrives in the URL for small payloads and in the POST
 *     body for large or batched ones. Search BOTH.
 *
 * Usage: node scripts/probe-ga4-fire.mjs [url]
 */
import { chromium } from 'playwright';

const URL_ARG = process.argv[2] || "https://breakyoursolarcontract.com/blog/blue-raven-solar-complaints";
const browser = await chromium.launch();
const ctx = await browser.newContext({ userAgent: "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36" });
const page = await ctx.newPage();

const gaHits = [];
page.on("request", req => {
  const u = req.url();
  if (u.includes("google-analytics.com") || u.includes("analytics.google.com") || u.includes("/g/collect")) {
    gaHits.push({ method: req.method(), fullUrl: u, fullPost: req.postData() || "" });
  }
});

console.log(`Opening ${URL_ARG}\n`);
await page.goto(URL_ARG, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(5000); // let GA flush

console.log(`=== network hits to Google Analytics: ${gaHits.length} ===`);
for (const h of gaHits) {
  console.log(`\n  ${h.method} ${h.fullUrl.slice(0, 300)}`);
  if (h.fullPost) {
    for (const p of h.fullPost.split("&").slice(0, 25)) console.log(`      ${p}`);
  } else {
    console.log(`      (no POST body — params are in the URL)`);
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
  // `en` may be a URL param or a POST body param; check both, untruncated.
  const hasPageView = gaHits.some(h =>
    /[?&]en=page_view/.test(h.fullUrl) || /(^|&)en=page_view/.test(h.fullPost)
  );
  const hitIds = [...new Set(gaHits.flatMap(h => [
    (h.fullUrl.match(/[?&]tid=([^&]+)/) || [])[1],
    (h.fullPost.match(/(^|&)tid=([^&]+)/) || [])[2],
  ]).filter(Boolean))];
  console.log(`  ${gaHits.length} request(s) reached Google Analytics.`);
  console.log(`  measurement ID(s) seen: ${hitIds.join(", ") || "(none)"}`);
  console.log(`  an explicit page_view event was ${hasPageView ? "PRESENT" : "NOT FOUND"} in the payloads.`);
  console.log(`  VERDICT: pageviews are ${hasPageView ? "BEING RECORDED" : "NOT being recorded"}.`);
}

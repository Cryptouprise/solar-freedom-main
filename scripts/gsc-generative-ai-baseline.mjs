/**
 * Full generative-AI baseline from Search Console.
 *
 * The 11 Dec 2026 briefing asked for AI Overviews / AI Mode clicks, impressions
 * and CTR by page, country, device and date, with history back to 18 May 2026.
 * This script pulls all four breakdowns plus the monthly trend, and writes the
 * result to /tmp/gsc-genai-baseline.json for the change log.
 *
 * Findings that matter for interpreting this:
 *  - The scope returns rows, so the dimension is populated for this property.
 *  - Rows carry clicks, impressions and ctr but NO position field. That is a
 *    property of the scope, not missing data, so nothing here can be ranked.
 *  - History starts on 18 May 2026, which is the date the brief named, so the
 *    earliest date the API will return is the earliest date the report holds.
 *
 * Usage: node scripts/gsc-generative-ai-baseline.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createSign } from "node:crypto";

const KEY = "/home/ubuntu/skills/gsc-ga4/references/gsc-key.json";
const SITE = "sc-domain:breakyoursolarcontract.com";
const START = "2026-05-18";
const END = "2026-12-10";

const key = JSON.parse(readFileSync(KEY, "utf8"));

const b64url = (s) =>
  Buffer.from(s).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function getToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: key.client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  }));
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const sig = signer.sign(key.private_key).toString("base64")
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${sig}`,
    }),
  });
  const json = await res.json();
  if (!json.access_token) throw new Error(`token failed: ${JSON.stringify(json)}`);
  return json.access_token;
}

async function q(token, body) {
  const res = await fetch(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ type: "web", scope: "generativeAi", startDate: START, endDate: END, rowLimit: 500, ...body }),
    }
  );
  const json = await res.json();
  if (json.error) throw new Error(`${json.error.code} ${json.error.message}`);
  return json.rows ?? [];
}

function summarise(rows) {
  let c = 0, i = 0;
  for (const r of rows) { c += r.clicks; i += r.impressions; }
  return { clicks: c, impressions: i, ctr: i ? (c / i) * 100 : 0 };
}

function report(label, rows, limit = 12) {
  const s = summarise(rows);
  console.log(`\n  ${label}`);
  console.log(`     TOTAL  clicks=${s.clicks}  impressions=${s.impressions}  ctr=${s.ctr.toFixed(2)}%`);
  const sorted = [...rows].sort((a, b) => b.impressions - a.impressions).slice(0, limit);
  for (const r of sorted) {
    console.log(
      `     ${(r.keys || []).join(" | ").padEnd(58).slice(0, 58)} ` +
        `clicks=${r.clicks} impr=${r.impressions} ctr=${((r.ctr ?? 0) * 100).toFixed(2)}%`
    );
  }
  return s;
}

const token = await getToken();
const out = { window: { start: START, end: END }, generated: new Date().toISOString() };

console.log("=".repeat(78));
console.log(`GENERATIVE AI BASELINE  ${START} to ${END}`);
console.log("=".repeat(78));

const byDate = await q(token, { dimensions: ["date"] });
out.byDate = byDate;
out.totals = summarise(byDate);
console.log(`\n  Date rows: ${byDate.length}`);
console.log(`  TOTALS  clicks=${out.totals.clicks}  impressions=${out.totals.impressions}  ctr=${out.totals.ctr.toFixed(2)}%`);
console.log(`  Note: no position field is returned by this scope.`);

// monthly rollup, which is the readable form of a 206-day series
const byMonth = new Map();
for (const r of byDate) {
  const m = r.keys[0].slice(0, 7);
  const acc = byMonth.get(m) ?? { clicks: 0, impressions: 0 };
  acc.clicks += r.clicks;
  acc.impressions += r.impressions;
  byMonth.set(m, acc);
}
console.log("\n  By month:");
out.byMonth = {};
for (const [m, v] of [...byMonth.entries()].sort()) {
  const ctr = v.impressions ? (v.clicks / v.impressions) * 100 : 0;
  console.log(`     ${m}   clicks=${v.clicks}  impressions=${v.impressions}  ctr=${ctr.toFixed(2)}%`);
  out.byMonth[m] = { ...v, ctr };
}

out.byPage = await q(token, { dimensions: ["page"] });
report("By page", out.byPage);

out.byCountry = await q(token, { dimensions: ["country"] });
report("By country", out.byCountry, 10);

out.byDevice = await q(token, { dimensions: ["device"] });
report("By device", out.byDevice, 5);

// month x page, so a reader can see whether one page carries the whole signal
const mp = await q(token, { dimensions: ["page", "date"] });
const mpAgg = new Map();
for (const r of mp) {
  const [page, date] = r.keys;
  const k = `${date.slice(0, 7)}||${page}`;
  const acc = mpAgg.get(k) ?? { clicks: 0, impressions: 0 };
  acc.clicks += r.clicks;
  acc.impressions += r.impressions;
  mpAgg.set(k, acc);
}
const topMonthPage = [...mpAgg.entries()]
  .sort((a, b) => b[1].impressions - a[1].impressions)
  .slice(0, 15)
  .map(([k, v]) => ({ key: k, ...v }));
console.log("\n  Top month x page combinations:");
for (const r of topMonthPage) {
  console.log(`     ${r.key.padEnd(70).slice(0, 70)} clicks=${r.clicks} impr=${r.impressions}`);
}
out.topMonthPage = topMonthPage;

writeFileSync("/tmp/gsc-genai-baseline.json", JSON.stringify(out, null, 2));
console.log("\nwrote /tmp/gsc-genai-baseline.json");

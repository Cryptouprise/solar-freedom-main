#!/usr/bin/env node
/**
 * Bot-click audit: compare Google Search Console clicks against GA4 sessions.
 *
 * Why this exists
 * ---------------
 * The 11 Dec 2026 briefing asked for this after Dec 8 and Dec 9 showed 570 and
 * 566 impressions with WORSE average positions than the days around them. Worse
 * positions on higher impressions is the signature of either a bot or a
 * ranking shift, and the two have opposite implications: a bot means the
 * impression numbers are inflated and every CTR baseline computed from them is
 * too low, while a ranking shift means real demand moved.
 *
 * The test is deliberately simple. Search Console counts a click when Google
 * sends a user to the page. GA4 counts a session when JavaScript runs on the
 * landing page. So GSC clicks should be LESS THAN OR EQUAL TO GA4 sessions on
 * the same day, because some clicks never execute JavaScript (bounces before
 * paint, blocked scripts, ad blockers, no-JS crawlers) and some sessions are
 * not from search at all. When GSC clicks EXCEED GA4 sessions, something is
 * producing clicks that never become a real visit.
 *
 * A caveat that must stay attached to every number below: GA4 is a sampled,
 * modelled, thresholded system and Search Console is not. A small excess on a
 * single day is noise. The signal is a consistent excess, or an excess that
 * scales with impressions.
 *
 * Usage:
 *   node scripts/audit-bot-clicks.mjs [startDate] [endDate]
 * Defaults to 2026-11-01 through 2026-12-10, the window the briefing named.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { google } from "googleapis";
import { GoogleAuth } from "google-auth-library";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const START = process.argv[2] || "2026-11-01";
const END = process.argv[3] || "2026-12-10";

const PROPERTY = "sc-domain:breakyoursolarcontract.com";
const GA4_PROPERTY = process.env.GA4_PROPERTY_ID || "530239045";
const GSC_KEY =
  process.env.GSC_KEY_PATH ||
  "/home/ubuntu/skills/gsc-ga4/references/gsc-key.json";

function die(msg) {
  console.error(`\n  ERROR: ${msg}\n`);
  process.exit(1);
}

/** Search Console daily totals. */
async function gscDaily() {
  if (!fs.existsSync(GSC_KEY)) die(`GSC key not found at ${GSC_KEY}`);
  const auth = new google.auth.GoogleAuth({
    keyFile: GSC_KEY,
    scopes: ["https://www.googleapis.com/auth/webmasters.readonly"],
  });
  const client = await auth.getClient();
  const sc = google.searchconsole({ version: "v1", auth: client });
  const res = await sc.searchanalytics.query({
    siteUrl: PROPERTY,
    requestBody: {
      startDate: START,
      endDate: END,
      dimensions: ["date"],
      rowLimit: 1000,
      dataState: "all",
    },
  });
  const out = {};
  for (const row of res.data.rows || []) {
    out[row.keys[0]] = {
      clicks: row.clicks || 0,
      impressions: row.impressions || 0,
      ctr: row.ctr || 0,
      position: row.position || 0,
    };
  }
  return out;
}

/** Search Console per-page totals for the money pages. */
async function gscPages(start, end) {
  const auth = new google.auth.GoogleAuth({
    keyFile: GSC_KEY,
    scopes: ["https://www.googleapis.com/auth/webmasters.readonly"],
  });
  const client = await auth.getClient();
  const sc = google.searchconsole({ version: "v1", auth: client });
  const res = await sc.searchanalytics.query({
    siteUrl: PROPERTY,
    requestBody: {
      startDate: start,
      endDate: end,
      dimensions: ["page"],
      rowLimit: 500,
      dataState: "all",
    },
  });
  return (res.data.rows || []).map(r => ({
    page: r.keys[0],
    clicks: r.clicks || 0,
    impressions: r.impressions || 0,
    ctr: r.ctr || 0,
    position: r.position || 0,
  }));
}

/** GA4 daily sessions and organic sessions. */
async function ga4Daily() {
  const raw = process.env.GA4_SERVICE_ACCOUNT_JSON;
  if (!raw) die("GA4_SERVICE_ACCOUNT_JSON is not set");

  let creds;
  try {
    creds = JSON.parse(raw);
  } catch {
    // Some environments store it base64-encoded.
    creds = JSON.parse(Buffer.from(raw, "base64").toString("utf-8"));
  }
  if (creds.private_key && creds.private_key.includes("\\n")) {
    creds.private_key = creds.private_key.replace(/\\n/g, "\n");
  }

  const auth = new GoogleAuth({
    credentials: creds,
    scopes: ["https://www.googleapis.com/auth/analytics.readonly"],
  });
  const client = await auth.getClient();
  const token = await client.getAccessToken();

  const body = {
    dateRanges: [{ startDate: START, endDate: END }],
    dimensions: [{ name: "date" }],
    metrics: [
      { name: "sessions" },
      { name: "totalUsers" },
      { name: "screenPageViews" },
    ],
    limit: 10000,
  };

  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${GA4_PROPERTY}:runReport`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    die(`GA4 report failed: HTTP ${res.status} ${text.slice(0, 300)}`);
  }
  const data = await res.json();
  const out = {};
  for (const row of data.rows || []) {
    const d = row.dimensionValues[0].value; // YYYYMMDD
    const iso = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
    out[iso] = {
      sessions: Number(row.metricValues[0].value),
      users: Number(row.metricValues[1].value),
      pageviews: Number(row.metricValues[2].value),
    };
  }
  return out;
}

async function main() {
  console.log(`\n=== BOT-CLICK AUDIT — ${START} to ${END} ===`);
  console.log(`Property: ${PROPERTY}`);
  console.log(`GA4 property: ${GA4_PROPERTY}\n`);

  const [gsc, ga4] = await Promise.all([gscDaily(), ga4Daily()]);

  const dates = Object.keys(gsc).sort();
  if (!dates.length) die("Search Console returned no rows for the window");

  console.log(
    "date        | GSC clk | GSC impr | GSC CTR | GSC pos | GA4 sess | GA4 users | clk-sess"
  );
  console.log(
    "------------|---------|----------|---------|---------|----------|-----------|---------"
  );

  let totalGscClicks = 0;
  let totalGa4Sessions = 0;
  const flagged = [];

  for (const d of dates) {
    const g = gsc[d];
    const a = ga4[d] || { sessions: 0, users: 0, pageviews: 0 };
    const diff = g.clicks - a.sessions;
    totalGscClicks += g.clicks;
    totalGa4Sessions += a.sessions;

    const flag = diff > 0 && g.clicks > 0 ? "  <-- GSC EXCEEDS GA4" : "";
    if (flag) flagged.push({ date: d, clicks: g.clicks, sessions: a.sessions, diff });

    console.log(
      `${d}  | ${String(g.clicks).padStart(7)} | ${String(g.impressions).padStart(8)} | ` +
        `${(g.ctr * 100).toFixed(2).padStart(6)}% | ${g.position.toFixed(1).padStart(7)} | ` +
        `${String(a.sessions).padStart(8)} | ${String(a.users).padStart(9)} | ${String(diff).padStart(8)}${flag}`
    );
  }

  console.log(
    "\nTotals: GSC clicks " +
      totalGscClicks +
      ", GA4 sessions " +
      totalGa4Sessions +
      ` (difference ${totalGscClicks - totalGa4Sessions})`
  );

  console.log(`\nDays where GSC clicks exceeded GA4 sessions: ${flagged.length}`);
  for (const f of flagged) {
    console.log(
      `  ${f.date}: ${f.clicks} clicks vs ${f.sessions} sessions (+${f.diff})`
    );
  }

  // The money pages, for an honest CTR baseline.
  console.log("\n=== MONEY PAGES — honest CTR baseline ===\n");
  const pages = await gscPages(START, END);
  const MONEY = [
    "goodleap-solar-loan-cancellation-hidden-fees-2026",
    "sunrun-solar-contract-cancellation-2026",
    "blue-raven-solar-complaints",
    "how-to-get-out-of-a-solar-contract",
    "adt-solar-complaints",
    "tesla-solar-solarcity-complaints-cancel-2026",
  ];
  console.log("page                                        | clk |  impr |    CTR |  pos");
  console.log("--------------------------------------------|-----|-------|--------|------");
  for (const slug of MONEY) {
    const row = pages.find(p => p.page.includes(slug));
    if (!row) {
      console.log(`${slug.slice(0, 43).padEnd(43)} |   - |     - |      - |    -`);
      continue;
    }
    console.log(
      `${slug.slice(0, 43).padEnd(43)} | ${String(row.clicks).padStart(3)} | ` +
        `${String(row.impressions).padStart(5)} | ${(row.ctr * 100).toFixed(2).padStart(5)}% | ` +
        `${row.position.toFixed(1).padStart(5)}`
    );
  }

  const out = {
    generatedAt: new Date().toISOString(),
    window: { start: START, end: END },
    property: PROPERTY,
    ga4Property: GA4_PROPERTY,
    totals: { gscClicks: totalGscClicks, ga4Sessions: totalGa4Sessions },
    flaggedDays: flagged,
    daily: dates.map(d => ({ date: d, ...gsc[d], ga4: ga4[d] || null })),
    moneyPages: pages.filter(p => MONEY.some(m => p.page.includes(m))),
  };
  const outPath = "/tmp/bot-click-audit.json";
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2));
  console.log(`\nWrote ${outPath}`);
}

main().catch(e => die(e.stack || String(e)));

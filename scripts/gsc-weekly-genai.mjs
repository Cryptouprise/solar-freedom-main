/**
 * Weekly GSC pull — classic vs generative-AI, per page.
 *
 * Standing item from the 16 Dec briefing: include the generativeAi scope in the
 * weekly pull and record per-page AI vs classic clicks each week.
 *
 * Important properties of the generativeAi scope, confirmed against the live API:
 *  - Rows carry clicks, impressions and ctr but NO position field. Nothing here
 *    can be ranked; do not compute an average position from this scope.
 *  - AI clicks are NOT additive to organic. They are already inside the organic
 *    total, so this script reports AI as a share of classic, never as a sum.
 *  - The query dimension captures only part of impressions, so dimension totals
 *    are reconciled against the date total before any share is computed.
 *
 * Usage: node scripts/gsc-weekly-genai.mjs [startDate] [endDate]
 * Writes: /tmp/gsc-weekly-genai.json
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createSign } from "node:crypto";

const KEY = "/home/ubuntu/skills/gsc-ga4/references/gsc-key.json";
const SITE = "sc-domain:breakyoursolarcontract.com";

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
      body: JSON.stringify({ type: "web", rowLimit: 500, ...body }),
    }
  );
  const json = await res.json();
  if (json.error) throw new Error(`${json.error.code} ${json.error.message}`);
  return json.rows ?? [];
}

/** Resolve the date window. Defaults to the trailing 28 days ending 2 days back. */
function resolveWindow(argv) {
  if (argv[0] && argv[1]) return { startDate: argv[0], endDate: argv[1] };
  const end = new Date(Date.now() - 2 * 86400000);
  const start = new Date(end.getTime() - 27 * 86400000);
  const iso = (d) => d.toISOString().slice(0, 10);
  return { startDate: iso(start), endDate: iso(end) };
}

const { startDate, endDate } = resolveWindow(process.argv.slice(2));
console.log(`Weekly GSC pull: ${startDate} .. ${endDate}`);

const token = await getToken();

// ---- date totals (authoritative, includes every dimension) -----------------
const [classicDates, genDates] = await Promise.all([
  q(token, { startDate, endDate, dimensions: ["date"], rowLimit: 500 }),
  q(token, { startDate, endDate, dimensions: ["date"], scope: "generativeAi", rowLimit: 500 }),
]);

const sum = (rows, k) => rows.reduce((a, r) => a + Number(r[k] || 0), 0);
const cDates = { clicks: sum(classicDates, "clicks"), impressions: sum(classicDates, "impressions") };
const gDates = { clicks: sum(genDates, "clicks"), impressions: sum(genDates, "impressions") };

console.log(`\nDATE TOTALS (authoritative)`);
console.log(`  classic   clicks=${cDates.clicks}  impressions=${cDates.impressions}`);
console.log(`  genAI     clicks=${gDates.clicks}  impressions=${gDates.impressions}`);
console.log(`  AI share of classic clicks = ${(cDates.clicks ? (gDates.clicks / cDates.clicks) * 100 : 0).toFixed(1)}%`);

// ---- per-page, both scopes -------------------------------------------------
const [classicPages, genPages] = await Promise.all([
  q(token, { startDate, endDate, dimensions: ["page"], rowLimit: 500 }),
  q(token, { startDate, endDate, dimensions: ["page"], scope: "generativeAi", rowLimit: 500 }),
]);

const cByPage = new Map(classicPages.map((r) => [r.keys[0], r]));
const gByPage = new Map(genPages.map((r) => [r.keys[0], r]));

// Reconcile the dimension total against the date total before computing shares.
const cPTotal = sum(classicPages, "clicks");
const gPTotal = sum(genPages, "clicks");
console.log(`\nDIMENSION COVERAGE (page dimension vs date total)`);
console.log(`  classic  page-total clicks=${cPTotal}  (${cDates.clicks ? ((cPTotal / cDates.clicks) * 100).toFixed(1) : "0"}% of date total)`);
console.log(`  genAI    page-total clicks=${gPTotal}  (${gDates.clicks ? ((gPTotal / gDates.clicks) * 100).toFixed(1) : "0"}% of date total)`);

const short = (u) => String(u).replace("https://breakyoursolarcontract.com", "") || "/";
const rows = [];
for (const url of new Set([...cByPage.keys(), ...gByPage.keys()])) {
  const c = cByPage.get(url);
  const g = gByPage.get(url);
  const cClicks = Number(c?.clicks || 0);
  const gClicks = Number(g?.clicks || 0);
  rows.push({
    page: short(url),
    url,
    classicClicks: cClicks,
    classicImpressions: Number(c?.impressions || 0),
    classicCtr: Number(c?.ctr || 0),
    classicPosition: c ? Number(c.position || 0) : null,
    aiClicks: gClicks,
    aiImpressions: Number(g?.impressions || 0),
    aiCtr: Number(g?.ctr || 0),
    aiShareOfClassic: cClicks ? gClicks / cClicks : null,
  });
}
rows.sort((a, b) => b.aiClicks - a.aiClicks || b.classicClicks - a.classicClicks);

console.log(`\nTOP 15 PAGES BY AI CLICKS`);
console.log(`  ${"page".padEnd(56)} ${"AIclk".padStart(6)} ${"AIimp".padStart(7)} ${"clclk".padStart(6)} ${"climp".padStart(7)} ${"AI%".padStart(6)} ${"pos".padStart(6)}`);
for (const r of rows.slice(0, 15)) {
  console.log(
    `  ${r.page.slice(0, 56).padEnd(56)} ${String(r.aiClicks).padStart(6)} ${String(r.aiImpressions).padStart(7)} ` +
    `${String(r.classicClicks).padStart(6)} ${String(r.classicImpressions).padStart(7)} ` +
    `${(r.aiShareOfClassic === null ? "-" : (r.aiShareOfClassic * 100).toFixed(1) + "%").padStart(6)} ` +
    `${(r.classicPosition === null ? "-" : r.classicPosition.toFixed(1)).padStart(6)}`
  );
}

const out = {
  generatedAt: new Date().toISOString(),
  property: SITE,
  startDate,
  endDate,
  scope: "generativeAi vs classic (web)",
  caveats: [
    "AI clicks are NOT additive to organic; they are already inside the organic total.",
    "The generativeAi scope returns no position field, so no ranking can be computed from it.",
    "AI clicks are a category, never added to classic clicks.",
  ],
  dateTotals: { classic: cDates, generativeAi: gDates },
  dimensionCoverage: {
    classicPageClicks: cPTotal,
    generativeAiPageClicks: gPTotal,
  },
  pages: rows,
};
writeFileSync("/tmp/gsc-weekly-genai.json", JSON.stringify(out, null, 2));
console.log(`\nwrote /tmp/gsc-weekly-genai.json (${rows.length} pages)`);

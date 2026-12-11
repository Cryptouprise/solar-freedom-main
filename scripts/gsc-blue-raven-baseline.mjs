/**
 * Pull the Blue Raven experiment baseline and the generative-AI baseline.
 *
 * Two jobs in one script because both hit the same Search Console API and both
 * are part of the 11 Dec 2026 briefing:
 *
 *  1. Blue Raven (item 4). Baseline window 4-10 Dec 2026, the seven days before
 *     the change: clicks, impressions, CTR and average position for the page and
 *     for the two query clusters the brief named. The KPI is checked on 26 Dec.
 *
 *  2. Generative AI (item 5). The same request with scope=generativeAi, which is
 *     the only way to see AI Overviews / AI Mode separately. This is a NEW
 *     capability, so the script reports what it can actually retrieve rather
 *     than assuming the dimension is populated — an empty result is a finding,
 *     not a failure.
 *
 * Usage: /home/ubuntu/gscvenv/bin/python ... is for the python helpers; this one
 * runs under node with the service-account key.
 *   node scripts/gsc-blue-raven-baseline.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createSign } from "node:crypto";

const KEY = "/home/ubuntu/skills/gsc-ga4/references/gsc-key.json";
const SITE = "sc-domain:breakyoursolarcontract.com";
const PAGE = "https://breakyoursolarcontract.com/blog/blue-raven-solar-complaints";

const key = JSON.parse(readFileSync(KEY, "utf8"));

function b64url(input) {
  return Buffer.from(input).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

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
  const sig = signer.sign(key.private_key).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const jwt = `${header}.${claim}.${sig}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  const json = await res.json();
  if (!json.access_token) throw new Error(`token failed: ${JSON.stringify(json)}`);
  return json.access_token;
}

async function query(token, body) {
  const res = await fetch(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );
  const json = await res.json();
  if (json.error) return { error: json.error };
  return json;
}

function fmt(rows, label) {
  console.log(`  ${label}`);
  if (!rows || !rows.length) {
    console.log("     (no rows)");
    return;
  }
  for (const r of rows) {
    console.log(
      `     ${(r.keys || []).join(" | ").padEnd(46)} clicks=${r.clicks} impr=${r.impressions} ` +
        `ctr=${((r.ctr ?? 0) * 100).toFixed(2)}% ` +
        // The generativeAi scope returns rows with no position field at all.
        // That is a property of the scope, not a missing value, so it is
        // printed as such rather than as NaN.
        `pos=${typeof r.position === "number" ? r.position.toFixed(1) : "n/a"}`
    );
  }
}

const token = await getToken();
const out = {};

console.log("=".repeat(78));
console.log("BLUE RAVEN BASELINE — 4 to 10 Dec 2026 (7 days before the change)");
console.log("=".repeat(78));

// page-level over the baseline window
const pageRows = await query(token, {
  startDate: "2026-12-04",
  endDate: "2026-12-10",
  dimensions: ["date"],
  dimensionFilterGroups: [{ filters: [{ dimension: "page", operator: "equals", expression: PAGE }] }],
  rowLimit: 100,
});
fmt(pageRows.rows, "by date:");
out.pageByDate = pageRows.rows ?? [];
if (pageRows.error) console.log("  ERROR:", JSON.stringify(pageRows.error));

// totals
const tot = await query(token, {
  startDate: "2026-12-04",
  endDate: "2026-12-10",
  dimensions: ["page"],
  dimensionFilterGroups: [{ filters: [{ dimension: "page", operator: "equals", expression: PAGE }] }],
  rowLimit: 10,
});
console.log();
fmt(tot.rows, "totals for the page:");
out.pageTotals = tot.rows ?? [];
if (tot.error) console.log("  ERROR:", JSON.stringify(tot.error));

// queries
const q = await query(token, {
  startDate: "2026-12-04",
  endDate: "2026-12-10",
  dimensions: ["query"],
  dimensionFilterGroups: [{ filters: [{ dimension: "page", operator: "equals", expression: PAGE }] }],
  rowLimit: 50,
});
console.log();
fmt(q.rows, "queries reaching the page:");
out.pageQueries = q.rows ?? [];
if (q.error) console.log("  ERROR:", JSON.stringify(q.error));

// the two clusters the brief named
console.log();
const clusterA = await query(token, {
  startDate: "2026-12-04",
  endDate: "2026-12-10",
  dimensions: ["query"],
  dimensionFilterGroups: [{ filters: [{ dimension: "query", operator: "contains", expression: "customer service" }] }],
  rowLimit: 25,
});
fmt(clusterA.rows, "sitewide queries containing 'customer service':");
out.clusterCustomerService = clusterA.rows ?? [];

const clusterB = await query(token, {
  startDate: "2026-12-04",
  endDate: "2026-12-10",
  dimensions: ["query"],
  dimensionFilterGroups: [{ filters: [{ dimension: "query", operator: "contains", expression: "out of business" }] }],
  rowLimit: 25,
});
fmt(clusterB.rows, "sitewide queries containing 'out of business':");
out.clusterOutOfBusiness = clusterB.rows ?? [];

// longer context: 28 days
console.log();
const wide = await query(token, {
  startDate: "2026-11-13",
  endDate: "2026-12-10",
  dimensions: ["page"],
  dimensionFilterGroups: [{ filters: [{ dimension: "page", operator: "equals", expression: PAGE }] }],
  rowLimit: 10,
});
fmt(wide.rows, "28-day context (13 Nov - 10 Dec 2026):");
out.page28d = wide.rows ?? [];

// ---- generative AI scope -------------------------------------------------
console.log();
console.log("=".repeat(78));
console.log("GENERATIVE AI SCOPE — does the dimension return data?");
console.log("=".repeat(78));

for (const [label, body] of [
  ["sitewide, 13 Nov - 10 Dec", {
    startDate: "2026-11-13", endDate: "2026-12-10", dimensions: ["date"],
    type: "web", scope: "generativeAi", rowLimit: 100,
  }],
  ["history probe, 18 May - 10 Dec", {
    startDate: "2026-05-18", endDate: "2026-12-10", dimensions: ["date"],
    type: "web", scope: "generativeAi", rowLimit: 500,
  }],
]) {
  const r = await query(token, body);
  if (r.error) {
    console.log(`  ${label}: ERROR ${r.error.code} ${r.error.message}`);
    out[`genAi_${label}`] = { error: r.error };
  } else {
    console.log(`  ${label}: ${r.rows?.length ?? 0} rows`);
    fmt(r.rows?.slice(0, 10), "first rows:");
    out[`genAi_${label}`] = r.rows ?? [];
  }
}

writeFileSync("/tmp/gsc-blue-raven.json", JSON.stringify(out, null, 2));
console.log("\nwrote /tmp/gsc-blue-raven.json");

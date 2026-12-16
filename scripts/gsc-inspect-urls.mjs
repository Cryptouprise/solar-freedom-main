/**
 * URL Inspection for specific URLs, without needing the database.
 *
 * Google exposes no public API that *submits* a URL for indexing. The only
 * programmatic read is the URL Inspection API, which reports what Google
 * already knows. Submission itself happens in the Search Console UI
 * (Request Indexing) or indirectly via IndexNow, which reaches Bing only.
 *
 * Usage: node scripts/gsc-inspect-urls.mjs <url> [url ...]
 *        node scripts/gsc-inspect-urls.mjs --file <path-with-one-url-per-line>
 * Writes: /tmp/gsc-inspect-<timestamp>.json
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

const args = process.argv.slice(2);
let urls;
if (args[0] === "--file") {
  urls = readFileSync(args[1], "utf8").split("\n").map((s) => s.trim()).filter(Boolean);
} else {
  urls = args.filter(Boolean);
}
if (!urls.length) {
  console.error("usage: node scripts/gsc-inspect-urls.mjs <url> [url ...]");
  process.exit(2);
}

const token = await getToken();
const out = [];

for (const url of urls) {
  const res = await fetch(
    "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE }),
    }
  );
  const json = await res.json();
  const r = json?.inspectionResult;
  const idx = r?.indexStatus ?? {};
  const cov = r?.indexStatusResult ?? {};
  const row = {
    url,
    verdict: idx.verdict ?? cov.verdict ?? "UNKNOWN",
    coverageState: idx.coverageState ?? cov.coverageState ?? "Unknown",
    indexingState: idx.indexingState ?? cov.indexingState ?? "Unknown",
    robotsTxtState: idx.robotsTxtState ?? cov.robotsTxtState ?? null,
    pageFetchState: idx.pageFetchState ?? cov.pageFetchState ?? null,
    lastCrawlTime: idx.lastCrawlTime ?? cov.lastCrawlTime ?? null,
    googleCanonical: idx.googleCanonical ?? cov.googleCanonical ?? null,
    userCanonical: idx.userCanonical ?? cov.userCanonical ?? null,
    error: json.error ? `${json.error.code} ${json.error.message}` : null,
  };
  out.push(row);
  console.log(`${url}`);
  console.log(`  verdict        ${row.verdict}`);
  console.log(`  coverageState  ${row.coverageState}`);
  console.log(`  indexingState  ${row.indexingState}`);
  console.log(`  robotsTxt      ${row.robotsTxtState}`);
  console.log(`  pageFetch      ${row.pageFetchState}`);
  console.log(`  lastCrawlTime  ${row.lastCrawlTime}`);
  console.log(`  googleCanon    ${row.googleCanonical}`);
  console.log(`  userCanon      ${row.userCanonical}`);
  if (row.error) console.log(`  ERROR          ${row.error}`);
  console.log();
  await new Promise((r) => setTimeout(r, 300));
}

const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const path = `/tmp/gsc-inspect-${stamp}.json`;
writeFileSync(path, JSON.stringify({ inspectedAt: new Date().toISOString(), site: SITE, results: out }, null, 2));
console.log(`wrote ${path}`);

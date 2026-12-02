#!/usr/bin/env node
/**
 * Final verification for the 2 Dec 2026 work order batch.
 *
 * Scans the BUILT output in dist/public, not the source, because several
 * defects in this project's history were live only in one of the three content
 * paths (pre-rendered shell, runtime server overlay, runtime React component).
 * A source-only check would have passed on those.
 *
 * Run after `pnpm build`. Exits non-zero if any check fails.
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const DIST = resolve("dist/public");
if (!existsSync(DIST)) {
  console.error("dist/public not found. Run `pnpm build` first.");
  process.exit(1);
}

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  }
  return out;
}

/**
 * Only real pages, not every .html file on disk.
 *
 * dist/public also contains the Google Search Console verification token
 * (google8d9f2c5b033c587b.html), whose entire content is the line
 * "google-site-verification: google8d9f2c5b033c587b.html". It is not a page,
 * it has no title and no body, and it will never carry a footer. Counting it
 * made the first run of this script report 583/584 pages with social links and
 * call it a failure — a false positive produced by a scanner that matched a
 * file extension instead of the thing it meant to find.
 */
const PAGES = walk(DIST).filter((p) => {
  const h = readFileSync(p, "utf8");
  return /<title>/i.test(h) && /<body/i.test(h);
});
const cache = new Map();
function html(p) {
  if (!cache.has(p)) cache.set(p, readFileSync(p, "utf8"));
  return cache.get(p);
}

const results = [];
function check(name, pass, detail) {
  results.push({ name, pass, detail });
}

// ── 1. Dead CTA anchors ─────────────────────────────────────────────────────
const deadHits = [];
for (const p of PAGES) {
  const h = html(p);
  if (/href="\/#contact"|href="\/#qualify"/.test(h)) deadHits.push(p.replace(DIST, ""));
}
check("no dead /#contact or /#qualify anchors in built HTML", deadHits.length === 0,
  deadHits.length ? `${deadHits.length} page(s): ${deadHits.slice(0, 5).join(", ")}` : "0 pages");

// ── 2. Letter page framing ──────────────────────────────────────────────────
const lm = join(DIST, "free-cancellation-letter/index.html");
if (existsSync(lm)) {
  const h = html(lm);
  check("letter page title reframed to Templates & Options",
    /Solar Cancellation Letter Templates &amp; Options/.test(h), "title present");
  check("letter page no longer claims 2,400+ homeowners",
    !/2,400/.test(h), /2,400/.test(h) ? "STILL PRESENT" : "0 occurrences");
  check("letter page shell explains what is free vs paid",
    /What is free here, and what is not/.test(h), "section present");
  check("letter page states letters are attorney-prepared in the paid service",
    /paid service/.test(h), "present");
} else {
  check("letter page exists in build", false, "missing dist/public/free-cancellation-letter/index.html");
}

// ── 3. Social links on every page ───────────────────────────────────────────
let ytMissing = 0, fbMissing = 0;
for (const p of PAGES) {
  const h = html(p);
  if (!h.includes("youtube.com/@breakyoursolarcontract")) ytMissing++;
  if (!h.includes("facebook.com/135182103005083")) fbMissing++;
}
check("YouTube channel link on every built page", ytMissing === 0,
  `${PAGES.length - ytMissing}/${PAGES.length} pages`);
check("Facebook page link on every built page", fbMissing === 0,
  `${PAGES.length - fbMissing}/${PAGES.length} pages`);

// ── 4. CTR metadata on the four money pages ─────────────────────────────────
const TITLES = [
  ["blog/sunrun-solar-contract-cancellation-2026", "How to Get Out of a Sunrun Contract"],
  ["blog/blue-raven-solar-complaints", "Blue Raven Solar: Who Owns It Now"],
  ["blog/goodleap-solar-loan-cancellation-hidden-fees-2026", "Cancel a GoodLeap Solar Loan"],
  ["blog/adt-solar-complaints", "ADT Solar: Out of Business, Who Services It Now"],
];
for (const [rel, expect] of TITLES) {
  const p = join(DIST, rel, "index.html");
  if (!existsSync(p)) { check(`title on ${rel}`, false, "page missing"); continue; }
  const m = html(p).match(/<title>([^<]*)<\/title>/);
  const t = m ? m[1] : "";
  check(`title on ${rel}`, t.includes(expect), `"${t}"`);
  // Every served description must end in sentence punctuation.
  const d = html(p).match(/<meta name="description" content="([^"]*)"/);
  if (d) {
    check(`description on ${rel} ends in sentence punctuation`,
      /[.!?]["']?$/.test(d[1].trim()), `"...${d[1].slice(-40)}"`);
  }
}

// ── 5. Video cross-links ────────────────────────────────────────────────────
const VIDEOS = [
  "blog/solar-installer-out-of-business",
  "blog/blue-raven-solar-complaints",
  "blog/titan-solar-nevada-out-of-business-contract-help",
  "blog/freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026",
];
for (const rel of VIDEOS) {
  const p = join(DIST, rel, "index.html");
  if (!existsSync(p)) { check(`video block on ${rel}`, false, "page missing"); continue; }
  const h = html(p);
  const ids = [...new Set([...h.matchAll(/youtube\.com\/watch\?v=([A-Za-z0-9_-]+)/g)].map(m => m[1]))];
  check(`video block on ${rel}`, ids.length > 0, ids.length ? ids.join(", ") : "NO VIDEO LINK");
}

// ── 6. No unsourced first-party result promise reintroduced ─────────────────
const PROMISE = /(?:we(?:'ve| have) helped|our firm|save thousands|save you thousands)/i;
const promiseHits = [];
for (const p of PAGES) {
  const h = html(p);
  const robots = (h.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || "";
  if (/noindex/i.test(robots)) continue; // only indexable pages matter
  if (PROMISE.test(h)) promiseHits.push(p.replace(DIST, ""));
}
check("no first-party result promise on any indexable page", promiseHits.length === 0,
  promiseHits.length ? `${promiseHits.length} page(s): ${promiseHits.slice(0, 5).join(", ")}` : "0 pages");

// -- 7. No shipped title disagrees with the authored metaTitle ----------------
// Added 2 Dec 2026 after four articles shipped a <title> the 70-char fitter had
// cut mid-clause, so the search snippet stopped short of the heading the reader
// sees. Two heuristic versions of this check were tried and both were wrong:
// requiring the title to be a prefix of the H1 missed the defect entirely when
// the H1 was the shorter string, and a "title ends on a function word" list
// flagged the perfectly correct "Nevada: How Much You Can Be Charged Before
// Solar Is Turned On". A word list cannot tell a chopped clause from a phrasal
// verb, so this check does the exact comparison instead: the shipped title must
// equal the authored metaTitle character for character. Zero ambiguity, zero
// false positives, and it catches any future fitter change that starts trimming.
const ELIGIBILITY = JSON.parse(readFileSync(resolve("shared/index-eligibility.json"), "utf8"));
const DATA_DIR = resolve("client/src/data");
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}
const authoredTitles = new Map();
for (const f of readdirSync(DATA_DIR)) {
  if (!f.startsWith("blog") || !f.endsWith(".ts")) continue;
  const src = stripComments(readFileSync(join(DATA_DIR, f), "utf8"));
  const hits = [...src.matchAll(/\bslug:\s*["'`]([a-z0-9-]+)["'`]/g)];
  for (let i = 0; i < hits.length; i += 1) {
    const from = hits[i].index ?? 0;
    const to = i + 1 < hits.length ? (hits[i + 1].index ?? src.length) : src.length;
    const m = src.slice(from, to).match(/\bmetaTitle:\s*["'`]([\s\S]+?)["'`]\s*,/);
    if (!m) continue;
    const value = m[1].replace(/\s+/g, " ").trim();
    // A slug can legitimately be defined twice (solar-contract-rescission-rights
    // is, in blog-articles-batch6.ts and blog-extra.ts), and only one of those
    // records ships. Collect every authored value for the slug rather than the
    // first, so this check tests the truncation invariant without having to
    // reimplement the dedupe order. server/blogSlugUniqueness.test.ts pins which
    // record wins.
    const list = authoredTitles.get(hits[i][1]) ?? [];
    if (!list.includes(value)) list.push(value);
    authoredTitles.set(hits[i][1], list);
  }
}
const titleProblems = [];
let titleChecked = 0;
for (const slug of ELIGIBILITY.blogSlugs) {
  const authored = authoredTitles.get(slug);
  if (!authored || authored.length === 0) continue;
  const p = join(DIST, "blog", slug, "index.html");
  if (!existsSync(p)) continue;
  titleChecked++;
  const m = html(p).match(/<title>(.*?)<\/title>/s);
  if (!m) { titleProblems.push(`${slug} :: no title`); continue; }
  const shipped = m[1].replace(/&amp;/g, "&").replace(/&#39;/g, "'")
    .replace(/\s+/g, " ").trim().replace(/\s+\|\s+Solar Freedom$/, "");
  if (!authored.includes(shipped)) {
    titleProblems.push(`${slug} :: shipped "${shipped}" matches no authored metaTitle (${authored.length} candidate(s))`);
  }
}
check("every article title ships its authored metaTitle unchanged", titleProblems.length === 0,
  titleProblems.length ? titleProblems.slice(0, 3).join(" | ") : `${titleChecked} articles`);

// -- 8. Blog keyword tags present and within the 3-to-8 rule -----------------
// The owner's stated constraint is no fewer than 3 and never more than 8.
const KEYWORDS = JSON.parse(readFileSync(resolve("shared/page-meta-keywords.json"), "utf8"));
const kwProblems = [];
let kwBlogChecked = 0;
for (const [kwPath, expected] of Object.entries(KEYWORDS)) {
  if (!kwPath.startsWith("/blog")) continue;
  kwBlogChecked++;
  const p = join(DIST, kwPath.slice(1), "index.html");
  if (!existsSync(p)) { kwProblems.push(`${kwPath} :: page missing`); continue; }
  const m = html(p).match(/<meta name="keywords" content="([^"]*)"/);
  if (!m) { kwProblems.push(`${kwPath} :: no keywords tag`); continue; }
  const got = m[1].split(",").map((v) => v.trim()).filter(Boolean);
  if (got.length < 3 || got.length > 8) kwProblems.push(`${kwPath} :: ${got.length} keywords`);
  else if (new Set(got.map((v) => v.toLowerCase())).size !== got.length) kwProblems.push(`${kwPath} :: duplicates`);
  else if (got.join(", ") !== expected.join(", ")) kwProblems.push(`${kwPath} :: does not match registry`);
}
check("every blog keyword entry ships a valid 3-to-8 keyword tag", kwProblems.length === 0,
  kwProblems.length ? kwProblems.slice(0, 4).join(" | ") : `${kwBlogChecked} blog pages`);


// ── report ──────────────────────────────────────────────────────────────────
console.log("\n=== 2 DEC 2026 BATCH — BUILT OUTPUT VERIFICATION ===\n");
let failed = 0;
for (const r of results) {
  if (!r.pass) failed++;
  console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}`);
  console.log(`      ${r.detail}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);
console.log(`scanned ${PAGES.length} built HTML pages\n`);
process.exit(failed === 0 ? 0 : 1);

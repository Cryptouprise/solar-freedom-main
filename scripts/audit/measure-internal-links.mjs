#!/usr/bin/env node
/**
 * Measures how well the pre-rendered shell cross-links the four conversion
 * pages from every indexable blog article.
 *
 * Why this exists: the owner asked for a systematic internal-link pass covering
 * article-to-article links and links from articles to /free-cancellation-letter,
 * /how-it-works, /calculator and /compare. Measuring the built output is the
 * only honest way to answer it, because the shell is what a crawler reads and
 * the shell is generated from source text rather than from the React tree.
 */
import { readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const DIST = resolve("dist/public");
const el = JSON.parse(readFileSync(resolve("shared/index-eligibility.json"), "utf8"));
const SLUGS = el.blogSlugs ?? [];

const TARGETS = [
  ["/free-cancellation-letter", "letter"],
  ["/how-it-works", "howto"],
  ["/calculator", "calc"],
  ["/compare", "compare"],
];

function navLinks(html) {
  const m = html.match(/<nav aria-label="Related Solar Freedom resources">([\s\S]*?)<\/nav>/);
  if (!m) return null;
  return [...m[1].matchAll(/<li><a href="([^"]+)"/g)].map((x) => x[1]);
}

/**
 * Every internal href in the served document.
 *
 * The first version of this script read only the related-resources nav, which
 * is why it reported no change after the Next Steps block was added: the block
 * renders correctly in the built HTML, but it is a second nav, and the script
 * was looking at the first one. A scanner that reads a slice of the document
 * and reports on the document is the same failure this project has hit before,
 * so this now counts every internal link on the page.
 */
function allInternalLinks(html) {
  return [...html.matchAll(/href="(\/[^"#]*)"/g)].map((x) => x[1]);
}
const counts = Object.fromEntries(TARGETS.map(([p, k]) => [k, 0]));
let navMissing = 0;
let totalLinks = 0;
const rows = [];

for (const slug of SLUGS) {
  const p = join(DIST, "blog", slug, "index.html");
  if (!existsSync(p)) {
    rows.push({ slug, error: "not built" });
    continue;
  }
  const links = navLinks(readFileSync(p, "utf8"));
  if (!links) {
    navMissing++;
    rows.push({ slug, error: "no related nav" });
    continue;
  }
  totalLinks += links.length;
  const all = allInternalLinks(readFileSync(p, "utf8"));
  const hit = {};
  for (const [path, key] of TARGETS) {
    hit[key] = all.includes(path);
    if (hit[key]) counts[key]++;
  }
  rows.push({ slug, n: links.length, ...hit });
}

console.log("\n=== INTERNAL LINK COVERAGE — indexable blog articles ===\n");
console.log(`indexable articles : ${SLUGS.length}`);
console.log(`nav missing        : ${navMissing}`);
console.log(`avg links per nav  : ${(totalLinks / Math.max(1, SLUGS.length - navMissing)).toFixed(1)}\n`);

console.log("conversion page                articles linking   coverage");
console.log("-".repeat(64));
for (const [path, key] of TARGETS) {
  const pct = ((counts[key] / SLUGS.length) * 100).toFixed(0);
  console.log(`${path.padEnd(30)} ${String(counts[key]).padStart(3)} / ${SLUGS.length}          ${pct}%`);
}

const anyConversion = rows.filter((r) => !r.error && (r.letter || r.howto || r.calc || r.compare)).length;
console.log(`\narticles with at least one conversion link: ${anyConversion} / ${SLUGS.length}`);
const none = rows.filter((r) => !r.error && !r.letter && !r.howto && !r.calc && !r.compare);
console.log(`articles with ZERO conversion links       : ${none.length} / ${SLUGS.length}`);
if (none.length) console.log("  " + none.map((r) => r.slug).slice(0, 12).join("\n  "));

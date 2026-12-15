/**
 * Report the structure of the two answer-first retrofit targets so the change
 * can be scoped against the brief instead of against a guess.
 *
 * Usage: node scripts/analyze-retrofit-targets.mjs
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

const TARGETS = [
  { slug: "adt-solar-complaints", file: "client/src/data/blog-articles-batch6.ts" },
  {
    slug: "tesla-solar-solarcity-complaints-cancel-2026",
    file: "client/src/data/blog-articles-batch10.ts",
  },
];

const SOURCES = [
  "blog-articles-batch1.ts", "blog-articles-batch2.ts", "blog-articles-batch3.ts",
  "blog-articles-batch4.ts", "blog-articles-batch5.ts", "blog-articles-batch6.ts",
  "blog-articles-batch7.ts", "blog-articles-batch8.ts", "blog-articles-batch9.ts",
  "blog-articles-batch10.ts", "blog-articles-batch11.ts", "blog-articles-batch12.ts",
  "blog-articles-batch13.ts", "blog-articles-batch14.ts", "blog-articles-batch15.ts",
  "blog-articles-batch16.ts", "blog-articles-batch17.ts", "blog-articles-batch18.ts",
  "blog-articles-batch19.ts", "blog-articles-batch20.ts", "blog-articles-batch21.ts",
  "blog-articles-batch22.ts", "blog-articles-batch23.ts", "blog-articles-batch24.ts",
  "blog-articles-batch25.ts", "blog-articles-batch26.ts", "blog-articles-batch27.ts",
  "blog-articles-batch28.ts", "blog-articles-batch29.ts", "blog-articles-batch30.ts", "blog-articles-batch31.ts",
  "blog-extra.ts", "blog.ts",
];

/** Grab a single top-level record for a slug by brace matching. */
function extractRecord(file, slug) {
  const text = readFileSync(resolve(root, file), "utf8");
  const idx = text.indexOf(`"${slug}"`) !== -1
    ? text.indexOf(`"${slug}"`)
    : text.indexOf(`'${slug}'`);
  if (idx === -1) return null;
  // walk back to the opening brace of the record
  let start = text.lastIndexOf("{", idx);
  let depth = 0;
  let i = start;
  let inStr = null;
  for (; i < text.length; i += 1) {
    const c = text[i];
    if (inStr) {
      if (c === "\\") i += 1;
      else if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { inStr = c; continue; }
    if (c === "{") depth += 1;
    else if (c === "}") {
      depth -= 1;
      if (depth === 0) { i += 1; break; }
    }
  }
  return text.slice(start, i);
}

function wordCount(s) {
  return s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(/\s+/).filter(Boolean).length;
}

for (const target of TARGETS) {
  console.log("=".repeat(78));
  console.log(target.slug, "  <-", target.file);
  const rec = extractRecord(target.file, target.slug);
  if (!rec) { console.log("  NOT FOUND"); continue; }

  // meta
  const metaTitle = rec.match(/metaTitle:\s*["'`](.*?)["'`],/s)?.[1] ?? "";
  const metaDesc = rec.match(/metaDescription:\s*["'`](.*?)["'`],/s)?.[1] ?? "";
  console.log(`  metaTitle (${metaTitle.length} chars): ${metaTitle}`);
  console.log(`  metaDescription (${metaDesc.length} chars): ${metaDesc}`);

  // sections, in order
  const sectionRe = /\{\s*type:\s*["'](\w+)["']\s*,\s*(?:content:\s*|items:\s*|stats:\s*)?/g;
  const types = [];
  let m;
  while ((m = sectionRe.exec(rec))) types.push(m[1]);
  console.log(`  sections: ${types.length}`);

  const counts = {};
  for (const t of types) counts[t] = (counts[t] ?? 0) + 1;
  console.log("  by type:", JSON.stringify(counts));

  // H2 list with index of first content section
  const h2Re = /\{\s*type:\s*["']h2["']\s*,\s*content:\s*["'`]([\s\S]*?)["'`]\s*\}/g;
  const h2s = [];
  while ((m = h2Re.exec(rec))) h2s.push(m[1]);
  console.log(`  H2 count: ${h2s.length}`);
  h2s.forEach((h, i) => console.log(`    ${i + 1}. ${h}`));

  // first content section and its word count
  const firstContent = rec.match(/\{\s*type:\s*["'](p|callout|quote)["']\s*,\s*content:\s*["'`]([\s\S]*?)["'`]\s*\}/);
  if (firstContent) {
    console.log(`  first content section: type=${firstContent[1]} words=${wordCount(firstContent[2])}`);
    console.log(`    "${firstContent[2].slice(0, 200)}..."`);
  }

  // images / video
  const imgCount = (rec.match(/type:\s*["']image["']/g) ?? []).length;
  const vidCount = (rec.match(/type:\s*["']video["']/g) ?? []).length;
  const audioUrl = /audioUrl:/.test(rec);
  const videoUrl = /videoUrl:/.test(rec);
  console.log(`  in-body image blocks: ${imgCount}   video blocks: ${vidCount}   audioUrl: ${audioUrl}   videoUrl: ${videoUrl}`);

  // compound-question H2s (two or more '?' or 'and'/'or' joining clauses)
  const compound = h2s.filter((h) => (h.match(/\?/g) ?? []).length >= 2);
  console.log(`  H2s with 2+ question marks: ${compound.length}`);

  // FAQ
  const faqCount = (rec.match(/\{\s*q:\s*["'`]/g) ?? []).length;
  console.log(`  FAQ items: ${faqCount}`);
}

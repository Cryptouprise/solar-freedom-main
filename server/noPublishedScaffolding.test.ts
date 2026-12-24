import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * Guards against SEO-research scaffolding leaking into reader-facing copy.
 *
 * WHY THIS EXISTS
 * ---------------
 * Measured on 2 Dec 2026 against the built output: four INDEXABLE articles were
 * publishing the SEO mechanism itself as an H2, and two of them published a raw
 * keyword list as body copy.
 *
 *   las-vegas-solar-contract-trouble
 *     H2 "Search Intent This Page Captures" followed by five quoted keyword
 *     strings, one of which was "stop paying solar loan Nevada".
 *   tampa-solar-scam-questions
 *     H2 "Keywords This Page Targets" followed by five quoted keyword strings.
 *   miami-solar-problems-help
 *     H2 "The Real Miami Search Intent".
 *   bakersfield-solar-not-worth-it
 *     H2 "Search Intent Gold".
 *
 * A reader landing on the Las Vegas page saw a heading telling them which search
 * terms the page was built to capture. That is the opposite of the "this is a
 * real publication, these people know what they are doing" impression the page
 * exists to create, and the keyword list contradicted a standing owner rule
 * against stop-payment advice.
 *
 * WHY NO EXISTING GUARD CAUGHT IT
 * ------------------------------
 * The claim scanners look for factual and legal assertions; scaffolding is not a
 * claim. The duplication audit looks for similarity BETWEEN articles; this text
 * is unique. The snippet guards look at meta fields; this is body copy. So this
 * is a genuinely new class, not a gap in an existing one.
 *
 * This reads the BUILT output because that is what a reader and a crawler see.
 * If dist/public is absent the test skips rather than fails, so it cannot block
 * a clean checkout.
 */

const DIST = resolve(__dirname, "..", "dist", "public");
const BLOG = join(DIST, "blog");

/** Headings that name the SEO mechanism rather than the subject. */
const SCAFFOLDING_HEADING = /\b(?:search intent|target keyword|keywords? (?:this|the) page|this page captures|keyword research|serp)\b/i;

function builtBlogPages(): string[] {
  if (!existsSync(BLOG)) return [];
  return readdirSync(BLOG)
    .map((d) => join(BLOG, d, "index.html"))
    .filter((p) => existsSync(p));
}

function isIndexable(html: string): boolean {
  const m = html.match(/<meta name="robots" content="([^"]*)"/);
  return !!m && !m[1].includes("noindex");
}

/** Body text with tags and scripts removed, mirroring what a reader sees. */
function bodyText(html: string): string {
  const body = html.match(/<body[\s\S]*?<\/body>/);
  if (!body) return "";
  return body[0]
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ");
}

/** Pull just the h1-h3 text out of a page. */
function headings(html: string): string[] {
  return [...html.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/g)]
    .map((m) => m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

describe("no SEO scaffolding is published to readers", () => {
  const pages = builtBlogPages();

  it.skipIf(pages.length === 0)("no indexable article heading names the SEO mechanism", () => {
    const offenders: string[] = [];
    for (const page of pages) {
      const html = readFileSync(page, "utf8");
      if (!isIndexable(html)) continue;
      for (const h of headings(html)) {
        const m = h.match(SCAFFOLDING_HEADING);
        if (m) offenders.push(`${page.replace(DIST, "")} :: ${h} :: ${m[0]}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it.skipIf(pages.length === 0)("no indexable article publishes a quoted keyword list", () => {
    // The two real instances were list blocks where EVERY item was a short
    // phrase wrapped in straight double quotes, e.g. "cancel solar contract
    // Las Vegas".
    //
    // CALIBRATION NOTE. The first version of this test required only 3 quoted
    // query-like phrases anywhere on the page. It failed on 20+ pages that were
    // fine, because real articles legitimately quote short phrases in prose —
    // "Free Solar", "No Cost", "unfair or deceptive acts", "loss aversion".
    // Quoting a phrase is not the defect; publishing a LIST of search phrases
    // is. So the signal is now proximity: the quoted phrases must be adjacent,
    // separated by almost nothing but punctuation. Two real quotes from
    // different paragraphs will not pass that test.
    const NEARBY = 120; // characters
    const offenders: string[] = [];
    for (const page of pages) {
      const html = readFileSync(page, "utf8");
      if (!isIndexable(html)) continue;
      const body = bodyText(html);
      const matches = [...body.matchAll(/"([^"]{4,60})"/g)].map((m) => ({
        text: m[1],
        start: m.index ?? 0,
        end: (m.index ?? 0) + m[0].length,
      }));
      const queryLike = matches.filter(({ text: q }) => {
        const words = q.trim().split(/\s+/);
        if (words.length < 2 || words.length > 8) return false;
        if (/[.!?]$/.test(q.trim())) return false;
        return /^(?:[a-z]+\s+){1,7}[a-z]+$/i.test(q.trim());
      });
      // Count the longest run of query-like quotes that sit within NEARBY of
      // each other, allowing for the list punctuation between them.
      let run = 0;
      let best = 0;
      let runText: string[] = [];
      let bestText: string[] = [];
      for (let i = 0; i < queryLike.length; i++) {
        if (i === 0 || queryLike[i].start - queryLike[i - 1].end <= NEARBY) {
          run += 1;
          runText.push(queryLike[i].text);
        } else {
          run = 1;
          runText = [queryLike[i].text];
        }
        if (run > best) {
          best = run;
          bestText = [...runText];
        }
      }
      if (best >= 3) {
        offenders.push(`${page.replace(DIST, "")} :: ${bestText.slice(0, 5).join(" | ")}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it.skipIf(pages.length === 0)("the four repaired articles no longer contain the exact pre-fix strings", () => {
    // A guard that has never been seen to fail is not a guard. These are the
    // literal strings that were published before the fix, asserted absent.
    const preFix: Array<[string, string]> = [
      ["las-vegas-solar-contract-trouble", "Search Intent This Page Captures"],
      ["las-vegas-solar-contract-trouble", "stop paying solar loan Nevada"],
      ["tampa-solar-scam-questions", "Keywords This Page Targets"],
      ["miami-solar-problems-help", "The Real Miami Search Intent"],
      ["bakersfield-solar-not-worth-it", "Search Intent Gold"],
    ];
    const offenders: string[] = [];
    for (const [slug, needle] of preFix) {
      const page = join(BLOG, slug, "index.html");
      if (!existsSync(page)) continue;
      const body = bodyText(readFileSync(page, "utf8"));
      if (body.includes(needle)) offenders.push(`${slug} :: ${needle}`);
    }
    expect(offenders).toEqual([]);
  });
});

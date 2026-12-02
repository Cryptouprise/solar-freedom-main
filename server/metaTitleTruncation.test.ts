/**
 * Guards against authored metaTitles that the 70-character fitter has to cut.
 *
 * Why this exists when metaSnippet.test.ts already checks built titles:
 * that guard asserts the BUILT title is <= 70 chars and does not end in an
 * ellipsis. A title the fitter chopped mid-clause is both shorter than 70 and
 * free of ellipses, so it passed. Measured on the built site 2 Dec 2026, four
 * indexable articles shipped a <title> that disagreed with their own H1:
 *
 *   /blog/complete-solaria-complaints      "…Need to Know Before"
 *   /blog/solar-installer-out-of-business  "Solar Installer Went Out of Business?"
 *   /blog/solar-escalator-clause-what-it-is-how-to-fight
 *                                          "…How to Fight Annual Payment"
 *   /blog/solar-payment-shock-help         dropped "(2026)"
 *
 * This test works on SOURCE, so it fails at authoring time rather than after a
 * build, and it asserts the real invariant: every authored metaTitle already
 * fits the cap, so the fitter never has to cut anything.
 *
 * Deliberately NOT a "title ends on a suspicious word" heuristic. A first
 * version of this file did that and immediately produced a false positive on
 * "Nevada: How Much You Can Be Charged Before Solar Is Turned On", where the
 * final "On" is a phrasal verb and perfectly correct. A word list cannot tell a
 * chopped clause from a legitimate ending, so the built-output comparison below
 * checks the exact thing instead: the shipped title equals the authored one.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const DATA_DIR = path.resolve(process.cwd(), "client/src/data");
const ELIGIBILITY = path.resolve(process.cwd(), "shared/index-eligibility.json");
const DIST = path.resolve(process.cwd(), "dist/public");
const CAP = 70;

/** Strip comments so an explanatory comment can never satisfy an assertion. */
function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

type BlogRecord = { slug: string; metaTitle: string; file: string };

/**
 * Extract each record's OWN metaTitle by slicing the file between consecutive
 * `slug:` literals. A plain global regex attributes a neighbouring record's
 * title to the wrong slug, which is the exact error this test must avoid.
 */
function collectMetaTitles(): BlogRecord[] {
  const out: BlogRecord[] = [];
  const files = readdirSync(DATA_DIR).filter(
    (f) => f.startsWith("blog") && f.endsWith(".ts"),
  );
  for (const file of files) {
    const source = stripComments(readFileSync(path.join(DATA_DIR, file), "utf-8"));
    const slugHits = [...source.matchAll(/\bslug:\s*["'`]([a-z0-9-]+)["'`]/g)];
    for (let i = 0; i < slugHits.length; i += 1) {
      const start = slugHits[i].index ?? 0;
      const end =
        i + 1 < slugHits.length
          ? (slugHits[i + 1].index ?? source.length)
          : source.length;
      const chunk = source.slice(start, end);
      const m = chunk.match(/\bmetaTitle:\s*["'`]([\s\S]+?)["'`]\s*,/);
      if (!m) continue;
      out.push({
        slug: slugHits[i][1],
        metaTitle: m[1].replace(/\s+/g, " ").trim(),
        file,
      });
    }
  }
  return out;
}

const records = collectMetaTitles();
const bySlug = new Map(records.map((r) => [r.slug, r]));
const indexable: string[] = JSON.parse(readFileSync(ELIGIBILITY, "utf-8")).blogSlugs;

describe("authored metaTitles fit the 70-character cap without being cut", () => {
  it("finds metaTitles to check", () => {
    expect(records.length).toBeGreaterThan(50);
  });

  it("keeps every indexable article's metaTitle inside the fitter limit", () => {
    const offenders: string[] = [];
    for (const slug of indexable) {
      const record = bySlug.get(slug);
      if (!record) continue;
      if (record.metaTitle.length > CAP) {
        offenders.push(
          `${slug} :: ${record.metaTitle.length} chars :: ${record.metaTitle}`,
        );
      }
    }
    expect(offenders).toEqual([]);
  });

  it("ships each article's authored metaTitle unchanged, not a cut-down version", () => {
    if (!existsSync(DIST)) return; // a missing build is not a product defect
    const offenders: string[] = [];
    for (const slug of indexable) {
      const record = bySlug.get(slug);
      if (!record) continue;
      const file = path.join(DIST, "blog", slug, "index.html");
      if (!existsSync(file)) continue;
      const html = readFileSync(file, "utf-8");
      const title = html.match(/<title>(.*?)<\/title>/s);
      if (!title) continue;
      const shipped = title[1]
        .replace(/&amp;/g, "&")
        .replace(/\s+\|\s+Solar Freedom$/, "")
        .trim();
      if (shipped !== record.metaTitle) {
        offenders.push(
          `${slug}\n      authored: ${record.metaTitle}\n      shipped : ${shipped}`,
        );
      }
    }
    expect(offenders).toEqual([]);
  });

  it("reproduces the four known pre-fix titles as failures", () => {
    // A guard that has never been seen to fail is not a guard. These are the
    // exact authored strings that shipped truncated output before the fix, and
    // each one violates the cap assertion above.
    const preFix = [
      "Complete Solaria Complaints: What Homeowners Need to Know Before Signing",
      "Solar Installer Went Out of Business? Here is Your Step-by-Step Recovery Guide",
      "Solar Escalator Clause Explained \u2014 How to Fight Annual Payment Increases",
      "Solar Payment Shock: Why Your Solar Bill Is Higher Than Expected (2026)",
    ];
    expect(preFix.filter((t) => t.length > CAP)).toHaveLength(4);
    // And the fixed strings all pass it.
    const fixed = [
      "Complete Solaria Complaints: What to Know Before Signing",
      "Solar Installer Went Out of Business? Here is What to Do Next",
      "Solar Escalator Clause: How to Fight Annual Payment Increases",
      "Solar Payment Shock: Why Your Solar Bill Is Higher Than Expected",
    ];
    expect(fixed.filter((t) => t.length > CAP)).toEqual([]);
  });
});

/**
 * Pins which record wins when two blog files define the same slug.
 *
 * Why this exists. `blogPosts` is built by `dedupeBlogPosts([...])`, which keeps
 * the FIRST record for a slug and silently drops the rest. Measured on 2 Dec
 * 2026 there is exactly one duplicate in the blog data:
 *
 *   solar-contract-rescission-rights
 *     blog-articles-batch6.ts   (older, carries a blanket claim in its snippet)
 *     blog-extra.ts             (live: the one that actually ships)
 *
 * The batch6 record's metaDescription opens "You have 3 days to cancel any
 * solar contract". The live blog-extra record was deliberately rewritten to
 * avoid exactly that blanket statement, and it is the one readers get. Today's
 * exposure is therefore zero — but it is zero only because of the order the
 * spreads happen to appear in blog.ts. Reordering those spreads, or adding a
 * new file, would swap which record ships with no test failing anywhere.
 *
 * This test does not delete the older record, because removing content is a
 * separate editorial decision. It makes the current outcome explicit and
 * fails if that outcome changes.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const DATA_DIR = path.resolve(process.cwd(), "client/src/data");
const BLOG_INDEX = path.join(DATA_DIR, "blog.ts");

/** Strip comments so an explanatory comment can never satisfy an assertion. */
function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

type Record_ = { slug: string; file: string; metaTitle: string; metaDescription: string };

function collectBlogRecords(): Record_[] {
  const out: Record_[] = [];
  const files = readdirSync(DATA_DIR).filter(
    (f) => f.startsWith("blog") && f.endsWith(".ts") && f !== "blog.ts",
  );
  for (const file of files) {
    const source = stripComments(readFileSync(path.join(DATA_DIR, file), "utf-8"));
    const slugHits = [...source.matchAll(/\bslug:\s*["'`]([a-z0-9-]+)["'`]/g)];
    for (let i = 0; i < slugHits.length; i += 1) {
      const start = slugHits[i].index ?? 0;
      const end =
        i + 1 < slugHits.length ? (slugHits[i + 1].index ?? source.length) : source.length;
      const chunk = source.slice(start, end);
      const title = chunk.match(/\bmetaTitle:\s*["'`]([\s\S]+?)["'`]\s*,/);
      const desc = chunk.match(/\bmetaDescription:\s*["'`]([\s\S]+?)["'`]\s*,/);
      out.push({
        slug: slugHits[i][1],
        file,
        metaTitle: title ? title[1].replace(/\s+/g, " ").trim() : "",
        metaDescription: desc ? desc[1].replace(/\s+/g, " ").trim() : "",
      });
    }
  }
  return out;
}

const records = collectBlogRecords();

/** The one duplicate pair that exists, and the record that must win. */
const KNOWN_DUPLICATE = "solar-contract-rescission-rights";
const WINNING_FILE = "blog-extra.ts";
const LOSING_FILE = "blog-articles-batch6.ts";

describe("blog slug uniqueness", () => {
  it("has exactly one duplicate slug, and it is the documented one", () => {
    const counts = new Map<string, number>();
    for (const r of records) counts.set(r.slug, (counts.get(r.slug) ?? 0) + 1);
    const duplicates = [...counts.entries()]
      .filter(([, n]) => n > 1)
      .map(([slug]) => slug)
      .sort();
    expect(duplicates).toEqual([KNOWN_DUPLICATE]);
  });

  it("spreads the winning file before the losing file, so the winner ships", () => {
    const source = stripComments(readFileSync(BLOG_INDEX, "utf-8"));
    const winnerAt = source.indexOf("...extraBlogPosts");
    const loserAt = source.indexOf("...batch6Articles");
    expect(winnerAt).toBeGreaterThan(-1);
    expect(loserAt).toBeGreaterThan(-1);
    // dedupeBlogPosts keeps the FIRST record, so the winner must appear first.
    expect(winnerAt).toBeLessThan(loserAt);
  });

  it("keeps the blanket legal claim out of the record that actually ships", () => {
    const pair = records.filter((r) => r.slug === KNOWN_DUPLICATE);
    const winner = pair.find((r) => r.file === WINNING_FILE);
    const loser = pair.find((r) => r.file === LOSING_FILE);
    expect(winner).toBeDefined();
    expect(loser).toBeDefined();
    // The shipped snippet must not promise a blanket three-day right.
    expect(winner!.metaDescription).not.toMatch(/you have \d+ days to cancel any/i);
    // And the older record must still be the one carrying it, otherwise this
    // test is no longer describing reality and should be re-read.
    expect(loser!.metaDescription).toMatch(/you have \d+ days to cancel any/i);
  });

  it("shows the shipped page uses the winning record's title", () => {
    const pair = records.filter((r) => r.slug === KNOWN_DUPLICATE);
    const winner = pair.find((r) => r.file === WINNING_FILE)!;
    const html = readFileSync(
      path.resolve(process.cwd(), "dist/public/blog", KNOWN_DUPLICATE, "index.html"),
      "utf-8",
    );
    const title = html.match(/<title>(.*?)<\/title>/s);
    expect(title).not.toBeNull();
    const shipped = title![1].replace(/&amp;/g, "&").replace(/\s+\|\s+Solar Freedom$/, "").trim();
    expect(shipped).toBe(winner.metaTitle);
  });
});

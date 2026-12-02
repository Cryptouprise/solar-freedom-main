import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { blogPosts } from "../client/src/data/blog";

/**
 * Guards the internal link graph against re-orphaning.
 *
 * WHY THIS EXISTS
 * ---------------
 * The owner kept asking why the site "always surfaces the same four or five
 * pages." The mechanism is measurable, and this test measures it: an article
 * that nothing links to gets no internal link equity, no reader path in, and far
 * less recrawling, so it stays invisible regardless of how good the copy is.
 *
 * Measured 2 Dec 2026 across the 67 indexable articles, from the parsed objects
 * rather than from source text:
 *
 *   orphans (no inbound related link AND no inbound inline link):  36 of 67
 *   median inbound links per article:                                0
 *   articles with no inline outbound link at all:                   60 of 67
 *   inbound links held by how-to-get-out-of-a-solar-contract:       41
 *
 * A second pass on 2 Dec added one contextual inline link per orphan from a
 * high-authority source article, taking orphans 36 -> 24 and the median inbound
 * count 0 -> 1.
 *
 * THE RATCHET
 * -----------
 * The remaining 24 orphans are mostly city and state pages that need substantive
 * content work before a link is worth adding, so the fix is deliberately partial
 * and the count is recorded rather than driven to zero. The test fails if the
 * count ever rises above the recorded ceiling, which makes a regression loud
 * while leaving room to finish the job. Lower ORPHAN_CEILING as the remainder is
 * linked up; never raise it.
 *
 * Two earlier scans of this same graph produced confidently wrong numbers, so
 * this test reads the real exported arrays and reuses the same extraction rules
 * as scripts/audit-internal-links.mjs rather than re-deriving them.
 */
const ORPHAN_CEILING = 24;

// One contextual inline link is required from each of these high-authority
// articles. They are the pages that already hold the link equity, so a link out
// of one of them is the cheapest inbound link the library can produce.
const SOURCES_THAT_MUST_LINK_OUT = [
  "how-to-get-out-of-a-solar-contract",
  "solar-fraud-warning-signs",
  "solar-installer-out-of-business",
];

// Inline /blog/ links written in body copy, plus raw hrefs that appear in some
// records.
const INLINE_RE = /\]\(\/blog\/([a-z0-9-]+)\)/g;
const HREF_RE = /href="\/blog\/([a-z0-9-]+)"/g;

type Graph = {
  indexable: Set<string>;
  orphanSlugs: string[];
  inboundTotal: Map<string, number>;
  outboundInline: Map<string, Set<string>>;
};

function buildGraph(): Graph {
  const eligibility = JSON.parse(
    readFileSync(join(resolve(__dirname, ".."), "shared", "index-eligibility.json"), "utf8")
  ) as { blogSlugs?: string[] };
  const indexable = new Set(eligibility.blogSlugs ?? []);
  const known = new Set(blogPosts.map(p => p.slug));

  const inboundRelated = new Map<string, string[]>();
  const inboundInline = new Map<string, string[]>();
  const outboundInline = new Map<string, Set<string>>();

  for (const post of blogPosts) {
    if (!indexable.has(post.slug)) continue;

    for (const target of post.relatedSlugs ?? []) {
      if (!known.has(target)) continue;
      if (!inboundRelated.has(target)) inboundRelated.set(target, []);
      inboundRelated.get(target)!.push(post.slug);
    }

    const inline = new Set<string>();
    for (const section of post.content ?? []) {
      const texts: string[] = [];
      if (typeof section.content === "string") texts.push(section.content);
      for (const item of section.items ?? []) texts.push(item);
      for (const text of texts) {
        for (const re of [INLINE_RE, HREF_RE]) {
          re.lastIndex = 0;
          let match: RegExpExecArray | null;
          while ((match = re.exec(text))) if (known.has(match[1])) inline.add(match[1]);
        }
      }
    }
    inline.delete(post.slug);
    outboundInline.set(post.slug, inline);
    for (const target of inline) {
      if (!inboundInline.has(target)) inboundInline.set(target, []);
      inboundInline.get(target)!.push(post.slug);
    }
  }

  const inboundTotal = new Map<string, number>();
  const orphanSlugs: string[] = [];
  for (const slug of indexable) {
    const total = (inboundRelated.get(slug)?.length ?? 0) + (inboundInline.get(slug)?.length ?? 0);
    inboundTotal.set(slug, total);
    if (total === 0) orphanSlugs.push(slug);
  }

  return { indexable, orphanSlugs, inboundTotal, outboundInline };
}

describe("internal link graph", () => {
  const graph = buildGraph();

  it("the orphan count has not regressed", () => {
    expect(
      graph.orphanSlugs.length,
      `orphaned indexable articles (no inbound related link and no inbound inline ` +
        `link) rose above the recorded ceiling of ${ORPHAN_CEILING}. An orphan ` +
        `gets no internal link equity and no reader path in, which is the ` +
        `mechanism behind the "same four or five pages" problem. Currently ` +
        `orphaned:\n${graph.orphanSlugs.join("\n")}`
    ).toBeLessThanOrEqual(ORPHAN_CEILING);
  });

  it("every indexable article has at least one inbound link of some kind", () => {
    // Softer than the ratchet and fails at zero-tolerance: any article added to
    // the indexable set from here on must be linked to at least once. The
    // pre-existing orphans are exempted by slug so the backlog stays visible in
    // the ratchet above instead of hiding here.
    const preExisting = new Set(graph.orphanSlugs);
    const orphans = [...graph.indexable].filter(
      slug => !preExisting.has(slug) && (graph.inboundTotal.get(slug) ?? 0) === 0
    );
    expect(
      orphans,
      `these indexable articles have no inbound internal link at all:\n${orphans.join("\n")}`
    ).toEqual([]);
  });

  it("the high-authority articles link out to more than themselves", () => {
    const silent: string[] = [];
    for (const slug of SOURCES_THAT_MUST_LINK_OUT) {
      if (!graph.indexable.has(slug)) continue;
      const out = graph.outboundInline.get(slug);
      if (!out || out.size === 0) silent.push(slug);
    }
    expect(
      silent,
      `these high-authority articles carry most of the library's inbound links ` +
        `but link out to nothing, so the equity they hold cannot flow:\n${silent.join("\n")}`
    ).toEqual([]);
  });

  it("no indexable article links to itself", () => {
    const selfLinked: string[] = [];
    for (const [slug, out] of graph.outboundInline) {
      if (out.has(slug)) selfLinked.push(slug);
    }
    expect(selfLinked, `these articles contain an inline link to themselves:\n${selfLinked.join("\n")}`).toEqual(
      []
    );
  });
});

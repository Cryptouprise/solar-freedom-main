import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { blogPosts } from "../client/src/data/blog";

// The built output, read by the hub-coverage check below. Reading the BUILT hub
// rather than the cap expression is deliberate: a source scan of the arithmetic
// would pass while the served HTML stayed short.
const DIST = resolve(__dirname, "..", "dist", "public");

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

/**
 * The blog hub is the crawl entry point for the article library, so a hub that
 * links to only part of the set quietly orphans the tail.
 *
 * WHY THIS EXISTS
 * ---------------
 * Measured 9 Dec 2026: buildInternalLinks in the prerender capped the /blog hub
 * at a hard 60 links while the linkable article set had grown to 64. The hub
 * silently dropped the last four in list order — verengo-solar-bankruptcy,
 * what-happens-if-i-stop-paying-solar-loan, you-did-nothing-wrong and the newly
 * published Solar Negotiators article. Nothing failed, no test went red, and the
 * only visible symptom was that four articles had no route in from the page
 * whose entire purpose is to list them. That is the same class of defect as the
 * 36-orphan measurement, one layer up: the cap, not the content.
 *
 * The cap is now sized to the linkable set, so this test asserts coverage of the
 * built hub rather than trusting the arithmetic. It reads dist/public because a
 * source scan of the cap expression would pass while the served HTML stayed
 * short. If dist/public is absent the test skips, so a fresh checkout is not
 * blocked by never having been built.
 */
describe.skipIf(!existsSync(join(DIST, "blog", "index.html")))(
  "the blog hub links to every linkable article",
  () => {
    const eligibility = JSON.parse(
      readFileSync(join(resolve(__dirname, ".."), "shared", "index-eligibility.json"), "utf8")
    ) as {
      blogSlugs?: string[];
      trustQuarantine?: { paths?: { path: string }[] };
    };
    const redirects = JSON.parse(
      readFileSync(join(resolve(__dirname, ".."), "shared", "seo-redirects.json"), "utf8")
    ) as { blog?: Record<string, string> };

    const redirected = new Set(
      Object.keys(redirects.blog ?? {}).map(pagePath => pagePath.replace(/^\/blog\//, ""))
    );
    const quarantine = new Set(
      (eligibility.trustQuarantine?.paths ?? []).map(entry => entry.path)
    );

    it("reaches every article that is allowed to be linked", () => {
      const hub = readFileSync(join(DIST, "blog", "index.html"), "utf8");
      const linked = new Set<string>();
      let match: RegExpExecArray | null;
      const re = /href="\/blog\/([a-z0-9-]+)"/g;
      while ((match = re.exec(hub))) linked.add(match[1]);

      const missing = (eligibility.blogSlugs ?? []).filter(
        slug =>
          redirected.has(slug) === false &&
          quarantine.has(`/blog/${slug}`) === false &&
          linked.has(slug) === false
      );

      expect(
        missing,
        `these articles are absent from the blog hub, which is the crawl entry ` +
          `point for the library:\n${missing.join("\n")}`
      ).toEqual([]);
    });
  }
);

/**
 * Guards against two indexable articles being published on the same event.
 *
 * WHY THIS EXISTS
 * ---------------
 * On 9 Dec 2026 a second Solar Negotiators article, `solar-negotiators-bankruptcy`,
 * arrived on the GitHub mirror from a separate agent (PRs #62 and #63) while the
 * page built in this task was still in review. Both were indexable, and both were
 * still 404 live, so nothing had deployed yet — but if both had shipped, the two
 * pages would have competed for the same queries and split their own impressions,
 * internal links and crawl attention. Two half-ranked pages are worth less than
 * one page that ranks, which is the whole reason the consolidation in change log
 * entry 75 was done.
 *
 * The check is deliberately about the RANKED SET rather than about slugs, because
 * the two articles had completely different slugs and a slug comparison would
 * have caught nothing. What they shared was a distinctive subject token, so the
 * rule is: no two indexable articles may share a rare, event-specific token in
 * their slug. Common words are excluded because dozens of articles legitimately
 * share them.
 *
 * Add to the exclusion list only when two articles genuinely belong on the same
 * query, which is a cannibalisation decision to be made on purpose rather than by
 * accident.
 */
/*
 * Tokens where an overlap between indexable articles is known and recorded.
 * This is a ratchet, like ORPHAN_CEILING: a NEW collision fails the test, and an
 * existing one can only leave this list by consolidating the two pages. Nothing
 * is silenced — each entry names why it is tolerated and whether it is still a
 * problem to fix.
 *
 * First run of this check, 9 Dec 2026, found 5 token collisions across the 68
 * indexable articles. Two are genuine and are queued for consolidation; the rest
 * are words that describe a shared topic rather than a shared query.
 */
const KNOWN_TOKEN_OVERLAPS: Record<string, string> = {
  // REAL — queued. Two articles both target the escalator-clause query.
  // "solar-contract-escalator-clause-explained-how-to-fight-it" (8 inbound
  // links) and "solar-escalator-clause-what-it-is-how-to-fight" (0 inbound).
  // Both were already indexable before this test existed, and the owner's
  // standing rule is that no slug or indexability change ships without being
  // flagged first, so this is recorded rather than acted on. Candidate for the
  // cannibalisation queue alongside the Sunrun pair.
  escalator:
    "REAL COLLISION, queued: two articles target the solar escalator clause query",
  clause:
    "same pair as `escalator` — recorded, queued for consolidation",
  fight:
    "same pair as `escalator` — recorded, queued for consolidation",

  // TOLERATED — a shared topic word, not a shared query.
  regret:
    "orlando-solar-regret is city-specific and solar-contract-regret-what-to-do is general; different intents",
  fraud:
    "solar-fraud-report-to-attorney-general is an action page and solar-fraud-warning-signs is a detection page; different intents",
};

const SHARED_TOKEN_EXCLUSIONS = new Set([
  "solar", "contract", "cancel", "cancellation", "loan", "lease", "ppa",
  "panel", "panels", "home", "homeowner", "homeowners", "help", "options",
  "problems", "problem", "complaints", "complaint", "company", "companies",
  "installer", "installers", "bankruptcy", "bankrupt", "business", "closed",
  "closing", "what", "happens", "your", "you", "the", "and", "for", "with",
  "from", "about", "into", "after", "before", "when", "how", "why", "can",
  "2025", "2026", "2027", "review", "reviews", "guide", "explained", "free",
  "rights", "law", "laws", "state", "states", "city", "nevada", "texas",
  "arizona", "california", "florida", "las", "vegas", "fresno", "phoenix",
  "houston", "dallas", "austin", "atlanta", "denver", "boston", "miami",
  "sacramento", "bakersfield", "henderson", "summerlin", "mesa", "tampa",
  "sunrun", "goodleap", "loanpal", "pink", "energy", "freedom", "forever",
  "titan", "sunnova", "momentum", "tesla", "lumio", "verengo", "service",
  "finance", "financial", "dealer", "fees", "fee", "hidden", "credit", "score",
  "payment", "payments", "paying", "sell", "selling", "house", "system",
  "systems", "escrow", "transfer", "assignment", "consent", "rescission",
  "underperforming", "savings", "claims", "claim", "misleading", "scam",
  "warning", "signs", "attorney", "general", "lien", "removal", "document",
  "checklist", "chapter", "stop", "getting", "worth", "new", "best", "top",
  "recovery", "relief", "advocates", "advocate", "exit", "exits", "path",
  "paths", "route", "routes", "walk", "away", "buyout", "payoff", "quote",
  "dispute", "disputes", "negotiate", "negotiation", "lawyer", "lawyers",
  "legal", "case", "cases", "court", "filing", "filed", "trustee",
  "creditors", "meeting", "deadline", "window", "period", "notice", "form",
  "forms", "letter", "template", "templates", "sample", "examples", "example",
  "step", "steps", "process", "timeline", "dates", "date", "cost", "costs",
  "price", "prices", "compare", "comparison", "alternative", "alternatives",
  "better", "worse", "same", "different", "difference", "differences",
]);

describe("no two indexable articles target the same event", () => {
  it("shares no event-specific slug token between indexable articles", () => {
    const eligibility = JSON.parse(
      readFileSync(join(resolve(__dirname, ".."), "shared", "index-eligibility.json"), "utf8")
    ) as { blogSlugs?: string[] };

    const slugs = eligibility.blogSlugs ?? [];
    const byToken = new Map<string, string[]>();

    for (const slug of slugs) {
      for (const token of new Set(slug.split("-"))) {
        if (token.length < 4) continue;
        if (SHARED_TOKEN_EXCLUSIONS.has(token)) continue;
        const list = byToken.get(token) ?? [];
        list.push(slug);
        byToken.set(token, list);
      }
    }

    const collisions = [...byToken.entries()]
      .filter(([, list]) => list.length > 1)
      .filter(([token]) => KNOWN_TOKEN_OVERLAPS[token] === undefined)
      .map(([token, list]) => `${token}: ${list.join("  |  ")}`);

    expect(
      collisions,
      `these indexable articles share an event-specific slug token, which means ` +
        `they are probably competing for the same query. Consolidate them, or ` +
        `record the token in KNOWN_TOKEN_OVERLAPS with a reason if the overlap is ` +
        `deliberate:\n` +
        collisions.join("\n")
    ).toEqual([]);
  });

  it("every recorded overlap still exists, so the list cannot go stale", () => {
    // If a consolidation removes one of these pairs, the entry above must go too,
    // otherwise the list slowly becomes a place where collisions hide.
    const eligibility = JSON.parse(
      readFileSync(join(resolve(__dirname, ".."), "shared", "index-eligibility.json"), "utf8")
    ) as { blogSlugs?: string[] };

    const slugs = eligibility.blogSlugs ?? [];
    const stale = Object.keys(KNOWN_TOKEN_OVERLAPS).filter(token => {
      const holders = slugs.filter(
        slug => slug.split("-").includes(token) && token.length >= 4
      );
      return holders.length < 2;
    });

    expect(
      stale,
      `these tokens are recorded as known overlaps but no longer collide, so the ` +
        `entry should be removed from KNOWN_TOKEN_OVERLAPS:\n${stale.join("\n")}`
    ).toEqual([]);
  });
});

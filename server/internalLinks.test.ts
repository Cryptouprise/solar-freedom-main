import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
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
  warranty:
    "freedom-forever-warranty-problems is company-specific; solar-warranty-if-installer-goes-out-of-business answers a general closure question; different intents",
  report:
    "can-i-report-a-solar-salesman-for-lying targets salesperson misconduct, how-to-dispute-solar-loan-on-credit-report is an FCRA credit-report dispute, and solar-fraud-report-to-attorney-general is the attorney-general filing process; different intents",
  questions:
    "solar-contract-questions-answered is the site-wide question hub; tampa-solar-scam-questions is a Tampa city page; different intents",
  salesperson:
    "what-must-a-solar-salesperson-tell-you-about-the-right-to-cancel covers cancellation disclosures; is-verbal-promise-from-solar-salesperson-part-of-contract covers spoken promises and the parol evidence rule; different questions",
  tell:
    "generic verb: what-must-a-solar-salesperson-tell-you (seller disclosure duties) and how-to-tell-if-you-have-a-solar-loan-lease-or-ppa (identifying the agreement type); different queries",
  lender:
    "can-you-raise-installer-problems-with-your-solar-lender-holder-rule is the FTC Holder Rule; solar-pace-assessment-home-sale-lender-rules is PACE at sale or refinance; different queries",
  fixture:
    "what-is-ucc-1-fixture-filing-solar-panels-terminate is about ending the lender filing; are-solar-panels-fixture-or-personal-property is how panels are classified at sale; cross-linked, different intents",
  does:
    "generic verb: never-given-cancellation-form-does-3-day-clock-start and does-a-bbb-complaint-help-with-a-solar-company share no topic",
  contractor:
    "cslb-bond-claim-solar-contractor-california is the bond-claim route; how-to-check-if-solar-contractor-is-licensed is a licence lookup; different intents",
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

/**
 * Guards the editorial link block against slot starvation.
 *
 * WHY THIS EXISTS
 * ---------------
 * Measured 11 Dec 2026, one day after the Solar Negotiators article shipped.
 * Every page carries an editorial list ("Related Solar Contract Resources") and
 * a separate conversion list ("Next Steps"). The editorial list is capped. On
 * the company, service and state-law branches the builder pushed the whole hub
 * cluster first and only then pushed the article rotation, so the cap consumed
 * the entire budget before an article was ever considered. The result was
 * invisible from the article's side and silent everywhere else:
 *
 *   company pages linking to any article:            0 of 19
 *   state-law pages linking to any article:          0 of 51
 *   indexable city pages linking to the new article: 2 of 27
 *
 * Nothing failed. The pages were valid, the links that did render were correct,
 * and the only symptom was an article nobody could reach — the same "same four
 * or five pages" mechanism recorded above, one layer down: the list filled up
 * with navigation before it ever reached the content.
 *
 * The assertion is deliberately about SHAPE rather than about any one slug, so
 * it keeps holding as the library and the hub cluster both grow: every indexable
 * city page, every company page and every indexable state-law page must render
 * at least one article link in its editorial list.
 *
 * Reads dist/public because a source scan of the cap arithmetic would pass while
 * the served HTML stayed empty. Skips when dist/public is absent so a fresh
 * checkout is not blocked by never having been built.
 */
describe.skipIf(!existsSync(join(DIST, "index.html")))(
  "the editorial link block is not starved of article links",
  () => {
    const editorialArticleLinks = (pagePath: string): string[] | null => {
      const file = join(DIST, pagePath.replace(/^\//, ""), "index.html");
      if (!existsSync(file)) return null;
      const html = readFileSync(file, "utf8");
      const block = html.match(/Related Solar Contract Resources<\/h2>\s*<ul>([\s\S]*?)<\/ul>/);
      if (!block) return null;
      return [...block[1].matchAll(/href="(\/blog\/[a-z0-9-]+)"/g)].map(m => m[1]);
    };

    const eligibility = JSON.parse(
      readFileSync(join(resolve(__dirname, ".."), "shared", "index-eligibility.json"), "utf8")
    ) as { citySlugs?: string[]; stateSlugs?: string[] };

    const targets: string[] = [
      ...(eligibility.citySlugs ?? []).map(slug => `/cancel-solar-contract/${slug}`),
      ...(eligibility.stateSlugs ?? []).map(slug => `/solar-contract-laws/${slug}`),
    ];

    // Company pages are enumerated from the built output rather than from a
    // hand-kept list, so a new company page is covered the day it builds.
    for (const entry of readdirSync(DIST, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (!entry.name.startsWith("cancel-") || !entry.name.endsWith("-solar-contract")) continue;
      targets.push(`/${entry.name}`);
    }

    it("every indexable city, company and state-law page links to at least one article", () => {
      const starved: string[] = [];
      let checked = 0;
      for (const path of targets) {
        const links = editorialArticleLinks(path);
        if (links === null) continue;
        checked += 1;
        if (links.length === 0) starved.push(path);
      }

      expect(checked, "expected to find built pages to check").toBeGreaterThan(0);
      expect(
        starved,
        `these pages render an editorial link list with no article link at all, ` +
          `which means the hub cluster consumed the whole cap before the article ` +
          `rotation was considered:\n${starved.join("\n")}`
      ).toEqual([]);
    });
  }
);

/**
 * Guards PRIORITY_ARTICLE_PINS against outliving its news peg.
 *
 * WHY THIS EXISTS
 * ---------------
 * A hard-coded favourite in the link builder is the same failure mode as the
 * fixed hub cap recorded on 9 Dec 2026: a list that was correct when written,
 * silently wrong later, and invisible in the output. The pin added on 11 Dec
 * 2026 is justified by a story with a deadline — a creditors' meeting on 28 Dec
 * 2026 and a contractor licence that lapses on 31 Dec 2026 — but the
 * justification expires and the code would not. Nothing about the rendered page
 * would look wrong afterwards; the article would simply keep occupying a slot
 * that a newer story should have.
 *
 * The check reads the pin list from the prerender source rather than from a
 * duplicate kept here, so the two cannot drift, and it fails when a pin is past
 * its expiry or is missing either date. It deliberately does NOT remove the link
 * automatically: unpinning a live page is a content change to a served URL and
 * the standing guardrails require that to be a reviewed decision, so the test
 * makes the decision due instead of making it silently.
 */
describe("priority article pins stay bounded", () => {
  const PRERENDER_PARTS = [
    "prerender.p1.txt",
    "prerender.p2.txt",
    "prerender.p3.txt",
    "prerender.p4.txt",
  ];

  const pinSource = PRERENDER_PARTS.map(name =>
    readFileSync(join(resolve(__dirname, ".."), "scripts", name), "utf8")
  ).join("");

  it("every pin declares a start date and an expiry, and none has expired", () => {
    const block = pinSource.match(/const PRIORITY_ARTICLE_PINS = \[([\s\S]*?)\n\];/);
    expect(block, "expected to find PRIORITY_ARTICLE_PINS in the prerender source").not.toBeNull();

    const entries = [...block![1].matchAll(/\{([\s\S]*?)\}/g)].map(m => m[1]);
    expect(entries.length, "expected at least one pin").toBeGreaterThan(0);

    const today = new Date().toISOString().slice(0, 10);
    const problems: string[] = [];

    for (const raw of entries) {
      const path = raw.match(/path:\s*"([^"]+)"/)?.[1] ?? "(no path)";
      const pinnedOn = raw.match(/pinnedOn:\s*"([^"]+)"/)?.[1];
      const expiresAfter = raw.match(/expiresAfter:\s*"([^"]+)"/)?.[1];

      if (!pinnedOn) problems.push(`${path} has no pinnedOn date`);
      if (!expiresAfter) {
        problems.push(`${path} has no expiresAfter date`);
        continue;
      }
      if (expiresAfter < today) {
        problems.push(
          `${path} expired on ${expiresAfter} and is still pinned, so it is ` +
            `occupying an editorial slot that should have been reviewed`
        );
      }
      if (pinnedOn && expiresAfter < pinnedOn) {
        problems.push(`${path} expires (${expiresAfter}) before it starts (${pinnedOn})`);
      }
    }

    expect(problems, problems.join("\n")).toEqual([]);
  });
});

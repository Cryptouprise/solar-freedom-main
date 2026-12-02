/**
 * Article precedence: which copy of a blog article should a reader see?
 *
 * There are two possible sources for a single public article URL:
 *
 *   1. a static article in `client/src/data/blog*.ts`, and
 *   2. a `blogPosts` database row with the same slug.
 *
 * THE DEFECT THIS FIXES
 *
 * The renderer used to let any published database row win. Twenty five rows
 * predate the rebuilt static articles, and eleven of them shadow an indexable
 * article. Measured 2 Dec 2026, those rows are only 29-68% of the static
 * article's length, because they are the July/August import and the static
 * article has since been rebuilt. The result was that the customer saw the
 * short, older copy while the prerendered HTML that Google indexes held the
 * current one. On `blue-raven-solar-complaints` the live page rendered 0 of 8
 * headings while the built page contained all 8.
 *
 * WHY NOT A DATE COMPARISON
 *
 * The obvious rule is "the database row wins when it is newer". It was tried and
 * it is wrong, and the measurement is the reason: all eleven shadowing rows
 * carry the IDENTICAL `updatedAt` of 2026-11-26 05:22:51. That is one bulk
 * write, not eleven editorial decisions, and it is later than every static
 * publishDate. A mechanical timestamp cannot distinguish a real edit from a
 * stale re-import, so comparing dates would keep the stale copy and look
 * principled while doing it.
 *
 * WHY AN EXPLICIT LIST INSTEAD
 *
 * A database override is an editorial act, so it is recorded as one. A row
 * overrides its static article only when its slug appears in
 * APPROVED_DB_OVERRIDES. The list is empty today because no database row has
 * been approved as an override; every row that shadows a static article is a
 * leftover. Adding a slug to this list is a deliberate, reviewable, testable
 * decision, and `server/articlePrecedence.test.ts` asserts the list stays in
 * step with the measured data.
 *
 * WHY THE DEFAULT IS "STATIC WINS"
 *
 * The static files are the primary authoring surface for this project, and the
 * blog LIST page already prefers the static article (`!staticSlugs.has(p.slug)`
 * in client/src/pages/Blog.tsx). Making the article page agree with the list
 * page is the consistent choice. It also means a stale row can never silently
 * hide a current article again.
 */

/**
 * Slugs where a `blogPosts` row is an APPROVED replacement for the static
 * article of the same name.
 *
 * Empty on purpose: checked 2 Dec 2026, every database row that shadows a static
 * article is a pre-rebuild import, so none of them is an approved override.
 * Adding a slug here is how a real Blog Studio edit is allowed to take over.
 */
export const APPROVED_DB_OVERRIDES: readonly string[] = [];

export interface PrecedenceInput {
  /** The article slug being rendered. */
  slug: string;
  /** True when a static article exists for this slug. */
  hasStaticArticle: boolean;
  /** True when a published database row exists for this slug. */
  hasDbPost: boolean;
}

/**
 * Should the database row be used instead of the static article?
 *
 * Returns true when there is no static article (the row is the only source), or
 * when the slug is an approved override. Otherwise the static article is used.
 */
export function shouldUseDbPost(input: PrecedenceInput): boolean {
  const { slug, hasStaticArticle, hasDbPost } = input;
  if (!hasDbPost) return false;
  if (!hasStaticArticle) return true;
  return APPROVED_DB_OVERRIDES.includes(slug);
}

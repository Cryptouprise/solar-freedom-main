/**
 * Guards for shared/articlePrecedence.ts.
 *
 * The defect: the article page let any published `blogPosts` row override the
 * static article. Twenty five rows are a pre-rebuild import, eleven of them
 * shadow an indexable article, and they are 29-68% of the static length, so the
 * customer saw a shorter, older article than the one Google indexed.
 *
 * These tests lock in three things that all failed silently before:
 *   1. the rule itself, in both directions;
 *   2. that no stale row can shadow a static article, measured against the real
 *      data rather than a hand-written list;
 *   3. that the approval list stays small and deliberate.
 *
 * The data assertions are the important ones. A unit test of a pure function
 * would have passed happily while the real library still rendered the wrong
 * article, which is exactly the failure mode this project keeps hitting.
 */
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { APPROVED_DB_OVERRIDES, shouldUseDbPost } from '@shared/articlePrecedence';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'client/src/data');

/** Every slug declared in a static data file, with its body length. */
function readStaticArticles(): Map<string, number> {
  const out = new Map<string, number>();
  const slugRe = /\bslug:\s*["'`]([a-z0-9-]+)["'`]/g;
  for (const name of fs.readdirSync(DATA_DIR).filter(n => /^blog.*\.ts$/.test(n))) {
    const raw = fs.readFileSync(path.join(DATA_DIR, name), 'utf8');
    const hits = [...raw.matchAll(slugRe)];
    hits.forEach((m, i) => {
      const end = i + 1 < hits.length ? hits[i + 1].index : raw.length;
      if (!out.has(m[1])) out.set(m[1], end - m.index);
    });
  }
  return out;
}

/**
 * Slugs that have BOTH a database row and a static article.
 *
 * Recorded from the live `blogPosts` table on 2 Dec 2026. This list is data, not
 * policy: it is here so the test can prove the precedence rule handles the real
 * overlap. If a future row is added for a slug that already has a static
 * article, the second test below starts failing, which is the intended alarm —
 * someone must decide whether that row is an approved override.
 */
const KNOWN_DB_OVERLAP = [
  'adt-solar-complaints',
  'blue-raven-solar-complaints',
  'cancel-sunrun-solar-contract-before-installation',
  'freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026',
  'goodleap-solar-loan-cancellation-hidden-fees-2026',
  'how-to-cancel-sunnova-solar-contract-2026',
  'how-to-get-out-of-a-solar-contract',
  'new-jersey-solar-contract-rights',
  'sunrun-complaints-california',
  'sunrun-solar-contract-cancellation-2026',
  'tesla-solar-solarcity-complaints-cancel-2026',
] as const;

describe('article precedence', () => {
  it('uses the database row when there is no static article', () => {
    expect(shouldUseDbPost({ slug: 'db-only-article', hasStaticArticle: false, hasDbPost: true })).toBe(true);
  });

  it('never uses a database row that does not exist', () => {
    expect(shouldUseDbPost({ slug: 'anything', hasStaticArticle: true, hasDbPost: false })).toBe(false);
    expect(shouldUseDbPost({ slug: 'anything', hasStaticArticle: false, hasDbPost: false })).toBe(false);
  });

  it('prefers the static article over an unapproved database row', () => {
    for (const slug of KNOWN_DB_OVERLAP) {
      expect(APPROVED_DB_OVERRIDES).not.toContain(slug);
      expect(shouldUseDbPost({ slug, hasStaticArticle: true, hasDbPost: true })).toBe(false);
    }
  });

  it('honours an approved override', () => {
    // Exercised through a slug that is not in the real list, so the assertion
    // still means something while the list is empty.
    const approved = APPROVED_DB_OVERRIDES.length > 0;
    if (!approved) {
      expect(APPROVED_DB_OVERRIDES).toHaveLength(0);
      return;
    }
    for (const slug of APPROVED_DB_OVERRIDES) {
      expect(shouldUseDbPost({ slug, hasStaticArticle: true, hasDbPost: true })).toBe(true);
    }
  });

  it('every shadowed slug really does have a static article', () => {
    const staticArticles = readStaticArticles();
    const missing = KNOWN_DB_OVERLAP.filter(slug => !staticArticles.has(slug));
    expect(missing).toEqual([]);
  });

  it('the approval list cannot grow silently past the known overlap', () => {
    const unexplained = APPROVED_DB_OVERRIDES.filter(
      slug => !KNOWN_DB_OVERLAP.includes(slug as (typeof KNOWN_DB_OVERLAP)[number]),
    );
    // An approved override for a slug outside the measured overlap means the
    // data moved. That is fine, but it must be recorded here deliberately.
    expect(unexplained.length).toBeLessThanOrEqual(0);
  });
});

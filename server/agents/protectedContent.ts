/**
 * protectedContent.ts — hard site guardrails for automated page edits.
 *
 * Every agent executor that edits a live page funnels through these checks
 * (resolveTarget before any model call, and again on the final proposed patch
 * right before the database write). They are intentionally blunt:
 *
 *  1. GoodLeap freeze. Until 2026-12-24 00:00 America/Denver no automated
 *     change may touch a page whose slug or stored content mentions GoodLeap,
 *     and no patch may introduce GoodLeap text into any page.
 *  2. Indexability/identity freeze. Automation may only change body content,
 *     meta title, meta description and FAQ items. It never changes slugs,
 *     canonical URLs, publication state, or robots/noindex directives — and a
 *     patch whose text smuggles in robots/canonical markup is rejected.
 */

/** 2026-12-24 00:00 in America/Denver (MST, UTC-7). */
export const GOODLEAP_FREEZE_UNTIL = new Date("2026-12-24T07:00:00.000Z");

/** The only blogPosts columns an automated executor may write. */
export const AUTOMATION_WRITABLE_FIELDS = ["content", "metaTitle", "metaDescription", "faqItems"] as const;

const GOODLEAP = /good[\s_-]*leap/i;
const INDEXABILITY_MARKUP = [
  /<meta\b[^>]*\bname\s*=\s*["']?(?:robots|googlebot|bingbot)\b/i,
  /<link\b[^>]*\brel\s*=\s*["']?canonical\b/i,
  /\bnoindex\b/i,
  /x-robots-tag/i,
];

/** Returns a block reason while the GoodLeap freeze is active and any text mentions GoodLeap. */
export function goodLeapFreezeReason(texts: unknown[], now: number = Date.now()): string | null {
  if (!Number.isFinite(now) || now >= GOODLEAP_FREEZE_UNTIL.getTime()) return null;
  const hit = texts.some(text => typeof text === "string" && GOODLEAP.test(text));
  return hit
    ? "GoodLeap content is frozen until 2026-12-24 (America/Denver). Automated changes to GoodLeap pages, or that add GoodLeap text, are blocked."
    : null;
}

/** Block reason if a target page is GoodLeap-related (slug or any stored text). */
export function protectedTargetReason(
  slug: string,
  post: Partial<Record<"title" | "metaTitle" | "metaDescription" | "content" | "excerpt" | "faqItems", unknown>>,
  now: number = Date.now()
): string | null {
  return goodLeapFreezeReason([slug, post.title, post.metaTitle, post.metaDescription, post.content, post.excerpt, post.faqItems], now);
}

/** Final check on a proposed patch, immediately before it is written. */
export function protectedPatchReason(
  target: { slug: string; post: Parameters<typeof protectedTargetReason>[1] },
  fields: Record<string, unknown>,
  now: number = Date.now()
): string | null {
  const keys = Object.keys(fields);
  const illegal = keys.filter(key => !(AUTOMATION_WRITABLE_FIELDS as readonly string[]).includes(key));
  if (illegal.length)
    return `Automated edits may not change ${illegal.join(", ")}. Slugs, canonical URLs, publication and robots/noindex are never changed by agents.`;
  const values = keys.map(key => fields[key]);
  for (const value of values) {
    if (typeof value !== "string") continue;
    const before = Object.values(target.post).filter((v): v is string => typeof v === "string").join("\n");
    for (const pattern of INDEXABILITY_MARKUP) {
      // Only reject markup the patch would introduce; pre-existing prose is the owner's.
      if (pattern.test(value) && !pattern.test(before))
        return "Patch introduces robots/noindex/canonical markup. Indexability is never changed by agents.";
    }
  }
  return protectedTargetReason(target.slug, target.post, now) ?? goodLeapFreezeReason(values, now);
}

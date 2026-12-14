/**
 * Article heroCredential guards.
 *
 * WHY THIS EXISTS — two defects, one root cause each, both found 14 Dec 2026.
 *
 * DEFECT 1 — a credential that named the wrong company's sources.
 * The ADT article shipped `heroCredential` text reading "Source-checked against
 * ADT's own announcements ... and Tesla's published billing, transfer, warranty
 * and contact pages". It was written by adapting the Tesla article's credential
 * during the 11 Dec retrofit, and the source list travelled with the copy. The
 * page therefore told readers it had been checked against a different company's
 * documentation than the one it is about. Nothing in the build, the typecheck or
 * the test suite could see it, because the string was well-formed and the field
 * rendered correctly — it was simply false.
 *
 * DEFECT 2 — a comment between a field name and its value silently dropped it.
 * `readStringAfterColon` in the prerender skipped whitespace but not comments, so
 * adding an explanatory `//` line above the corrected credential made the field
 * return null and vanish from the built page. The source looked right and the
 * build reported success. A silent field drop is worse than a parse failure.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist/public';
const DATA_DIR = 'client/src/data';

/** Company names that must not appear in another company's credential. */
const COMPANIES = [
  'Tesla', 'ADT', 'Sunrun', 'GoodLeap', 'Blue Raven', 'Sunnova', 'Sunpro',
  'Solar Negotiators', 'Mosaic', 'Lumio', 'Pink Energy', 'Freedom Forever',
  'Titan', 'SunPower', 'Sunlight Financial',
];

/** A page is "about" a company if the company name appears in its slug. */
function slugIsAbout(slug: string, company: string): boolean {
  const c = company.toLowerCase().replace(/[^a-z0-9]/g, '');
  const s = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
  return s.includes(c);
}

describe('article credentials', () => {
  it('never names a company the article is not about', () => {
    if (!fs.existsSync(DIST)) {
      console.warn('dist/ not built; skipping');
      return;
    }
    const blogDir = path.join(DIST, 'blog');
    const offenders: string[] = [];
    for (const slug of fs.readdirSync(blogDir)) {
      const file = path.join(blogDir, slug, 'index.html');
      if (!fs.existsSync(file)) continue;
      const html = fs.readFileSync(file, 'utf8');
      const m = html.match(/data-article-credential>([\s\S]*?)<\/p>/);
      if (!m) continue;
      const cred = m[1];
      for (const company of COMPANIES) {
        if (!cred.toLowerCase().includes(company.toLowerCase())) continue;
        // Skip a company that is genuinely part of this article's subject matter.
        if (slugIsAbout(slug, company)) continue;
        // Sunpro is named inside the ADT story deliberately (separate BBB file).
        if (company === 'Sunpro' && slug.includes('adt')) continue;
        offenders.push(`${slug} -> names ${company}`);
      }
    }
    expect(offenders, `credential names an unrelated company: ${offenders.join('; ')}`).toEqual([]);
  });

  it('keeps every declared heroCredential present in the built page', () => {
    if (!fs.existsSync(DIST)) {
      console.warn('dist/ not built; skipping');
      return;
    }
    // Find every slug that declares a heroCredential in source...
    const declared: string[] = [];
    for (const f of fs.readdirSync(DATA_DIR)) {
      if (!f.endsWith('.ts')) continue;
      const src = fs.readFileSync(path.join(DATA_DIR, f), 'utf8');
      for (const m of src.matchAll(/slug:\s*["'`]([^"'`]+)["'`][\s\S]{0,400}?heroCredential:/g)) {
        declared.push(m[1]);
      }
    }
    expect(declared.length, 'expected at least one article to declare a heroCredential').toBeGreaterThan(0);

    // ...and assert each one actually reaches the built output.
    const missing: string[] = [];
    for (const slug of declared) {
      const file = path.join(DIST, 'blog', slug, 'index.html');
      if (!fs.existsSync(file)) continue;
      const html = fs.readFileSync(file, 'utf8');
      if (!html.includes('data-article-credential>')) missing.push(slug);
    }
    expect(missing, `declared a heroCredential but the built page has none: ${missing.join('; ')}`).toEqual([]);
  });

  it('prerender skips comments between a field name and its value', () => {
    // The source of the fix must stay in place. If someone removes the comment
    // handling, defect 2 returns silently.
    const p1 = fs.readFileSync('scripts/prerender.p1.txt', 'utf8');
    const fn = p1.slice(
      p1.indexOf('function readStringAfterColon'),
      p1.indexOf('function findStringProp'),
    );
    expect(fn, 'readStringAfterColon not found').toContain('readStringAfterColon');
    expect(fn, 'comment skipping removed from readStringAfterColon').toMatch(/content\[i\] === "\/" && content\[i \+ 1\] === "\/"/);
    // Block comments are matched as separate characters, so assert on the
    // close-tag search rather than on a contiguous "/*" that never appears.
    expect(fn, 'block-comment skipping removed').toContain('content.indexOf("*/"');
  });

  it('the assembled prerender actually carries the comment handling', () => {
    // Editing a part file is not enough: the assembler only regenerates when a
    // part is newer than the assembled file, and a stale assembled copy is a
    // trap that has bitten this project before.
    const assembled = fs.readFileSync('scripts/prerender.assembled.mjs', 'utf8');
    const fn = assembled.slice(
      assembled.indexOf('function readStringAfterColon'),
      assembled.indexOf('function findStringProp'),
    );
    expect(fn, 'assembled copy is stale — run the build after touching a part file').toMatch(/content\[i\] === "\/" && content\[i \+ 1\] === "\/"/);
  });
});

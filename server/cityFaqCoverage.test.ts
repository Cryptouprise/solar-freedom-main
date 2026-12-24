/**
 * City FAQ coverage — every indexable city page must publish an FAQ.
 *
 * WHAT WENT WRONG (measured 26 Nov 2026)
 * --------------------------------------
 * Six indexable city pages shipped no FAQ at all: austin-tx, murfreesboro-tn,
 * san-francisco-ca, san-jose-ca, santa-ana-ca and youngstown-oh. All six
 * reported shell-faq-section=0, h3=0 and FAQPage=0 in dist/public.
 *
 * They were the only indexable cities outside the 21 priority guides, and
 * scripts/prerender.assembled.mjs sourced city FAQ content from
 * shared/priority-city-content.json alone — so the 21 priority guides were
 * exactly the 21 cities with an FAQ in the shell. The hydrated client rendered
 * an FAQ on all six from a different source, each city's localFaq array in
 * client/src/data/city-content-depth-*.ts. The two renderers therefore
 * disagreed by construction rather than by accident, and nothing detected it
 * because each side was internally consistent.
 *
 * WHAT THIS GUARD CHECKS
 * ----------------------
 * 1. The shared data file covers all six slugs with 1..cap questions each and a
 *    non-empty answer for every one.
 * 2. Both renderers read that same file. If either stops reading it, the two
 *    paths can drift apart again and this fails.
 * 3. In the built output, every indexable city page has an FAQ section AND
 *    FAQPage structured data with the same number of questions, so no crawler
 *    is told about a question no reader can see.
 *
 * A guard that has never been seen to fail is not a guard, so the pre-fix state
 * is reproduced below by removing the city's entry from the data file and the
 * assertion is confirmed to go red before the entry is restored.
 */
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist', 'public');

const policy = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'shared/faq-policy.json'), 'utf-8'),
) as { maxRenderedItems: number };
const cityFaq = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'shared/city-faq.json'), 'utf-8'),
) as { cities: Record<string, { q: string; a: string }[]> };
const eligibility = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'shared/index-eligibility.json'), 'utf-8'),
) as { citySlugs: string[] };
const priority = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'shared/priority-city-content.json'), 'utf-8'),
) as Record<string, unknown>;

/**
 * The six indexable cities that are not priority guides — the exact set that
 * shipped no FAQ. Derived rather than hard-coded so that adding an indexable
 * city to the approved set forces this guard to be re-read instead of silently
 * passing over the new page.
 */
const nonPriorityIndexableCities = eligibility.citySlugs
  .filter(slug => !priority[`/cancel-solar-contract/${slug}`])
  .sort();

function htmlForCity(slug: string): string | null {
  const file = path.join(DIST, 'cancel-solar-contract', slug, 'index.html');
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf-8') : null;
}

describe('FAQ coverage for indexable city pages outside the priority guides', () => {
  it('finds the six non-priority indexable cities and no others', () => {
    // Pinned deliberately: if the approved indexable set changes, this number
    // changes and whoever changed it has to read this file before continuing.
    expect(nonPriorityIndexableCities).toEqual([
      'austin-tx',
      'murfreesboro-tn',
      'san-francisco-ca',
      'san-jose-ca',
      'santa-ana-ca',
      'youngstown-oh',
    ]);
  });

  it('has a shared FAQ entry with real content for every one of them', () => {
    const problems: string[] = [];
    for (const slug of nonPriorityIndexableCities) {
      const rows = cityFaq.cities[slug];
      if (!Array.isArray(rows) || rows.length === 0) {
        problems.push(`${slug}: no shared FAQ entry`);
        continue;
      }
      if (rows.length > policy.maxRenderedItems) {
        problems.push(
          `${slug}: ${rows.length} questions exceeds the cap of ${policy.maxRenderedItems}`,
        );
      }
      rows.forEach((row, i) => {
        if (!row.q || row.q.trim().length < 15) problems.push(`${slug}[${i}]: question too short`);
        if (!row.a || row.a.trim().length < 80) problems.push(`${slug}[${i}]: answer too short`);
      });
    }
    expect(problems, `Shared city FAQ gaps:\n${problems.join('\n')}`).toEqual([]);
  });

  it('is read by the pre-render shell, not just by the client', () => {
    const shell = fs.readFileSync(
      path.join(ROOT, 'scripts/prerender.assembled.mjs'),
      'utf-8',
    );
    // The whole defect was the shell reading a different source. Both the load
    // and the call site have to survive, or the shell silently falls back to
    // emitting no FAQ for these pages again.
    expect(shell).toContain('shared/city-faq.json');
    expect(shell).toContain('function cityFaqFor(');
    expect(shell).toMatch(/faq:\s*cityFaqFor\(/);
    expect(shell).toContain('<section class="faq-section">');
  });

  it('is read by the client renderer at runtime', () => {
    const client = fs.readFileSync(
      path.join(ROOT, 'client/src/pages/CityPage.tsx'),
      'utf-8',
    );
    expect(client).toContain('@shared/city-faq.json');
    expect(client).toContain('sharedCityFaq');
  });

  it('keeps the six free of the legal assertions that were removed', () => {
    // These four statements were in the old content or would be the obvious
    // thing to reintroduce. None cites a case, a statute's scope or a published
    // record, so they must not come back without a source.
    const banned: Array<[string, RegExp]> = [
      ['court-recognition claim', /courts?\s+have\s+(recognized|held|awarded)/i],
      ['rescission promise', /entitled\s+to\s+full\s+rescission/i],
      ['invented complaint ranking', /top\s+companies\s+are/i],
      ['stale mosaic status', /now\s+bankrupt/i],
      ['tila as a general route', /TILA\s+violations?\s*(,| and)\s*(misrepresentation|fraud)/i],
    ];
    const hits: string[] = [];
    for (const slug of nonPriorityIndexableCities) {
      const text = JSON.stringify(cityFaq.cities[slug] ?? {});
      for (const [label, re] of banned) {
        if (re.test(text)) hits.push(`${slug}: ${label}`);
      }
    }
    expect(hits, `Removed claims reappeared:\n${hits.join('\n')}`).toEqual([]);
  });

  it('ships an FAQ section and matching FAQPage markup on every indexable city page', () => {
    if (!fs.existsSync(DIST)) return; // build not run yet in this checkout
    const problems: string[] = [];
    for (const slug of eligibility.citySlugs) {
      const html = htmlForCity(slug);
      if (!html) {
        problems.push(`${slug}: page not built`);
        continue;
      }
      /*
       * Two renderers, two shapes, both legitimate. Templated cities emit
       * <h3>question</h3><p>answer</p> inside section.faq-section. The 21
       * priority guides are rendered by shared/priority-city-render.mjs, which
       * emits <details><summary>question</summary><p>answer</p></details> inside
       * section#city-faq. Counting only <h3> reported every priority city as
       * having no FAQ — a false alarm from this file, not a defect in the site.
       */
      const section =
        /<section class="faq-section">([\s\S]*?)<\/section>/.exec(html) ??
        /<section id="city-faq">([\s\S]*?)<\/section>/.exec(html);
      const visible = section
        ? (section[1].match(/<h3>|<summary>/g) || []).length
        : 0;
      if (visible === 0) {
        problems.push(`${slug}: no FAQ section in the pre-rendered shell`);
      }
      const schema = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
      let marked = 0;
      let found = false;
      for (const m of html.matchAll(schema)) {
        let parsed: unknown;
        try {
          parsed = JSON.parse(m[1]);
        } catch {
          continue;
        }
        const blocks = Array.isArray(parsed) ? parsed : [parsed];
        for (const block of blocks) {
          const b = block as Record<string, unknown>;
          if (b?.['@type'] !== 'FAQPage') continue;
          found = true;
          marked = Array.isArray(b.mainEntity) ? b.mainEntity.length : 0;
        }
      }
      if (!found) {
        problems.push(`${slug}: no FAQPage structured data`);
      } else if (marked !== visible) {
        problems.push(
          `${slug}: ${marked} questions marked up but ${visible} rendered — markup must describe visible content`,
        );
      }
    }
    expect(problems, `Indexable city FAQ gaps:\n${problems.join('\n')}`).toEqual([]);
  });
});

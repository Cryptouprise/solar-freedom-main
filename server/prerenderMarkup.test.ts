import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

/**
 * The pre-rendered shell is what a crawler receives. Article body copy is written
 * in Markdown, and two separate defects have now shipped literal Markdown syntax
 * into the served HTML because the shell renders text rather than parsing it:
 *
 *   1. Raw links. Measured 2 Dec 2026: 17 of the 67 indexable articles shipped
 *      [label](/blog/slug) as literal characters, so a crawler that does not
 *      execute JavaScript saw no internal link at all. Fixed by linkifyMarkdownLinks.
 *
 *   2. Raw bold. Measured 11 Dec 2026: the client renderer passes article text
 *      through marked, so a reader with JavaScript saw real bold, but the shell
 *      had no bold pass. Six indexable articles shipped ** as literal
 *      characters, 92 occurrences, including
 *      "**Identify Your State's Attorney General's Office:**" on a page about
 *      filing a complaint. The same class of defect, one layer down.
 *
 * Both were invisible in a browser because the hydrated client rendered them
 * correctly. That is exactly why the assertion has to run against built output
 * rather than against the source data, and why it must fail the build rather than
 * warn: a reader never sees the defect, so nobody reports it.
 *
 * These assertions read dist/public and skip when no build exists in the
 * checkout, because a missing build directory is not a code defect.
 */
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist", "public");
const PRERENDER_SOURCE = path.join(ROOT, "scripts", "prerender.assembled.mjs");

/** Markdown emphasis markers that must never reach a served page as literals. */
const LITERAL_MARKERS: Array<[RegExp, string]> = [
  [/\*\*[^*\n]{1,120}\*\*/, "literal **bold**"],
  [/__[^_\n]{1,120}__/, "literal __bold__"],
];

function walkIndexHtml(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkIndexHtml(full, out);
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

describe("served shell renders Markdown instead of shipping its syntax", () => {
  const source = fs.readFileSync(PRERENDER_SOURCE, "utf-8");

  it("converts Markdown bold to strong in the shell renderer", () => {
    // The bold pass has to exist and emit real markup.
    expect(source).toMatch(/\\\*\\\*\(\[\^\*\]\+\)\\\*\\\*/);
    expect(source).toContain("<strong>");
  });

  it("runs the bold pass before the link pass", () => {
    // A link label may itself be bold, so bold must be converted first. If the
    // order flips, a bold link label leaves <strong> outside the anchor.
    const boldAt = source.indexOf("withBold");
    const linkAt = source.indexOf("/\\[([^\\]]+)\\]\\(([^)\\s]+)\\)/g");
    expect(boldAt).toBeGreaterThan(-1);
    expect(linkAt).toBeGreaterThan(boldAt);
  });

  it("still converts Markdown links to anchors", () => {
    expect(source).toContain("linkifyMarkdownLinks");
    expect(source).toMatch(/rel="noopener noreferrer"/);
  });

  describe("built output", () => {
    it("ships no literal Markdown emphasis on any page", () => {
      if (!fs.existsSync(DIST)) return;
      const offenders: string[] = [];
      for (const file of walkIndexHtml(DIST)) {
        const html = fs.readFileSync(file, "utf-8");
        // Only the article body matters. Bundled JavaScript in <script> tags
        // legitimately contains asterisks, so strip scripts and styles first.
        const body = html
          .replace(/<script\b[\s\S]*?<\/script>/gi, "")
          .replace(/<style\b[\s\S]*?<\/style>/gi, "");
        for (const [pattern, label] of LITERAL_MARKERS) {
          const match = body.match(pattern);
          if (match) {
            offenders.push(`${path.relative(DIST, file)}: ${label} -> ${match[0].slice(0, 70)}`);
          }
        }
      }
      expect(offenders).toEqual([]);
    });

    it("does not ship raw Markdown links on any page", () => {
      if (!fs.existsSync(DIST)) return;
      const offenders: string[] = [];
      for (const file of walkIndexHtml(DIST)) {
        const html = fs.readFileSync(file, "utf-8");
        const body = html
          .replace(/<script\b[\s\S]*?<\/script>/gi, "")
          .replace(/<style\b[\s\S]*?<\/style>/gi, "");
        const match = body.match(/\[[^\]\n]{1,80}\]\(\/[^)\s]{1,80}\)/);
        if (match) offenders.push(`${path.relative(DIST, file)}: ${match[0].slice(0, 70)}`);
      }
      expect(offenders).toEqual([]);
    });

    it("still emits real strong markup where articles use bold", () => {
      if (!fs.existsSync(DIST)) return;
      const file = path.join(
        DIST,
        "blog",
        "how-to-file-a-complaint-against-solar-company-attorney-general",
        "index.html"
      );
      if (!fs.existsSync(file)) return;
      const html = fs.readFileSync(file, "utf-8");
      const strong = html.match(/<strong>/g) ?? [];
      expect(strong.length).toBeGreaterThan(0);
    });
  });
});

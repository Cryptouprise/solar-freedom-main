import type { Express } from "express";
import fs from "fs";
import path from "path";
import * as cheerio from "cheerio";
import { getDbBlogPost, getDbBlogPostStatus, getDbBlogPosts } from "./db";
import { applyCityRecoveryOverlay, applyDbOverlayToPrerendered, injectPageMetaKeywords, renderDbBlogPost } from "./seo-meta";
import { getPublishedCityRecovery } from "./cityRecovery";
import { rateLimit } from "express-rate-limit";
import { isLegacyBlogSlug } from "./seo-redirects";
import indexEligibility from "../shared/index-eligibility.json";
import { applyPriorityCityGuide } from "./priorityCityDelivery";

const BASE_URL = "https://breakyoursolarcontract.com";
const INDEXABLE_BLOG_SLUGS = new Set(indexEligibility.blogSlugs);

/**
 * Routes that are intentionally client-rendered and therefore do not have a
 * pre-rendered directory. Keeping this list exact prevents `/admin/anything`
 * and lookalike public URLs from inheriting the homepage with a 200 response.
 */
export const CLIENT_ONLY_ROUTES = new Set([
  "/admin",
  "/login",
  "/youtube",
  "/yt",
  "/yt2",
  "/yt3",
  "/watch",
  "/seo-command-center",
  "/admin/leads",
  "/admin/analytics",
  "/admin/content",
  "/admin/press-releases",
  "/admin/posts",
  "/admin/blog-studio",
  "/admin/automations",
  "/admin/lead-distribution",
  "/admin/agents",
  "/admin/ghl",
  "/admin/outcomes",
  "/admin/revenue-intel",
  "/admin/city-recovery",
  "/admin/attorneys",
  "/admin/esr-dashboard",
  "/admin/changelog",
]);

export function normalizePagePath(originalUrl: string): string | null {
  try {
    const pathname = new URL(originalUrl, BASE_URL).pathname;
    const decoded = decodeURIComponent(pathname);
    if (decoded.includes("\0") || decoded.includes("\\")) return null;
    const normalized = decoded.replace(/\/{2,}/g, "/");
    return normalized === "/" ? "/" : normalized.replace(/\/$/, "");
  } catch {
    return null;
  }
}

export function prerenderedFileFor(
  publicDir: string,
  pagePath: string
): string | null {
  if (pagePath === "/") {
    const root = path.resolve(publicDir, "index.html");
    return fs.existsSync(root) ? root : null;
  }

  const relative = pagePath.replace(/^\/+/, "");
  const candidate = path.resolve(publicDir, relative, "index.html");
  const publicRoot = `${path.resolve(publicDir)}${path.sep}`;
  if (!candidate.startsWith(publicRoot)) return null;
  return fs.existsSync(candidate) ? candidate : null;
}

export function renderNotFoundDocument(pagePath: string): string {
  const safePath = pagePath.replace(/[&<>"']/g, character => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Page Not Found | Solar Freedom</title>
  <style>body{margin:0;background:#0a0a0a;color:#f4f4f5;font:16px/1.6 system-ui,sans-serif}main{max-width:720px;margin:12vh auto;padding:2rem}strong{color:#f59e0b;font-size:4rem}a{color:#f59e0b}</style>
</head>
<body><main><strong>404</strong><h1>Page not found</h1><p>No Solar Freedom page exists at <code>${safePath}</code>.</p><p><a href="/">Return home</a> or <a href="/blog">browse the solar contract library</a>.</p></main></body>
</html>`;
}

export function renderClientOnlyDocument(html: string, pagePath: string): string {
  const $ = cheerio.load(html);
  const isAdmin = pagePath.startsWith("/admin/");
  const title = isAdmin ? "Solar Freedom Admin" : "Solar Freedom";
  $("title").text(title);
  $('link[rel="canonical"]').remove();
  $('meta[name="robots"]').remove();
  $("head").append('<meta name="robots" content="noindex, nofollow">');
  $("#root").replaceWith(
    `<div id="root"><main><h1>${title}</h1><p>${
      isAdmin ? "Sign in to access this private workspace." : "Loading Solar Freedom."
    }</p></main></div>`
  );
  return $.html();
}

function xmlEscape(value: unknown): string {
  return String(value ?? "").replace(/[<>&"']/g, character => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;",
      "'": "&apos;",
    };
    return entities[character] ?? character;
  });
}

function publishedDate(value: unknown): string | null {
  if (!value) return null;
  const date = new Date(value as string | number | Date);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
}

export function mergeDynamicPostsIntoSitemap(
  staticSitemap: string,
  posts: Array<{ slug: string; updatedAt?: unknown; publishedAt?: unknown }>
): string {
  const $ = cheerio.load(staticSitemap, { xmlMode: true });
  const urlset = $("urlset");
  if (!urlset.length) return staticSitemap;

  const existing = new Set(
    $("url > loc")
      .map((_, element) => $(element).text().trim())
      .get()
  );

  for (const post of posts) {
    const location = `${BASE_URL}/blog/${encodeURIComponent(post.slug)}`;
    if (!post.slug || !INDEXABLE_BLOG_SLUGS.has(post.slug) || isLegacyBlogSlug(post.slug) || existing.has(location)) continue;
    const lastmod = publishedDate(post.updatedAt ?? post.publishedAt);
    urlset.append(
      `<url><loc>${xmlEscape(location)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<changefreq>monthly</changefreq><priority>0.7</priority></url>`
    );
  }

  return $.xml();
}

export function appendDynamicPostsToLlms(
  staticInventory: string,
  posts: Array<{
    slug: string;
    title: string;
    excerpt?: string | null;
    metaDescription?: string | null;
  }>
): string {
  const existing = new Set(
    Array.from(staticInventory.matchAll(/https:\/\/breakyoursolarcontract\.com\/blog\/([^\s)]+)/g)).map(
      match => decodeURIComponent(match[1])
    )
  );
  const additions = posts.filter(
    post => post.slug && INDEXABLE_BLOG_SLUGS.has(post.slug) && !existing.has(post.slug)
  );
  if (!additions.length) return staticInventory;

  const lines = additions.map(post => {
    const summary = (post.excerpt || post.metaDescription || "Published Solar Freedom article")
      .replace(/\s+/g, " ")
      .trim();
    return `- [${post.title.replace(/[\[\]]/g, "")}](${BASE_URL}/blog/${encodeURIComponent(post.slug)}): ${summary}`;
  });
  return `${staticInventory.trimEnd()}\n\n## Dynamically published articles\n\n${lines.join("\n")}\n`;
}

function seoHeaders(response: import("express").Response) {
  response
    .type("html")
    .set("Cache-Control", "public, max-age=0, s-maxage=300, stale-while-revalidate=600")
    .set("Vary", "Accept-Encoding");
}

/**
 * Register runtime SEO inventory before express.static so database-published
 * posts cannot be hidden behind the build-time sitemap/llms.txt files.
 */
export function registerDynamicSeoInventory(app: Express, publicDir: string) {
  const inventoryRateLimit = rateLimit({ windowMs: 60_000, limit: 300, standardHeaders: true, legacyHeaders: false });
  app.get("/sitemap.xml", inventoryRateLimit, async (_request, response) => {
    const sitemapPath = path.resolve(publicDir, "sitemap.xml");
    if (!fs.existsSync(sitemapPath)) {
      response.status(404).type("text").send("Sitemap not found");
      return;
    }
    const base = fs.readFileSync(sitemapPath, "utf8");
    try {
      const posts = await getDbBlogPosts(5000, 0);
      response
        .type("application/xml")
        .set("Cache-Control", "public, max-age=0, s-maxage=300, stale-while-revalidate=600")
        .send(mergeDynamicPostsIntoSitemap(base, posts));
    } catch (error) {
      console.warn("[SEO] Dynamic sitemap fell back to static inventory:", error);
      response.type("application/xml").send(base);
    }
  });

  for (const filename of ["llms.txt", "llms-full.txt"]) {
    app.get(`/${filename}`, inventoryRateLimit, async (_request, response) => {
      const inventoryPath = path.resolve(publicDir, filename);
      if (!fs.existsSync(inventoryPath)) {
        response.status(404).type("text").send("Inventory not found");
        return;
      }
      const base = fs.readFileSync(inventoryPath, "utf8");
      try {
        const posts = await getDbBlogPosts(5000, 0);
        response
          .type("text/plain")
          .set("Cache-Control", "public, max-age=0, s-maxage=300, stale-while-revalidate=600")
          .send(appendDynamicPostsToLlms(base, posts));
      } catch (error) {
        console.warn(`[SEO] Dynamic ${filename} fell back to static inventory:`, error);
        response.type("text/plain").send(base);
      }
    });
  }
}

/**
 * Serve a valid page or a truthful 404. This is deliberately the final
 * middleware after APIs, redirects, and assets.
 */
export function registerSeoPageDelivery(app: Express, publicDir: string) {
  const rootIndex = path.resolve(publicDir, "index.html");
  const pageRateLimit = rateLimit({ windowMs: 60_000, limit: 600, standardHeaders: true, legacyHeaders: false });

  app.get("*", pageRateLimit, async (request, response) => {
    const pagePath = normalizePagePath(request.originalUrl);
    if (!pagePath) {
      response.status(400).type("text").send("Invalid URL");
      return;
    }

    if (CLIENT_ONLY_ROUTES.has(pagePath) && fs.existsSync(rootIndex)) {
      seoHeaders(response);
      response
        .set("X-Robots-Tag", "noindex, nofollow")
        .status(200)
        .send(renderClientOnlyDocument(fs.readFileSync(rootIndex, "utf8"), pagePath));
      return;
    }

    const prerendered = prerenderedFileFor(publicDir, pagePath);
    if (prerendered) {
      seoHeaders(response);
      let markup = fs.readFileSync(prerendered, "utf8");
      // Agent executors and Blog Studio write blog edits to the database, but a
      // prerendered file is served before the database branch below is reached.
      // Overlay those edits so they reach the crawler, not just the React client.
      if (pagePath.startsWith("/blog/")) {
        const slug = pagePath.slice("/blog/".length);
        if (slug && !slug.includes("/")) {
          try {
            const overlayPost = await getDbBlogPost(slug);
            if (overlayPost) markup = applyDbOverlayToPrerendered(markup, overlayPost);
          } catch (error) {
            // A database problem must never take down a page that already has
            // good prerendered HTML. Serve the file unchanged.
            console.warn(`[SEO] DB overlay skipped for ${pagePath}:`, error);
          }
        }
      }
      if (pagePath.startsWith("/cancel-solar-contract/")) {
        const slug = pagePath.slice("/cancel-solar-contract/".length);
        if (slug && !slug.includes("/")) {
          try {
            const recovery = await getPublishedCityRecovery(slug);
            if (recovery) markup = applyCityRecoveryOverlay(markup, pagePath, recovery);
          } catch (error) {
            console.warn(`[SEO] City recovery overlay skipped for ${pagePath}:`, error);
          }
        }
      }
      response.status(200).send(injectPageMetaKeywords(applyPriorityCityGuide(markup, pagePath), pagePath));
      return;
    }

    if (pagePath.startsWith("/blog/") && fs.existsSync(rootIndex)) {
      const slug = pagePath.slice("/blog/".length);
      if (slug && !slug.includes("/")) {
        try {
          const lookup = await getDbBlogPostStatus(slug);
          if (!lookup.available) {
            response
              .status(503)
              .type("html")
              .set("Cache-Control", "no-store")
              .set("Retry-After", "60")
              .set("X-Robots-Tag", "noindex, nofollow")
              .send("<!doctype html><title>Temporarily unavailable</title><h1>Temporarily unavailable</h1><p>Please try again shortly.</p>");
            return;
          }
          if (lookup.post) {
            const html = fs.readFileSync(rootIndex, "utf8");
            seoHeaders(response);
            if (!INDEXABLE_BLOG_SLUGS.has(slug)) {
              response.set("X-Robots-Tag", "noindex, follow");
            }
            response.status(200).send(renderDbBlogPost(html, pagePath, lookup.post));
            return;
          }
        } catch (error) {
          console.warn(`[SEO] DB page lookup failed for ${pagePath}:`, error);
        }
      }
    }

    response
      .status(404)
      .type("html")
      .set("Cache-Control", "public, max-age=60, s-maxage=300")
      .set("X-Robots-Tag", "noindex, nofollow")
      .send(renderNotFoundDocument(pagePath));
  });
}

// Solar Freedom — Individual Blog Post Page
// Design: Dark Industrial | Long-form reading experience | Inline CTAs every ~500 words
// Psychology: Loss aversion, social proof, urgency, authority signals throughout
import { Link, useParams } from 'wouter';
import { getBlogPost, getRelatedPosts, BlogSection } from '@/data/blog';
import { isBlogIndexed } from '@/data/indexEligibility';
import { trpc } from '@/lib/trpc';
import TopicClusterWidget from '@/components/TopicClusterWidget';
import QuickCallbackForm from '@/components/QuickCallbackForm';
import { Clock, ArrowLeft, ArrowRight, AlertTriangle, CheckCircle, Quote, Share2 } from 'lucide-react';
import StickyMobileBar from '@/components/StickyMobileBar';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState, ReactElement, ReactNode } from 'react';
import { useSeoMeta } from '@/hooks/useSeoMeta';
import { SchemaInjector } from '@/components/SchemaInjector';
import { useSiteConfig } from '@/hooks/useSiteConfig';
import { trackPhoneClick } from '@/lib/analytics';
import { hasVerifiedQuoteEvidence, suppressUnverifiedFirstPartyClaims, suppressUnverifiedQuoteMarkup } from '@shared/contentGovernance';
import { ArticleContent, ArticleOutline } from '@/components/ArticlePresentation';
import ArticleHero from '@/components/ArticleHero';
import CancellationCostGraphic from '@/components/CancellationCostVisuals';
import YouTubeLiteEmbed from '@/components/YouTubeLiteEmbed';
import FAQ_POLICY from '@shared/faq-policy.json';
import SCHEMA_ENTITIES from '@shared/schema-entities.json';
import { resolveSchemaEntities } from '@shared/schema-entities.mjs';
import SocialLinks from "@/components/SocialLinks";
const SITE_URL = 'https://breakyoursolarcontract.com';
const ORGANIZATION_ENTITY = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Solar Freedom',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.ico` },
} as const;

function renderInlineContent(content?: string): ReactNode {
  if (!content) return null;

  const parts: ReactNode[] = [];
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(content)) !== null) {
    const [fullMatch, label, href] = match;
    if (match.index > lastIndex) {
      parts.push(content.slice(lastIndex, match.index));
    }

    if (href.startsWith('/')) {
      parts.push(
        <Link key={`${href}-${match.index}`} href={href}>
          <span className="text-amber-400 hover:text-amber-300 underline underline-offset-4 cursor-pointer">
            {label}
          </span>
        </Link>
      );
    } else {
      parts.push(
        <a
          key={`${href}-${match.index}`}
          href={href}
          className="text-amber-400 hover:text-amber-300 underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
        </a>
      );
    }

    lastIndex = match.index + fullMatch.length;
  }

  if (lastIndex < content.length) {
    parts.push(content.slice(lastIndex));
  }

  return parts.length > 0 ? parts : content;
}

type FaqItem = { q: string; a: string };

function normalizeSchemaDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

function uniqueExternalUrls(values: string[]): string[] {
  return Array.from(new Set(values.filter((value) => /^https?:\/\//i.test(value))));
}

function extractCitationsFromSections(sections: BlogSection[]): string[] {
  const urls: string[] = [];
  const markdownLink = /\[[^\]]+\]\((https?:\/\/[^)]+)\)/g;
  for (const section of sections) {
    const textValues = [section.content ?? '', ...(section.items ?? [])];
    for (const value of textValues) {
      markdownLink.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = markdownLink.exec(value)) !== null) urls.push(match[1]);
    }
  }
  return uniqueExternalUrls(urls);
}

function extractCitationsFromHtml(html: string): string[] {
  const urls: string[] = [];
  const linkRegex = /href=["'](https?:\/\/[^"']+)["']/gi;
  let match: RegExpExecArray | null;
  while ((match = linkRegex.exec(html)) !== null) urls.push(match[1]);
  return uniqueExternalUrls(urls);
}

function sourceLabel(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
    return `${parsed.hostname.replace(/^www\./, '')}${path}`;
  } catch {
    return url;
  }
}

// Show and mark up only the strongest few questions; long FAQ walls bury the call to action.
//
// This cap MUST match shared/faq-policy.json, because the pre-rendered shell
// (scripts/prerender.assembled.mjs) emits EVERY faq item as visible <h3>/<p>
// rows AND as FAQPage JSON-LD, for crawlers that do not run JavaScript. If the
// client renders fewer than the shell marked up, the page ships structured data
// describing content the rendered page does not show, which is a documented
// Google structured-data violation. Measured 26 Nov 2026: the shell carried 153
// Q&As across 23 pages while the client rendered 115, hiding 38 of them, because
// PR #58 capped only the client. server/faqParity.test.ts now fails the build if
// either side drifts from the shared number again. The section renders as
// collapsed <details> accordions, so the cap does not create a wall of text.
const MAX_FAQ_ITEMS = FAQ_POLICY.maxRenderedItems;

function VisibleFaq({ items }: { items: FaqItem[] }) {
  const governed = items
    .slice(0, MAX_FAQ_ITEMS)
    .map((item) => ({
      q: suppressUnverifiedFirstPartyClaims(item.q).trim(),
      a: suppressUnverifiedFirstPartyClaims(item.a).trim(),
    }))
    .filter((item) => item.q && item.a);

  if (!governed.length) return null;

  return (
    <section className="faq-section mt-14 border-t border-white/10 pt-10" aria-labelledby="article-faq-heading">
      <h2 id="article-faq-heading" className="font-black text-white mb-6 leading-tight" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {governed.map((item, index) => (
          <details key={`${item.q}-${index}`} className="rounded-xl border border-white/10 bg-zinc-900/60 p-5" open={index === 0}>
            <summary className="cursor-pointer text-white font-bold leading-snug">{item.q}</summary>
            <ArticleContent content={item.a} />
          </details>
        ))}
      </div>
    </section>
  );
}

function SourceList({ citations }: { citations: string[] }) {
  if (!citations.length) return null;
  return (
    <section className="article-sources mt-14 border-t border-white/10 pt-10" aria-labelledby="article-sources-heading">
      <h2 id="article-sources-heading" className="font-black text-white mb-3 leading-tight" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
        Primary Sources and Official Procedures
      </h2>
      <p className="text-zinc-400 text-sm mb-5">Use the linked source pages to verify current procedures, contact details, and coverage before acting.</p>
      <ul className="space-y-3">
        {citations.map((url) => (
          <li key={url} className="flex gap-3 text-sm">
            <span className="text-amber-500" aria-hidden="true">→</span>
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 break-all">
              {sourceLabel(url)}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * "Listen to this article" narration player.
 *
 * Renders nothing at all when no audio URL is present, so adding audio to one
 * article cannot affect any other article. Uses a native <audio controls>
 * element rather than a custom player on purpose: it is keyboard accessible,
 * works on every mobile browser, and costs nothing in bundle size. A bespoke
 * player would add JavaScript that can fail, and the failure mode of a broken
 * custom player on a page whose whole job is to build trust is worse than a
 * plain one that always works.
 *
 * `preload="none"` matters: it means the audio file is not fetched until the
 * visitor presses play, so a long narration does not slow the page or count
 * against the reader's data unless they actually want it.
 */
const AUDIO_SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const;

function ArticleAudioPlayer({ url, title, duration }: { url?: string | null; title?: string | null; duration?: number | null }) {
  // Same-origin /blog-audio/ files are allowed so narration can ship from client/public.
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [speed, setSpeed] = useState<number>(1);
  if (!url || !/^(?:\/blog-audio\/|https?:\/\/)/i.test(url)) return null;
  // Playback speed (16 Dec 2026, owner request). Plain buttons rather than the
  // native controls' hidden menu, because phones bury or omit that menu. The
  // rate is re-applied when the file loads, since some mobile browsers reset
  // playbackRate on load. Default is 1x.
  const applySpeed = (rate: number) => {
    setSpeed(rate);
    const el = audioRef.current;
    if (el) {
      el.defaultPlaybackRate = rate;
      el.playbackRate = rate;
    }
  };
  const label = title?.trim() || "Listen to this article";
  const hasDuration = typeof duration === "number" && Number.isFinite(duration) && duration > 0;
  const durationLabel = hasDuration
    ? `${Math.floor(duration / 60)}:${String(Math.round(duration % 60)).padStart(2, "0")}`
    : null;
  return (
    <section
      data-article-audio
      className="my-8 overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-zinc-900 to-zinc-800/60"
      aria-label={label}
    >
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15"
          aria-hidden="true"
        >
          <svg className="h-5 w-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-amber-400">
              {label}
            </span>
            {durationLabel && (
              <span className="font-mono text-xs text-zinc-500">{durationLabel}</span>
            )}
          </div>
          <p className="mb-3 text-sm leading-relaxed text-zinc-400">
            Prefer to listen? This is a reading of the article below.
          </p>
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <audio
            ref={audioRef}
            controls
            preload="none"
            src={url}
            className="w-full"
            style={{ colorScheme: "dark" }}
            onLoadedMetadata={(e) => {
              e.currentTarget.defaultPlaybackRate = speed;
              e.currentTarget.playbackRate = speed;
            }}
            onPlay={(e) => {
              if (e.currentTarget.playbackRate !== speed) e.currentTarget.playbackRate = speed;
            }}
          >
            Your browser does not support the audio element.
          </audio>
          <div
            role="group"
            aria-label="Playback speed"
            data-audio-speed
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 text-sm font-semibold text-zinc-300" aria-hidden="true">Speed</span>
            {AUDIO_SPEEDS.map((rate) => {
              const active = speed === rate;
              const name = `${rate}×`;
              return (
                <button
                  key={rate}
                  type="button"
                  onClick={() => applySpeed(rate)}
                  aria-pressed={active}
                  aria-label={`Playback speed ${rate}x`}
                  className={`min-h-[40px] min-w-[52px] rounded-full border px-3 text-[15px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                    active
                      ? "border-amber-500 bg-amber-500 text-black"
                      : "border-white/15 bg-zinc-800/70 text-zinc-200 hover:border-amber-500/60"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArticleVideoAttachment({ url, title, description, thumbnail }: { url?: string | null; title?: string | null; description?: string | null; thumbnail?: string | null }) {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  let parsed: URL;
  try { parsed = new URL(url); } catch { return null; }
  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
  const youtubeId = host === "youtu.be" ? parsed.pathname.slice(1) : host.endsWith("youtube.com") ? parsed.searchParams.get("v") ?? parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1] : null;
  const vimeoId = host.endsWith("vimeo.com") ? parsed.pathname.match(/\/(\d+)(?:$|\/)/)?.[1] : null;
  const safeTitle = title?.trim() || "Video";
  return <section className="my-10 overflow-hidden rounded-2xl border border-amber-500/30 bg-zinc-900" aria-label={safeTitle}>
    {youtubeId ? <div className="aspect-video"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${youtubeId}`} title={safeTitle} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
      : vimeoId ? <div className="aspect-video"><iframe className="h-full w-full" src={`https://player.vimeo.com/video/${vimeoId}`} title={safeTitle} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>
      : <video src={url} poster={thumbnail && /^https?:\/\//i.test(thumbnail) ? thumbnail : undefined} controls playsInline preload="metadata" className="w-full bg-black" />}
    {(title || description) && <div className="px-5 py-4"><h2 className="text-white font-bold">{safeTitle}</h2>{description && <p className="mt-1 text-sm text-zinc-400">{description}</p>}</div>}
  </section>;
}

function EditorialMethod() {
  return (
    <section className="px-6 py-12 border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-xl border border-white/10 p-6 md:p-8" style={{ background: 'oklch(0.13 0.01 265)' }}>
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-500/40 flex items-center justify-center shrink-0" aria-hidden="true">
              <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            </div>
            <div>
              <div className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-1">Editorial Method</div>
              <h3 className="text-white font-bold text-lg mb-2">Solar Freedom Editorial Team</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                Solar Freedom publishes educational contract-navigation content. Articles are checked for source accuracy, clear separation between general information and individual advice, current official procedures, and unsupported outcome claims. We do not claim attorney review unless a named reviewer and review date are displayed. This article is not legal advice.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-2.5 py-1 rounded text-xs font-medium text-amber-400 border border-amber-500/30" style={{ background: 'oklch(0.72 0.19 50 / 8%)' }}>Primary Sources</span>
                <span className="px-2.5 py-1 rounded text-xs font-medium text-amber-400 border border-amber-500/30" style={{ background: 'oklch(0.72 0.19 50 / 8%)' }}>Document First</span>
                <span className="px-2.5 py-1 rounded text-xs font-medium text-amber-400 border border-amber-500/30" style={{ background: 'oklch(0.72 0.19 50 / 8%)' }}>Fact Specific</span>
                <span className="px-2.5 py-1 rounded text-xs font-medium text-amber-400 border border-amber-500/30" style={{ background: 'oklch(0.72 0.19 50 / 8%)' }}>No Guaranteed Outcome</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// VideoObject JSON-LD for in-article YouTube videos (16 Dec 2026). Data-driven:
// one block per video section that has a youtubeId. The prerender
// (scripts/prerender.p3.txt) builds the same object so the served HTML matches.
const SITE_ORIGIN = 'https://breakyoursolarcontract.com';
function withVideoTimezone(value?: string): string | undefined {
  if (!value) return undefined;
  if (/[zZ]|[+-]\d{2}:\d{2}$/.test(value)) return value;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return `${value}T00:00:00+00:00`;
  return value;
}
function videoObjectSchemas(content: BlogSection[] | undefined, slug: string | undefined): object[] {
  if (!Array.isArray(content) || !slug) return [];
  return content
    .filter(s => s.type === 'video' && s.youtubeId && /^[A-Za-z0-9_-]{6,20}$/.test(s.youtubeId))
    .map(s => {
      const poster = s.poster || '';
      const thumbnailUrl = /^https?:\/\//i.test(poster)
        ? poster
        : poster.startsWith('/')
          ? SITE_ORIGIN + poster
          : 'https://i.ytimg.com/vi/' + s.youtubeId + '/hqdefault.jpg';
      return {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: s.videoName || s.caption || 'Solar Freedom video',
        description: s.videoDescription || s.caption || s.videoName || 'Solar Freedom video',
        thumbnailUrl: [thumbnailUrl],
        uploadDate: withVideoTimezone(s.videoUploadDate),
        duration: s.videoDuration,
        embedUrl: 'https://www.youtube-nocookie.com/embed/' + s.youtubeId,
        contentUrl: 'https://www.youtube.com/watch?v=' + s.youtubeId,
      };
    });
}

function renderSection(section: BlogSection, index: number, compact = false, mediaPreview = false) {
  const governedContent = suppressUnverifiedFirstPartyClaims(section.content ?? '');
  const governedStats = section.stats?.filter(stat =>
    suppressUnverifiedFirstPartyClaims(stat.value) === stat.value &&
    suppressUnverifiedFirstPartyClaims(stat.label) === stat.label
  );
  switch (section.type) {
    case 'h2':
      return (
        <h2 key={index} className="font-black text-white mt-12 mb-4 leading-tight" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
          {renderInlineContent(governedContent)}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={index} className="font-black text-amber-400 mt-8 mb-3 text-xl leading-tight">
          {governedContent}
        </h3>
      );
    case 'p':
      return (
        <ArticleContent key={index} content={governedContent} />
      );
    case 'callout':
      return (
        <div key={index} className={compact ? "my-8 rounded-xl bg-amber-500/10 border border-amber-500/30 px-6 py-5 text-lg [&_.article-reading-content_p]:my-0! [&_.article-rich-content>div+div]:mt-3!" : "my-8 rounded-xl bg-amber-500/10 border border-amber-500/30 p-6"}>
          <ArticleContent content={governedContent} />
        </div>
      );
    case 'warning':
      return (
        <div key={index} className="my-8 rounded-xl bg-red-500/10 border border-red-500/30 p-6 flex gap-4">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className={compact ? "min-w-0 [&_.article-reading-content_p]:my-0! [&_.article-rich-content>div+div]:mt-3!" : "min-w-0"}><ArticleContent content={governedContent} /></div>
        </div>
      );
    case 'quote':
      if (!hasVerifiedQuoteEvidence(section.verification)) return null;
      return (
        <div key={index} className="my-10 rounded-xl bg-zinc-800/60 border-l-4 border-amber-500 p-6 md:p-8">
          <Quote className="w-8 h-8 text-amber-500/40 mb-4" />
          <p className="text-white text-lg leading-relaxed italic mb-4">"{section.content}"</p>
          {section.author && (
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-bold text-sm">{section.author}</span>
            </div>
          )}
        </div>
      );
    case 'table':
      return (
        <div key={index} className="my-8 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm text-zinc-300">
            {section.caption && <caption className="caption-top px-4 py-3 text-left text-zinc-400">{section.caption}</caption>}
            {section.headers?.length ? (
              <thead>
                <tr className="bg-zinc-900">
                  {section.headers.map((header, i) => (
                    <th key={i} className="border-b border-white/10 px-3 py-2 font-semibold text-white">{header}</th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {section.rows?.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-white/5 align-top">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-3 py-2">{renderInlineContent(suppressUnverifiedFirstPartyClaims(cell))}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'list':
      return (
        <ul key={index} className={compact ? "my-6 space-y-4" : "my-6 space-y-3"}>
          {section.items?.map((item, i) => (
            <li key={i} className="flex gap-3 text-zinc-300 leading-relaxed">
              <span className="text-amber-500 font-black mt-0.5 shrink-0">&#8594;</span>
              <div className="min-w-0 [&_.article-reading-content_p]:my-0! [&_.article-rich-content>div+div]:mt-2!"><ArticleContent content={suppressUnverifiedFirstPartyClaims(item)} /></div>
            </li>
          ))}
        </ul>
      );
    case 'stat-block':
      // Media preview (16 Dec 2026), solar-contract-cancellation-cost only. The shared
      // grid always reserves 4 columns, so this article's 3 stats sit in narrow boxes and
      // "3 business days" wraps onto two lines ("3 BUSINESS" / "DAYS"). Give each stat an
      // equal share of the row, keep "business days" together, and stack the boxes on very
      // narrow phones so the phrase always stays inside its box. Words are unchanged.
      if (mediaPreview) {
        const n = governedStats?.length ?? 0;
        const cols = n === 3 ? 'grid-cols-1 sm:grid-cols-3' : n === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4';
        return (
          <div key={index} className={`my-10 grid ${cols} gap-3 sm:gap-4`} data-stat-block-preview>
            {governedStats?.map((stat, i) => (
              <div key={i} className="min-w-0 rounded-xl bg-zinc-900 border border-white/10 px-3 py-5 sm:px-4 text-center">
                <div className="font-black text-amber-500 text-3xl mb-1 leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  {stat.value.replace(/business days/gi, 'business\u00a0days')}
                </div>
                <div className={compact ? "text-zinc-300 text-sm leading-snug" : "text-zinc-400 text-xs sm:text-sm leading-snug"}>{stat.label}</div>
              </div>
            ))}
          </div>
        );
      }
      return (
        <div key={index} className="my-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {governedStats?.map((stat, i) => (
            <div key={i} className="rounded-xl bg-zinc-900 border border-white/10 p-5 text-center">
              <div className="font-black text-amber-500 text-2xl md:text-3xl mb-1" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                {stat.value}
              </div>
              <div className={compact ? "text-zinc-300 text-sm leading-snug" : "text-zinc-500 text-xs leading-tight"}>{stat.label}</div>
            </div>
          ))}
        </div>
      );
    case 'image':
      if (section.maxWidth && section.src) {
        return (
          <figure key={index} className="my-8 mx-auto w-full" style={{ maxWidth: `${section.maxWidth}px` }}>
            <a
              href={section.src}
              target="_blank"
              rel="noopener"
              aria-label={`${section.alt ?? 'Infographic'} (opens full size in a new tab)`}
              className="block rounded-xl overflow-hidden"
            >
              <img
                src={section.src}
                alt={section.alt}
                width={section.width}
                height={section.height}
                className="block w-full h-auto"
                style={{ width: '100%', height: 'auto' }}
                loading="lazy"
                decoding="async"
              />
            </a>
            {section.caption && (
              <figcaption className="text-zinc-500 text-xs text-center mt-2 italic">{section.caption}</figcaption>
            )}
          </figure>
        );
      }
      return (
        <div key={index} className="my-8 rounded-xl overflow-hidden">
          <img src={section.src} alt={section.alt} className="w-full object-cover" loading="lazy" decoding="async" />
          {section.caption && (
            <p className="text-zinc-500 text-xs text-center mt-2 italic">{section.caption}</p>
          )}
        </div>
      );
    case 'explainer':
      return section.graphic ? <CancellationCostGraphic key={index} id={section.graphic} /> : null;
    case 'video':
      // YouTube lite embed (16 Dec 2026): only when the block has a youtubeId.
      if (section.youtubeId && /^[A-Za-z0-9_-]{6,20}$/.test(section.youtubeId)) {
        return (
          <div key={index} className="my-8 rounded-xl overflow-hidden bg-zinc-900 border border-white/10">
            <YouTubeLiteEmbed youtubeId={section.youtubeId} poster={section.poster} title={section.videoName || 'Play video'} />
            {section.caption && (
              <p className="text-zinc-500 text-xs text-center mt-2 italic px-4 pb-3">{section.caption}</p>
            )}
          </div>
        );
      }
      return (
        <div key={index} className="my-8 rounded-xl overflow-hidden bg-zinc-900 border border-white/10">
          <video
            src={section.src}
            poster={section.poster}
            controls
            playsInline
            // iPhone: stay inline, never autoplay (no autoPlay attribute on purpose).
            {...({ "webkit-playsinline": "true" } as Record<string, string>)}
            className="w-full"
            preload="metadata"
          />
          {section.caption && (
            <p className="text-zinc-500 text-xs text-center mt-2 italic px-4 pb-3">{section.caption}</p>
          )}
        </div>
      );
    default:
      return null;
  }
}

// The single booking block every article CTA scrolls to. Keeps the reader on the
// page: what the call is, what happens on it, the form, and one call link.
function ArticleBookingBlock() {
  const { phoneDisplay, phoneHref, phoneDigits } = useSiteConfig();
  return (
    <section id="case-review" data-article-end-cta aria-labelledby="case-review-heading" className="mt-16 scroll-mt-24 rounded-2xl bg-amber-500 p-6 sm:p-10">
      <h2 id="case-review-heading" className="font-black text-black uppercase mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
        Book Your Free 15-Minute Case Review
      </h2>
      <p className="text-black/80 mb-4 max-w-xl text-base">No cost, no obligation, just options. On the call, a Solar Freedom case specialist will:</p>
      <ul className="mb-6 max-w-xl space-y-2 text-black/80 text-base list-disc pl-5">
        <li>Look at what you signed next to what you were told.</li>
        <li>Check for the problems that open real options, like a missing cancellation notice, disclosure gaps or savings your bills don't show.</li>
        <li>Tell you in plain English which options fit, or tell you if nothing is worth chasing.</li>
      </ul>
      <div className="max-w-md rounded-xl bg-zinc-950 p-1">
        <QuickCallbackForm
          formName="blog_case_review"
          title="Book my free case review"
          subtitle="Leave your name and number and we'll call you to set up the 15 minutes."
          buttonLabel="Book My Free Case Review"
          showSchedule
        />
      </div>
      <p className="mt-5 text-black/80 text-sm">
        Prefer to talk now?{' '}
        <a href={phoneHref} className="font-bold underline" onClick={() => trackPhoneClick('blog_booking_block', phoneDigits)}>Call or text {phoneDisplay}</a>
      </p>
      <p className="text-black/60 text-xs mt-4">Free, no-obligation review. Solar Freedom is not a law firm and this page is not legal advice. Your options depend on your agreement, your facts and your state.</p>
    </section>
  );
}

// Inline CTA component — appears at midpoint of article
function InlineCTA({ text, subtext }: { text: string; subtext: string }) {
  const { phoneDisplay, phoneHref, phoneDigits } = useSiteConfig();
  return (
    <div data-article-mid-cta className="my-12 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800/80 border border-amber-500/40 p-6 sm:p-8">
      <div className="text-amber-500 text-xs font-mono uppercase tracking-widest mb-3">-- Individual review</div>
      <h3 className="font-black text-white text-2xl mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
        {text}
      </h3>
      <p className="text-zinc-400 text-sm mb-6 max-w-lg">{subtext}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a href="#case-review" className="flex-1">
          <span className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-widest px-6 py-3.5 rounded-lg text-sm transition-colors cursor-pointer w-full">
            Book My Free Case Review →
          </span>
        </a>
        <a
          href={phoneHref}
          className="flex items-center justify-center gap-2 border border-white/20 hover:border-amber-500/60 text-white hover:text-amber-400 font-bold px-6 py-3.5 rounded-lg text-sm transition-colors"
          onClick={() => trackPhoneClick('blog_inline_cta', phoneDigits)}
        >
          Call {phoneDisplay}
        </a>
      </div>
      {/*
        This line used to read "Request a review. Options depend on your
        agreement, facts, and jurisdiction." — the same sentence already shown
        as {subtext} directly above the buttons, because every caller passes
        that identical string. A CTA box that prints the same sentence twice
        reads as machine-generated, which is the opposite of the "these people
        are legitimate" impression the block exists to create. Found by
        screenshotting the rendered page, not by reading the source: both
        copies are legitimate in isolation and only collide at render time.
      */}
      <p className="text-zinc-400 text-xs mt-3 font-mono">No cost, no obligation. We will tell you if we cannot help.</p>
    </div>
  );
}

function renderDbContentWithInlineCtas(content: string, ctaText: string, ctaSubtext: string): ReactElement[] {
  const governed = suppressUnverifiedFirstPartyClaims(suppressUnverifiedQuoteMarkup(content));
  return [<ArticleContent key="db-article" content={governed} midpoint={<InlineCTA text={ctaText} subtext={ctaSubtext} />} />];
}

// Converts a DB post (with HTML content string) into a BlogPost-compatible shape
function dbPostToBlogPost(dbPost: Record<string, unknown>) {
  const content = typeof dbPost.content === 'string' && dbPost.content.trim().startsWith('<')
    ? [{ type: 'p' as const, content: dbPost.content }]
    : (Array.isArray(dbPost.content) ? dbPost.content : [{ type: 'p' as const, content: String(dbPost.content || '') }]);
  return {
    slug: String(dbPost.slug || ''),
    title: String(dbPost.title || ''),
    metaTitle: dbPost.metaTitle ? String(dbPost.metaTitle) : undefined,
    metaDescription: dbPost.metaDescription ? suppressUnverifiedFirstPartyClaims(String(dbPost.metaDescription)) : undefined,
    excerpt: suppressUnverifiedFirstPartyClaims(String(dbPost.excerpt || '')),
    heroImage: dbPost.heroImage ? String(dbPost.heroImage) : undefined,
    category: String(dbPost.category || 'LEGAL GUIDE'),
    readTime: String(dbPost.readTime || '8 min read'),
    publishDate: dbPost.publishedAt ? new Date(dbPost.publishedAt as string).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'May 2026',
    tags: Array.isArray(dbPost.tags) ? dbPost.tags as string[] : [],
    relatedSlugs: Array.isArray(dbPost.relatedSlugs) ? dbPost.relatedSlugs as string[] : [],
    faqItems: Array.isArray(dbPost.faqItems) ? dbPost.faqItems as Array<{ question: string; answer: string }> : [],
    canonicalUrl: dbPost.canonicalUrl ? String(dbPost.canonicalUrl) : `https://breakyoursolarcontract.com/blog/${dbPost.slug}`,
    content,
    isDbPost: true,
    // Optional fields that static posts may have but DB posts don't
    faq: Array.isArray(dbPost.faqItems) && (dbPost.faqItems as Array<{question:string;answer:string}>).length > 0
      ? (dbPost.faqItems as Array<{question:string;answer:string}>).map(f => ({ q: f.question, a: suppressUnverifiedFirstPartyClaims(f.answer) }))
      : undefined,
    ctaText: undefined as string | undefined,
    ctaSubtext: undefined as string | undefined,
    heroAlt: dbPost.title ? String(dbPost.title) : undefined,
  };
}

export default function BlogPost() {
  const { phoneDisplay, phoneHref, phoneDigits } = useSiteConfig();
  const params = useParams<{ slug: string }>();
  const slug = params.slug || '';
  const staticPost = getBlogPost(slug);
  const related = getRelatedPosts(slug, 3);

  // A database post may replace its static predecessor, so an approved Blog
  // Studio edit can take over a static indexed article without changing the
  // public URL. That must only happen for an APPROVED override. Twenty five
  // blogPosts rows are a pre-rebuild import; eleven of them shadow an indexable
  // article at 29-68% of its length, and letting them win showed the customer a
  // shorter, older article than the one Google indexed. Measured 2 Dec 2026:
  // blue-raven-solar-complaints rendered 0 of 8 headings live versus 8 of 8 in
  // the built page. The rule lives in shared/articlePrecedence.ts.
  const { data: dbPostRaw, isLoading: dbLoading } = trpc.content.getPost.useQuery(
    { slug },
    { enabled: !!slug }
  );

  const dbOverridesStatic = shouldUseDbPost({
    slug,
    hasStaticArticle: !!staticPost,
    hasDbPost: !!dbPostRaw,
  });
  const dbPost = dbPostRaw && dbOverridesStatic
    ? dbPostToBlogPost(dbPostRaw as Record<string, unknown>)
    : null;
  const post = dbPost || staticPost;

  useSeoMeta({
    title: post ? `${post.metaTitle ?? post.title} | Solar Freedom` : 'Article Not Found | Solar Freedom',
    description: suppressUnverifiedFirstPartyClaims(post?.metaDescription ?? post?.excerpt ?? 'Review solar-contract documents and consumer information.'),
    canonical: (post as { canonicalUrl?: string | null } | undefined)?.canonicalUrl ?? `https://breakyoursolarcontract.com/blog/${slug}`,
    ogType: 'article',
    ogImage: post?.heroImage ?? undefined,
    noindex: !isBlogIndexed(slug),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Waiting on DB lookup
  if (!staticPost && dbLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-400">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="text-amber-500 font-black text-6xl mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>404</div>
          <p className="text-zinc-400 mb-6">Article not found.</p>
          <Link href="/blog">
            <span className="text-amber-500 hover:text-amber-400 font-bold cursor-pointer">&larr; Back to Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  // ─── DB post render path (content stored as HTML) ────────────────────────────
  if (dbPost) {
    const rawFaqItems = (dbPostRaw as Record<string,unknown>)?.faqItems;
    const faq: { q: string; a: string }[] = Array.isArray(rawFaqItems)
      ? (rawFaqItems as Array<{question?: string; answer?: string; q?: string; a?: string}>).map(f => ({
          q: f.q ?? f.question ?? '',
          a: suppressUnverifiedFirstPartyClaims(f.a ?? f.answer ?? '')
        })).slice(0, MAX_FAQ_ITEMS)
      : [];
    const rawPublishedAt = (dbPostRaw as Record<string,unknown>)?.publishedAt;
    const publishDate = rawPublishedAt
      ? new Date(String(rawPublishedAt)).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      : 'Date not available';
    const dbStoredContent = (dbPostRaw as Record<string, unknown>).content;
    const dbHtmlContent = typeof dbStoredContent === 'string' ? dbStoredContent : '';
    const dbCitations = uniqueExternalUrls([
      ...extractCitationsFromHtml(dbHtmlContent),
      ...extractCitationsFromSections(dbPost.content),
    ]);
    const dbPublishedAt = normalizeSchemaDate(
      (dbPostRaw as Record<string, unknown>)?.publishedAt
        ? String((dbPostRaw as Record<string, unknown>).publishedAt)
        : undefined
    );
    const dbModifiedAt = normalizeSchemaDate(
      (dbPostRaw as Record<string, unknown>)?.updatedAt
        ? String((dbPostRaw as Record<string, unknown>).updatedAt)
        : undefined
    );

    const dbSchemas: object[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: dbPost.title,
        description: suppressUnverifiedFirstPartyClaims(dbPost.metaDescription ?? dbPost.excerpt),
        datePublished: dbPublishedAt,
        dateModified: dbModifiedAt ?? dbPublishedAt,
        author: ORGANIZATION_ENTITY,
        publisher: ORGANIZATION_ENTITY,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${slug}` },
        url: `${SITE_URL}/blog/${slug}`,
        image: dbPost.heroImage || undefined,
        citation: dbCitations.length ? dbCitations : undefined,
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        // about/mentions, gated on this post's visible text (shared/schema-entities.json).
        ...resolveSchemaEntities(
          SCHEMA_ENTITIES,
          `/blog/${slug}`,
          [dbPost.title, dbPost.excerpt, JSON.stringify(dbPost.content ?? ''), ...faq.flatMap(item => [item.q, item.a])].join(' ')
        ),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: dbPost.title, item: `${SITE_URL}/blog/${slug}` },
        ],
      },
    ];

    if (faq.length > 0) {
      dbSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: suppressUnverifiedFirstPartyClaims(item.a) },
        })),
      });
    }

    return (
      <div className="min-h-screen bg-[#0a0a0a]">
        <SchemaInjector schemas={dbSchemas} />
        <StickyMobileBar />
        {/* NAV */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/">
              <span className="flex items-center gap-2 cursor-pointer">
                <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center">
                  <span className="text-black font-black text-sm">SF</span>
                </div>
                <span className="font-black text-white tracking-wider text-sm uppercase">Solar Freedom</span>
              </span>
            </Link>
            <a href="#case-review">
              <span className="bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest px-5 py-2.5 rounded cursor-pointer transition-colors">
                Case Review
              </span>
            </a>
          </div>
        </nav>

        {/* HERO */}
        <ArticleHero title={dbPost.title} image={dbPost.heroImage} alt={dbPost.heroAlt} category={dbPost.category} readTime={dbPost.readTime} date={publishDate} excerpt={dbPost.excerpt} credential={(dbPost as any)?.heroCredential} />

        {/* BREADCRUMB */}
        <div className="px-6 py-4 border-b border-white/5">
          <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs text-zinc-500">
            <Link href="/"><span className="hover:text-zinc-300 cursor-pointer transition-colors">Home</span></Link>
            <span>/</span>
            <Link href="/blog"><span className="hover:text-zinc-300 cursor-pointer transition-colors">Blog</span></Link>
            <span>/</span>
            <span className="text-zinc-400 truncate max-w-xs">{dbPost.title}</span>
          </div>
        </div>

        {/* ARTICLE BODY */}
        <div className="px-6 py-12">
          <div className="max-w-3xl mx-auto">
            <div className="min-w-0 w-full max-w-[70ch] mx-auto">
              {dbPost.excerpt && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-zinc-200 text-xl leading-relaxed mb-8 border-l-4 border-amber-500 pl-6 italic"
                >
                  {suppressUnverifiedFirstPartyClaims(dbPost.excerpt)}
                </motion.p>
              )}

              {/* Audio narration sits above the video: a reader who wants to
                  listen can start immediately, and the player is a thin bar so
                  it does not push the first paragraph off the fold. */}
              <ArticleAudioPlayer
                url={(dbPost as any).audioUrl ?? (post as any)?.audioUrl}
                title={(dbPost as any).audioTitle ?? (post as any)?.audioTitle}
                duration={(dbPost as any).audioDuration ?? (post as any)?.audioDuration}
              />

              <ArticleVideoAttachment
                url={(dbPost as any).videoUrl}
                title={(dbPost as any).videoTitle}
                description={(dbPost as any).videoDescription}
                thumbnail={(dbPost as any).videoThumbnail}
              />

              {/* HTML content from database with inline CTA cadence */}
              <div className="article-content space-y-0">
                {typeof dbStoredContent === 'string' ? renderDbContentWithInlineCtas(
                  dbHtmlContent,
                  "Still Paying on a Solar Contract?",
                  "Request an individual review. Options depend on your agreement, facts, and jurisdiction."
                ) : dbPost.content.map((section, index) => <div key={index}>
                  {renderSection(section, index)}
                  {dbPost.content.length >= 6 && index === Math.ceil(dbPost.content.length / 2) - 1 && <InlineCTA text="Review Your Solar Contract" subtext="Request a review. Options depend on your agreement, facts, and jurisdiction." />}
                </div>)}
              </div>

              <SourceList citations={dbCitations} />
              <VisibleFaq items={faq} />

              {/* One booking block: every call to action on the page scrolls here */}

              <ArticleBookingBlock />

              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-8">
                <Link href="/blog">
                  <span className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm font-bold transition-colors cursor-pointer">
                    <ArrowLeft className="w-4 h-4" /> Back to Blog
                  </span>
                </Link>
                <button
                  onClick={() => navigator.share?.({ title: dbPost.title, url: window.location.href })}
                  className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 text-sm font-bold transition-colors"
                >
                  <Share2 className="w-4 h-4" /> Share Article
                </button>
              </div>
            </div>
          </div>
        </div>

        <EditorialMethod />

        {/* TOPIC CLUSTER INTERNAL LINKS */}
        <section className="px-6 pb-0">
          <div className="max-w-4xl mx-auto">
            <TopicClusterWidget currentUrl={`/blog/${slug}`} />
          </div>
        </section>

        {/* RELATED ARTICLES */}
        {related.length > 0 && (
          <section className="px-6 pb-24 border-t border-white/10 pt-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-zinc-500 text-xs uppercase tracking-widest mb-8 font-mono">-- Related Articles</div>
              <div className="grid md:grid-cols-3 gap-6">
                {related.map((rp) => (
                  <Link key={rp.slug} href={`/blog/${rp.slug}`}>
                    <div className="group rounded-xl overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all cursor-pointer bg-zinc-900/50">
                      <div className="relative h-40 overflow-hidden">
                        <img src={rp.heroImage} alt={rp.heroAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                      </div>
                      <div className="p-5">
                        <div className="text-zinc-500 text-xs mb-2 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {rp.readTime}
                        </div>
                        <h4 className="text-white font-black text-base leading-tight group-hover:text-amber-400 transition-colors mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                          {rp.title}
                        </h4>
                        <div className="flex items-center gap-1 text-amber-500 text-xs font-bold uppercase tracking-wider">
                          Read <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <footer className="border-t border-white/10 px-6 pt-10 pb-36 md:pb-24">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-zinc-600 text-sm">&copy; 2026 Solar Freedom. All rights reserved.</div>
            <div className="flex gap-6">
              <Link href="/"><span className="text-zinc-500 hover:text-white text-sm transition-colors cursor-pointer">Home</span></Link>
              <Link href="/blog"><span className="text-zinc-500 hover:text-white text-sm transition-colors cursor-pointer">Blog</span></Link>
              <a href="#case-review"><span className="text-zinc-500 hover:text-white text-sm transition-colors cursor-pointer">Case Review</span></a>
            </div>
          </div>
        {/* SOCIAL */}
        <div className="mt-8 pt-6 border-t border-white/10 flex justify-center">
          <SocialLinks />
        </div>
        </footer>
      </div>
    );
  }

  // ─── Static post render path (existing logic) ────────────────────────────────

  // Build Article + BreadcrumbList + visible FAQ schema from the same content.
  const staticCitations = extractCitationsFromSections(post.content);
  const staticPublishedAt = normalizeSchemaDate(post.publishDate);
  const schemas: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: suppressUnverifiedFirstPartyClaims(post.metaDescription ?? post.excerpt),
      datePublished: staticPublishedAt,
      dateModified: staticPublishedAt,
      author: ORGANIZATION_ENTITY,
      publisher: ORGANIZATION_ENTITY,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${params.slug}` },
      url: `${SITE_URL}/blog/${params.slug}`,
      image: post.heroImage || undefined,
      citation: staticCitations.length ? staticCitations : undefined,
      inLanguage: 'en-US',
      isAccessibleForFree: true,
      // about/mentions, gated on this post's visible text (shared/schema-entities.json).
      ...resolveSchemaEntities(
        SCHEMA_ENTITIES,
        `/blog/${params.slug}`,
        [post.title, post.excerpt, JSON.stringify(post.content ?? ''), ...(post.faq ?? []).flatMap(item => [item.q, item.a])].join(' ')
      ),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${params.slug}` },
      ],
    },
  ];

  // VideoObject for any in-article YouTube video.
  schemas.push(...videoObjectSchemas(post.content, params.slug));

  // Add FAQPage schema if post has FAQ items
  if (post.faq && post.faq.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.slice(0, MAX_FAQ_ITEMS).map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: suppressUnverifiedFirstPartyClaims(item.a) },
      })),
    });

  }


  // Insert exactly ONE inline CTA at the midpoint of the article
  const sectionsWithCTAs: ReactElement[] = [];
  let paragraphCount = 0;
  let midpointCtaInserted = false;
  const totalParagraphs = post.content.filter((s) => s.type === 'p').length;
  const midpoint = Math.floor(totalParagraphs / 2);
  post.content.forEach((section, i) => {
    sectionsWithCTAs.push(<div key={`s-${i}`}>{renderSection(section, i, staticPost?.compactLayout, post.slug === 'solar-contract-cancellation-cost')}</div>);
    if (section.type === "p") {
      paragraphCount += 1;
    }
    // Insert ONE CTA at midpoint only
    if (section.type === 'p' && !midpointCtaInserted && paragraphCount >= midpoint && midpoint > 2) {
      sectionsWithCTAs.push(
        <InlineCTA key="cta-mid" text="Review Your Solar Contract" subtext="Request a review. Options depend on your agreement, facts, and jurisdiction." />
      );
      midpointCtaInserted = true;
    }
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <SchemaInjector schemas={schemas} />
      <StickyMobileBar />
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <span className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center">
                <span className="text-black font-black text-sm">SF</span>
              </div>
              <span className="font-black text-white tracking-wider text-sm uppercase">Solar Freedom</span>
            </span>
          </Link>
          <a href="#case-review">
            <span className="bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest px-5 py-2.5 rounded cursor-pointer transition-colors">
              Case Review
            </span>
          </a>
        </div>
      </nav>

      {/* HERO */}
      <ArticleHero title={post.title} image={post.heroImage} alt={post.heroAlt} category={post.category} readTime={post.readTime} date={post.publishDate} excerpt={post.excerpt} credential={(post as any)?.heroCredential} />

      {/* BREADCRUMB */}
      <div className="px-6 py-4 border-b border-white/5">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs text-zinc-500">
          <Link href="/"><span className="hover:text-zinc-300 cursor-pointer transition-colors">Home</span></Link>
          <span>/</span>
          <Link href="/blog"><span className="hover:text-zinc-300 cursor-pointer transition-colors">Blog</span></Link>
          <span>/</span>
          <span className="text-zinc-400 truncate max-w-xs">{post.title}</span>
        </div>
      </div>

      {/* ARTICLE BODY */}
      <div className="px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="min-w-0 w-full max-w-[70ch] mx-auto">
          {/* Excerpt / lead paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-zinc-200 text-xl leading-relaxed mb-8 border-l-4 border-amber-500 pl-6 italic"
          >
            {suppressUnverifiedFirstPartyClaims(post.excerpt)}
          </motion.p>

          {/* Audio narration. This is the SECOND render path — the static-fallback
              branch for articles that have no database override. The audio player
              was first added only to the database branch, so the article that has
              narration was the one article that could not show it. Both branches
              need the player; a reader cannot tell which branch served the page. */}
          <ArticleAudioPlayer
            url={(post as any)?.audioUrl}
            title={(post as any)?.audioTitle}
            duration={(post as any)?.audioDuration}
          />

          <ArticleOutline headings={post.content.filter(section => section.type === 'h2').map(section => suppressUnverifiedFirstPartyClaims(section.content ?? ''))} />

          {/* Article content */}
          <div className="article-content prose-invert max-w-none">
            {sectionsWithCTAs}
          </div>

          <SourceList citations={staticCitations} />
          <VisibleFaq items={post.faq ?? []} />

          {/* One booking block: every call to action on the page scrolls here */}

          <ArticleBookingBlock />

          {/* Share + back */}
          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-8">
            <Link href="/blog">
              <span className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm font-bold transition-colors cursor-pointer">
                <ArrowLeft className="w-4 h-4" /> Back to Blog
              </span>
            </Link>
            <button
              onClick={() => navigator.share?.({ title: post.title, url: window.location.href })}
              className="flex items-center gap-2 text-zinc-400 hover:text-amber-400 text-sm font-bold transition-colors"
            >
              <Share2 className="w-4 h-4" /> Share Article
            </button>
          </div>
          </div>
        </div>
      </div>

      <EditorialMethod />

      {/* TOPIC CLUSTER INTERNAL LINKS */}
      <section className="px-6 pb-0">
        <div className="max-w-4xl mx-auto">
          <TopicClusterWidget currentUrl={`/blog/${params.slug}`} />
        </div>
      </section>

      {/* RELATED ARTICLES */}
      {related.length > 0 && (
        <section className="px-6 pb-24 border-t border-white/10 pt-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-zinc-500 text-xs uppercase tracking-widest mb-8 font-mono">-- Related Articles</div>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((rp) => (
                <Link key={rp.slug} href={`/blog/${rp.slug}`}>
                  <div className="group rounded-xl overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all cursor-pointer bg-zinc-900/50">
                    <div className="relative h-40 overflow-hidden">
                      <img src={rp.heroImage} alt={rp.heroAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                    </div>
                    <div className="p-5">
                      <div className="text-zinc-500 text-xs mb-2 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {rp.readTime}
                      </div>
                      <h4 className="text-white font-black text-base leading-tight group-hover:text-amber-400 transition-colors mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        {rp.title}
                      </h4>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold uppercase tracking-wider">
                        Read <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 pt-10 pb-36 md:pb-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-zinc-600 text-sm">&copy; 2026 Solar Freedom. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="/"><span className="text-zinc-500 hover:text-white text-sm transition-colors cursor-pointer">Home</span></Link>
            <Link href="/blog"><span className="text-zinc-500 hover:text-white text-sm transition-colors cursor-pointer">Blog</span></Link>
            <a href="#case-review"><span className="text-zinc-500 hover:text-white text-sm transition-colors cursor-pointer">Case Review</span></a>
          </div>
        </div>
      {/* SOCIAL */}
      <div className="mt-8 pt-6 border-t border-white/10 flex justify-center">
        <SocialLinks />
      </div>
      </footer>
    </div>
  );
}
import { shouldUseDbPost } from '@shared/articlePrecedence';

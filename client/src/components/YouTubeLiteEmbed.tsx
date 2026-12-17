import { useEffect, useRef, useState } from 'react';

/**
 * Lite YouTube embed for in-article videos (16 Dec 2026).
 *
 * Before the click: only the article's own poster image and a play button are
 * rendered, so no YouTube iframe, script, cookie or thumbnail request happens
 * on page load. On click, the privacy-enhanced youtube-nocookie embed loads
 * through the YouTube IFrame API. When the video ends, our own end card covers
 * the player, so YouTube's end-screen suggestions never show.
 *
 * The prerender (scripts/prerender.p4.txt) emits the same facade as static
 * HTML: a link to the watch page wrapping the poster and play button.
 */

type YTPlayer = {
  destroy?: () => void;
  seekTo?: (s: number, allow: boolean) => void;
  playVideo?: () => void;
};
type YTNamespace = {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer;
  PlayerState: { ENDED: number };
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
  });
  return apiPromise;
}

export const youtubeEmbedUrl = (id: string) =>
  'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1';

export default function YouTubeLiteEmbed({ youtubeId, poster, title }: { youtubeId: string; poster?: string; title?: string }) {
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const label = title?.trim() || 'Play video';

  useEffect(() => {
    if (!started) return;
    let cancelled = false;
    loadYouTubeApi().then((YT) => {
      const host = hostRef.current;
      if (cancelled || !host) return;
      // YT.Player replaces the element it is given, so hand it a child node.
      const mount = document.createElement('div');
      host.appendChild(mount);
      const iframe = document.createElement('iframe');
      iframe.src = youtubeEmbedUrl(youtubeId);
      iframe.title = label;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.setAttribute('playsinline', 'true');
      iframe.className = 'absolute inset-0 h-full w-full';
      iframe.style.border = '0';
      mount.appendChild(iframe);
      playerRef.current = new YT.Player(iframe, {
        events: {
          onStateChange: (e: { data: number }) => {
            if (e.data === YT.PlayerState.ENDED) setEnded(true);
          },
        },
      });
    });
    return () => {
      cancelled = true;
      try { playerRef.current?.destroy?.(); } catch { /* ignore */ }
      playerRef.current = null;
    };
  }, [started, youtubeId, label]);

  const watchAgain = () => {
    setEnded(false);
    try {
      playerRef.current?.seekTo?.(0, true);
      playerRef.current?.playVideo?.();
    } catch { /* ignore */ }
  };

  return (
    <div className="relative aspect-video w-full bg-black" data-youtube-lite={youtubeId} data-youtube-state={ended ? 'ended' : started ? 'playing' : 'facade'}>
      {!started && (
        <button
          type="button"
          onClick={() => setStarted(true)}
          aria-label={label}
          className="group absolute inset-0 block h-full w-full cursor-pointer"
        >
          {poster && (
            <img src={poster} alt="" width={1280} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ margin: 0, borderRadius: 0 }} />
          )}
          <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-amber-400/80 bg-amber-500 shadow-lg shadow-black/40 transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
              <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 text-black sm:h-10 sm:w-10" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
      {started && <div ref={hostRef} className="absolute inset-0" />}
      {ended && (
        <div
          data-youtube-end-card
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-zinc-950/95 px-4 text-center sm:gap-4 sm:px-8"
          role="region"
          aria-label="Free 15-minute case review"
        >
          <p className="font-black uppercase leading-none text-amber-400" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(1.5rem, 5.5vw, 2.6rem)' }}>
            Free 15-minute case review
          </p>
          <a
            href="#case-review"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-black uppercase tracking-wider text-black hover:bg-amber-400 sm:px-7 sm:py-3 sm:text-base"
          >
            Book My Free Case Review →
          </a>
          <p className="text-xs leading-snug text-zinc-300 sm:text-base">
            Call <a href="tel:9049214971" className="font-bold text-white underline underline-offset-2 hover:text-amber-400">(904) 921-4971</a>
            {' '}or text <a href="sms:9049214971" className="font-bold text-white underline underline-offset-2 hover:text-amber-400">(904) 921-4971</a>
            <span className="block text-zinc-400 sm:inline"> to reach our AI assistant</span>
          </p>
          <button type="button" onClick={watchAgain} className="text-xs text-zinc-400 underline underline-offset-2 hover:text-white sm:text-sm">
            Watch again
          </button>
        </div>
      )}
    </div>
  );
}

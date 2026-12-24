/**
 * Sitewide social profile links.
 *
 * Owner directive (2 Dec 2026): "links everywhere". Both profiles below are
 * owned and verified by the owner:
 *   YouTube  @breakyoursolarcontract — UCPzPoRcALAqmjgJodzwPWew, 29 public videos
 *   Facebook page 135182103005083 — "Elite Recovery"
 *
 * Why one shared component rather than copy-pasted anchors: this site renders
 * fourteen separate footers across its pages. Fourteen copies of the same two
 * URLs is fourteen places to drift the day a handle changes. The pre-rendered
 * shell carries the same two links from scripts/prerender.assembled.mjs
 * (SOCIAL_LINKS_BLOCK), so the served HTML and the React tree agree.
 *
 * rel="me" marks a profile the site itself controls. Deliberately no nofollow:
 * these are owned accounts, not paid or exchanged links.
 *
 * `variant` keeps the surrounding typography of each footer rather than forcing
 * one style everywhere, which would look bolted on.
 */
type SocialLinksProps = {
  /** Tailwind classes for each anchor. Defaults suit dark footers. */
  linkClassName?: string;
  /** Wrapper classes. Defaults to a centred row. */
  className?: string;
  /** Optional label shown before the icons, for footers with room. */
  showLabel?: boolean;
  labelClassName?: string;
};

const YOUTUBE_URL = "https://www.youtube.com/@breakyoursolarcontract";
const FACEBOOK_URL = "https://www.facebook.com/135182103005083";

export default function SocialLinks({
  linkClassName = "text-zinc-500 hover:text-white transition-colors flex items-center gap-2",
  className = "flex items-center gap-5",
  showLabel = false,
  labelClassName = "text-zinc-600 text-sm",
}: SocialLinksProps) {
  return (
    <div className={className}>
      {showLabel && <span className={labelClassName}>Follow us</span>}
      <a
        href={YOUTUBE_URL}
        target="_blank"
        rel="me noopener noreferrer"
        aria-label="Solar Freedom on YouTube: Break Your Solar Contract"
        title="Break Your Solar Contract on YouTube"
        className={linkClassName}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
        </svg>
        <span className="sr-only">YouTube</span>
      </a>
      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="me noopener noreferrer"
        aria-label="Solar Freedom on Facebook: Elite Recovery"
        title="Elite Recovery on Facebook"
        className={linkClassName}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
          <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
        </svg>
        <span className="sr-only">Facebook</span>
      </a>
    </div>
  );
}

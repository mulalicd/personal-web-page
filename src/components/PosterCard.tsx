import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { DMLogo } from "@/components/DMLogo";
import { builtWithLabel, headlineFontSize } from "@/lib/poster";

export interface PosterImage {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  /** "top" keeps a face or a page header in frame; default centres the photo. */
  focus?: "top" | "center";
  /** The portrait sits on one side; other images fill the card. */
  side?: boolean;
  /** App screenshots carry their own large text: a stronger tint keeps the headline readable. */
  screenshot?: boolean;
}

interface PosterCardProps {
  /** Two headline lines: line 1 white, line 2 red (shown uppercase). */
  headline: [string, string];
  /** Small label above the headline (e.g. the industry). */
  eyebrow?: string;
  /** What problem it solves. */
  subtitle: string;
  /** Tools line; omit when nothing can be verified. */
  tools?: readonly string[];
  /** "Built with" for live apps, "Stack" for portfolio concepts (Director, 2026-12-13). */
  toolsLabel?: "Built with" | "Stack";
  /** Internal system: lock icon, no link. */
  locked?: boolean;
  image?: PosterImage;
  /** Link target (opens in a new tab). Use href, onClick, or neither (static card). */
  href?: string;
  onClick?: () => void;
}

/** Faint isometric cube outlines (decorative). */
function CubePattern() {
  // Hexagon outline plus the three inner edges of a cube seen from above.
  const cube = "M20 0 L40 11.5 L40 34.5 L20 46 L0 34.5 L0 11.5 Z M0 11.5 L20 23 L40 11.5 M20 23 L20 46";
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-4 -right-4 h-[42%] w-[42%] text-white/10"
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {[
        [80, 0], [120, 0], [60, 34.5], [100, 34.5], [140, 34.5],
        [40, 69], [80, 69], [120, 69], [60, 103.5], [100, 103.5], [140, 103.5], [80, 138], [120, 138],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={cube} transform={`translate(${x} ${y})`} />
      ))}
    </svg>
  );
}

/**
 * Poster-style card (Director decision 2026-12-13): square, black-and-white
 * image, navy-to-black overlay, condensed two-line headline, subtitle, tools
 * line, DM logo, cube pattern. Dark in both themes by design; type sizes follow
 * the card width (container units) with readable minimums.
 */
export function PosterCard({
  headline, eyebrow, subtitle, tools, toolsLabel = "Built with", locked, image, href, onClick,
}: PosterCardProps) {
  const body: ReactNode = (
    <>
      {image && (
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={image.sizes}
          alt={image.alt}
          width={800}
          height={800}
          loading="lazy"
          decoding="async"
          className={`absolute inset-y-0 right-0 h-full object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-[1.03] ${
            image.side ? "w-[68%]" : "w-full"
          } ${image.focus === "top" ? "object-top" : "object-center"}`}
        />
      )}
      {/* Navy-to-black overlay. Side portrait or no image: solid navy on the text side.
          Full-bleed image: a navy tint only, so the image stays visible above the text. */}
      {image && !image.side ? (
        <div className={`absolute inset-0 ${image.screenshot ? "bg-[#0a1a33]/70" : "bg-[#0a1a33]/45"}`} aria-hidden="true" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a33] via-[#0a1a33]/80 to-transparent" aria-hidden="true" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#03060c] via-[#03060c]/80 via-50% to-transparent" aria-hidden="true" />
      <CubePattern />
      <span className="absolute right-[4%] top-[4%]" aria-hidden="true">
        <DMLogo size={36} />
      </span>
      {locked && (
        <span className="absolute left-[5%] top-[5%] inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-white">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Internal
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-[6%] text-left">
        {eyebrow && (
          <p className="mb-[2cqw] text-[length:max(0.625rem,3.2cqw)] font-semibold uppercase tracking-[0.18em] text-white/75">
            {eyebrow}
          </p>
        )}
        {/* Font size from the longest line, so both lines fit the card at every width. */}
        <p
          className="font-condensed font-semibold uppercase leading-[0.92] tracking-tight"
          style={{ fontSize: headlineFontSize(headline) }}
        >
          <span className="block text-white">{headline[0]}</span>
          {/* Crimson: ≥ 3:1 on the near-black base — enough for text this large (WCAG AA). */}
          {headline[1] && <span className="block text-[hsl(var(--crimson))]">{headline[1]}</span>}
        </p>
        <p className="mt-[3cqw] max-w-[90%] text-[length:max(0.75rem,3.6cqw)] leading-snug text-white/90 line-clamp-3">
          {subtitle}
        </p>
        {tools && tools.length > 0 && (
          <p className="mt-[2.5cqw] text-[length:max(0.6875rem,3cqw)] text-white/75">
            <span className="font-semibold text-white/90">{toolsLabel}</span> {builtWithLabel(tools)}
          </p>
        )}
      </div>
    </>
  );

  const frame =
    "group relative block aspect-square w-full overflow-hidden rounded-xl bg-[#05080f] [container-type:inline-size] " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={frame}>
        {body}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={frame}>
        {body}
      </button>
    );
  }
  return <div className={frame}>{body}</div>;
}

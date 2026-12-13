import type { ReactNode } from "react";
import { DMLogo } from "@/components/DMLogo";
import { builtWithLabel } from "@/lib/poster";

export interface PosterImage {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  /** "top" keeps a face in frame (portrait); default centres the photo. */
  focus?: "top" | "center";
  /** The portrait sits on one side; other photos fill the card. */
  side?: boolean;
}

interface PosterCardProps {
  /** Two headline lines: line 1 white, line 2 red (shown uppercase). */
  headline: [string, string];
  /** Small label above the headline (e.g. the industry). */
  eyebrow?: string;
  /** What problem it solves. */
  subtitle: string;
  /** Only tools that can be verified; omit the prop when none can. */
  builtWith?: readonly string[];
  image?: PosterImage;
  /** Link target (opens in a new tab). Use either href or onClick. */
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
 * Poster-style card (Director decision 2026-12-13, pilot BGT): square,
 * black-and-white image, navy-to-black overlay, condensed two-line headline,
 * subtitle, optional "Built with" line, DM logo, cube pattern. Dark in both
 * themes; text sizes follow the card width (container units).
 */
export function PosterCard({ headline, eyebrow, subtitle, builtWith, image, href, onClick }: PosterCardProps) {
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
      {/* Navy-to-black overlay. Side portrait: solid navy on the text side. Full-bleed
          photo: a light navy tint only, so the photo stays visible above the text. */}
      {image && !image.side ? (
        <div className="absolute inset-0 bg-[#0a1a33]/35" aria-hidden="true" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a33] via-[#0a1a33]/80 to-transparent" aria-hidden="true" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#03060c] via-[#03060c]/75 via-45% to-transparent" aria-hidden="true" />
      <CubePattern />
      <span className="absolute right-[4%] top-[4%]" aria-hidden="true">
        <DMLogo size={36} />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-[6%] text-left">
        {eyebrow && (
          <p className="mb-[2cqw] text-[3.2cqw] font-semibold uppercase tracking-[0.18em] text-white/70">{eyebrow}</p>
        )}
        {/* Sized to the card's width (cqw), so the lines fit at every card size. */}
        <p className="font-condensed text-[11cqw] font-semibold uppercase leading-[0.92] tracking-tight">
          <span className="block text-white">{headline[0]}</span>
          {/* Crimson: ≥ 3:1 on the near-black base — enough for text this large (WCAG AA). */}
          {headline[1] && <span className="block text-[#e0173f]">{headline[1]}</span>}
        </p>
        <p className="mt-[3cqw] max-w-[88%] text-[3.6cqw] leading-snug text-white/90 line-clamp-4">{subtitle}</p>
        {builtWith && builtWith.length > 0 && (
          <p className="mt-[2.5cqw] text-[3cqw] text-white/70">
            <span className="font-semibold text-white/85">Built with</span> {builtWithLabel(builtWith)}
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
  return (
    <button type="button" onClick={onClick} className={frame}>
      {body}
    </button>
  );
}

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { DMLogo } from "@/components/DMLogo";
import { profile } from "@/content/profile";
import type { AiApp } from "@/types";

/** "AI at work" (mandate v4.2 §6.2): the apps Davor built himself with AI coding tools. */
export function AiAtWorkSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { heading, intro, groups, footer } = profile.aiAtWork;

  return (
    <section id="ai-at-work" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl xl:max-w-none mx-auto"
        >
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              AI at work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{heading}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{intro}</p>
          </div>

          <div className="space-y-12">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-lg font-semibold text-foreground mb-4">{group.title}</h3>
                {/* A group with a spotlight card stays at 3 columns: 4 columns left holes beside the 2-row card. */}
                <ul
                  className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-4 ${
                    group.apps.some((app) => app.spotlight) ? "" : "2xl:grid-cols-4"
                  }`}
                >
                  {group.apps.map((app) => (
                    // The square spotlight card spans two rows, so its neighbours form a 2×2
                    // block beside it instead of one stretched row (pilot 2026-12-13).
                    <li key={app.name} className={app.spotlight ? "sm:row-span-2" : undefined}>
                      <AppCard app={app} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-12 text-center text-muted-foreground">
            <a href="#portfolio" className="font-medium text-primary underline-offset-4 hover:underline">
              {footer}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/** Faint isometric cube outlines for the spotlight card (decorative). */
function HexPattern() {
  // Hexagon outline plus the three inner edges of a cube seen from above.
  const hex = "M20 0 L40 11.5 L40 34.5 L20 46 L0 34.5 L0 11.5 Z M0 11.5 L20 23 L40 11.5 M20 23 L20 46";
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-4 -right-4 h-44 w-44 text-white/10"
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {[
        [80, 0], [120, 0], [60, 34.5], [100, 34.5], [140, 34.5],
        [40, 69], [80, 69], [120, 69], [60, 103.5], [100, 103.5], [140, 103.5], [80, 138], [120, 138],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={hex} transform={`translate(${x} ${y})`} />
      ))}
    </svg>
  );
}

/**
 * Poster-style card (pilot 2026-12-13): square, black-and-white portrait,
 * navy-to-black overlay, condensed two-line headline. Dark in both themes.
 */
function SpotlightCard({ app, headline }: { app: AiApp; headline: [string, string] }) {
  const subtitle = `${app.name} · ${app.description.charAt(0).toLowerCase()}${app.description.slice(1)}`;
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-square overflow-hidden rounded-xl bg-[#05080f] [container-type:inline-size] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <img
        src="/davor-portrait.webp"
        alt="Davor Mulalić, black-and-white portrait"
        width={384}
        height={384}
        loading="lazy"
        decoding="async"
        className="absolute inset-y-0 right-0 h-full w-[68%] object-cover object-top grayscale contrast-125 transition-transform duration-500 group-hover:scale-[1.03]"
      />
      {/* Navy-to-black overlay: solid on the text side, fading over the portrait */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a33] via-[#0a1a33]/85 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#03060c] via-[#03060c]/70 via-45% to-transparent" aria-hidden="true" />
      <HexPattern />
      <span className="absolute right-4 top-4" aria-hidden="true">
        <DMLogo size={36} />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        {/* Sized to the card's width (cqw), so both lines stay on one line at every card size. */}
        <p className="font-condensed text-[11.5cqw] font-semibold uppercase leading-[0.92] tracking-tight">
          <span className="block text-white">{headline[0]}</span>
          {/* Crimson: ≥ 3:1 on the near-black base, enough for text this large (WCAG AA). */}
          <span className="block text-[#e0173f]">{headline[1]}</span>
        </p>
        <p className="mt-3 max-w-[85%] text-sm leading-snug text-white/90">{subtitle}</p>
      </div>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function AppCard({ app }: { app: AiApp }) {
  if (app.spotlight && app.url) return <SpotlightCard app={app} headline={app.spotlight.headline} />;
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="font-semibold text-foreground leading-snug">{app.name}</p>
        {app.url ? (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        ) : (
          <Lock className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        )}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{app.description}</p>
      {app.note && <p className="mt-1 text-xs text-muted-foreground">({app.note})</p>}
    </>
  );
  const cardClass = "block h-full rounded-xl border border-border bg-card p-5 transition-colors";

  if (!app.url) return <div className={cardClass}>{body}</div>;
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardClass} hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
    >
      {body}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

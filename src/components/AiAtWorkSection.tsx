import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { PosterCard } from "@/components/PosterCard";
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
                    // A square poster card spans two rows, so its neighbours stack beside it
                    // instead of one stretched row (2026-12-13).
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

/** Poster card for an "AI at work" app (Director, 2026-12-13). */
function AppPosterCard({ app }: { app: AiApp & { spotlight: NonNullable<AiApp["spotlight"]> } }) {
  const description = `${app.description.charAt(0).toLowerCase()}${app.description.slice(1)}`;
  return (
    <PosterCard
      headline={app.spotlight.headline}
      subtitle={`${app.name} · ${description}${app.note ? ` (${app.note})` : ""}`}
      builtWith={app.spotlight.builtWith}
      image={
        app.spotlight.portrait
          ? { src: "/davor-portrait.webp", alt: "Davor Mulalić, black-and-white portrait", focus: "top", side: true }
          : undefined
      }
      href={app.url}
    />
  );
}

function AppCard({ app }: { app: AiApp }) {
  if (app.spotlight && app.url) return <AppPosterCard app={{ ...app, spotlight: app.spotlight }} />;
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

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PosterCard } from "@/components/PosterCard";
import { splitHeadline } from "@/lib/poster";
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
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
                  {group.apps.map((app) => (
                    <li key={app.name}>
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

/**
 * Every "AI at work" app as a poster card (Director, 2026-12-13): public apps
 * show a black-and-white screenshot of their own start page and verified
 * "Built with" tools; internal systems show a free stock photo and a lock; the portrait
 * appears only on the AISBP card.
 */
function AppCard({ app }: { app: AiApp }) {
  const poster = app.poster ?? {};
  const description = `${app.description.charAt(0).toLowerCase()}${app.description.slice(1)}`;
  const headline = poster.headline ?? splitHeadline(app.name);
  // When the headline is not the name itself, the subtitle carries the name.
  const subtitle = poster.headline
    ? `${app.name} · ${description}${app.note ? ` (${app.note})` : ""}`
    : `${app.description}${app.note ? ` (${app.note})` : ""}`;
  const image = poster.portrait
    ? { src: "/davor-portrait.webp", alt: "Davor Mulalić, black-and-white portrait", focus: "top" as const, side: true }
    : poster.image
      ? { src: poster.image, alt: `${app.name} — start page`, focus: "top" as const, screenshot: true }
      : poster.photo
        ? { src: poster.photo.src, alt: `${app.name} — illustrative photo` }
        : undefined;

  return (
    <PosterCard
      headline={headline}
      subtitle={subtitle}
      tools={poster.builtWith}
      toolsLabel="Built with"
      locked={!app.url}
      image={image}
      href={app.url}
    />
  );
}

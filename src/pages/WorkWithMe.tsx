import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { ChatBot } from "@/components/ChatBot";
import { ConsultationDialog } from "@/components/ConsultationDialog";
import { EffectsClass } from "@/components/campaign/EffectsClass";
import { CampaignProvider } from "@/hooks/useCampaign";
import { profile } from "@/content/profile";
import type { FlowFocus } from "@/components/work-with-me/photonFlowScene";

// three.js loads after the text has painted, in its own chunk.
const PhotonFlow = lazy(() => import("@/components/work-with-me/PhotonFlow"));

const PAGE_TITLE = "How I can help — Davor Mulalić";
/** Extra wait after load + font swap before three.js starts (keeps it out of LCP). */
const FIELD_START_DELAY_MS = 1500;

/** Dot colour per step (design lab: blue, green, purple). */
const STEP_DOTS = ["bg-primary", "bg-accent", "bg-[hsl(var(--accent-purple))]"] as const;
/** Dot colour per industry chip, in the design lab's order. */
const CHIP_DOTS = [
  "bg-primary",
  "bg-accent",
  "bg-[hsl(var(--accent-purple))]",
  "bg-[hsl(var(--accent-amber))]",
  "bg-primary",
  "bg-[hsl(var(--crimson))]",
  "bg-accent",
  "bg-[hsl(var(--accent-purple))]",
  "bg-[hsl(var(--accent-amber))]",
  "bg-[hsl(var(--crimson))]",
] as const;

/** Glass surface shared by the cards (readable over the animation in both themes). */
const SURFACE = "border border-border bg-card/[0.88] backdrop-blur-xl dark:bg-card/[0.84]";

/** Start the background only after load + web-font swap + a short delay, on idle time. */
function useDeferredStart(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    void Promise.all([loaded, document.fonts?.ready]).then(() => {
      timer = window.setTimeout(() => {
        const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 0));
        idle(() => {
          if (!cancelled) setReady(true);
        });
      }, FIELD_START_DELAY_MS);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);
  return ready;
}

/**
 * "How I can help" as its own page (Director brief 2026-12-14, design lab
 * Variant 2 "Photon flow"). Desktop and laptop: everything in one viewport —
 * hero on top, then industries → steps → call, linked by the photon flow.
 * Phones: the same order, stacked and compact.
 */
function WorkWithMeContent() {
  const { heading, text, cards, cta } = profile.howIHelp;
  const [focus, setFocus] = useState<FlowFocus>(null);
  const showFlow = useDeferredStart();

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = PAGE_TITLE;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="relative min-h-dvh">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus-visible:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Skip to main content
      </a>
      <Navigation />

      {/* Static colour glow: the background before / without WebGL. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(55%_45%_at_80%_30%,hsl(var(--accent-purple)/0.12),transparent_70%),radial-gradient(45%_40%_at_10%_80%,hsl(var(--primary)/0.12),transparent_70%)] dark:bg-[radial-gradient(55%_45%_at_80%_30%,hsl(var(--accent-purple)/0.22),transparent_70%),radial-gradient(45%_40%_at_10%_80%,hsl(var(--primary)/0.2),transparent_70%)]"
      />
      {showFlow && (
        <Suspense fallback={null}>
          <PhotonFlow focus={focus} />
        </Suspense>
      )}

      <main
        id="main-content"
        tabIndex={-1}
        className="container relative isolate mx-auto flex min-h-dvh flex-col justify-center px-4 pb-24 pt-20 outline-none lg:px-8 lg:pb-[clamp(0.75rem,3vh,2rem)] lg:pt-[calc(5rem+clamp(0.25rem,1.5vh,1rem))]"
      >
        <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1.05fr_1.3fr_0.85fr] lg:items-center lg:gap-x-10 lg:gap-y-[clamp(0.9rem,2.6vh,2.25rem)] lg:[grid-template-areas:'hero_hero_hero'_'industries_steps_cta']">
          {/* Hero */}
          <section className="rounded-[20px] border border-border bg-background/[0.78] p-4 backdrop-blur-md dark:bg-background/[0.72] sm:p-5 lg:max-w-[72vw] lg:px-6 lg:py-[clamp(0.75rem,2.2vh,1.25rem)] lg:[grid-area:hero]">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-foreground shadow-sm lg:mb-[clamp(0.5rem,1.6vh,1rem)]">
              <span className="h-[7px] w-[7px] rounded-full bg-[hsl(var(--crimson))]" aria-hidden="true" />
              How I can help
            </span>
            <h1 className="mb-3 text-balance font-condensed text-[2rem] font-semibold uppercase leading-[1.06] tracking-[0.015em] text-foreground max-sm:text-[1.75rem] sm:text-[2.4rem] lg:mb-[clamp(0.4rem,1.4vh,1rem)] lg:text-[clamp(2.2rem,min(3.6vw,6.2vh),4.1rem)]">
              {heading}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem] lg:text-[clamp(0.95rem,min(1.25vw,2.4vh),1.125rem)]">
              {text}
            </p>
          </section>

          {/* Industries — where the photons start */}
          <section aria-label="Industries" className="lg:[grid-area:industries]">
            <ul className="grid grid-cols-2 gap-2 lg:gap-[clamp(0.4rem,1.2vh,0.625rem)]">
              {profile.industries.map((industry, index) => (
                <li
                  key={industry}
                  data-flow="chip"
                  onPointerEnter={() => setFocus({ kind: "chip", index })}
                  onPointerLeave={() => setFocus(null)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[0.8125rem] text-foreground shadow-sm transition-colors hover:border-primary lg:py-[clamp(0.35rem,1.1vh,0.6rem)] ${SURFACE}`}
                >
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${CHIP_DOTS[index % CHIP_DOTS.length]}`} aria-hidden="true" />
                  {industry}
                </li>
              ))}
            </ul>
          </section>

          {/* The three steps — where the photons pass through */}
          <section aria-label="How I can help" className="lg:[grid-area:steps]">
            <ol className="grid gap-3 lg:gap-[clamp(0.6rem,1.8vh,1rem)]">
              {cards.map((card, index) => (
                <li
                  key={card.title}
                  data-flow="step"
                  onPointerEnter={() => setFocus({ kind: "step", index })}
                  onPointerLeave={() => setFocus(null)}
                  className={`rounded-[20px] p-3.5 shadow-sm transition-[transform,border-color] sm:p-4 duration-300 hover:border-primary motion-safe:hover:-translate-y-[3px] lg:px-5 lg:py-[clamp(0.75rem,2.2vh,1.375rem)] ${SURFACE}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-[34px] min-w-[34px] items-center justify-center rounded-xl border border-border bg-muted px-2.5 font-condensed dark:bg-background text-base font-semibold tracking-[0.04em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="flex-1 text-[1.05rem] font-semibold leading-snug text-foreground lg:text-[clamp(1rem,2.3vh,1.2rem)]">
                      {card.title}
                    </h2>
                    <span className={`h-[9px] w-[9px] shrink-0 rounded-full ${STEP_DOTS[index % STEP_DOTS.length]}`} aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted-foreground sm:text-sm lg:text-[clamp(0.85rem,1.9vh,0.95rem)]">{card.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* The call — where every photon ends */}
          <div className={`flex items-center justify-center rounded-[20px] p-4 shadow-sm lg:px-6 lg:py-8 lg:[grid-area:cta] ${SURFACE}`}>
            <ConsultationDialog
              source="work_with_me"
              trigger={
                <button
                  type="button"
                  data-flow="cta"
                  className="group inline-flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-full bg-gradient-to-br from-primary to-[hsl(210_82%_30%)] px-6 py-4 text-base font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.35)] transition-[transform,filter] duration-300 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:hover:-translate-y-0.5 dark:from-[hsl(var(--primary-solid))] dark:to-[hsl(var(--primary-solid))] sm:w-auto lg:w-full xl:w-auto"
                >
                  {cta}
                  <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 motion-safe:group-hover:translate-x-[3px]" aria-hidden="true" />
                </button>
              }
            />
          </div>
        </div>
      </main>
      <ChatBot />
    </div>
  );
}

const WorkWithMe = () => (
  <CampaignProvider>
    <EffectsClass />
    <WorkWithMeContent />
  </CampaignProvider>
);

export default WorkWithMe;

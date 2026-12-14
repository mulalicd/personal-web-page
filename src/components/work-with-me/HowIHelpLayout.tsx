import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ConsultationDialog } from "@/components/ConsultationDialog";
import { profile } from "@/content/profile";
import type { FlowFocus } from "./photonFlowScene";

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

/** Static colour glow behind the offer (also the page background before / without WebGL). */
export const OFFER_GLOW =
  "bg-[radial-gradient(55%_45%_at_80%_30%,hsl(var(--accent-purple)/0.12),transparent_70%),radial-gradient(45%_40%_at_10%_80%,hsl(var(--primary)/0.12),transparent_70%)] dark:bg-[radial-gradient(55%_45%_at_80%_30%,hsl(var(--accent-purple)/0.22),transparent_70%),radial-gradient(45%_40%_at_10%_80%,hsl(var(--primary)/0.2),transparent_70%)]";

interface HowIHelpLayoutProps {
  /** "page": /work-with-me (h1, wired to the photon flow). "teaser": home section (h2, static). */
  variant: "page" | "teaser";
  /** Analytics label of the booking dialog. */
  ctaSource: string;
  /** Page only: step or chip under the pointer (tints the photon flow). */
  onFocus?: (focus: FlowFocus) => void;
  /** Extra content under the CTA button (the teaser's link to the page). */
  ctaExtra?: ReactNode;
}

/**
 * The "How I can help" offer — hero, industries, three steps, booking CTA —
 * in the design-lab "Photon flow" look (Director brief 2026-12-14). One
 * component for both the /work-with-me page and the home teaser, so the two
 * always look the same (Director 2026-12-14: option 1).
 */
export function HowIHelpLayout({ variant, ctaSource, onFocus = () => {}, ctaExtra }: HowIHelpLayoutProps) {
  const { heading, text, cards, cta } = profile.howIHelp;
  const flow = variant === "page";
  const Heading = flow ? "h1" : "h2";
  const StepTitle = flow ? "h2" : "h3";

  return (
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1.05fr_1.3fr_0.85fr] lg:items-center lg:gap-x-10 lg:gap-y-[clamp(0.9rem,2.6vh,2.25rem)] lg:[grid-template-areas:'hero_hero_hero'_'industries_steps_cta']">
        {/* Hero */}
        <section className="rounded-[20px] border border-border bg-background/[0.78] p-4 backdrop-blur-md dark:bg-background/[0.72] sm:p-5 lg:max-w-[72vw] lg:px-6 lg:py-[clamp(0.75rem,2.2vh,1.25rem)] lg:[grid-area:hero]">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-foreground shadow-sm lg:mb-[clamp(0.5rem,1.6vh,1rem)]">
            <span className="h-[7px] w-[7px] rounded-full bg-[hsl(var(--crimson))]" aria-hidden="true" />
            How I can help
          </span>
          <Heading className="mb-3 text-balance font-condensed text-[2rem] font-semibold uppercase leading-[1.06] tracking-[0.015em] text-foreground max-sm:text-[1.75rem] sm:text-[2.4rem] lg:mb-[clamp(0.4rem,1.4vh,1rem)] lg:text-[clamp(2.2rem,min(3.6vw,6.2vh),4.1rem)]">
            {heading}
          </Heading>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem] lg:text-[clamp(0.95rem,min(1.25vw,2.4vh),1.125rem)]">
            {text}
          </p>
        </section>

        {/* Industries — where the photons start (page) */}
        <section aria-label="Industries" className="lg:[grid-area:industries]">
          <ul className="grid grid-cols-2 gap-2 lg:gap-[clamp(0.4rem,1.2vh,0.625rem)]">
            {profile.industries.map((industry, index) => (
              <li
                key={industry}
                data-flow={flow ? "chip" : undefined}
                onPointerEnter={flow ? () => onFocus({ kind: "chip", index }) : undefined}
                onPointerLeave={flow ? () => onFocus(null) : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[0.8125rem] text-foreground shadow-sm transition-colors hover:border-primary lg:py-[clamp(0.35rem,1.1vh,0.6rem)] ${SURFACE}`}
              >
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${CHIP_DOTS[index % CHIP_DOTS.length]}`} aria-hidden="true" />
                {industry}
              </li>
            ))}
          </ul>
        </section>

        {/* The three steps — where the photons pass through (page) */}
        <section aria-label="How I can help" className="lg:[grid-area:steps]">
          <ol className="grid gap-3 lg:gap-[clamp(0.6rem,1.8vh,1rem)]">
            {cards.map((card, index) => (
              <li
                key={card.title}
                data-flow={flow ? "step" : undefined}
                onPointerEnter={flow ? () => onFocus({ kind: "step", index }) : undefined}
                onPointerLeave={flow ? () => onFocus(null) : undefined}
                className={`rounded-[20px] p-3.5 shadow-sm transition-[transform,border-color] sm:p-4 duration-300 hover:border-primary motion-safe:hover:-translate-y-[3px] lg:px-5 lg:py-[clamp(0.75rem,2.2vh,1.375rem)] ${SURFACE}`}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-[34px] min-w-[34px] items-center justify-center rounded-xl border border-border bg-muted px-2.5 font-condensed dark:bg-background text-base font-semibold tracking-[0.04em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <StepTitle className="flex-1 text-[1.05rem] font-semibold leading-snug text-foreground lg:text-[clamp(1rem,2.3vh,1.2rem)]">
                    {card.title}
                  </StepTitle>
                  <span className={`h-[9px] w-[9px] shrink-0 rounded-full ${STEP_DOTS[index % STEP_DOTS.length]}`} aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted-foreground sm:text-sm lg:text-[clamp(0.85rem,1.9vh,0.95rem)]">{card.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* The call — where every photon ends (page) */}
        <div className={`flex flex-col items-center justify-center gap-3 rounded-[20px] p-4 shadow-sm lg:px-6 lg:py-8 lg:[grid-area:cta] ${SURFACE}`}>
          <ConsultationDialog
            source={ctaSource}
            trigger={
              <button
                type="button"
                data-flow={flow ? "cta" : undefined}
                className="group inline-flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-full bg-gradient-to-br from-primary to-[hsl(210_82%_30%)] px-6 py-4 text-base font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.35)] transition-[transform,filter] duration-300 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:hover:-translate-y-0.5 dark:from-[hsl(var(--primary-solid))] dark:to-[hsl(var(--primary-solid))] sm:w-auto lg:w-full xl:w-auto"
              >
                {cta}
                <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 motion-safe:group-hover:translate-x-[3px]" aria-hidden="true" />
              </button>
            }
          />
          {ctaExtra}
        </div>
      </div>
  );
}

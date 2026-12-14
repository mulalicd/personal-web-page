import type { AccentMetric } from "@/types";
import { ACCENT_BG, ACCENT_TEXT } from "@/lib/accentColors";

interface StatCardsProps {
  metrics: AccentMetric[];
}

/**
 * Figures as plain cards (number + label). Used in About so it does not repeat
 * the hero's 3D bar chart (Director 2026-12-14, option 1).
 */
export function StatCards({ metrics }: StatCardsProps) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="relative flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-card/60 p-5 shadow-lg backdrop-blur-sm"
        >
          <span className={`absolute inset-y-0 left-0 w-1 ${ACCENT_BG[metric.color]}`} aria-hidden="true" />
          <dt className="order-2 mt-1 text-sm text-muted-foreground">{metric.label}</dt>
          <dd className={`text-2xl font-bold leading-tight lg:text-3xl ${ACCENT_TEXT[metric.color]}`}>{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

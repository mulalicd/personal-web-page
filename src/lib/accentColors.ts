import type { AccentColor } from "@/types";

/**
 * Text colour per accent, contrast-checked (axe, both themes): green and amber
 * use their darker "-text"/"-strong" tokens because the base tones fail 4.5:1.
 * Shared by the hero metric bars and the About stat cards.
 */
export const ACCENT_TEXT: Record<AccentColor, string> = {
  primary: "text-primary",
  accent: "text-[hsl(var(--accent-strong))]",
  purple: "text-[hsl(var(--accent-purple))]",
  amber: "text-[hsl(var(--accent-amber-text))]",
};

/** Solid accent fill (decorative markers). */
export const ACCENT_BG: Record<AccentColor, string> = {
  primary: "bg-primary",
  accent: "bg-accent",
  purple: "bg-[hsl(var(--accent-purple))]",
  amber: "bg-[hsl(var(--accent-amber))]",
};

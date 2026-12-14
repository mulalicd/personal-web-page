import type { AccentColor } from "@/types";

/**
 * Text colour per accent, contrast-checked (axe, both themes): green and amber
 * use their darker "-text"/"-strong" tokens because the base tones fail 4.5:1.
 * Used by the hero metric bars.
 */
export const ACCENT_TEXT: Record<AccentColor, string> = {
  primary: "text-primary",
  accent: "text-[hsl(var(--accent-strong))]",
  purple: "text-[hsl(var(--accent-purple))]",
  amber: "text-[hsl(var(--accent-amber-text))]",
};

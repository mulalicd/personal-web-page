/**
 * poster.ts — helpers for the poster-style cards (Director, 2026-12-13).
 */

/**
 * Split a card name into the two headline lines, as evenly as the words allow
 * (the name itself is the text — nothing is invented or shortened).
 * "Sales Lead Scoring AI" → ["Sales Lead", "Scoring AI"].
 * @param name - Existing card name.
 * @returns Line 1 (white) and line 2 (red).
 */
export function splitHeadline(name: string): [string, string] {
  const words = name.trim().split(/\s+/);
  if (words.length < 2) return [name, ""];
  let best = 1;
  let bestDiff = Number.POSITIVE_INFINITY;
  for (let cut = 1; cut < words.length; cut++) {
    const diff = Math.abs(words.slice(0, cut).join(" ").length - words.slice(cut).join(" ").length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = cut;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** "Built with" text: at most `max` tools, then "+N". */
export function builtWithLabel(tools: readonly string[], max = 4): string {
  const shown = tools.slice(0, max).join(" · ");
  return tools.length > max ? `${shown} +${tools.length - max}` : shown;
}

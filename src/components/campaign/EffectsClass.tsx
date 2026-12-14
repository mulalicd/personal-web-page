import { useEffect } from "react";
import { useCampaign } from "@/hooks/useCampaign";

/** Mirrors the "Reduce effects" switch onto <html> so CSS effects can react. */
export function EffectsClass() {
  const { effectsEnabled } = useCampaign();
  useEffect(() => {
    document.documentElement.classList.toggle("fx-reduced", !effectsEnabled);
  }, [effectsEnabled]);
  return null;
}

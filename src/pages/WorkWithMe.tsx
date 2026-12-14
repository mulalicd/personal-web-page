import { lazy, Suspense, useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ChatBot } from "@/components/ChatBot";
import { EffectsClass } from "@/components/campaign/EffectsClass";
import { CampaignProvider } from "@/hooks/useCampaign";
import { HowIHelpLayout, OFFER_GLOW } from "@/components/work-with-me/HowIHelpLayout";
import type { FlowFocus } from "@/components/work-with-me/photonFlowScene";

// three.js loads after the text has painted, in its own chunk.
const PhotonFlow = lazy(() => import("@/components/work-with-me/PhotonFlow"));

const PAGE_TITLE = "How I can help — Davor Mulalić";
/** Extra wait after load + font swap before three.js starts (keeps it out of LCP). */
const FIELD_START_DELAY_MS = 1500;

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
        className={`pointer-events-none fixed inset-0 -z-20 ${OFFER_GLOW}`}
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
        <HowIHelpLayout variant="page" ctaSource="work_with_me" onFocus={setFocus} />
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

import { useEffect, useRef, useState } from "react";
import { useCampaign } from "@/hooks/useCampaign";
import { PhotonFlowScene, type FlowFocus } from "./photonFlowScene";

interface PhotonFlowProps {
  /** Step card or industry chip under the pointer, or null. */
  focus: FlowFocus;
}

/** Below this width: fewer photons and pixels. */
const COMPACT_WIDTH = 768;

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Centre rectangles of the elements the filaments connect (marked with data-flow). */
function readAnchors(root: ParentNode) {
  const rects = (kind: string) =>
    Array.from(root.querySelectorAll<HTMLElement>(`[data-flow="${kind}"]`)).map((el) => el.getBoundingClientRect());
  const cta = rects("cta")[0];
  return cta ? { chips: rects("chip"), steps: rects("step"), cta } : null;
}

/**
 * Full-viewport photon-flow background of /work-with-me. Lazy-loaded by the
 * page after load + font swap, so three.js never delays the first paint;
 * without WebGL it renders nothing (the page's CSS glow stays).
 *
 * Runs only while the page content is on screen and the tab is visible; a
 * still frame under prefers-reduced-motion or the site's "Reduce effects".
 */
export default function PhotonFlow({ focus }: PhotonFlowProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<PhotonFlowScene | null>(null);
  const [enabled] = useState(supportsWebGL);
  const { effectsEnabled } = useCampaign();

  useEffect(() => {
    const canvas = canvasRef.current;
    const main = document.getElementById("main-content");
    if (!enabled || !canvas || !main) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches || !effectsEnabled;
    let scene: PhotonFlowScene;
    try {
      scene = new PhotonFlowScene({ canvas, reducedMotion, compact: window.innerWidth < COMPACT_WIDTH });
    } catch (error) {
      console.error("[photon-flow] WebGL scene failed to start:", error);
      return;
    }
    sceneRef.current = scene;

    const layout = () => {
      scene.resize();
      const anchors = readAnchors(main);
      if (anchors) scene.setAnchors(anchors, window.scrollY);
    };
    layout();

    let onScreen = true;
    const sync = () => (onScreen && !document.hidden ? scene.start() : scene.stop());
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    visibility.observe(main);
    document.addEventListener("visibilitychange", sync);

    const resize = new ResizeObserver(layout);
    resize.observe(main);
    resize.observe(canvas);
    const onScroll = () => scene.setScroll(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    const onPointer = (event: PointerEvent) =>
      scene.setPointer((event.clientX / window.innerWidth) * 2 - 1, -((event.clientY / window.innerHeight) * 2 - 1));
    if (!reducedMotion) window.addEventListener("pointermove", onPointer, { passive: true });

    const theme = new MutationObserver(() => scene.applyTheme());
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    sync();
    return () => {
      visibility.disconnect();
      resize.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      scene.dispose();
      sceneRef.current = null;
    };
  }, [enabled, effectsEnabled]);

  useEffect(() => {
    sceneRef.current?.setFocus(focus);
  }, [focus, effectsEnabled]);

  if (!enabled) return null;
  // A fresh canvas per scene: a disposed renderer's WebGL context is never reused.
  return (
    <canvas
      key={String(effectsEnabled)}
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full animate-in fade-in duration-1000"
    />
  );
}

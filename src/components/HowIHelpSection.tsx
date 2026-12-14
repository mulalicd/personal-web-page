import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { HowIHelpLayout, OFFER_GLOW } from "@/components/work-with-me/HowIHelpLayout";
import { WORK_WITH_ME_PATH } from "@/constants";

/**
 * "How I can help" (mandate v4.2 §6.3): three advisory formats, no prices.
 * Home-page section: the same layout and look as the /work-with-me page
 * (Director 2026-12-14, option 1), without the animated background, plus a
 * link to the page.
 */
export function HowIHelpSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-i-help" className="relative isolate overflow-hidden bg-background py-20 lg:py-28">
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${OFFER_GLOW}`} />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 lg:px-8"
      >
        <HowIHelpLayout
          variant="teaser"
          ctaSource="how_i_help"
          ctaExtra={
            <Link
              to={WORK_WITH_ME_PATH}
              className="group inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              How I can help
              <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          }
        />
      </motion.div>
    </section>
  );
}

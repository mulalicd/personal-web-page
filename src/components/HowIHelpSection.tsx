import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ConsultationDialog } from "@/components/ConsultationDialog";
import { profile } from "@/content/profile";
import { WORK_WITH_ME_PATH } from "@/constants";

/**
 * "How I can help" (mandate v4.2 §6.3): three advisory formats, no prices.
 * Home-page teaser since the /work-with-me pilot (2026-12-14): heading, text,
 * the three step titles, the booking CTA and a link to the full page.
 */
export function HowIHelpSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { heading, text, cards, cta } = profile.howIHelp;

  return (
    <section id="how-i-help" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl xl:max-w-none mx-auto"
        >
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              How I can help
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{heading}</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">{text}</p>
          </div>

          {/* Teaser (pilot 2026-12-14): step titles only; the full offer lives on its own page. */}
          <ol className="flex flex-wrap justify-center gap-3 mb-10" aria-label="How I can help">
            {cards.map((card, index) => (
              <li
                key={card.title}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {index + 1}
                </span>
                {card.title}
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Q4 (2026-12-13): the existing booking flow — request logged for the admin, then Zoho. */}
            <ConsultationDialog
              source="how_i_help"
              trigger={
                <Button size="lg" className="gap-2">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {cta}
                </Button>
              }
            />
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to={WORK_WITH_ME_PATH}>
                How I can help
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

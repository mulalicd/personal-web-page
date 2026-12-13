import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsultationDialog } from "@/components/ConsultationDialog";
import { profile } from "@/content/profile";

/** "How I can help" (mandate v4.2 §6.3): three advisory formats, no prices. */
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

          <ol className="grid md:grid-cols-3 gap-6 mb-12">
            {cards.map((card, index) => (
              <li key={card.title} className="rounded-2xl border border-border bg-background p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{card.text}</p>
              </li>
            ))}
          </ol>

          {/* Industry strip: plain text, no links (mandate v4.2 §6.3). */}
          <ul className="flex flex-wrap justify-center gap-2 mb-10" aria-label="Industries">
            {profile.industries.map((industry) => (
              <li
                key={industry}
                className="px-3 py-1.5 bg-background border border-border rounded-full text-sm text-muted-foreground"
              >
                {industry}
              </li>
            ))}
          </ul>

          <div className="flex justify-center">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}

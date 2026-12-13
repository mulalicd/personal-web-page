import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { 
  Sparkles, Lightbulb, Search
} from "lucide-react";
import { PortfolioFilter } from "./PortfolioFilter";
import { PortfolioDetailCard } from "./PortfolioDetailCard";
import { getPortfolioImage, getPortfolioSrcSet } from "./portfolioImages";
import { useAfterLoadIdle } from "@/hooks/useAfterLoadIdle";
import { PosterCard } from "./PosterCard";
import { splitHeadline } from "@/lib/poster";
import { profile } from "@/content/profile";
import type { PortfolioApp, PortfolioPrompt } from "@/types";

/** Card width per breakpoint, matching the 1/2/3/4/5-column grids below. */
const CARD_IMAGE_SIZES = "(min-width: 1536px) 18vw, (min-width: 1280px) 23vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw";



// Portfolio data (frozen texts, P-2.4) lives in profile.ts since 2026-12-13.
const webApps = profile.portfolio.apps;
const aiPrompts = profile.portfolio.prompts;

// Collect all unique industries
const allIndustries = [...new Set([
  ...webApps.map(a => a.industry),
  ...aiPrompts.map(p => p.industry),
])].sort();

type SelectedItem = ({ type: "app" } & PortfolioApp) | ({ type: "prompt" } & PortfolioPrompt);

export const PortfolioSection = () => {
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeType, setActiveType] = useState<"all" | "apps" | "prompts">("all");
  const [activeIndustry, setActiveIndustry] = useState("");
  // The 60 cards are ~40% of the page's DOM: render them right after first paint.
  const cardsReady = useAfterLoadIdle();

  // Filter logic
  const filteredApps = useMemo(() => {
    if (activeType === "prompts") return [];
    return webApps.filter((app) => {
      const matchesSearch = searchQuery === "" || 
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.solution.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.purpose.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesIndustry = activeIndustry === "" || app.industry === activeIndustry;
      return matchesSearch && matchesIndustry;
    });
  }, [searchQuery, activeIndustry, activeType]);

  const filteredPrompts = useMemo(() => {
    if (activeType === "apps") return [];
    return aiPrompts.filter((prompt) => {
      const matchesSearch = searchQuery === "" ||
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesIndustry = activeIndustry === "" || prompt.industry === activeIndustry;
      return matchesSearch && matchesIndustry;
    });
  }, [searchQuery, activeIndustry, activeType]);

  const totalResults = filteredApps.length + filteredPrompts.length;

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Portfolio
          </span>
          {/* K1 (2026-12-13): title and intro changed; the cards stay frozen (P-2.4). */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            AI Solutions & Innovations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            60 AI solutions across 10+ industries: 20 web apps and 40 prompt solutions.
          </p>
        </motion.div>

        {/* Filter */}
        <PortfolioFilter
          industries={allIndustries}
          activeType={activeType}
          activeIndustry={activeIndustry}
          searchQuery={searchQuery}
          onTypeChange={setActiveType}
          onIndustryChange={setActiveIndustry}
          onSearchChange={setSearchQuery}
          totalResults={totalResults}
        />

        {/* Web Apps Section */}
        {cardsReady && filteredApps.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Web Applications</h3>
              <span className="px-2.5 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                {filteredApps.length}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredApps.map((app) => (
                  // Poster card (Director, 2026-12-13): visuals only — texts from the same data;
                  // a real button, so every card is keyboard accessible.
                  <motion.div
                    key={app.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PosterCard
                      headline={splitHeadline(app.name)}
                      eyebrow={app.industry}
                      subtitle={app.problem}
                      tools={app.techStack}
                      toolsLabel="Stack"
                      image={{
                        src: getPortfolioImage(app.id),
                        srcSet: getPortfolioSrcSet(app.id),
                        sizes: CARD_IMAGE_SIZES,
                        alt: app.name,
                      }}
                      onClick={() => setSelectedItem({ type: "app", ...app })}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* AI Prompts Section */}
        {cardsReady && filteredPrompts.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-semibold text-foreground">AI Prompts</h3>
              <span className="px-2.5 py-0.5 bg-accent/10 text-[hsl(var(--accent-strong))] rounded-full text-xs font-medium">
                {filteredPrompts.length}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredPrompts.map((prompt) => (
                  <motion.div
                    key={prompt.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PosterCard
                      headline={splitHeadline(prompt.title)}
                      eyebrow={prompt.industry}
                      subtitle={prompt.description}
                      tools={prompt.techStack}
                      toolsLabel="Stack"
                      image={{
                        src: getPortfolioImage(prompt.id),
                        srcSet: getPortfolioSrcSet(prompt.id),
                        sizes: CARD_IMAGE_SIZES,
                        alt: prompt.title,
                      }}
                      onClick={() => setSelectedItem({ type: "prompt", ...prompt })}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Empty state */}
        {totalResults === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No portfolio items match your search.</p>
            <button
              onClick={() => { setSearchQuery(""); setActiveIndustry(""); setActiveType("all"); }}
              className="mt-3 text-sm text-primary hover:underline"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>

      {/* Detail Card Modal */}
      <PortfolioDetailCard
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};

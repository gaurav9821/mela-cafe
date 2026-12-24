"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Leaf } from "lucide-react";
import type { MenuCategory } from "@/types/menu";
import { MenuItem } from "./MenuItem";
import { cn } from "@/lib/cn";

const themes = [
  { pill: "bg-saffron", accent: "border-l-saffron", heading: "text-saffron", badge: "bg-saffron" },
  { pill: "bg-teal", accent: "border-l-teal", heading: "text-teal", badge: "bg-teal" },
  { pill: "bg-rose", accent: "border-l-rose", heading: "text-rose", badge: "bg-rose" },
  { pill: "bg-plum", accent: "border-l-plum", heading: "text-plum", badge: "bg-plum" },
  { pill: "bg-forest", accent: "border-l-forest", heading: "text-forest", badge: "bg-forest" },
  { pill: "bg-saffron", accent: "border-l-marigold", heading: "text-saffron", badge: "bg-saffron" },
];

export function MenuInteractive({ categories }: { categories: MenuCategory[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [veganOnly, setVeganOnly] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const themeFor = (id: string) => themes[Math.max(0, categories.findIndex((c) => c.id === id)) % themes.length];

  const filteredCategories = categories
    .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
    .map((cat) => ({ ...cat, items: veganOnly ? cat.items.filter((i) => i.veganOption) : cat.items }))
    .filter((cat) => cat.items.length > 0);

  const filters = [{ id: "all", name: "All" }, ...categories.map(({ id, name }) => ({ id, name }))];

  return (
    <div className="space-y-12">
      <div className="sticky top-[84px] z-20 -mx-4 bg-cream/90 px-4 py-4 backdrop-blur-md sm:mx-0 sm:rounded-3xl sm:px-3 lg:rounded-full sm:shadow-md sm:ring-1 sm:ring-cream-dark">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter menu by category" className="-mx-4 flex scroll-px-4 gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:-mx-3 sm:scroll-px-3 sm:px-3 lg:mx-0 lg:min-w-0">
            {filters.map((f) => {
              const isSelected = activeCategory === f.id;
              const theme = f.id === "all" ? themes[4] : themeFor(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={(e) => {
                    setActiveCategory(f.id);
                    e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: shouldReduceMotion ? "auto" : "smooth" });
                  }}
                  className={cn(
                    "relative isolate min-h-11 shrink-0 rounded-full px-4 py-2 lg:min-h-0 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:text-sm",
                    isSelected ? "text-white" : "bg-white text-charcoal ring-1 ring-cream-dark hover:text-forest"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menu-filter-pill"
                      transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                      className={cn("absolute inset-0 -z-10 rounded-full shadow-md", theme.pill)}
                    />
                  )}
                  {f.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={veganOnly}
            onClick={() => setVeganOnly((v) => !v)}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center gap-2 self-start lg:min-h-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal lg:self-auto",
              veganOnly ? "bg-teal text-white shadow-md" : "bg-white text-teal ring-1 ring-teal/40 hover:bg-teal/10"
            )}
          >
            <Leaf className={cn("h-4 w-4 transition-transform", veganOnly && "rotate-12")} aria-hidden="true" />
            Vegan options only
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filteredCategories.reduce((n, c) => n + c.items.length, 0)} items
      </p>

      <AnimatePresence mode="popLayout" initial={false}>
        {filteredCategories.map((cat) => {
          const theme = themeFor(cat.id);
          return (
            <motion.section
              key={cat.id}
              id={cat.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="scroll-mt-44"
            >
              <div className="mb-6 flex items-center gap-4">
                <span aria-hidden="true" className={cn("grid h-12 w-12 shrink-0 rotate-45 place-items-center rounded-lg shadow-md", theme.badge)}>
                  <span className="-rotate-45 font-display text-lg text-white">{cat.items.length}</span>
                </span>
                <div>
                  <h2 className={cn("font-serif text-3xl sm:text-4xl", theme.heading)}>{cat.name}</h2>
                  {cat.note && <p className="mt-1 text-sm italic text-charcoal-muted">{cat.note}</p>}
                </div>
                <span aria-hidden="true" className="ml-2 hidden h-px flex-1 bg-gradient-to-r from-cream-dark to-transparent sm:block" />
              </div>
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {cat.items.map((item) => (
                  <MenuItem key={item.id} item={item} accentColor={theme.accent} />
                ))}
              </ul>
            </motion.section>
          );
        })}
      </AnimatePresence>

      {filteredCategories.length === 0 && (
        <p className="py-12 text-center text-charcoal-muted">No items match the selected filter.</p>
      )}
    </div>
  );
}

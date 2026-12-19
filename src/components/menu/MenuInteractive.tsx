"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Leaf } from "lucide-react";
import type { MenuCategory } from "@/types/menu";
import { MenuItem } from "./MenuItem";
import { cn } from "@/lib/cn";

export function MenuInteractive({ categories }: { categories: MenuCategory[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [veganOnly, setVeganOnly] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const filteredCategories = categories
    .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
    .map((cat) => ({
      ...cat,
      items: veganOnly ? cat.items.filter((i) => i.veganOption) : cat.items,
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div className="space-y-10">
      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-cream-dark">
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "relative px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-sm transition-colors",
              activeCategory === "all"
                ? "text-cream font-medium"
                : "text-charcoal hover:text-forest"
            )}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="menu-tab-pill"
                transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                className="absolute inset-0 bg-forest rounded-sm -z-10"
              />
            )}
            All
          </button>

          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "relative px-4 py-2 text-xs sm:text-sm uppercase tracking-wider rounded-sm transition-colors",
                  isSelected
                    ? "text-cream font-medium"
                    : "text-charcoal hover:text-forest"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="menu-tab-pill"
                    transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                    className="absolute inset-0 bg-forest rounded-sm -z-10"
                  />
                )}
                {cat.name}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={veganOnly}
          onClick={() => setVeganOnly((prev) => !prev)}
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider rounded-sm border transition-colors self-start lg:self-auto",
            veganOnly
              ? "bg-forest text-cream border-forest"
              : "bg-white text-forest border-cream-dark hover:border-forest"
          )}
        >
          <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Vegan Option (V)</span>
        </button>
      </div>

      {/* Category Sections */}
      <div className="space-y-14">
        {filteredCategories.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-24">
            <div className="mb-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-forest">
                {cat.name}
              </h2>
              {cat.note && (
                <p className="mt-1.5 text-sm text-charcoal-muted italic">
                  {cat.note}
                </p>
              )}
            </div>
            <ul className="bg-white rounded-sm border border-cream-dark px-6 divide-y divide-cream-dark/60">
              {cat.items.map((item) => (
                <MenuItem key={item.id} item={item} />
              ))}
            </ul>
          </section>
        ))}

        {filteredCategories.length === 0 && (
          <p className="text-center py-12 text-charcoal-muted">
            No items match the selected filter.
          </p>
        )}
      </div>
    </div>
  );
}

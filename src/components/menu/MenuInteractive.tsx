"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Leaf, Search, X } from "lucide-react";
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

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const words = (value: string) => normalize(value).split(/[^a-z0-9]+/).filter(Boolean);

const matchesTerms = (text: string, terms: string[]) => {
  const tokens = words(text);
  return terms.every((term) => tokens.some((token) => token.startsWith(term)));
};

function useDebouncedValue<T>(value: T, delay = 200) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function MenuInteractive({ categories }: { categories: MenuCategory[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [veganOnly, setVeganOnly] = useState(false);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 200);
  const shouldReduceMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);

  const themeFor = (id: string) => themes[Math.max(0, categories.findIndex((c) => c.id === id)) % themes.length];
  const terms = useMemo(() => words(debouncedQuery), [debouncedQuery]);

  const filteredCategories = useMemo(
    () =>
      categories
        .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
        .map((cat) => ({
          ...cat,
          items: cat.items.filter(
            (item) =>
              (!veganOnly || item.veganOption) &&
              (terms.length === 0 ||
                matchesTerms(`${cat.name} ${item.name} ${item.description ?? ""}`, terms))
          ),
        }))
        .filter((cat) => cat.items.length > 0),
    [categories, activeCategory, veganOnly, terms]
  );

  const activeQuery = debouncedQuery.trim();
  const resultCount = filteredCategories.reduce((n, c) => n + c.items.length, 0);
  const isDebouncing = query !== debouncedQuery;

  const filters = [{ id: "all", name: "All" }, ...categories.map(({ id, name }) => ({ id, name }))];

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <div className="max-w-md space-y-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted" aria-hidden="true" />
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <input
              ref={inputRef}
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && query) {
                  e.preventDefault();
                  setQuery("");
                }
              }}
              placeholder="Search dishes — samosa, chai, kulfi…"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              aria-busy={isDebouncing}
              className="w-full rounded-full border-0 bg-white py-2.5 pl-11 pr-11 text-base text-charcoal shadow-sm ring-1 ring-cream-dark placeholder:text-charcoal-muted/70 focus:outline-none focus:ring-2 focus:ring-saffron sm:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-charcoal-muted transition-colors hover:bg-cream hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          {activeQuery && (
            <p className="px-1 text-xs text-charcoal-muted" role="status">
              {resultCount} {resultCount === 1 ? "dish" : "dishes"} found for “{activeQuery}”
            </p>
          )}
        </div>

        <div className="sticky top-[84px] z-20 -mx-4 bg-cream/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-3xl sm:px-3 sm:py-4 sm:shadow-md sm:ring-1 sm:ring-cream-dark xl:rounded-full">
        <div className="flex flex-col gap-2 sm:gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter menu by category" className="flex flex-wrap gap-1.5 sm:gap-2 lg:min-w-0">
            {filters.map((f) => {
              const isSelected = activeCategory === f.id;
              const theme = f.id === "all" ? themes[4] : themeFor(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(f.id)}
                  className={cn(
                    "relative isolate min-h-9 shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:text-xs lg:min-h-11 lg:px-4 lg:py-2 lg:text-sm",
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
              "inline-flex min-h-9 shrink-0 items-center gap-2 self-start rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal sm:text-xs lg:min-h-0 lg:px-4 lg:py-2 lg:text-sm lg:self-auto",
              veganOnly ? "bg-teal text-white shadow-md" : "bg-white text-teal ring-1 ring-teal/40 hover:bg-teal/10"
            )}
          >
            <Leaf className={cn("h-4 w-4 transition-transform", veganOnly && "rotate-12")} aria-hidden="true" />
            Vegan options only
          </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {resultCount} {resultCount === 1 ? "item" : "items"}
        {activeQuery ? ` for "${activeQuery}"` : ""}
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
        <div className="py-12 text-center text-charcoal-muted">
          <p>
            {activeQuery ? `No dishes match “${activeQuery}”.` : "No items match the selected filter."}
          </p>
          {(query.trim() || veganOnly || activeCategory !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setVeganOnly(false);
                setActiveCategory("all");
              }}
              className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-medium text-forest ring-1 ring-cream-dark transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
            >
              Clear search &amp; filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

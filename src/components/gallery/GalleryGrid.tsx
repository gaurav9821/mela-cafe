"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/types/gallery";
import { cn } from "@/lib/cn";

const frameColors = ["ring-saffron", "ring-teal", "ring-rose", "ring-plum", "ring-marigold"];
const subscribe = () => () => {};

interface GalleryGridProps {
  items: GalleryItem[];
  categories: { id: GalleryCategory; label: string }[];
}

export function GalleryGrid({ items, categories }: GalleryGridProps) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(
    () => setSelectedIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length)),
    [visible.length]
  );
  const next = useCallback(
    () => setSelectedIndex((i) => (i === null ? null : (i + 1) % visible.length)),
    [visible.length]
  );

  const isOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    const trigger = lastTriggerRef.current;
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [isOpen, close, prev, next]);

  const activeItem = selectedIndex !== null ? visible[selectedIndex] : null;
  const filters = [{ id: "all" as const, label: "Everything" }, ...categories];

  return (
    <>
      <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap justify-center gap-2">
        {filters.map((f) => {
          const isSelected = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setFilter(f.id)}
              className={cn(
                "relative isolate min-h-11 rounded-full px-5 py-2 lg:min-h-0 text-sm font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
                isSelected ? "text-white" : "bg-white text-charcoal ring-1 ring-cream-dark hover:text-forest"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-saffron to-rose shadow-md"
                />
              )}
              {f.label}
            </button>
          );
        })}
      </div>

      <motion.ul layout={!shouldReduceMotion} className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, idx) => (
            <motion.li
              key={item.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setSelectedIndex(idx);
                }}
                aria-label={`View larger: ${item.alt}`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-3xl bg-white p-2 shadow-md ring-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-8",
                  frameColors[idx % frameColors.length],
                  idx % 3 === 1 ? "rotate-1" : idx % 3 === 2 ? "-rotate-1" : ""
                )}
              >
                <span className={cn("relative block overflow-hidden rounded-2xl bg-cream-light", idx % 4 === 0 ? "aspect-[4/5]" : "aspect-[4/3]")}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-charcoal/80 to-transparent p-4 pt-12 text-left text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span>{item.alt}</span>
                    <Expand className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {activeItem && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={activeItem.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                onClick={close}
                className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-forest-dark/95 p-4 backdrop-blur-sm sm:p-10"
              >
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>

                <motion.figure
                  key={activeItem.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex w-full max-w-5xl flex-col items-center"
                >
                  <div className="relative aspect-[4/3] max-h-[72dvh] w-full overflow-hidden rounded-2xl ring-4 ring-marigold">
                    <Image src={activeItem.src} alt={activeItem.alt} fill sizes="90vw" className="object-contain" />
                  </div>
                  <figcaption className="mt-4 text-center text-cream">
                    {activeItem.alt}
                    <span className="ml-3 text-sm text-marigold">
                      {(selectedIndex ?? 0) + 1} / {visible.length}
                    </span>
                  </figcaption>
                </motion.figure>

                {(["prev", "next"] as const).map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dir === "prev") prev();
                      else next();
                    }}
                    aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
                    className={cn(
                      "absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-saffron text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold",
                      dir === "prev" ? "left-3 sm:left-6" : "right-3 sm:right-6"
                    )}
                  >
                    {dir === "prev" ? <ChevronLeft className="h-6 w-6" aria-hidden="true" /> : <ChevronRight className="h-6 w-6" aria-hidden="true" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

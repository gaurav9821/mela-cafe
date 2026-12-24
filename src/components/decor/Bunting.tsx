"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";

const palette = [
  "var(--color-marigold)",
  "var(--color-saffron)",
  "var(--color-rose)",
  "var(--color-teal)",
  "var(--color-plum)",
];

export function Bunting({ count = 16, className }: { count?: number; className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 top-0", className)}>
      <svg className="absolute inset-x-0 top-0 h-4 w-full" preserveAspectRatio="none" viewBox="0 0 100 4">
        <path d="M0 0 Q50 7 100 0" fill="none" stroke="var(--color-gold)" strokeWidth="0.4" />
      </svg>
      <div className="flex justify-around">
        {Array.from({ length: count }).map((_, i) => {
          const sag = Math.round(Math.sin((i / (count - 1)) * Math.PI) * 14);
          return (
            <motion.svg
              key={i}
              viewBox="0 0 40 44"
              style={{ marginTop: sag }}
              className={cn("w-6 sm:w-9 shrink-0 origin-top", i % 2 === 1 && "hidden sm:block")}
              animate={shouldReduceMotion ? undefined : { rotate: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 3 + (i % 4) * 0.6, ease: "easeInOut", delay: i * 0.12 }}
            >
              <path d="M0 0 H40 L20 40 Z" fill={palette[i % palette.length]} />
              <path d="M6 4 H34 L20 32 Z" fill="none" stroke="var(--color-cream-light)" strokeOpacity="0.6" strokeDasharray="2 2" />
              <circle cx="20" cy="14" r="3" fill="var(--color-cream-light)" fillOpacity="0.85" />
            </motion.svg>
          );
        })}
      </div>
    </div>
  );
}

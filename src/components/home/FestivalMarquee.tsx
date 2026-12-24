"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const items = [
  "100% Vegetarian",
  "Street-Style Chaat",
  "Masālā Tea",
  "Fresh Mithāī",
  "Makkī dī Rotī & Saag",
  "Mango Lassī",
  "Warm Hospitality",
];

export function FestivalMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="bg-gradient-to-r from-saffron via-rose to-plum text-white py-3.5 overflow-hidden border-y border-marigold/50">
      <motion.div
        animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 24,
        }}
        className="flex whitespace-nowrap gap-8 text-xs sm:text-sm font-medium uppercase tracking-[0.2em]"
      >
        {[...items, ...items].map((label, idx) => (
          <span key={idx} className="inline-flex items-center gap-8">
            <span>{label}</span>
            <span className="text-marigold text-lg" aria-hidden="true">
              &#9733;
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

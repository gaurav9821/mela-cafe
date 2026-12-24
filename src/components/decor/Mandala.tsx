"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";

interface MandalaProps {
  className?: string;
  petals?: number;
  reverse?: boolean;
  duration?: number;
}

export function Mandala({ className, petals = 12, reverse = false, duration = 50 }: MandalaProps) {
  const shouldReduceMotion = useReducedMotion();
  const step = 360 / petals;

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className={cn("pointer-events-none absolute", className)}
      animate={shouldReduceMotion ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={{ repeat: Infinity, duration, ease: "linear" }}
    >
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="8" fill="currentColor" opacity="0.6" />
      {Array.from({ length: petals }).map((_, i) => (
        <g key={i} transform={`rotate(${i * step} 100 100)`}>
          <path d="M100 10 Q114 40 100 70 Q86 40 100 10 Z" fill="currentColor" opacity="0.4" />
          <path d="M100 74 Q108 86 100 98 Q92 86 100 74 Z" fill="currentColor" opacity="0.55" />
          <circle cx="100" cy="6" r="2.5" fill="currentColor" />
        </g>
      ))}
    </motion.svg>
  );
}

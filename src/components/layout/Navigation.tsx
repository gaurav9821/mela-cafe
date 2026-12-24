"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function Navigation() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden lg:flex items-center gap-1 bg-cream-light/80 border border-cream-dark rounded-full px-2 py-1.5"
    >
      {mainNav.map((item) => {
        const isActive =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative px-4 py-1.5 text-sm tracking-wide rounded-full transition-colors duration-200 z-10",
              isActive
                ? "text-cream font-medium"
                : "text-charcoal hover:text-forest"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="nav-active-pill"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 32,
                  duration: shouldReduceMotion ? 0 : undefined,
                }}
                aria-hidden="true"
                className="absolute inset-0 bg-forest rounded-full -z-10 shadow-xs"
              />
            )}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

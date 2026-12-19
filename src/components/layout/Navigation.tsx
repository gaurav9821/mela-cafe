"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
      {mainNav.map((item) => {
        const isActive =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative text-sm tracking-wide transition-colors duration-200 py-1",
              isActive
                ? "text-forest font-medium"
                : "text-charcoal hover:text-forest"
            )}
          >
            {item.label}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

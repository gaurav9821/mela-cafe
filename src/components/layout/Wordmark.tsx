import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Wordmark({ theme = "light", className }: { theme?: "light" | "dark"; className?: string }) {
  const isDark = theme === "dark";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="relative h-12 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-marigold/70 shadow-md">
        <Image
          src="/images/mela-logo.jpg"
          alt={`${siteConfig.name} — ${siteConfig.brandSubtitle}`}
          fill
          sizes="96px"
          className="object-cover"
          priority
        />
      </span>
      <span className="flex flex-col">
        <span className={cn("font-serif text-2xl lowercase leading-none tracking-tight", isDark ? "text-cream" : "text-forest")}>
          {siteConfig.name}
        </span>
        <span className={cn("mt-1 text-[10px] uppercase tracking-[0.24em]", isDark ? "text-marigold" : "text-rose")}>
          {siteConfig.brandSubtitle}
        </span>
      </span>
    </span>
  );
}

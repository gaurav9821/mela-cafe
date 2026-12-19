import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Wordmark({ theme = "light", className }: { theme?: "light" | "dark"; className?: string }) {
  const isDark = theme === "dark";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-marigold via-saffron to-rose font-display text-lg leading-none text-white shadow-md ring-2 ring-cream"
      >
        {siteConfig.nativeName}
      </span>
      <span className="flex flex-col">
        <span className={cn("font-serif text-3xl lowercase leading-none tracking-tight", isDark ? "text-cream" : "text-forest")}>
          {siteConfig.name}
        </span>
        <span className={cn("mt-1 text-[10px] uppercase tracking-[0.24em]", isDark ? "text-marigold" : "text-rose")}>
          {siteConfig.brandSubtitle}
        </span>
      </span>
    </span>
  );
}

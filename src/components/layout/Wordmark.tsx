import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Wordmark({ theme = "light", className }: { theme?: "light" | "dark"; className?: string }) {
  const isDark = theme === "dark";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-3xl sm:text-4xl font-bold lowercase tracking-tight",
            isDark ? "text-gold" : "text-gold-dark"
          )}
          style={{
            textShadow: isDark ? "2px 2px 0px #B08D54" : "2px 2px 0px #E1EFF6",
          }}
        >
          melā
        </span>
        <span className={cn("mt-1 text-[10px] uppercase tracking-[0.24em]", isDark ? "text-marigold" : "text-charcoal-muted")}>
          {siteConfig.brandSubtitle}
        </span>
      </span>
    </span>
  );
}

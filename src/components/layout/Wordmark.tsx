import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Wordmark({ theme = "light", className }: { theme?: "light" | "dark"; className?: string }) {
  const isDark = theme === "dark";
  const shadow = isDark ? "#B08D54" : "#E1EFF6";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-3xl sm:text-4xl font-bold lowercase tracking-tight",
            isDark ? "text-gold" : "text-gold-dark"
          )}
          style={{ textShadow: `2px 2px 0px ${shadow}` }}
        >
          <span aria-hidden="true">
            mel
            <span className="relative inline-block">
              a
              <span
                className="absolute left-[0.098em] top-[0.225em] h-[0.06em] w-[0.34em] rounded-[0.015em] bg-current"
                style={{ boxShadow: `2px 2px 0px ${shadow}` }}
              />
            </span>
          </span>
          <span className="sr-only">melā</span>
        </span>
        <span className={cn("mt-1 text-[10px] uppercase tracking-[0.24em]", isDark ? "text-marigold" : "text-charcoal-muted")}>
          {siteConfig.brandSubtitle}
        </span>
      </span>
    </span>
  );
}

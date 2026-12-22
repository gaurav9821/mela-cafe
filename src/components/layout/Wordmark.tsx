import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Wordmark({ theme = "light", className }: { theme?: "light" | "dark"; className?: string }) {
  const isDark = theme === "dark";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-marigold via-saffron to-rose text-white shadow-md ring-2 ring-cream"
      >
        <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full text-cream/30" fill="none">
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M12 32 Q24 10 36 32" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="relative font-display text-lg leading-none">{siteConfig.nativeName}</span>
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

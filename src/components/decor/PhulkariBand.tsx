import { cn } from "@/lib/cn";

const motifColors = [
  "var(--color-marigold)",
  "var(--color-saffron)",
  "var(--color-rose)",
  "var(--color-teal)",
  "var(--color-plum)",
];

export function PhulkariBand({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex h-7 w-full items-center overflow-hidden bg-forest-dark", className)}>
      {Array.from({ length: 90 }).map((_, i) => (
        <svg key={i} viewBox="-14 -14 28 28" className="h-7 w-7 shrink-0">
          <path d="M0 -11 L11 0 L0 11 L-11 0 Z" fill={motifColors[i % motifColors.length]} />
          <path d="M0 -5 L5 0 L0 5 L-5 0 Z" fill="var(--color-cream-light)" fillOpacity="0.9" />
          <circle r="1.5" fill={motifColors[i % motifColors.length]} />
        </svg>
      ))}
    </div>
  );
}

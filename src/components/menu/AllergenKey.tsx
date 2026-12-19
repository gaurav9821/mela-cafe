import { siteConfig } from "@/config/site";

const keys = [
  { code: "V", label: "Vegan option", className: "bg-teal text-white" },
  { code: "W", label: "Wheat", className: "bg-cream-dark text-charcoal" },
  { code: "D", label: "Dairy", className: "bg-cream-dark text-charcoal" },
  { code: "N", label: "Nuts", className: "bg-cream-dark text-charcoal" },
  { code: "M", label: "Mustard", className: "bg-cream-dark text-charcoal" },
  { code: "S", label: "Soy", className: "bg-cream-dark text-charcoal" },
];

export function AllergenKey() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-marigold bg-white/80 p-5 sm:p-6">
      <p className="text-sm font-medium text-forest">{siteConfig.dietaryNote}</p>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-charcoal-muted" aria-label="Allergen key">
        {keys.map((k) => (
          <li key={k.code} className="inline-flex items-center gap-1.5">
            <span className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[10px] font-bold ${k.className}`}>{k.code}</span>
            {k.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

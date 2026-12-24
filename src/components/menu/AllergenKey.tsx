import { siteConfig } from "@/config/site";
import { allergenBadge, veganBadge } from "./markers";

const keys = [
  { code: "(V)", label: "Vegan option", className: veganBadge },
  { code: "W", label: "Wheat", className: allergenBadge },
  { code: "D", label: "Dairy", className: allergenBadge },
  { code: "N", label: "Nuts", className: allergenBadge },
  { code: "M", label: "Mustard", className: allergenBadge },
  { code: "S", label: "Soy", className: allergenBadge },
];

export function AllergenKey() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-marigold bg-white/80 p-5 sm:p-6">
      <p className="text-sm font-medium text-forest">{siteConfig.dietaryNote}</p>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-charcoal-muted" aria-label="Allergen key">
        {keys.map((k) => (
          <li key={k.code} className="inline-flex items-center gap-1.5">
            <span className={k.className}>{k.code}</span>
            {k.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

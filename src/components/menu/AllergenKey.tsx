import { siteConfig } from "@/config/site";

export function AllergenKey() {
  return (
    <div className="bg-cream-light border border-cream-dark rounded-sm p-5 text-xs text-charcoal-muted space-y-2">
      <p className="font-medium text-forest">{siteConfig.dietaryNote}</p>
      <p>
        <span className="font-semibold text-charcoal">Allergen Key:</span>{" "}
        <span className="inline-block mr-3">(V) Vegan option available</span>
        <span className="inline-block mr-3">W – Wheat</span>
        <span className="inline-block mr-3">D – Dairy</span>
        <span className="inline-block mr-3">N – Nuts</span>
        <span className="inline-block mr-3">M – Mustard</span>
        <span className="inline-block">S – Soy</span>
      </p>
    </div>
  );
}

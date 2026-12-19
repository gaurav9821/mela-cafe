import type { Allergen, MenuItem as MenuItemType } from "@/types/menu";
import { formatPrice } from "@/lib/format";

const allergenCode: Record<Allergen, string> = {
  wheat: "W",
  dairy: "D",
  nuts: "N",
  mustard: "M",
  soya: "S",
};

export function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <li className="py-5 border-b border-cream-dark/80 last:border-b-0 flex items-start justify-between gap-6">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-serif text-lg sm:text-xl text-forest">{item.name}</h3>
          {item.veganOption && (
            <span
              title="Vegan option available"
              className="inline-flex items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-forest/10 text-forest"
            >
              (V)
            </span>
          )}
          {item.allergens.map((allergen) => (
            <span
              key={allergen}
              title={allergen}
              className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium uppercase rounded-xs bg-cream-dark text-charcoal-muted"
            >
              {allergenCode[allergen]}
            </span>
          ))}
        </div>
        {item.description && (
          <p className="text-sm text-charcoal-muted leading-relaxed max-w-2xl">
            {item.description}
          </p>
        )}
      </div>
      <span className="font-serif text-lg sm:text-xl text-forest shrink-0 tabular-nums">
        {formatPrice(item.pricePence)}
      </span>
    </li>
  );
}

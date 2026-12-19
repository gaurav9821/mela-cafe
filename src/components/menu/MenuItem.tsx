import type { Allergen, MenuItem as MenuItemType } from "@/types/menu";
import { formatPrice } from "@/lib/format";

const allergenCode: Record<Allergen, string> = {
  wheat: "W",
  dairy: "D",
  nuts: "N",
  mustard: "M",
  soya: "S",
};

export function MenuItem({
  item,
  accentColor = "border-l-saffron",
}: {
  item: MenuItemType;
  accentColor?: string;
}) {
  return (
    <li
      className={`bg-white rounded-sm border border-cream-dark border-l-4 ${accentColor} p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-start justify-between gap-4`}
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-serif text-lg font-medium text-forest sm:text-xl">{item.name}</h3>
          {item.veganOption && (
            <span
              title="Vegan option available"
              className="inline-flex items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-teal/15 text-teal"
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
          <p className="text-sm text-charcoal-muted leading-relaxed">
            {item.description}
          </p>
        )}
      </div>
      <span className="font-serif text-base sm:text-lg font-medium text-forest bg-marigold/25 px-3 py-1 rounded-full shrink-0 tabular-nums">
        {formatPrice(item.pricePence)}
      </span>
    </li>
  );
}

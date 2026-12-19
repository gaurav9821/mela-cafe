export type PricePence = number;

export type Allergen = "wheat" | "dairy" | "nuts" | "mustard" | "soya";

export interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  pricePence: PricePence;
  allergens: Allergen[];
  veganOption: boolean;
  isHighlight?: boolean;
  image?: { src: string; alt: string };
}

export interface MenuCategory {
  id: string;
  name: string;
  note: string | null;
  items: MenuItem[];
}

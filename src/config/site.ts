import type { SiteConfig } from "@/types/restaurant";

export const siteConfig: SiteConfig = {
  name: "Mela",
  shortName: "Mela",
  tagline: "A taste of India. A place to belong.",
  description:
    "Mela is a modern Indian café & kitchen in the UK serving authentic Indian snacks, traditional favourites, freshly brewed chai, and café-style refreshments.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-GB",
  currency: "GBP",
  phone: "01753 965505",
  email: null,
  address: null,
  directionsUrl: null,
  openingHours: null,
  socials: [],
  dietaryNote:
    "All items are vegetarian. If you have any food allergies or require the Vegan option please discuss with hospitality staff. All items may contain traces of nuts and soya.",
};

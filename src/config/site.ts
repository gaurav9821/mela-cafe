import type { SiteConfig } from "@/types/restaurant";

export const siteConfig: SiteConfig = {
  name: "Mela",
  shortName: "Mela",
  nativeName: "ਮੇਲਾ",
  brandSubtitle: "Panjabi Vegetarian",
  tagline: "A taste of India. A place to belong.",
  description:
    "Mela is a Panjabi vegetarian café & kitchen in the UK — samosas, chaat, makkī dī rotī & saag, chole bhature, handmade mithai, masālā tea and lassī.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-GB",
  currency: "GBP",
  phone: "01753 965505",
  email: "melapanjab@gmail.com",
  address: null,
  directionsUrl: null,
  openingHours: null,
  socials: [],
  dietaryNote:
    "All items are vegetarian. If you have any food allergies or require the Vegan option please discuss with hospitality staff. All items may contain traces of nuts and soya.",
  story: [
    "In Panjab, a melā is a fair — a lively coming-together of families, neighbours, music, colour and food.",
    "Mela brings that spirit to a neighbourhood café: hot samosas and chaat at the counter, makkī dī rotī with saag, chole bhature, trays of fresh mithāī, and a cup of masālā tea.",
    "Everything on our menu is vegetarian, with vegan options on many dishes. Pull up a chair — you're welcome here.",
  ],
};

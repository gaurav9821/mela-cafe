import type { SiteConfig } from "@/types/restaurant";

export const siteConfig: SiteConfig = {
  name: "Mela",
  shortName: "Mela",
  nativeName: "ਮੇਲਾ",
  brandSubtitle: "Panjabi Vegetarian",
  tagline: "Where Every Meal Is a Celebration.",
  description:
    "Mela is a Panjabi vegetarian café & kitchen in Windsor — samosas, chaat, makkī dī rotī & saag, chole bhature, handmade mithai, masālā tea and lassī.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-GB",
  currency: "GBP",
  phone: "01753 965505",
  email: "melapanjab@gmail.com",
  address: {
    line1: "19 St Leonards Road",
    city: "Windsor",
    postcode: "SL4 3BP",
    country: "United Kingdom",
  },
  directionsUrl: "https://maps.app.goo.gl/2zLsgpYFXMpZRpe97",
  openingHours: [
    { days: "Monday – Tuesday", hours: "10am – 8pm" },
    { days: "Wednesday", hours: "Closed" },
    { days: "Thursday – Sunday", hours: "10am – 8pm" },
  ],
  closedWeekdays: [3],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/melapanjabikitchen/" },
    { label: "Facebook", href: "https://www.facebook.com/p/mela-panjabi-Windsor-61596577053120/" },
  ],
  googleReviewsUrl:
    "https://www.google.com/search?q=mela+panjabi+kitchen#lrd=0x48767b0046943bfd:0x4b1686348aa7d0b,1,,,,",
  dietaryNote:
    "All items are vegetarian. If you have any food allergies or require the Vegan option please discuss with hospitality staff. All items may contain traces of nuts and soya.",
  story: [
    "MELA was born from a love for Punjab – its rich food heritage, vibrant culture, warm hospitality and the beautiful tradition of bringing people together over a shared meal.",
    "In Punjabi culture, food is more than just something we eat. It is an expression of love, generosity and togetherness. From the comforting aroma of freshly prepared parathas to the rich flavours of traditional curries, every dish carries a story, a memory and a little piece of home.",
    "Inspired by the spirit of a traditional Punjabi Mela – a joyful gathering filled with laughter, music, colour and delicious food – we created MELA to bring that same feeling to every guest who walks through our doors.",
    "Our passion lies in celebrating authentic Punjabi vegetarian cuisine, prepared with carefully selected ingredients, traditional recipes and a whole lot of love. We believe vegetarian food should never be an alternative; it should be an experience in its own right.",
    "At MELA, we welcome everyone – families, friends, food lovers and anyone looking to discover the true taste of Punjab. Because here, you're not just coming for a meal. You're becoming part of a celebration. MELA – More Than Food. A Feeling of Punjab.",
  ],
};

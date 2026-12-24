export interface SocialLink {
  label: string;
  href: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  nativeName: string;
  brandSubtitle: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  currency: string;
  phone: string | null;
  email: string | null;
  address: {
    line1: string;
    line2?: string;
    city: string;
    postcode: string;
    country: string;
  } | null;
  directionsUrl: string | null;
  openingHours: OpeningHour[] | null;
  closedWeekdays: number[];
  socials: SocialLink[];
  googleReviewsUrl: string;
  dietaryNote: string;
  story: string[];
}

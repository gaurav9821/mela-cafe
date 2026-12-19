export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const reservationCta: NavItem = {
  label: "Reserve a Table",
  href: "/reservations",
};

export const footerLegalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
];

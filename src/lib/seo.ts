import { siteConfig } from "@/config/site";

export function restaurantJsonLd() {
  const { name, brandSubtitle, url, phone, email, address, socials, description } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name,
    description,
    url,
    image: `${url}/images/cafe/mela-75.jpeg`,
    servesCuisine: ["Panjabi", "Indian", brandSubtitle],
    menu: `${url}/menu`,
    acceptsReservations: true,
    openingHours: ["Mo-Tu 10:00-20:00", "Th-Su 10:00-20:00"],
    ...(phone && { telephone: phone }),
    ...(email && { email }),
    ...(address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: [address.line1, address.line2].filter(Boolean).join(", "),
        addressLocality: address.city,
        postalCode: address.postcode,
        addressCountry: address.country,
      },
    }),
    ...(socials.length > 0 && { sameAs: socials.map((s) => s.href) }),
  };
}

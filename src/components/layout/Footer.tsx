import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { PhulkariBand } from "@/components/decor/PhulkariBand";
import { Mandala } from "@/components/decor/Mandala";
import { Wordmark } from "./Wordmark";
import { siteConfig } from "@/config/site";
import { mainNav, footerLegalNav, reservationCta } from "@/config/navigation";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <PhulkariBand />
      <Mandala className="-right-28 top-10 h-96 w-96 text-marigold/10" duration={90} />
      <Container className="relative py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <Wordmark theme="dark" />
            </Link>
            <p className="text-sm text-cream/80 leading-relaxed">
              {siteConfig.tagline}
            </p>
            <p className="text-xs text-cream/65 leading-relaxed">
              {siteConfig.dietaryNote}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-serif text-lg text-marigold mb-4">Explore</h3>
            <ul className="text-sm md:space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center text-cream/85 hover:text-gold transition-colors md:inline md:min-h-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={reservationCta.href}
                  className="flex min-h-11 items-center text-gold hover:text-gold-light font-medium transition-colors md:inline md:min-h-0"
                >
                  {reservationCta.label}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-lg text-marigold mb-4">Contact</h3>
            <ul className="space-y-1 text-sm text-cream/85 md:space-y-3">
              {siteConfig.phone && (
                <li>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="inline-flex min-h-11 items-center gap-2.5 md:min-h-0 hover:text-gold transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{siteConfig.phone}</span>
                  </a>
                </li>
              )}
              {siteConfig.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex min-h-11 items-center gap-2.5 md:min-h-0 hover:text-gold transition-colors"
                  >
                    <Mail className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </li>
              )}
              {siteConfig.address ? (
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {siteConfig.address.line1}
                    {siteConfig.address.line2 ? `, ${siteConfig.address.line2}` : ""}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.postcode}
                  </span>
                </li>
              ) : (
                <li className="flex items-start gap-2.5 text-cream/65">
                  <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>United Kingdom (Address to be announced)</span>
                </li>
              )}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-3">
              {[...siteConfig.socials, { label: "Google reviews", href: siteConfig.googleReviewsUrl }].map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label + " (opens in a new tab)"}
                    title={social.label}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white text-charcoal transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <SocialIcon label={social.label} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div>
            <h3 className="font-serif text-lg text-marigold mb-4">Opening Hours</h3>
            {siteConfig.openingHours && siteConfig.openingHours.length > 0 ? (
              <ul className="space-y-2 text-sm text-cream/85">
                {siteConfig.openingHours.map((item) => (
                  <li key={item.days} className="flex justify-between gap-4">
                    <span>{item.days}</span>
                    <span className="text-cream/70">{item.hours}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-cream/65">
                Opening hours to be confirmed. Please call{" "}
                {siteConfig.phone ?? "us"} for today&apos;s service times.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-forest-light flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {footerLegalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center hover:text-gold transition-colors md:min-h-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

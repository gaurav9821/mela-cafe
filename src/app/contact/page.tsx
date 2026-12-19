import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mela Café, check our opening hours, or call us to reserve a table.",
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-20 bg-cream">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Visit or call Mela"
          description="We look forward to welcoming you. For table bookings or enquiries, please reach out below."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-sm border border-cream-dark space-y-4">
            <div className="inline-flex items-center gap-2.5 text-forest font-serif text-xl">
              <Phone className="h-5 w-5 text-gold-dark" aria-hidden="true" />
              <h2>Telephone &amp; Email</h2>
            </div>
            {siteConfig.phone && (
              <p className="text-sm text-charcoal-muted">
                Phone:{" "}
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="text-forest font-medium hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </p>
            )}
            {siteConfig.email ? (
              <p className="text-sm text-charcoal-muted">
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 text-forest font-medium hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </p>
            ) : (
              <p className="text-sm text-charcoal-muted">Email: To be confirmed</p>
            )}
          </div>

          <div className="bg-white p-8 rounded-sm border border-cream-dark space-y-4">
            <div className="inline-flex items-center gap-2.5 text-forest font-serif text-xl">
              <MapPin className="h-5 w-5 text-gold-dark" aria-hidden="true" />
              <h2>Address</h2>
            </div>
            {siteConfig.address ? (
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {siteConfig.address.line1}
                {siteConfig.address.line2 ? `, ${siteConfig.address.line2}` : ""}
                <br />
                {siteConfig.address.city}, {siteConfig.address.postcode}
                <br />
                {siteConfig.address.country}
              </p>
            ) : (
              <p className="text-sm text-charcoal-muted leading-relaxed">
                United Kingdom — full street address to be announced.
              </p>
            )}
            {siteConfig.directionsUrl && (
              <Button href={siteConfig.directionsUrl} external variant="outline" size="sm">
                Get Directions
              </Button>
            )}
          </div>

          <div className="bg-white p-8 rounded-sm border border-cream-dark space-y-4">
            <div className="inline-flex items-center gap-2.5 text-forest font-serif text-xl">
              <Clock className="h-5 w-5 text-gold-dark" aria-hidden="true" />
              <h2>Opening Hours</h2>
            </div>
            {siteConfig.openingHours && siteConfig.openingHours.length > 0 ? (
              <ul className="space-y-2 text-sm text-charcoal-muted">
                {siteConfig.openingHours.map((item) => (
                  <li key={item.days} className="flex justify-between gap-4">
                    <span>{item.days}</span>
                    <span>{item.hours}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-charcoal-muted leading-relaxed">
                Opening hours to be confirmed. Please call {siteConfig.phone ?? "us"} for
                today&apos;s service times.
              </p>
            )}
          </div>
        </div>

        <div className="bg-forest text-cream p-8 sm:p-10 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl">
              Planning a visit with friends or family?
            </h2>
            <p className="text-sm text-cream/80">
              Reserve your table ahead of time for a relaxed dining experience.
            </p>
          </div>
          <Button href="/reservations" variant="primary" className="shrink-0">
            Reserve a Table
          </Button>
        </div>
      </Container>
    </div>
  );
}

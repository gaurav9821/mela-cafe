import { MapPin, Clock, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function LocationSection() {
  return (
    <section className="bg-cream-light py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Visit Us"
              title="Find Mela"
              description="We look forward to welcoming you for dine-in, tea, and freshly prepared Indian favourites."
            />
            <Button href="/contact" variant="outline">
              Contact &amp; Directions
            </Button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3 rounded-3xl border-t-8 border-saffron bg-white p-7 shadow-md">
              <div className="inline-flex items-center gap-2 text-forest font-serif text-lg">
                <MapPin className="h-5 w-5 text-rose" aria-hidden="true" />
                <h3>Location</h3>
              </div>
              {siteConfig.address ? (
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {siteConfig.address.line1}
                  {siteConfig.address.line2 ? `, ${siteConfig.address.line2}` : ""}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.postcode}
                </p>
              ) : (
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  United Kingdom — full street address to be announced.
                </p>
              )}
            </div>

            <div className="space-y-3 rounded-3xl border-t-8 border-teal bg-white p-7 shadow-md">
              <div className="inline-flex items-center gap-2 text-forest font-serif text-lg">
                <Clock className="h-5 w-5 text-rose" aria-hidden="true" />
                <h3>Opening Hours</h3>
              </div>
              {siteConfig.openingHours && siteConfig.openingHours.length > 0 ? (
                <ul className="space-y-1.5 text-sm text-charcoal-muted">
                  {siteConfig.openingHours.map((item) => (
                    <li key={item.days} className="flex justify-between gap-2">
                      <span>{item.days}</span>
                      <span>{item.hours}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  Opening hours to be confirmed.
                </p>
              )}
              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest hover:text-rose sm:min-h-0 sm:pt-1"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

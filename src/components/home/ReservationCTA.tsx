import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/config/site";

export function ReservationCTA() {
  return (
    <section className="py-20 sm:py-24 bg-forest text-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
      />
      <Container>
        <Reveal className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
            Table Reservations
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
            Pull up a chair at Mela.
          </h2>
          <p className="text-base sm:text-lg text-cream/80 leading-relaxed">
            Whether it&apos;s a relaxed afternoon chai, a family dinner, or a weekend
            catch-up over chaat, we&apos;d love to welcome you.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Button href="/reservations" variant="primary" size="lg">
              Reserve a Table
            </Button>
            {siteConfig.phone && (
              <Button
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                external
                variant="outline"
                size="lg"
                className="border-cream/50 text-cream hover:bg-cream hover:text-forest hover:border-cream"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {siteConfig.phone}</span>
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

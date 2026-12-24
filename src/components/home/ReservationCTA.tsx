import { CalendarHeart, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Bunting } from "@/components/decor/Bunting";
import { Mandala } from "@/components/decor/Mandala";
import { siteConfig } from "@/config/site";

export function ReservationCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-rose via-plum to-forest pt-28 pb-20 text-cream sm:pb-28">
      <Bunting count={18} />
      <Mandala className="-left-20 -bottom-20 h-80 w-80 text-marigold/25" />
      <Mandala className="-right-16 top-10 h-64 w-64 text-cream/15" petals={8} reverse duration={60} />
      <Container className="relative">
        <Reveal direction="scale" className="mx-auto max-w-3xl space-y-6 text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-marigold">Table bookings &amp; party orders</p>
          <h2 className="font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">
            Pull up a chair at the <span className="text-marigold">melā</span>.
          </h2>
          <p className="text-base leading-relaxed text-cream/85 sm:text-lg">
            Reserve a table for chai, snacks or dinner — or call us to plan a party or bulk order.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button href="/reservations" variant="primary" size="lg" className="rounded-full bg-marigold hover:bg-gold-light">
              <CalendarHeart className="h-4 w-4" aria-hidden="true" />
              Reserve a Table
            </Button>
            {siteConfig.phone && (
              <Button
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                variant="outline"
                size="lg"
                className="rounded-full border-cream/60 text-cream hover:border-cream hover:bg-cream hover:text-forest"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {siteConfig.phone}
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

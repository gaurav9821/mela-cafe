import { CalendarHeart, PartyPopper, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { partyEventTypes } from "@/lib/reservations/request";

export function ReservationSection() {
  const tel = siteConfig.phone ? `tel:${siteConfig.phone.replace(/\s+/g, "")}` : null;

  return (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
      <div className="flex flex-col rounded-3xl bg-white p-8 shadow-xl ring-1 ring-cream-dark sm:p-10">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream text-forest">
          <CalendarHeart className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-serif text-3xl text-forest">Table Reservation</h2>
        <p className="mt-2 text-base text-charcoal-muted">
          For 1–20 guests · chai, snacks or dining.
        </p>
        <p className="mt-4 text-sm text-charcoal-muted">
          We take table bookings by phone. Call us and we&apos;ll confirm availability for your preferred day and time.
        </p>
        <div className="mt-auto pt-8">
          {tel && (
            <Button href={tel} variant="primary" size="lg" className="shrink-0 whitespace-nowrap rounded-full bg-marigold hover:bg-gold-light">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {siteConfig.phone}
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col rounded-3xl bg-white p-8 shadow-xl ring-1 ring-cream-dark sm:p-10">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream text-plum">
          <PartyPopper className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-serif text-3xl text-forest">Parties &amp; Bulk Orders</h2>
        <p className="mt-2 text-base text-charcoal-muted">
          Group celebrations, mithāī trays &amp; samosa/chaat orders.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {partyEventTypes.map((type) => (
            <li
              key={type}
              className="rounded-full bg-cream px-4 py-2 text-sm font-medium text-forest ring-1 ring-cream-dark"
            >
              {type}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          {tel && (
            <Button href={tel} variant="primary" size="lg" className="shrink-0 whitespace-nowrap rounded-full bg-marigold hover:bg-gold-light">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {siteConfig.phone}
            </Button>
          )}
          <p className="mt-3 text-sm text-charcoal-muted">
            We take party and bulk order enquiries by phone.
          </p>
        </div>
      </div>
    </div>
  );
}

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function ReservationFallback() {
  return (
    <div className="bg-white p-8 sm:p-12 rounded-sm border border-cream-dark max-w-2xl space-y-6">
      <p className="text-xs uppercase tracking-[0.2em] text-gold-dark font-medium">
        Direct Booking
      </p>
      <h2 className="font-serif text-2xl sm:text-3xl text-forest">
        Reserve by Telephone
      </h2>
      <p className="text-base text-charcoal-muted leading-relaxed">
        We are currently taking table reservations directly by phone. Give us a call and
        our hospitality team will be delighted to reserve a table for you.
      </p>

      {siteConfig.phone && (
        <div className="pt-2">
          <Button
            href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
            external
            variant="primary"
            size="lg"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {siteConfig.phone}</span>
          </Button>
        </div>
      )}
    </div>
  );
}

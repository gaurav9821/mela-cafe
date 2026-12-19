import { resolveReservationProvider } from "@/lib/reservations";
import { Button } from "@/components/ui/Button";
import { isEmailConfigured } from "@/lib/email";
import { ReservationPlanner } from "./ReservationPlanner";

export function ReservationSection() {
  const provider = resolveReservationProvider();
  const mode = provider.mode();
  const bookingUrl = provider.bookingUrl();
  const embedUrl = provider.embedUrl();

  if (mode === "embed" && embedUrl) {
    return (
      <div className="space-y-4">
        <div className="bg-white rounded-sm border border-cream-dark overflow-hidden">
          <iframe
            src={embedUrl}
            title={`Book a table at Mela via ${provider.displayName}`}
            className="w-full min-h-[600px] border-0"
            loading="lazy"
          />
        </div>
        {bookingUrl && (
          <p className="text-xs text-charcoal-muted">
            Having trouble with the booking widget?{" "}
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest underline"
            >
              Open {provider.displayName} in a new tab
            </a>
            .
          </p>
        )}
      </div>
    );
  }

  if (mode === "link" && bookingUrl) {
    return (
      <div className="bg-white p-8 sm:p-12 rounded-sm border border-cream-dark max-w-2xl space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl text-forest">
          Book via {provider.displayName}
        </h2>
        <p className="text-base text-charcoal-muted leading-relaxed">
          Reserve your table online through {provider.displayName}.
        </p>
        <Button href={bookingUrl} external variant="primary" size="lg">
          Book on {provider.displayName}
        </Button>
      </div>
    );
  }

  return <ReservationPlanner emailEnabled={isEmailConfigured()} />;
}

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/decor/PageBanner";
import { ReservationSection } from "@/components/reservations/ReservationSection";

export const metadata: Metadata = {
  title: "Bookings & Orders",
  description: "Reserve a table or plan a party or bulk order at Mela, Panjabi vegetarian café & kitchen. Call us to book.",
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Bookings & Orders"
        title="Save a seat at the melā"
        description="Reserve a table for chai, snacks or dinner, or call us to plan a party or bulk order. All bookings are by phone."
      />
      <div className="bg-cream mela-dots">
        <Container className="py-12 sm:py-16">
          <ReservationSection />
        </Container>
      </div>
    </>
  );
}

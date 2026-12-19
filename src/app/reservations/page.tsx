import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/decor/PageBanner";
import { ReservationSection } from "@/components/reservations/ReservationSection";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve a table at Mela, Panjabi vegetarian café & kitchen.",
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Table reservations"
        title="Save a seat at the melā"
        description="Chai for two or a table for the whole family — pick a day and time, then give us a call."
      />
      <div className="bg-cream mela-dots">
        <Container className="py-12 sm:py-16">
          <ReservationSection />
        </Container>
      </div>
    </>
  );
}

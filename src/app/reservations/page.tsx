import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ReservationSection } from "@/components/reservations/ReservationSection";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve a table at Mela Café & Kitchen.",
};

export default function ReservationsPage() {
  return (
    <div className="py-16 sm:py-20 bg-cream">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Table Reservations"
          title="Join us at Mela"
          description="Book a table for chai, snacks, or a full Punjabi meal with friends and family."
        />
        <ReservationSection />
      </Container>
    </div>
  );
}

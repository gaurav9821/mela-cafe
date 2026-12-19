import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AllergenKey } from "@/components/menu/AllergenKey";
import { MenuInteractive } from "@/components/menu/MenuInteractive";
import { menuCategories } from "@/data/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Mela's 100% vegetarian Indian café menu: samosas, chaat, traditional Punjabi mains, parathas, handmade mithai, masala chai, and lassi.",
};

export default function MenuPage() {
  return (
    <div className="py-16 sm:py-20 bg-cream">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="2026 Digital Menu"
          title="Freshly prepared, 100% vegetarian"
          description="From crisp street-style chaat and comforting Punjabi classics to handmade mithai and brewed masala chai."
        />

        <AllergenKey />
        <MenuInteractive categories={menuCategories} />
        <AllergenKey />
      </Container>
    </div>
  );
}

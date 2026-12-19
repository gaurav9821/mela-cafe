import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photography from Mela Café: freshly made Indian snacks, chaat, mithai, masala chai, and our warm café interior.",
};

export default function GalleryPage() {
  return (
    <div className="py-16 sm:py-20 bg-cream">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Gallery"
          title="Plates, sweets, and warm corners"
          description="A closer look at the dishes, handmade mithai, and atmosphere at Mela Café."
        />
        <GalleryGrid items={galleryItems} />
      </Container>
    </div>
  );
}

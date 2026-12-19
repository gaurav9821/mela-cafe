import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/decor/PageBanner";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryCategories, galleryItems } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from Mela: chaat, samosas, makkī dī rotī & saag, trays of fresh mithāī, masālā tea and our café.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Gallery"
        title="Plates, mithāī and warm corners"
        description="A look at what comes out of our kitchen — and the café you'll eat it in."
      />
      <div className="bg-cream mela-dots">
        <Container className="py-12 sm:py-16">
          <GalleryGrid items={galleryItems} categories={galleryCategories} />
        </Container>
      </div>
    </>
  );
}

import type { GalleryItem } from "@/types/gallery";

const photoIndices = Array.from({ length: 24 }, (_, i) => i + 1);

export const galleryItems: GalleryItem[] = photoIndices.map((num) => {
  const padded = String(num).padStart(2, "0");
  return {
    id: `mela-${padded}`,
    title: `Mela Café — Moment ${num}`,
    alt: `Mela Café photography ${num}`,
    category: "food",
    src: `/images/cafe/mela-${padded}.jpeg`,
    aspectRatio: num % 3 === 0 ? "portrait" : "landscape",
  };
});

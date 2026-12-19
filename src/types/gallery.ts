export type GalleryCategory = "food" | "sweets" | "drinks" | "cafe";

export interface GalleryItem {
  id: string;
  alt: string;
  category: GalleryCategory;
  src: string;
}

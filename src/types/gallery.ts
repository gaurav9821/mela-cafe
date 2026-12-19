export type GalleryCategory = "food" | "beverages" | "sweets" | "interior" | "exterior";

export interface GalleryItem {
  id: string;
  title: string;
  alt: string;
  category: GalleryCategory;
  src: string | null;
  aspectRatio: "square" | "portrait" | "landscape";
}

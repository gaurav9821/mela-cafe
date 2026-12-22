import type { GalleryCategory, GalleryItem } from "@/types/gallery";

const photo = (n: number, category: GalleryCategory, alt: string): GalleryItem => {
  const id = `mela-${String(n).padStart(2, "0")}`;
  return { id, category, alt, src: `/images/cafe/${id}.jpeg` };
};

const newPhoto = (n: number, category: GalleryCategory, alt: string): GalleryItem => {
  const id = `new-${String(n).padStart(2, "0")}`;
  return { id, category, alt, src: `/images/cafe/${id}.jpg` };
};

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "food", label: "Food" },
  { id: "sweets", label: "Mithāī" },
  { id: "drinks", label: "Chai & Coffee" },
  { id: "cafe", label: "The Café" },
];

export const galleryItems: GalleryItem[] = [
  newPhoto(33, "food", "Panīr Tikkā Sizzler served sizzling with peppers and red onions"),
  newPhoto(13, "food", "Melā Special Combo Deal with rice, dāl, sabjī, raitā and salad"),
  newPhoto(35, "food", "Golden āloo tikkī with green and tamarind chutneys"),
  newPhoto(15, "food", "Aloo gobhī served with fresh rotī and salad"),
  newPhoto(3, "sweets", "Mithāī display counter with coconut gulāb jāmun and mawa peda"),
  newPhoto(36, "food", "Chaat garnished with yoghurt, chutneys and pomegranate"),
  photo(75, "cafe", "Mela shopfront lit up in the evening, with the Panjabi Vegetarian sign"),
  photo(56, "food", "Makkī dī rotī with a bowl of saag"),
  photo(4, "sweets", "A box of assorted mithāī"),
  photo(19, "drinks", "Cups of masālā tea, latte and hot chocolate"),
  photo(1, "food", "Paparī chaat with yoghurt, chutneys and pomegranate"),
  photo(79, "cafe", "Inside Mela: tables, pendant lights and the sweets counter"),
  photo(67, "food", "Chole with two bhature and salad"),
  photo(11, "sweets", "Tray of bright orange laddū"),
  photo(2, "food", "Aloo paranthā with butter"),
  photo(81, "cafe", "Hot food counter with curries, rice and toppings"),
  photo(39, "food", "Table spread of samosas, pakore and chutneys"),
  photo(15, "sweets", "Almond barfī squares"),
  photo(70, "drinks", "Latte with leaf latte art"),
  photo(17, "food", "Three curries with coriander garnish"),
  photo(9, "sweets", "Tray of laddū and peṛe"),
  photo(25, "cafe", "Café window at night with pendant lamps and fairy lights"),
  photo(13, "food", "Bread pakore with green and tamarind chutneys"),
  photo(22, "sweets", "Cream-filled mithāī"),
  photo(74, "sweets", "Faludā ice cream sundae"),
  photo(5, "food", "Rotī with a bowl of curry and salad"),
  photo(10, "sweets", "Besan barfī topped with pistachio"),
  photo(18, "drinks", "Cappuccino and hot chocolate with marshmallows"),
  photo(78, "cafe", "Café entrance with flower boxes"),
  photo(16, "food", "Chole, dāl makhnī and a creamy curry"),
  photo(21, "sweets", "Coconut-coated mithāī"),
  photo(3, "food", "Samosas, pakore and chutneys"),
  photo(8, "sweets", "Mixed mithāī box"),
  photo(69, "drinks", "Latte on a saucer"),
  photo(72, "food", "Chaat with yoghurt, sev and coriander"),
  photo(20, "sweets", "Boondī laddū in paper cases"),
  photo(68, "cafe", "Mela shopfront"),
  photo(23, "sweets", "Tray of barfī"),
];

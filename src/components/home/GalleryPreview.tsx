"use client";

import { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const previewImages = [
  { src: "/images/cafe/glimpse-00.jpg", alt: "Guest enjoying makkī dī rotī and saag at Mela Café" },
  { src: "/images/cafe/glimpse-01.jpg", alt: "Guests dining together at Mela Café" },
  { src: "/images/cafe/glimpse-07.jpg", alt: "Family celebration at Mela Café" },
  { src: "/images/cafe/glimpse-09.jpg", alt: "Guests enjoying dessert at Mela Café" },
  { src: "/images/cafe/glimpse-13.jpg", alt: "Mela Café interior seating" },
  { src: "/images/cafe/mela-75.jpeg", alt: "Mela shopfront lit up in the evening" },
  { src: "/images/cafe/mela-79.jpeg", alt: "Inside Mela: tables, pendant lights and sweets counter" },
  { src: "/images/cafe/mela-81.jpeg", alt: "Hot food counter with curries and toppings" },
  { src: "/images/cafe/new-33.jpg", alt: "Panīr Tikkā Sizzler" },
];

export function GalleryPreview() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-cream py-20 sm:py-28 mela-dots">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Inside Mela"
            title="A glimpse of the café"
            description="Plates, sweets, and corners of Mela — swipe or browse our gallery."
          />
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous photo"
              className="grid h-11 w-11 place-items-center rounded-full bg-forest text-cream shadow-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next photo"
              className="grid h-11 w-11 place-items-center rounded-full bg-forest text-cream shadow-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Button href="/gallery" variant="outline" size="sm">
              View All
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6 py-4">
            {previewImages.map((img, i) => (
              <div
                key={img.src}
                className={`group relative aspect-[4/3] w-[80%] shrink-0 overflow-hidden rounded-3xl border-4 border-white shadow-lg sm:w-[46%] lg:w-[32%] ${i % 2 ? "rotate-1" : "-rotate-1"}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 32vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { galleryItems } from "@/data/gallery";

const previewImages = galleryItems.slice(0, 10);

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

        <Reveal direction="scale">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 py-4">
              {previewImages.map((img, i) => (
                <div
                  key={img.src}
                  className={`group relative aspect-[4/3] flex-[0_0_80%] overflow-hidden rounded-3xl border-4 border-white shadow-lg sm:flex-[0_0_46%] lg:flex-[0_0_32%] ${i % 2 ? "rotate-1" : "-rotate-1"}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 75vw, (max-width: 1024px) 45vw, 30vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

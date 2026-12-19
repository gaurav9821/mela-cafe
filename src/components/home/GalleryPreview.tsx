import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

const previewImages = [
  {
    src: "/images/cafe/mela-01.jpeg",
    alt: "Freshly garnished chaat with pomegranate",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/cafe/mela-10.jpeg",
    alt: "Handmade besan barfi",
    span: "md:col-span-1",
  },
  {
    src: "/images/cafe/mela-25.jpeg",
    alt: "Warm evening café lights",
    span: "md:col-span-1",
  },
  {
    src: "/images/cafe/mela-50.jpeg",
    alt: "Almond barfi squares",
    span: "md:col-span-2",
  },
];

export function GalleryPreview() {
  return (
    <section className="py-20 sm:py-24 bg-cream-light border-t border-cream-dark">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Inside Mela"
            title="A glimpse of the café"
            description="Plates, sweets, and corners of Mela — photographed as they are served."
          />
          <Button href="/gallery" variant="outline" size="sm">
            View Gallery
          </Button>
        </div>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px]">
            {previewImages.map((img) => (
              <div
                key={img.src}
                className={`group relative rounded-sm overflow-hidden border border-cream-dark bg-forest/5 ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

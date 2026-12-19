import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function StorySection() {
  return (
    <section className="py-20 sm:py-28 bg-cream-light border-y border-cream-dark">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photography Collage */}
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 relative aspect-[3/4] rounded-sm overflow-hidden border border-cream-dark shadow-lg">
                <Image
                  src="/images/cafe/mela-25.jpeg"
                  alt="Evening ambience inside Mela Café"
                  fill
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="relative aspect-square rounded-sm overflow-hidden border border-cream-dark shadow-md">
                  <Image
                    src="/images/cafe/mela-50.jpeg"
                    alt="Handmade almond barfi"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 bg-forest text-cream rounded-sm border border-gold/30">
                  <p className="font-serif italic text-lg leading-snug text-gold-light">
                    &ldquo;Where the past meets the plate.&rdquo;
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-cream/70">
                    Mela Kitchen
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Narrative */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-forest-light">
              Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest font-normal leading-tight">
              A gathering place built on warmth, spice, and hospitality.
            </h2>
            <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
              In India, a <em>mela</em> is a festival — a lively coming-together of
              neighbours, families, flavours, and stories. We created Mela Café to bring
              that same spirit into a contemporary British café setting.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Whether you&apos;re stopping in for a quick samosa and masala chai,
              sharing plates of chaat with friends, or sitting down to a comforting
              Punjabi meal, every dish is vegetarian and prepared fresh with care.
            </p>
            <div className="pt-2">
              <Button href="/about" variant="outline">
                Read Our Story
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

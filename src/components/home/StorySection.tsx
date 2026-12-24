import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Mandala } from "@/components/decor/Mandala";
import { siteConfig } from "@/config/site";

export function StorySection() {
  return (
    <section className="relative overflow-hidden bg-teal py-20 text-charcoal sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 phulkari-lattice opacity-[0.12]" />
      <Mandala className="-right-24 -top-24 h-96 w-96 text-forest/10" />
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="relative aspect-[4/3] -rotate-2 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl">
                <Image
                  src="/images/cafe/mela-79.jpeg"
                  alt="Inside Mela: tables, pendant lights and the sweets counter"
                  fill
                  sizes="(max-width: 1024px) 90vw, 512px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-4 aspect-square w-40 rotate-6 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:w-48">
                <Image
                  src="/images/cafe/mela-81.jpeg"
                  alt="The hot food counter with curries and toppings"
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-4 -rotate-6 rounded-2xl bg-forest px-5 py-3 text-cream shadow-xl">
                <p lang="pa" className="font-display text-2xl leading-none text-gold">
                  ਜੀ ਆਇਆਂ ਨੂੰ
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-cream/90">Welcome</p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="space-y-6 pt-8 lg:col-span-6 lg:pt-0">
            <p className="font-display text-sm uppercase tracking-[0.3em] font-semibold text-saffron">Our story</p>
            <h2 className="font-serif text-3xl font-normal leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              A little Panjabi <span className="text-gold-dark">melā</span>, every day of the week.
            </h2>
            {siteConfig.story.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-charcoal/85 sm:text-lg">
                {paragraph}
              </p>
            ))}
            <div className="pt-2">
              <Button href="/about" variant="primary" className="rounded-full bg-marigold hover:bg-gold-light">
                Read our story
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the story behind Mela — a modern Indian café & kitchen celebrating authentic Panjabi flavours, street chaat, fresh mithai, and warm hospitality.",
};

export default function AboutPage() {
  return (
    <div className="bg-cream">
      <section className="py-16 sm:py-24 bg-forest text-cream">
        <Container>
          <SectionHeading
            eyebrow="Our Story"
            title="A taste of India. A place to belong."
            description="In India, a mela is a festival — a lively coming-together of neighbours, families, flavours, and stories."
            theme="dark"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-forest">
              Where traditional flavours meet modern café culture.
            </h2>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Mela was created to bring the warmth of Indian hospitality into an
              approachable, contemporary British café setting. Whether you are stopping
              by for a morning masala chai and samosa, sharing plates of chaat with
              friends, or sitting down to a comforting Punjabi meal, we want you to feel
              at home.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Every dish on our menu is 100% vegetarian, crafted with traditional spices,
              fresh produce, and time-honoured recipes — from hand-folded samosas and
              makkī dī rotī &amp; saag to freshly made mithai.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Button href="/menu" variant="primary">
                Explore the Menu
              </Button>
              <Button href="/reservations" variant="outline">
                Reserve a Table
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-cream-dark shadow-lg">
              <Image
                src="/images/cafe/mela-25.jpeg"
                alt="Warm evening atmosphere inside Mela Café"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}

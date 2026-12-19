import type { Metadata } from "next";
import Image from "next/image";
import { CakeSlice, Coffee, Soup, UtensilsCrossed } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PageBanner } from "@/components/decor/PageBanner";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: `The story behind ${siteConfig.name} — a ${siteConfig.brandSubtitle.toLowerCase()} café bringing the spirit of a Panjabi melā to your neighbourhood.`,
  alternates: { canonical: "/about" },
};

const offerings = [
  { icon: UtensilsCrossed, title: "Chaat & snacks", text: "Samosas, gol gappe, pakore and āloo tikkī chaat.", color: "bg-saffron" },
  { icon: Soup, title: "Panjabi plates", text: "Makkī dī rotī & saag, chole bhature, dāl makhnī, paranthā.", color: "bg-teal" },
  { icon: CakeSlice, title: "Fresh mithāī", text: "Barfī, laddū, gulāb jāmun, jalebī, kulfi and faludā.", color: "bg-rose" },
  { icon: Coffee, title: "Chai & lassī", text: "Masālā tea, sweet, salted and mango lassī, coffee.", color: "bg-plum" },
];

const photos = [
  { src: "/images/cafe/mela-75.jpeg", alt: "Mela shopfront in the evening", className: "col-span-2 row-span-2 rounded-t-full" },
  { src: "/images/cafe/mela-79.jpeg", alt: "Inside the café", className: "rounded-3xl" },
  { src: "/images/cafe/mela-81.jpeg", alt: "The hot food counter", className: "rounded-3xl" },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner eyebrow="Our story" title={siteConfig.tagline} description={siteConfig.story[0]} />

      <section className="bg-cream py-16 sm:py-24">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left" className="space-y-6">
            <h2 className="font-serif text-3xl text-forest sm:text-4xl">
              Panjabi home cooking, <span className="text-rose">café-style.</span>
            </h2>
            {siteConfig.story.slice(1).map((p) => (
              <p key={p} className="text-base leading-relaxed text-charcoal-muted sm:text-lg">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/menu" variant="secondary" className="rounded-full">
                Explore the menu
              </Button>
              <Button href="/reservations" variant="outline" className="rounded-full">
                Reserve a table
              </Button>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div className="grid grid-cols-3 grid-rows-2 gap-4" style={{ height: "min(70vh, 520px)" }}>
              {photos.map((photo) => (
                <div key={photo.src} className={`relative overflow-hidden border-4 border-white shadow-lg ${photo.className}`}>
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 60vw, 30vw" className="object-cover" />
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream-light py-16 sm:py-24 mela-dots">
        <Container>
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-rose">What you&apos;ll find</p>
            <h2 className="mt-2 font-serif text-3xl text-forest sm:text-4xl">Something for every hour of the day</h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map(({ icon: Icon, title, text, color }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-3xl bg-white p-7 shadow-md ring-1 ring-cream-dark transition-transform hover:-translate-y-1">
                  <span className={`grid h-14 w-14 rotate-45 place-items-center rounded-xl text-white shadow-md ${color}`}>
                    <Icon className="h-6 w-6 -rotate-45" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-serif text-xl text-forest">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    </>
  );
}

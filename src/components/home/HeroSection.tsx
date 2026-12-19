"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-forest text-cream overflow-hidden">
      {/* Subtle decorative gold border accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
      />

      <Container className="py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/40 bg-forest-light/60 text-gold text-xs uppercase tracking-[0.2em]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Modern Indian Café &amp; Kitchen</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.08] tracking-tight text-cream">
              {siteConfig.tagline}
            </h1>

            <p className="text-base sm:text-lg text-cream/80 leading-relaxed max-w-xl">
              {siteConfig.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button href="/menu" variant="primary" size="lg">
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/reservations"
                variant="outline"
                size="lg"
                className="border-cream/60 text-cream hover:bg-cream hover:text-forest hover:border-cream"
              >
                Reserve a Table
              </Button>
            </div>

            <div className="pt-6 border-t border-forest-light flex flex-wrap gap-x-8 gap-y-3 text-xs uppercase tracking-[0.18em] text-cream/70">
              <span>100% Vegetarian</span>
              <span className="text-gold" aria-hidden="true">&bull;</span>
              <span>Fresh Mithai &amp; Chaat</span>
              <span className="text-gold" aria-hidden="true">&bull;</span>
              <span>Brewed Masala Chai</span>
            </div>
          </motion.div>

          {/* Framed Editorial Photography */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-sm overflow-hidden border border-gold/30 shadow-2xl">
              <Image
                src="/images/cafe/mela-25.jpeg"
                alt="Warm glowing interior window of Mela Café with pendant lights and greenery"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 via-transparent to-transparent"
              />
            </div>

            {/* Overlapping secondary detail card */}
            <div className="hidden sm:block absolute -bottom-6 -left-6 w-44 aspect-square rounded-sm overflow-hidden border-2 border-cream shadow-xl bg-forest">
              <Image
                src="/images/cafe/mela-01.jpeg"
                alt="Freshly prepared chaat topped with pomegranate seeds and chutneys"
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

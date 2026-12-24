"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRef } from "react";
import { ArrowRight, CalendarHeart, Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Bunting } from "@/components/decor/Bunting";
import { Mandala } from "@/components/decor/Mandala";
import { PhulkariBand } from "@/components/decor/PhulkariBand";
import { siteConfig } from "@/config/site";

const chips = [
  { label: "100% Vegetarian", className: "bg-teal" },
  { label: "Vegan options", className: "bg-plum" },
  { label: "Fresh mithāī", className: "bg-rose" },
  { label: "Masālā tea", className: "bg-saffron" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 80]);
  const stickerY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -60]);

  const [first, ...rest] = siteConfig.tagline.split(". ");
  const float = shouldReduceMotion ? undefined : { y: [0, -10, 0] };
  const fadeUp = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <section ref={ref} className="relative overflow-hidden bg-forest text-cream">
      <div aria-hidden="true" className="absolute inset-0 phulkari-lattice opacity-[0.1]" />
      <div aria-hidden="true" className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-saffron/30 blur-3xl" />
      <div aria-hidden="true" className="absolute top-1/2 right-0 h-96 w-96 rounded-full bg-rose/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-teal/40 blur-3xl" />
      <Bunting count={20} />
      <Mandala className="-left-32 bottom-0 h-96 w-96 text-marigold/15" />

      <Container className="relative pt-24 pb-20 sm:pt-28 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-6">
            <motion.p
              {...fadeUp(0)}
              aria-hidden="true"
              className="bg-gradient-to-r from-marigold via-saffron to-rose bg-clip-text font-display text-7xl leading-none text-transparent sm:text-8xl"
            >
              {siteConfig.nativeName}
            </motion.p>

            <motion.p {...fadeUp(0.08)} className="font-display text-sm uppercase tracking-[0.3em] text-marigold">
              {siteConfig.brandSubtitle} Café &amp; Kitchen
            </motion.p>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-serif text-4xl font-normal leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl"
            >
              {first}{rest.length > 0 && "."}{" "}
              <span className="relative inline-block text-marigold">
                {rest.join(". ")}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-rose"
                >
                  <motion.path
                    d="M2 8 Q 25 2 50 8 T 100 8 T 150 8 T 198 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={shouldReduceMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p {...fadeUp(0.25)} className="max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {siteConfig.description}
            </motion.p>

            <motion.div {...fadeUp(0.35)} className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="/menu" variant="primary" size="lg" className="rounded-full bg-marigold hover:bg-gold-light">
                Explore Menu
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/reservations"
                variant="outline"
                size="lg"
                className="rounded-full border-cream/60 text-cream hover:border-cream hover:bg-cream hover:text-forest"
              >
                <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                Reserve a Table
              </Button>
            </motion.div>

            <ul className="flex flex-wrap gap-2 pt-4">
              {chips.map((chip, i) => (
                <motion.li
                  key={chip.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.5 + i * 0.08 }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md ${chip.className}`}
                >
                  {chip.label}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-t-full border-2 border-dashed border-marigold/40"
            />
            <motion.div
              style={{ y: imageY }}
              initial={shouldReduceMotion ? false : { opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1, delay: 0.1, ease }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full border-4 border-marigold shadow-2xl"
            >
              <Image
                src="/images/cafe/mela-75.jpeg"
                alt="The Mela shopfront glowing in the evening, with its Panjabi Vegetarian sign"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 448px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-dark/50 via-transparent to-transparent"
              />
            </motion.div>

            <motion.div style={{ y: stickerY }} className="absolute -left-4 bottom-12 sm:-left-12">
              <motion.div
                animate={float}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="relative h-32 w-32 -rotate-6 overflow-hidden rounded-full border-4 border-cream shadow-xl sm:h-40 sm:w-40"
              >
                <Image src="/images/cafe/mela-56.jpeg" alt="Makkī dī rotī with saag" fill sizes="160px" className="object-cover" />
              </motion.div>
            </motion.div>

            <motion.div style={{ y: stickerY }} className="absolute -right-4 top-20 sm:-right-12">
              <motion.div
                animate={float}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                className="relative h-28 w-28 rotate-6 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:h-32 sm:w-32"
              >
                <Image src="/images/cafe/mela-04.jpeg" alt="Assorted mithāī" fill sizes="128px" className="object-cover" />
              </motion.div>
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
              className="absolute -bottom-8 right-2 grid h-28 w-28 place-items-center rounded-full bg-saffron text-white shadow-xl sm:-right-4"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                <defs>
                  <path id="hero-badge-circle" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
                </defs>
                <text className="fill-current text-[10px] font-semibold uppercase tracking-[0.2em]">
                  <textPath href="#hero-badge-circle">Pure veg • Panjabi • Pure veg • Panjabi •</textPath>
                </text>
              </svg>
              <Leaf className="h-8 w-8" />
            </motion.div>
          </div>
        </div>
      </Container>
      <PhulkariBand />
    </section>
  );
}

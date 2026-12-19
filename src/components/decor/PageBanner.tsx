import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Bunting } from "./Bunting";
import { Mandala } from "./Mandala";
import { PhulkariBand } from "./PhulkariBand";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageBanner({ eyebrow, title, description, children }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-forest text-cream">
      <div aria-hidden="true" className="absolute inset-0 phulkari-lattice opacity-[0.12]" />
      <div aria-hidden="true" className="absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-saffron/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-rose/25 blur-3xl" />
      <Bunting />
      <Mandala className="-right-20 -bottom-24 h-72 w-72 text-marigold/25 sm:h-96 sm:w-96" />
      <Mandala className="-left-24 top-16 hidden h-64 w-64 text-rose/20 md:block" petals={8} reverse duration={70} />

      <Container className="relative pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="max-w-3xl">
          <p className="font-display text-sm uppercase tracking-[0.25em] text-marigold">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
      <PhulkariBand />
    </section>
  );
}

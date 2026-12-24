import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { menuCategories } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

const priceColors = ["bg-saffron", "bg-rose", "bg-teal", "bg-plum", "bg-marigold text-charcoal", "bg-forest"];

const highlights = menuCategories.flatMap((cat) =>
  cat.items.filter((item) => item.isHighlight && item.image).map((item) => ({ ...item, category: cat.name }))
);

export function PopularItems() {
  return (
    <section className="bg-cream-light py-20 sm:py-28">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="From our kitchen"
            title="Guest favourites"
            description="A few of the plates and glasses you'll see on almost every table."
          />
          <Button href="/menu" variant="secondary" size="sm" className="shrink-0 self-start rounded-full md:self-auto">
            See the full menu
          </Button>
        </div>

        <StaggerGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, i) => (
            <StaggerItem key={item.id}>
              <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-cream-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-light">
                  {item.image && (
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <span
                    className={cn(
                      "absolute right-4 top-4 rotate-3 rounded-full px-4 py-1.5 font-serif text-lg text-white shadow-lg",
                      priceColors[i % priceColors.length]
                    )}
                  >
                    {formatPrice(item.pricePence)}
                  </span>
                  {item.veganOption && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal">
                      Vegan option
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron">{item.category}</p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-forest">{item.name}</h3>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{item.description}</p>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

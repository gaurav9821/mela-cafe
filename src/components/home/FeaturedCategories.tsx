import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/cn";

const categories = [
  {
    id: "starters",
    title: "Starters & Chaat",
    subtitle: "Samosas, gol gappe, pakore, āloo tikkī chaat",
    image: "/images/cafe/mela-39.jpeg",
    alt: "Samosas, pakore and chutneys spread across the table",
    card: "bg-saffron",
    tilt: "-rotate-2",
  },
  {
    id: "mains",
    title: "Panjabi Mains",
    subtitle: "Makkī dī rotī & saag, chole bhature, dāl makhnī",
    image: "/images/cafe/mela-67.jpeg",
    alt: "Chole with two bhature and salad",
    card: "bg-teal",
    tilt: "rotate-2",
  },
  {
    id: "desserts",
    title: "Mithāī & Desserts",
    subtitle: "Barfī, gulāb jāmun, jalebī, kulfi, faludā",
    image: "/images/cafe/mela-04.jpeg",
    alt: "A box of assorted mithāī",
    card: "bg-rose",
    tilt: "-rotate-1",
  },
  {
    id: "drinks",
    title: "Chai, Lassī & Coffee",
    subtitle: "Masālā tea, mango lassī, rose lemonade, latte",
    image: "/images/cafe/mela-19.jpeg",
    alt: "Cups of masālā tea, latte and hot chocolate",
    card: "bg-plum",
    tilt: "rotate-1",
  },
];

export function FeaturedCategories() {
  return (
    <section className="relative bg-cream py-20 sm:py-28 mela-dots">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What we serve"
            title="Something for every craving"
            description="Street-style chaat, home-style Panjabi cooking, trays of fresh mithāī and a proper cup of masālā tea."
          />
          <Link
            href="/menu"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-sm md:min-h-0 md:self-auto font-semibold uppercase tracking-wider text-rose hover:text-plum"
          >
            View full menu
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <StaggerGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/menu#${cat.id}`}
                className={cn(
                  "group block rounded-3xl p-3 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-marigold",
                  cat.card,
                  cat.tilt
                )}
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-2 px-2 pt-4 pb-2">
                  <div>
                    <h3 className="font-serif text-xl">{cat.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">{cat.subtitle}</p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

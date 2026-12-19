import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

const categories = [
  {
    id: "starters",
    title: "Starters & Chaat",
    subtitle: "Samosas, Gol Gappe, Aloo Tikki & Sizzlers",
    image: "/images/cafe/mela-01.jpeg",
    alt: "Samosa chaat garnished with pomegranate, yoghurt and chutneys",
  },
  {
    id: "mains",
    title: "Traditional Mains",
    subtitle: "Mela Special Combo, Makki di Roti & Saag, Dal Makhni",
    image: "/images/cafe/mela-03.jpeg",
    alt: "Traditional Punjabi main course dishes freshly prepared at Mela",
  },
  {
    id: "desserts",
    title: "Fresh Mithai & Sweets",
    subtitle: "Barfi, Gulab Jamun, Jalebi, Kulfi & Faluda",
    image: "/images/cafe/mela-10.jpeg",
    alt: "Handmade Indian barfi squares garnished with pistachios",
  },
  {
    id: "drinks",
    title: "Chai, Coffee & Lassi",
    subtitle: "Masala Tea, Mango Lassi, Rose Lemonade & Espresso",
    image: "/images/cafe/mela-50.jpeg",
    alt: "Almond barfi and café refreshments",
  },
];

export function FeaturedCategories() {
  return (
    <section className="py-20 sm:py-24 bg-cream">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="What We Serve"
            title="Crafted for every craving"
            description="From crisp street-style chaat and comforting Punjabi classics to handmade mithai and freshly brewed masala chai."
          />
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-wider text-forest hover:text-gold-dark transition-colors shrink-0"
          >
            <span>View Full Menu</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/menu#${cat.id}`}
                className="group block bg-white rounded-sm overflow-hidden border border-cream-dark hover:border-gold transition-colors duration-300 shadow-xs"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest/5">
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl text-forest group-hover:text-gold-dark transition-colors">
                      {cat.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 text-gold-dark opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-sm text-charcoal-muted leading-relaxed">
                    {cat.subtitle}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

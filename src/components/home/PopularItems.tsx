import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { formatPrice } from "@/lib/format";

const popularHighlights = [
  {
    name: "Melā Special Combo Deal",
    description: "Rice, dāl, sabjī, raitā, and salad (choose aloo gobhī, mix veg, or chole).",
    pricePence: 1000,
    tag: "House Favourite",
  },
  {
    name: "Samosā Chaat",
    description:
      "Smashed samosa with warm chickpea sabjī in a gravy, yoghurt, coriander, red onion, imlī & mint sauces.",
    pricePence: 750,
    tag: "Street Classic",
  },
  {
    name: "Makkī dī Rotī & Saag",
    description:
      "Cornflour roti and greens — optional achaar (pickle), ginger, green chilli, butter.",
    pricePence: 1200,
    tag: "Panjabi Heritage",
  },
  {
    name: "Panīr Tikkā Sizzler",
    description:
      "Fresh pressed Panjābī cheese, bell pepper and red onions marinated in spices, then grilled.",
    pricePence: 800,
    tag: "From the Grill",
  },
  {
    name: "Masālā Tea",
    description: "Traditional spiced Indian chai brewed fresh with milk.",
    pricePence: 200,
    tag: "Café Staple",
  },
  {
    name: "Mango Lassī",
    description: "Chilled, creamy mango yoghurt drink.",
    pricePence: 450,
    tag: "Refreshing",
  },
];

export function PopularItems() {
  return (
    <section className="py-20 sm:py-24 bg-cream">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="From the Kitchen"
            title="Popular Highlights"
            description="A taste of our most-loved dishes, snacks, and refreshments."
          />
          <Button href="/menu" variant="secondary" size="sm">
            Explore Full Menu
          </Button>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {popularHighlights.map((item) => (
            <StaggerItem key={item.name}>
              <div className="h-full bg-white p-6 rounded-sm border border-cream-dark hover:border-gold/70 transition-colors flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-gold-dark font-medium">
                        {item.tag}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-forest mt-1">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-serif text-xl text-forest shrink-0">
                      {formatPrice(item.pricePence)}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-charcoal-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

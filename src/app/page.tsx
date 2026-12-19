import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <section className="py-20 sm:py-28 bg-forest text-cream">
      <Container>
        <div className="max-w-3xl space-y-6">
          <p className="text-xs uppercase tracking-[0.22em] text-gold font-medium">
            Modern Indian Café &amp; Kitchen
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
            {siteConfig.tagline}
          </h1>
          <p className="text-lg text-cream/85 leading-relaxed max-w-2xl">
            {siteConfig.description}
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <Button href="/menu" variant="primary" size="lg">
              Explore Menu
            </Button>
            <Button
              href="/reservations"
              variant="outline"
              size="lg"
              className="border-cream text-cream hover:bg-cream hover:text-forest"
            >
              Reserve a Table
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

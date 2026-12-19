import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Navigation } from "./Navigation";
import { MobileNavigation } from "./MobileNavigation";
import { siteConfig } from "@/config/site";
import { reservationCta } from "@/config/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-cream-dark bg-cream/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded-sm"
      >
        Skip to main content
      </a>

      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm"
        >
          <span className="font-serif text-2xl sm:text-3xl tracking-tight text-forest leading-none">
            {siteConfig.name}
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted mt-1">
            Indian Café &amp; Kitchen
          </span>
        </Link>

        <Navigation />

        <div className="flex items-center gap-4">
          <div className="hidden lg:block">
            <Button href={reservationCta.href} variant="primary" size="sm">
              {reservationCta.label}
            </Button>
          </div>
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}

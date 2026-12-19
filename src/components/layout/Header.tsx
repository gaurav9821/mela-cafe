import Link from "next/link";
import { CalendarHeart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Navigation } from "./Navigation";
import { MobileNavigation } from "./MobileNavigation";
import { Wordmark } from "./Wordmark";
import { reservationCta } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-cream-dark bg-cream/90 backdrop-blur-md">
      <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-saffron via-marigold via-rose to-teal" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded-sm"
      >
        Skip to main content
      </a>

      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
        >
          <Wordmark />
        </Link>

        <Navigation />

        <div className="flex items-center gap-3">
          <Link
            href={reservationCta.href}
            className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-saffron to-rose px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 lg:inline-flex"
          >
            <CalendarHeart className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden="true" />
            {reservationCta.label}
          </Link>
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}

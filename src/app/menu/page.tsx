import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/decor/PageBanner";
import { AllergenKey } from "@/components/menu/AllergenKey";
import { MenuInteractive } from "@/components/menu/MenuInteractive";
import { menuCategories } from "@/data/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Mela's vegetarian Panjabi menu: samosas, chaat, makkī dī rotī & saag, chole bhature, paranthā, fresh mithāī, masālā tea and lassī.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageBanner
        eyebrow="Menu 2026"
        title="Freshly made, all vegetarian"
        description="Street-style chaat, home-style Panjabi plates, trays of mithāī and plenty of chai. Look for (V) for dishes with a vegan option."
      />
      <div className="bg-cream mela-dots">
        <Container className="space-y-10 py-12 sm:py-16">
          <AllergenKey />
          <MenuInteractive categories={menuCategories} />
          <div className="flex justify-center pt-4">
            <a
              href="/mela-menu-2026.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold uppercase tracking-wider text-cream shadow-md transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download the menu (PDF)
            </a>
          </div>
        </Container>
      </div>
    </>
  );
}

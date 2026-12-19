import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/decor/PageBanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy and cookie information for Mela Café (UK GDPR).",
};

export default function PrivacyPage() {
  return (
    <>
      <PageBanner eyebrow="Legal & privacy" title="Privacy & cookie policy" description={`How ${siteConfig.name} handles your privacy under UK GDPR.`} />
      <div className="bg-cream">
      <Container className="py-12 sm:py-16 max-w-3xl space-y-8">

        <div className="bg-white p-8 rounded-3xl shadow-md ring-1 ring-cream-dark space-y-6 text-sm text-charcoal-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">1. Data We Collect</h2>
            <p>
              This website is an informational and menu showcase for {siteConfig.name}. We
              do not operate user accounts, online ordering, or payment processing, and we
              do not collect personal data through forms on this site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">2. Cookies &amp; Analytics</h2>
            <p>
              This website currently sets no tracking or marketing cookies. If analytics
              or third-party booking widgets are introduced in the future, appropriate
              consent controls will be provided.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">3. Table Reservations</h2>
            <p>
              When you call us on {siteConfig.phone ?? "our café telephone"} or use a
              third-party booking provider (once configured), your booking details are
              processed solely to manage your table reservation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">4. Contact</h2>
            <p>
              For any privacy-related questions, please contact us by telephone on{" "}
              {siteConfig.phone ?? "our published number"}.
            </p>
          </section>
        </div>
      </Container>
    </div>
    </>
  );
}

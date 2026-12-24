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
            <h2 className="font-serif text-xl text-forest">1. Who we are</h2>
            <p>
              {siteConfig.name} ({siteConfig.brandSubtitle} café &amp; kitchen) is the data controller for personal data collected through this website.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">2. What we collect</h2>
            <p>
              We do not operate user accounts, online ordering or payments, and this website does not send us any personal data. The choices you make on our Reservations page stay in your browser. If you call or email us, we receive the details you choose to give us, such as your name, contact details, party size and preferred date and time.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">3. Why we use it</h2>
            <p>
              We use these details only to respond to your enquiry or booking and to contact you about it. Our lawful basis is taking steps at your request before providing a service.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">4. How it is handled</h2>
            <p>
              Bookings are taken by phone. If you email us, your message is delivered and held by Google (Gmail), which acts as our email provider. If you write a review on this website, it is saved only in your own browser and is not sent to us. We do not sell your data or use it for marketing.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">5. How long we keep it</h2>
            <p>
              We keep booking details and emails only as long as needed to manage your visit and deal with any follow-up, and delete them after that.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">6. Cookies &amp; analytics</h2>
            <p>
              This website sets no tracking or marketing cookies. If we add analytics or a third-party booking widget in future, we will ask for your consent first where required.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">7. Your rights</h2>
            <p>
              Under UK GDPR you can ask to see, correct or delete the personal data we hold about you, or object to how we use it. You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-xl text-forest">8. Contact</h2>
            <p>
              For privacy questions or requests, email{" "}
              {siteConfig.email ? (
                <a href={`mailto:${siteConfig.email}`} className="text-forest underline">
                  {siteConfig.email}
                </a>
              ) : (
                "us"
              )}
              {siteConfig.phone && <> or call {siteConfig.phone}</>}.
            </p>
          </section>
        </div>
      </Container>
    </div>
    </>
  );
}

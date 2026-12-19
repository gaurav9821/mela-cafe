import { Button } from "@/components/ui/Button";
import { PageBanner } from "@/components/decor/PageBanner";

export default function NotFound() {
  return (
    <PageBanner
      eyebrow="404"
      title="Lost in the melā?"
      description="We couldn't find that page — but the samosas are right where we left them."
    >
      <div className="flex flex-wrap gap-4">
        <Button href="/" variant="primary" className="rounded-full bg-marigold hover:bg-gold-light">
          Back to home
        </Button>
        <Button href="/menu" variant="outline" className="rounded-full border-cream/60 text-cream hover:bg-cream hover:text-forest">
          See the menu
        </Button>
      </div>
    </PageBanner>
  );
}

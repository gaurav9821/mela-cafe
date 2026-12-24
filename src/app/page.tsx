import { HeroSection } from "@/components/home/HeroSection";
import { FestivalMarquee } from "@/components/home/FestivalMarquee";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { StorySection } from "@/components/home/StorySection";
import { PopularItems } from "@/components/home/PopularItems";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ReservationCTA } from "@/components/home/ReservationCTA";
import { LocationSection } from "@/components/home/LocationSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FestivalMarquee />
      <FeaturedCategories />
      <PopularItems />
      <StorySection />
      <GalleryPreview />
      <ReviewsSection />
      <ReservationCTA />
      <LocationSection />
    </>
  );
}

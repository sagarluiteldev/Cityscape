import { HeroSection } from "../components/sections/HeroSection";
import { IntroductionSection } from "../components/sections/IntroductionSection";
import { AboutSection } from "../components/sections/AboutSection";
import { GallerySection } from "../components/sections/GallerySection";
import { FeaturesSection } from "../components/sections/FeaturesSection";
import { OfferSection } from "../components/sections/OfferSection";
import { ReviewsSection } from "../components/sections/ReviewsSection";
import { FaqSection } from "../components/sections/FaqSection";
import { PricingSection } from "../components/sections/PricingSection";
import { LocationSection } from "../components/sections/LocationSection";
import "../components/sections/sections.css";

export function HomePage() {
  return (
    <main className="page-main">
      <HeroSection />
      <IntroductionSection />
      <AboutSection />
      <GallerySection />
      <FeaturesSection />
      <OfferSection />
      <ReviewsSection />
      <FaqSection />
      <div className="cs-dark-sections surface-dark">
        <PricingSection />
        <LocationSection />
      </div>
    </main>
  );
}

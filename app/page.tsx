import { HeroSection } from "@/components/hero-section";
import { FeaturePanels } from "@/components/feature-panels";
import { TestimonialGrid } from "@/components/testimonial-grid";
import { CTABanner } from "@/components/cta-banner";

export default function HomePage() {
  return (
    <div className="pb-32">
      <HeroSection />
      <FeaturePanels />
      <TestimonialGrid />
      <CTABanner />
    </div>
  );
}

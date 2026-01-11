import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HighlightFeature } from "@/components/HighlightFeature";
import { HowItWorks } from "@/components/HowItWorks";
import { BenefitsSection } from "@/components/BenefitsSection";
import { UseCases } from "@/components/UseCases";
import { PricingSection } from "@/components/PricingSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-onest">
      <Navbar />
      <main>
        <HeroSection />
        <div id="features">
          <HighlightFeature />
        </div>
        <div id="how-it-works">
          <HowItWorks />
        </div>
        <div id="benefits">
          <BenefitsSection />
        </div>
        <UseCases />
        <PricingSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

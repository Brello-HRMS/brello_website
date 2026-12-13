import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LandingPreloader } from "@/components/landing/LandingPreloader";
import { HeroSection } from "@/components/landing/HeroSection";
import { InfiniteModuleMarquee } from "@/components/landing/InfiniteModuleMarquee";
import { PinnedLifecycleShowcase } from "@/components/landing/PinnedLifecycleShowcase";
import { InteractiveBentoGrid } from "@/components/landing/InteractiveBentoGrid";
import { PricingPreviewSection } from "@/components/landing/PricingPreviewSection";
import { FinalCtaBand } from "@/components/landing/FinalCtaBand";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <LandingPreloader />
      <Navbar />
      <main>
        <HeroSection />
        <InfiniteModuleMarquee />
        <PinnedLifecycleShowcase />
        <InteractiveBentoGrid />
        <PricingPreviewSection />
        <FinalCtaBand />
      </main>
      <Footer />
    </div>
  );
}

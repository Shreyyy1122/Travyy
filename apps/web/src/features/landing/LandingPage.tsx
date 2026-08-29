import Hero from "@/features/hero/Hero";

import DestinationsSection from "./components/DestinationsSection";
import FeaturesSection from "./components/FeaturesSection";
import CTASection from "./components/CTASection";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#020817] text-white">
      {/* Hero Section */}
      <Hero />

      {/* Popular Destinations */}
      <DestinationsSection />

      {/* Travyy Features */}
      <FeaturesSection />

      {/* Final Call To Action */}
      <CTASection />
    </div>
  );
}
import Hero from "@/features/hero/Hero";

import Navbar from "./components/Navbar";
import DestinationsSection from "./components/DestinationsSection";
import FeaturesSection from "./components/FeaturesSection";
import HowItWorksSection from "./components/HowItWorksSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#020817] text-white">

      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <DestinationsSection />

      <FeaturesSection />

      <HowItWorksSection />

      <CTASection />

      <Footer />

    </main>
  );
}
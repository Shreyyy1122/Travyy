import Navbar from "@/components/layout/Navbar";
import Hero from "@/features/hero/Hero";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <Navbar />

      <Hero />
    </main>
  );
}
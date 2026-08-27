import HeroLeft from "./components/HeroLeft";
import HeroRight from "./components/HeroRight";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen bg-[#050816]">

      <div className="absolute left-20 top-20 h-80 w-80 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-20 px-10 lg:grid-cols-2">

        <HeroLeft />

        <HeroRight />

      </div>

    </section>
  );
}
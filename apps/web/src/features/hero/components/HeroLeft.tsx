import {
  ArrowRight,
  Landmark,
  Mountain,
  Sparkles,
  Trees,
  Waves,
} from "lucide-react";

import SearchBar from "./SearchBar";
import Stats from "./Stats";

export default function HeroLeft() {
  return (
    <div className="relative z-10">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
        <Sparkles size={16} />
        AI Powered Travel Planner
      </div>

      {/* Heading */}
      <h1 className="mt-8 text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl xl:text-7xl">
        Discover
        <br />
        incredible
        <br />
        <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
          India
        </span>
      </h1>

      {/* Description */}
      <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
        Plan complete AI-powered trips across India with personalized
        itineraries, hotels, attractions, restaurants, weather, optimized
        routes and budget planning — all in seconds.
      </p>

      {/* Search */}
      <SearchBar />

      {/* Categories */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        <Category
          icon={<Mountain size={16} />}
          text="Mountains"
        />

        <Category
          icon={<Waves size={16} />}
          text="Beaches"
        />

        <Category
          icon={<Trees size={16} />}
          text="Nature"
        />

        <Category
          icon={<Landmark size={16} />}
          text="Culture"
        />
      </div>

      {/* CTA */}
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href="/chat"
          className="group flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-400/10 transition hover:bg-cyan-300"
        >
          Start Planning
          <ArrowRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>

        <a
          href="/destinations"
          className="rounded-xl border border-white/10 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
        >
          Explore Destinations
        </a>
      </div>

      {/* Small promise */}
      <p className="mt-5 text-xs text-slate-600">
        ✦ Generate a complete AI itinerary in seconds
      </p>

      {/* Stats */}
      <Stats />
    </div>
  );
}

function Category({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-2 text-xs text-slate-400 transition hover:border-cyan-400/20 hover:text-slate-200">
      <span className="text-cyan-400">
        {icon}
      </span>

      {text}
    </div>
  );
}
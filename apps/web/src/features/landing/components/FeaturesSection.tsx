import {
  Brain,
  Route,
  CloudSun,
  Wallet,
  Hotel,
  MapPinned,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Powered Planning",
    description:
      "Travyy understands your travel requirements and creates personalized journeys.",
  },
  {
    icon: Route,
    title: "Smart Itineraries",
    description:
      "Get optimized day-wise travel plans with attractions and activities.",
  },
  {
    icon: CloudSun,
    title: "Weather Intelligence",
    description:
      "Plan your journey with weather-aware recommendations.",
  },
  {
    icon: Wallet,
    title: "Budget Planning",
    description:
      "Travel smarter with estimated costs and budget-aware suggestions.",
  },
  {
    icon: Hotel,
    title: "Stay Recommendations",
    description:
      "Find hotels and stays suitable for your trip preferences.",
  },
  {
    icon: MapPinned,
    title: "Local Discovery",
    description:
      "Discover attractions, restaurants and hidden gems around your destination.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-y border-white/5 bg-[#07101f] py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-bold tracking-[0.25em] text-cyan-400">
            WHY TRAVYY
          </p>

          <h2 className="mt-5 text-4xl font-bold text-white md:text-5xl">
            Your complete AI travel companion
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Everything you need to plan a smarter, faster and more
            personalized trip.
          </p>

        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-white/10 bg-[#0a1526] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-[#0d1c31]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400 transition group-hover:bg-cyan-400 group-hover:text-slate-950">
                  <Icon size={25} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
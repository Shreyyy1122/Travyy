import {
  ArrowRight,
  Clock3,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";

const destinations = [
  {
    name: "Goa",
    region: "West India",
    description: "Beaches, nightlife, Portuguese heritage and sunsets.",
    rating: "4.8",
    duration: "4–6 days",
    gradient: "from-orange-500/30 via-pink-500/20 to-purple-600/30",
    accent: "text-orange-300",
  },
  {
    name: "Kerala",
    region: "South India",
    description: "Backwaters, lush landscapes, beaches and local culture.",
    rating: "4.9",
    duration: "5–7 days",
    gradient: "from-emerald-500/30 via-teal-500/20 to-cyan-600/30",
    accent: "text-emerald-300",
  },
  {
    name: "Rajasthan",
    region: "North India",
    description: "Royal palaces, forts, deserts and unforgettable cuisine.",
    rating: "4.8",
    duration: "6–9 days",
    gradient: "from-amber-500/30 via-orange-500/20 to-red-600/30",
    accent: "text-amber-300",
  },
  {
    name: "Himachal",
    region: "North India",
    description: "Mountains, valleys, snow and peaceful Himalayan escapes.",
    rating: "4.9",
    duration: "5–8 days",
    gradient: "from-blue-500/30 via-indigo-500/20 to-violet-600/30",
    accent: "text-blue-300",
  },
];

export default function DestinationShowcase() {
  return (
    <section className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles size={14} />
              AI DESTINATION DISCOVERY
            </div>

            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Find your next
              <span className="text-cyan-400"> adventure.</span>
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              Explore destinations and let Travyy build a personalized trip
              around your interests, budget and travel style.
            </p>
          </div>

          <button className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/20 hover:text-white">
            Explore all destinations
            <ArrowRight size={17} />
          </button>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.name}
              {...destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationCard({
  name,
  region,
  description,
  rating,
  duration,
  gradient,
  accent,
}: {
  name: string;
  region: string;
  description: string;
  rating: string;
  duration: string;
  gradient: string;
  accent: string;
}) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#08101f] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/20">
      {/* Visual */}
      <div
        className={`relative h-56 overflow-hidden bg-gradient-to-br ${gradient}`}
      >
        {/* Decorative circles */}
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full border border-white/10" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.12),transparent_35%)]" />

        {/* Location */}
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-white/80 backdrop-blur-md">
          <MapPin size={13} />
          {region}
        </div>

        {/* Destination */}
        <div className="absolute bottom-5 left-5">
          <p className="text-xs uppercase tracking-widest text-white/50">
            Discover
          </p>

          <h3 className="mt-1 text-3xl font-bold text-white">
            {name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="min-h-[72px] text-sm leading-6 text-slate-400">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex items-center gap-1.5 text-sm">
            <Star
              size={15}
              className={`fill-current ${accent}`}
            />

            <span className="font-medium text-white">
              {rating}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock3 size={14} />
            {duration}
          </div>
        </div>

        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3 text-sm font-semibold text-slate-300 transition group-hover:border-cyan-400/20 group-hover:bg-cyan-400/[0.05] group-hover:text-white">
          Plan this trip
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}
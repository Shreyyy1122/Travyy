import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  IndianRupee,
  MapPin,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";

type Destination = {
  name: string;
  slug: string;
  image: string;
  description: string;
  duration: string;
  budget: string;
  bestTime: string;
  rating: string;
  tags: string[];
  featured?: boolean;
};

const destinations: Destination[] = [
  {
    name: "Goa",
    slug: "goa",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85",
    description:
      "Golden beaches, vibrant nightlife and unforgettable coastal experiences.",
    duration: "3–5 Days",
    budget: "₹8K–₹20K",
    bestTime: "Oct – Mar",
    rating: "4.8",
    tags: ["Beaches", "Nightlife", "Food"],
    featured: true,
  },
  {
    name: "Kerala",
    slug: "kerala",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85",
    description:
      "Backwaters, lush landscapes, houseboats and peaceful escapes.",
    duration: "5–7 Days",
    budget: "₹12K–₹28K",
    bestTime: "Sep – Mar",
    rating: "4.9",
    tags: ["Nature", "Backwaters", "Relaxation"],
  },
  {
    name: "Ladakh",
    slug: "ladakh",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=85",
    description:
      "Epic mountain roads, high-altitude lakes and unforgettable adventures.",
    duration: "6–8 Days",
    budget: "₹20K–₹45K",
    bestTime: "May – Sep",
    rating: "4.9",
    tags: ["Mountains", "Road Trips", "Adventure"],
  },
  {
    name: "Rajasthan",
    slug: "rajasthan",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=85",
    description:
      "Royal palaces, colourful cities, deserts and rich cultural heritage.",
    duration: "6–9 Days",
    budget: "₹15K–₹35K",
    bestTime: "Oct – Mar",
    rating: "4.8",
    tags: ["Culture", "History", "Desert"],
  },
  {
    name: "Mumbai",
    slug: "mumbai",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1400&q=85",
    description:
      "A city of dreams filled with food, history, beaches and energy.",
    duration: "2–4 Days",
    budget: "₹7K–₹18K",
    bestTime: "Nov – Feb",
    rating: "4.7",
    tags: ["City", "Food", "Culture"],
  },
  {
    name: "Himachal",
    slug: "himachal",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85",
    description:
      "Snow-covered mountains, peaceful valleys and thrilling adventures.",
    duration: "5–8 Days",
    budget: "₹12K–₹30K",
    bestTime: "Mar – Jun",
    rating: "4.8",
    tags: ["Mountains", "Snow", "Adventure"],
  },
];

export default function DestinationsSection() {
  return (
    <section
      id="destinations"
      className="relative overflow-hidden bg-[#020817] px-6 py-24"
    >
      {/* Background glow */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/[0.05] blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* ================= HEADER ================= */}

        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 text-sm font-medium text-cyan-300">
              <Sparkles size={16} />

              AI Destination Discovery
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              Explore India's
              <span className="block bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                most incredible destinations.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-400">
              Choose your destination and let Travyy AI create a personalized
              journey based on your budget, interests and travel style.
            </p>
          </div>

          <Link
            to="/destinations"
            className="group inline-flex items-center gap-2 self-start rounded-2xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/[0.08] lg:self-auto"
          >
            View all destinations

            <ArrowRight
              size={17}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* ================= DESTINATION GRID ================= */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
            />
          ))}
        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900/80 to-[#0b1625] p-8 md:flex-row">
          <div>
            <p className="text-xl font-semibold text-white">
              Can't decide where to go?
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Tell Travyy your budget, travel dates and interests.
            </p>
          </div>

          <Link
            to="/chat"
            className="group flex shrink-0 items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-6 py-3.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] hover:shadow-cyan-500/30"
          >
            <Sparkles
              size={18}
              className="transition group-hover:rotate-12"
            />

            Ask Travyy AI

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   DESTINATION CARD
============================================================ */

function DestinationCard({
  destination,
}: {
  destination: Destination;
}) {
  return (
    <article className="group relative min-h-[520px] overflow-hidden rounded-[2rem] border border-slate-700/70 bg-slate-900 shadow-xl shadow-black/20 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-950/30">
      {/* ================= IMAGE ================= */}

      <img
        src={destination.image}
        alt={destination.name}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />

      {/* ================= OVERLAY ================= */}

      <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/55 to-[#020817]/10" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020817]" />

      {/* ================= TOP ================= */}

      <div className="absolute left-5 right-5 top-5 flex items-start justify-between">
        <div className="rounded-full border border-white/10 bg-[#020817]/70 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl">
          {destination.duration}
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#020817]/70 text-cyan-300 backdrop-blur-xl transition duration-300 group-hover:rotate-45 group-hover:bg-cyan-400 group-hover:text-slate-950">
          <ArrowRight size={18} />
        </div>
      </div>

      {/* ================= FEATURED BADGE ================= */}

      {destination.featured && (
        <div className="absolute left-5 top-[78px] flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 backdrop-blur-xl">
          <Sparkles size={13} />

          Most Popular
        </div>
      )}

      {/* ================= CONTENT ================= */}

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
        {/* Location */}

        <div className="mb-3 flex items-center gap-2 text-sm text-cyan-300">
          <MapPin size={16} />

          India
        </div>

        {/* Title */}

        <div className="flex items-center justify-between gap-4">
          <h3 className="text-4xl font-bold tracking-tight text-white">
            {destination.name}
          </h3>

          <div className="flex items-center gap-1 rounded-full bg-white/[0.08] px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-xl">
            <Star
              size={14}
              className="fill-yellow-400 text-yellow-400"
            />

            {destination.rating}
          </div>
        </div>

        {/* Description */}

        <p className="mt-4 min-h-[52px] text-sm leading-6 text-slate-300">
          {destination.description}
        </p>

        {/* Tags */}

        <div className="mt-5 flex flex-wrap gap-2">
          {destination.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-slate-300 backdrop-blur"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Info */}

        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
          <InfoItem
            icon={<CalendarDays size={15} />}
            value={destination.duration}
          />

          <InfoItem
            icon={<IndianRupee size={15} />}
            value={destination.budget}
          />

          <InfoItem
            icon={<Sun size={15} />}
            value={destination.bestTime}
          />
        </div>

        {/* Button */}

        <Link
          to={`/trip/${destination.slug}`}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-slate-950 transition duration-300 hover:bg-cyan-400"
        >
          Plan this trip

          <ArrowRight
            size={17}
            className="transition group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

/* ============================================================
   INFO ITEM
============================================================ */

function InfoItem({
  icon,
  value,
}: {
  icon: React.ReactNode;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="text-cyan-400">
        {icon}
      </div>

      <span className="text-xs font-medium text-slate-300">
        {value}
      </span>
    </div>
  );
}
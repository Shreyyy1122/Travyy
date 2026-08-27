import {
  ArrowRight,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";

const destinations = [
  {
    name: "Goa",
    region: "West India",
    category: "Beaches",
    rating: "4.8",
    description:
      "Golden beaches, vibrant nightlife, Portuguese heritage and unforgettable sunsets.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
    color: "cyan",
  },
  {
    name: "Kerala",
    region: "South India",
    category: "Nature",
    rating: "4.9",
    description:
      "Backwaters, tropical landscapes, peaceful villages and rich local culture.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
    color: "emerald",
  },
  {
    name: "Rajasthan",
    region: "North India",
    category: "Culture",
    rating: "4.8",
    description:
      "Royal palaces, historic forts, colourful markets and incredible desert landscapes.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
    color: "orange",
  },
  {
    name: "Himachal Pradesh",
    region: "North India",
    category: "Mountains",
    rating: "4.9",
    description:
      "Snow-covered peaks, mountain villages, forests and peaceful Himalayan escapes.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    color: "blue",
  },
  {
    name: "Kashmir",
    region: "North India",
    category: "Mountains",
    rating: "4.9",
    description:
      "Pristine lakes, dramatic mountains, gardens and breathtaking Himalayan scenery.",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85",
    color: "indigo",
  },
  {
    name: "Andaman",
    region: "South India",
    category: "Beaches",
    rating: "4.8",
    description:
      "Crystal-clear waters, tropical islands, coral reefs and secluded beaches.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85",
    color: "teal",
  },
];

const categories = [
  "All",
  "Beaches",
  "Mountains",
  "Nature",
  "Culture",
];

export default function DestinationsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesCategory =
        category === "All" ||
        destination.category === category;

      const matchesSearch =
        destination.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        destination.region
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        destination.category
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <main className="min-h-screen bg-[#050816] text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-[#050816]">
              <Compass size={21} />
            </div>

            <div>
              <p className="font-bold">Travyy</p>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">
                AI Travel
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="/"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Home
            </a>

            <a
              href="/dashboard"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              My Trips
            </a>

            <span className="text-sm font-medium text-white">
              Destinations
            </span>
          </div>

          <a
            href="/chat"
            className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#050816] transition hover:bg-cyan-300"
          >
            <Sparkles size={16} />
            Plan a Trip
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="absolute right-1/4 top-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center sm:py-28">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            <Sparkles size={14} />
            Explore India
          </div>

          <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Find your next
            <br />
            <span className="text-cyan-400">
              adventure.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400">
            Explore India's most incredible destinations and let Travyy
            create a personalized journey around the places you love.
          </p>

          {/* SEARCH */}
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-2 shadow-2xl backdrop-blur-xl focus-within:border-cyan-400/30">
              <Search
                size={20}
                className="ml-3 shrink-0 text-slate-500"
              />

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search Goa, Kerala, mountains..."
                className="w-full bg-transparent px-1 py-3 text-sm text-white outline-none placeholder:text-slate-600"
              />

              <button className="hidden rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#050816] sm:block">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="border-b border-white/5 bg-white/[0.015]">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-5">
          {categories.map((item) => {
            const active = category === item;

            return (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-cyan-400 text-[#050816]"
                    : "border border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Discover
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Popular destinations
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {filteredDestinations.length} destinations available
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={16} className="text-cyan-400" />
            India
          </div>
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((destination) => (
              <DestinationCard
                key={destination.name}
                destination={destination}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.025] py-20 text-center">
            <MapPin
              size={32}
              className="mx-auto text-slate-600"
            />

            <h3 className="mt-5 text-lg font-semibold">
              No destinations found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try searching for another destination.
            </p>
          </div>
        )}
      </section>

      {/* AI CTA */}
      <section className="relative overflow-hidden border-t border-white/5 bg-[#07101e]">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-[#050816] shadow-xl shadow-cyan-400/10">
            <Sparkles size={25} />
          </div>

          <h2 className="mt-7 text-3xl font-bold sm:text-4xl">
            Can't decide where to go?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">
            Tell Travyy your budget, interests and travel style. Our AI can
            recommend a destination before building your itinerary.
          </p>

          <a
            href="/chat"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-3.5 font-semibold text-[#050816] transition hover:bg-cyan-300"
          >
            Ask Travyy
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

function DestinationCard({
  destination,
}: {
  destination: (typeof destinations)[number];
}) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20">
      <div className="relative h-64 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
          {destination.category}
        </div>

        <div className="absolute bottom-5 left-5">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <MapPin size={13} />
            {destination.region}
          </div>

          <h3 className="mt-1 text-3xl font-bold">
            {destination.name}
          </h3>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 text-sm">
          <Star
            size={15}
            className="fill-amber-400 text-amber-400"
          />

          <span className="font-semibold">
            {destination.rating}
          </span>

          <span className="text-slate-600">
            highly rated
          </span>
        </div>

        <p className="mt-4 min-h-[72px] text-sm leading-6 text-slate-500">
          {destination.description}
        </p>

        <a
          href="/chat"
          className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/20 hover:bg-cyan-400/5 hover:text-white"
        >
          Plan this trip
          <ArrowRight size={16} />
        </a>
      </div>
    </article>
  );
}
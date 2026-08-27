import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  Compass,
  MapPin,
  Plus,
  Sparkles,
  Wallet,
} from "lucide-react";

const trips = [
  {
    destination: "Goa",
    subtitle: "Beach • Relaxation • Food",
    dates: "5 Days",
    budget: "₹23,500",
    status: "Upcoming",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  },
  {
    destination: "Kerala",
    subtitle: "Nature • Backwaters • Culture",
    dates: "6 Days",
    budget: "₹28,000",
    status: "Planned",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
  },
  {
    destination: "Rajasthan",
    subtitle: "Culture • Heritage • Food",
    dates: "7 Days",
    budget: "₹31,500",
    status: "Draft",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      {/* NAVBAR */}
      <header className="border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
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

          <div className="flex items-center gap-4">
            <a
              href="/chat"
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#050816] transition hover:bg-cyan-300"
            >
              <Plus size={17} />
              New Trip
            </a>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold sm:flex">
              S
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* WELCOME */}
        <section className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles size={14} />
              YOUR TRAVEL SPACE
            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
              Welcome back.
            </h1>

            <p className="mt-3 max-w-xl leading-7 text-slate-400">
              Manage your journeys, explore your plans and continue planning
              your next adventure with Travyy.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4">
            <p className="text-xs uppercase tracking-widest text-slate-500">
              Trips planned
            </p>

            <p className="mt-1 text-2xl font-bold">
              3
            </p>
          </div>
        </section>

        {/* STATS */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardStat
            icon={<Compass size={20} />}
            label="Total trips"
            value="3"
          />

          <DashboardStat
            icon={<MapPin size={20} />}
            label="Destinations"
            value="3"
          />

          <DashboardStat
            icon={<Wallet size={20} />}
            label="Avg. budget"
            value="₹27.6K"
          />

          <DashboardStat
            icon={<Sparkles size={20} />}
            label="AI itineraries"
            value="3"
          />
        </section>

        {/* UPCOMING */}
        <section className="mt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
                Your journeys
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Recent trips
              </h2>
            </div>

            <button className="hidden items-center gap-1 text-sm text-slate-500 transition hover:text-white sm:flex">
              View all
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {trips.map((trip) => (
              <TripCard key={trip.destination} trip={trip} />
            ))}
          </div>
        </section>

        {/* AI PLANNER */}
        <section className="relative mt-14 overflow-hidden rounded-3xl border border-cyan-400/10 bg-gradient-to-br from-cyan-500/[0.08] via-white/[0.025] to-indigo-500/[0.08] p-8 sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-[90px]" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                <Sparkles size={20} />
              </div>

              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
                Ready for your next adventure?
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                Tell Travyy where you want to go, your budget and your travel
                preferences. Our AI will build the journey for you.
              </p>
            </div>

            <a
              href="/chat"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-[#050816] transition hover:bg-cyan-300"
            >
              Plan a new trip
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* AI INSIGHTS */}
        <section className="mt-14 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-400/10 text-purple-400">
                <Sparkles size={18} />
              </div>

              <div>
                <p className="font-semibold">
                  AI Travel Insight
                </p>

                <p className="text-xs text-slate-500">
                  Based on your recent planning
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              You seem to prefer shorter trips focused on beaches, nature and
              local experiences. Consider exploring{" "}
              <span className="font-medium text-cyan-400">
                Gokarna
              </span>{" "}
              or{" "}
              <span className="font-medium text-cyan-400">
                Varkala
              </span>{" "}
              for your next journey.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                <Clock3 size={18} />
              </div>

              <div>
                <p className="font-semibold">
                  Planning saved
                </p>

                <p className="text-xs text-slate-500">
                  Compared with manual research
                </p>
              </div>
            </div>

            <p className="mt-5 text-3xl font-bold">
              ~8 hours
            </p>

            <p className="mt-1 text-sm text-slate-500">
              estimated research time saved across your trips
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

function DashboardStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
          {icon}
        </div>

        <span className="text-2xl font-bold">
          {value}
        </span>
      </div>

      <p className="mt-5 text-sm text-slate-500">
        {label}
      </p>
    </div>
  );
}

function TripCard({
  trip,
}: {
  trip: (typeof trips)[number];
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20">
      <div className="relative h-48 overflow-hidden">
        <img
          src={trip.image}
          alt={trip.destination}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-medium backdrop-blur-md">
          {trip.status}
        </div>

        <div className="absolute bottom-4 left-4">
          <h3 className="text-2xl font-bold">
            {trip.destination}
          </h3>

          <p className="mt-1 text-xs text-slate-300">
            {trip.subtitle}
          </p>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <CalendarDays size={14} />
              <span className="text-xs">
                Duration
              </span>
            </div>

            <p className="mt-2 text-sm font-semibold">
              {trip.dates}
            </p>
          </div>

          <div className="rounded-xl bg-white/[0.03] p-3">
            <div className="flex items-center gap-2 text-slate-500">
              <Wallet size={14} />
              <span className="text-xs">
                Budget
              </span>
            </div>

            <p className="mt-2 text-sm font-semibold">
              {trip.budget}
            </p>
          </div>
        </div>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-sm text-slate-300 transition hover:border-cyan-400/20 hover:bg-cyan-400/5 hover:text-white">
          View itinerary
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
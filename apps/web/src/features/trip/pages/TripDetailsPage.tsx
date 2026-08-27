import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronRight,
  CloudSun,
  Hotel,
  MapPin,
  Navigation,
  Sparkles,
  Star,
  Utensils,
  Wallet,
} from "lucide-react";

const itinerary = [
  {
    day: "01",
    title: "Arrival & North Goa",
    description:
      "Start your Goa adventure with relaxed beaches, Portuguese heritage and a sunset by the Arabian Sea.",
    weather: "29°C • Sunny",
    places: [
      {
        name: "Candolim Beach",
        type: "Beach",
        time: "10:00 AM",
      },
      {
        name: "Fort Aguada",
        type: "Heritage",
        time: "2:00 PM",
      },
      {
        name: "Baga Beach",
        type: "Sunset",
        time: "5:30 PM",
      },
    ],
  },
  {
    day: "02",
    title: "Beaches & Sunset",
    description:
      "Explore Goa's famous northern beaches before ending the day around Vagator.",
    weather: "28°C • Partly cloudy",
    places: [
      {
        name: "Calangute Beach",
        type: "Beach",
        time: "9:00 AM",
      },
      {
        name: "Anjuna",
        type: "Market",
        time: "1:00 PM",
      },
      {
        name: "Vagator Beach",
        type: "Sunset",
        time: "5:00 PM",
      },
    ],
  },
  {
    day: "03",
    title: "Old Goa & Culture",
    description:
      "Discover Goa's history, architecture and colourful Latin Quarter.",
    weather: "27°C • Sunny",
    places: [
      {
        name: "Basilica of Bom Jesus",
        type: "Culture",
        time: "9:30 AM",
      },
      {
        name: "Panaji",
        type: "City",
        time: "1:00 PM",
      },
      {
        name: "Fontainhas",
        type: "Heritage",
        time: "4:00 PM",
      },
    ],
  },
  {
    day: "04",
    title: "South Goa Escape",
    description:
      "Slow down and experience quieter beaches and beautiful coastal landscapes.",
    weather: "28°C • Sunny",
    places: [
      {
        name: "Palolem Beach",
        type: "Beach",
        time: "9:00 AM",
      },
      {
        name: "Colva Beach",
        type: "Beach",
        time: "1:30 PM",
      },
      {
        name: "Cabo de Rama",
        type: "Viewpoint",
        time: "4:30 PM",
      },
    ],
  },
  {
    day: "05",
    title: "Relax & Departure",
    description:
      "Enjoy a relaxed final morning before exploring local markets and heading home.",
    weather: "29°C • Sunny",
    places: [
      {
        name: "Dona Paula",
        type: "Viewpoint",
        time: "9:00 AM",
      },
      {
        name: "Miramar Beach",
        type: "Beach",
        time: "11:00 AM",
      },
      {
        name: "Local Market",
        type: "Shopping",
        time: "2:00 PM",
      },
    ],
  },
];

export default function TripDetailsPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a
            href="/dashboard"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            My Trips
          </a>

          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 text-[#050816]">
              <Sparkles size={16} />
            </div>

            <span className="font-semibold">
              Travyy
            </span>
          </div>

          <button className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white">
            Save Trip
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* HERO */}
        <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025]">
          <div className="relative h-[360px]">
            <img
              src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1800&q=90"
              alt="Goa"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-black/20 to-black/10" />

            <div className="absolute bottom-8 left-7 sm:left-10">
              <div className="flex items-center gap-2 text-sm text-cyan-300">
                <MapPin size={16} />
                Goa, India
              </div>

              <h1 className="mt-2 text-5xl font-black tracking-tight sm:text-6xl">
                Goa
              </h1>

              <p className="mt-2 text-sm text-slate-300">
                Beaches • Culture • Food • Relaxation
              </p>
            </div>
          </div>

          {/* TRIP SUMMARY */}
          <div className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryItem
              icon={<CalendarDays size={18} />}
              label="Duration"
              value="5 Days"
            />

            <SummaryItem
              icon={<Wallet size={18} />}
              label="Estimated Budget"
              value="₹23,500"
            />

            <SummaryItem
              icon={<Star size={18} />}
              label="Destination Rating"
              value="4.8 / 5"
            />

            <SummaryItem
              icon={<CloudSun size={18} />}
              label="Weather"
              value="28°C Sunny"
            />
          </div>
        </section>

        {/* AI INSIGHT */}
        <section className="mt-8 rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.035] p-6">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
              <Sparkles size={20} />
            </div>

            <div>
              <p className="font-semibold">
                Your itinerary was optimized by Travyy AI
              </p>

              <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-400">
                Your activities are grouped by location to reduce unnecessary
                travel. The itinerary balances beaches, culture and
                relaxation while keeping the estimated cost below your
                ₹25,000 budget.
              </p>
            </div>
          </div>
        </section>

        {/* TABS */}
        <div className="mt-12 flex gap-6 overflow-x-auto border-b border-white/10">
          <Tab active>
            Overview
          </Tab>

          <Tab>
            Itinerary
          </Tab>

          <Tab>
            Hotels
          </Tab>

          <Tab>
            Restaurants
          </Tab>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid gap-10 py-10 lg:grid-cols-[1fr_330px]">
          {/* ITINERARY */}
          <section>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Day by day
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                Your itinerary
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                A personalized journey created around your preferences.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              {itinerary.map((day) => (
                <DaySection
                  key={day.day}
                  day={day}
                />
              ))}
            </div>
          </section>

          {/* SIDEBAR */}
          <aside className="space-y-5">
            <SideCard
              icon={<Hotel size={19} />}
              title="Recommended hotel"
              subtitle="Taj Resort Goa"
              description="Premium stay near North Goa"
              action="View hotel"
            />

            <SideCard
              icon={<Utensils size={19} />}
              title="Food recommendations"
              subtitle="12 places found"
              description="Local Goan cuisine & popular restaurants"
              action="Explore restaurants"
            />

            <SideCard
              icon={<Navigation size={19} />}
              title="Route optimized"
              subtitle="42 km saved"
              description="Activities grouped to minimize travel"
              action="View route"
            />

            {/* BUDGET */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                  <Wallet size={18} />
                </div>

                <div>
                  <p className="font-semibold">
                    Budget breakdown
                  </p>

                  <p className="text-xs text-slate-500">
                    ₹1,500 remaining
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <BudgetLine
                  label="Hotels"
                  value="₹9,500"
                />

                <BudgetLine
                  label="Food"
                  value="₹5,000"
                />

                <BudgetLine
                  label="Activities"
                  value="₹4,200"
                />

                <BudgetLine
                  label="Transport"
                  value="₹4,800"
                />
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Total
                  </span>

                  <span className="text-lg font-bold">
                    ₹23,500
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* MODIFY */}
        <section className="mb-10 flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold">
              Want to change something?
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Travyy can instantly modify your itinerary.
            </p>
          </div>

          <a
            href="/chat"
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-[#050816] transition hover:bg-cyan-300"
          >
            Modify Trip
            <ChevronRight size={17} />
          </a>
        </section>
      </div>
    </main>
  );
}

function SummaryItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="border-b border-white/10 p-5 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0">
      <div className="flex items-center gap-2 text-slate-500">
        <span className="text-cyan-400">
          {icon}
        </span>

        <span className="text-xs">
          {label}
        </span>
      </div>

      <p className="mt-2 font-semibold">
        {value}
      </p>
    </div>
  );
}

function Tab({
  children,
  active = false,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      className={`whitespace-nowrap border-b-2 pb-4 text-sm font-medium transition ${
        active
          ? "border-cyan-400 text-white"
          : "border-transparent text-slate-500 hover:text-slate-300"
      }`}
    >
      {children}
    </button>
  );
}

function DaySection({
  day,
}: {
  day: (typeof itinerary)[number];
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-cyan-400/15">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-sm font-bold text-cyan-400">
            {day.day}
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              {day.title}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {day.description}
            </p>
          </div>
        </div>

        <div className="flex h-fit items-center gap-2 text-xs text-slate-500">
          <CloudSun
            size={15}
            className="text-amber-300"
          />
          {day.weather}
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {day.places.map((place) => (
          <div
            key={place.name}
            className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-4"
          >
            <div className="flex items-center gap-3">
              <MapPin
                size={16}
                className="text-cyan-400"
              />

              <div>
                <p className="text-sm font-medium text-slate-300">
                  {place.name}
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  {place.type}
                </p>
              </div>
            </div>

            <span className="text-xs text-slate-600">
              {place.time}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-5 text-xs text-slate-600">
        <span className="flex items-center gap-1.5">
          <Check
            size={13}
            className="text-emerald-400"
          />
          Route optimized
        </span>

        <span className="flex items-center gap-1.5">
          <Hotel size={13} />
          Hotel nearby
        </span>

        <span className="flex items-center gap-1.5">
          <Utensils size={13} />
          Food suggestions
        </span>
      </div>
    </article>
  );
}

function SideCard({
  icon,
  title,
  subtitle,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  action: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
          {icon}
        </div>

        <p className="font-semibold">
          {title}
        </p>
      </div>

      <p className="mt-5 text-sm font-medium">
        {subtitle}
      </p>

      <p className="mt-1 text-xs leading-5 text-slate-500">
        {description}
      </p>

      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-xs font-medium text-slate-400 transition hover:border-cyan-400/20 hover:text-white">
        {action}
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

function BudgetLine({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-500">
        {label}
      </span>

      <span className="text-slate-300">
        {value}
      </span>
    </div>
  );
}
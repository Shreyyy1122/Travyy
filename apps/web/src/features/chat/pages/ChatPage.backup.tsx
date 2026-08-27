import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Check,
  ChevronRight,
  CloudSun,
  Hotel,
  MapPin,
  Sparkles,
  Utensils,
  Wallet,
} from "lucide-react";
import { useState } from "react";

const suggestions = [
  "Plan a 5-day Goa trip under ₹25,000",
  "Plan a romantic Kerala trip",
  "7-day Rajasthan cultural trip",
  "Solo trip to Himachal Pradesh",
];

const days = [
  {
    day: "Day 1",
    title: "Arrival & North Goa",
    places: ["Candolim Beach", "Fort Aguada", "Baga Beach"],
    weather: "29°C • Sunny",
  },
  {
    day: "Day 2",
    title: "Beaches & Sunset",
    places: ["Calangute Beach", "Anjuna", "Vagator Beach"],
    weather: "28°C • Partly cloudy",
  },
  {
    day: "Day 3",
    title: "Old Goa & Culture",
    places: ["Basilica of Bom Jesus", "Panaji", "Fontainhas"],
    weather: "27°C • Sunny",
  },
  {
    day: "Day 4",
    title: "South Goa",
    places: ["Palolem Beach", "Colva Beach", "Cabo de Rama"],
    weather: "28°C • Sunny",
  },
  {
    day: "Day 5",
    title: "Relax & Departure",
    places: ["Dona Paula", "Miramar Beach", "Local Market"],
    weather: "29°C • Sunny",
  },
];

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [planning, setPlanning] = useState(false);
  const [generated, setGenerated] = useState(false);

  function generateTrip() {
    if (!message.trim() || planning) return;

    setPlanning(true);

    setTimeout(() => {
      setPlanning(false);
      setGenerated(true);
    }, 2200);
  }

  function startNewTrip() {
    setMessage("");
    setGenerated(false);
    setPlanning(false);
  }

  if (generated) {
    return (
      <ItineraryPage
        prompt={message}
        onBack={startNewTrip}
      />
    );
  }

  return (
    <main className="min-h-screen bg-[#050816] text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a
            href="/"
            className="flex items-center gap-3 text-slate-300 transition hover:text-white"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-[#050816]">
              <Sparkles size={19} />
            </div>

            <div>
              <p className="font-bold">Travyy</p>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">
                AI Travel
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-2 sm:flex">
            <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/40" />

            <span className="text-xs text-slate-400">
              Travyy AI Online
            </span>
          </div>

          <button
            onClick={startNewTrip}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            New Trip
          </button>
        </div>
      </header>

      {/* MAIN */}
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl flex-col px-6">
        {/* INTRO */}
        <section className="pt-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 shadow-xl shadow-cyan-500/10">
            <Sparkles size={28} />
          </div>

          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            AI Travel Planner
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Where do you want
            <br />
            to <span className="text-cyan-400">go?</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Tell Travyy about your dream trip. We'll create a personalized
            itinerary based on your destination, budget, interests and travel
            style.
          </p>
        </section>

        {/* SUGGESTIONS */}
        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Try asking Travyy
            </p>

            <Sparkles size={15} className="text-cyan-400" />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setMessage(suggestion)}
                className="group rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-300 group-hover:text-white">
                    {suggestion}
                  </span>

                  <ArrowRight
                    size={16}
                    className="shrink-0 text-slate-600 transition group-hover:translate-x-1 group-hover:text-cyan-400"
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* QUICK OPTIONS */}
        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <QuickOption
            icon={<MapPin size={18} />}
            label="Destination"
            value="Choose a place"
          />

          <QuickOption
            icon={<CalendarDays size={18} />}
            label="Duration"
            value="How many days?"
          />

          <QuickOption
            icon={<Wallet size={18} />}
            label="Budget"
            value="Set your budget"
          />
        </section>

        <div className="flex-1" />

        {/* PLANNING STATE */}
        {planning && (
          <div className="mb-5 overflow-hidden rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.035]">
            <div className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Sparkles
                    size={20}
                    className="animate-pulse"
                  />
                </div>

                <div>
                  <p className="font-semibold">
                    Travyy is planning your journey
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Analyzing destinations, routes, hotels and weather...
                  </p>
                </div>
              </div>

              <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-cyan-400" />
              </div>
            </div>
          </div>
        )}

        {/* INPUT */}
        <section className="pb-10 pt-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-black/30 backdrop-blur-xl transition focus-within:border-cyan-400/30">
            <div className="flex items-end gap-3">
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    generateTrip();
                  }
                }}
                placeholder="Tell Travyy about your trip..."
                rows={2}
                disabled={planning}
                className="flex-1 resize-none bg-transparent px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-600 disabled:opacity-50"
              />

              <button
                onClick={generateTrip}
                disabled={!message.trim() || planning}
                className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-[#050816] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowUp size={19} />
              </button>
            </div>

            <div className="flex items-center justify-between px-4 pb-2 pt-1">
              <p className="text-[11px] text-slate-600">
                Press Enter to plan • Shift + Enter for a new line
              </p>

              <p className="hidden text-[11px] text-slate-600 sm:block">
                Powered by Travyy AI
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

/* ============================================================
   ITINERARY PAGE
============================================================ */

function ItineraryPage({
  prompt,
  onBack,
}: {
  prompt: string;
  onBack: () => void;
}) {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            New Trip
          </button>

          <div className="flex items-center gap-2">
            <Sparkles
              size={18}
              className="text-cyan-400"
            />

            <span className="font-semibold">
              Travyy AI
            </span>
          </div>

          <button className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 transition hover:bg-white/[0.08] hover:text-white">
            Save Trip
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* TITLE */}
        <section className="grid gap-8 lg:grid-cols-[1fr_330px]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles size={14} />
              AI GENERATED ITINERARY
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">
              Your Goa
              <br />
              <span className="text-cyan-400">
                adventure awaits.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl leading-7 text-slate-400">
              {prompt}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <InfoPill
                icon={<MapPin size={15} />}
                text="Goa, India"
              />

              <InfoPill
                icon={<CalendarDays size={15} />}
                text="5 Days"
              />

              <InfoPill
                icon={<Wallet size={15} />}
                text="₹25,000 Budget"
              />
            </div>
          </div>

          {/* BUDGET */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Estimated budget
            </p>

            <p className="mt-3 text-3xl font-bold text-white">
              ₹23,500
            </p>

            <p className="mt-1 text-sm text-emerald-400">
              ₹1,500 under your budget
            </p>

            <div className="mt-6 space-y-4">
              <BudgetRow
                label="Hotels"
                value="₹9,500"
              />

              <BudgetRow
                label="Activities"
                value="₹4,200"
              />

              <BudgetRow
                label="Food"
                value="₹5,000"
              />

              <BudgetRow
                label="Transport"
                value="₹4,800"
              />
            </div>
          </div>
        </section>

        {/* AI EXPLANATION */}
        <section className="mt-10 rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.035] p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
              <Sparkles size={19} />
            </div>

            <div>
              <p className="font-semibold">
                Why Travyy chose this plan
              </p>

              <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-400">
                This itinerary prioritizes beaches, local culture and
                relaxation while keeping your estimated spending below
                ₹25,000. Activities are grouped geographically to reduce
                unnecessary travel time.
              </p>
            </div>
          </div>
        </section>

        {/* ITINERARY */}
        <section className="mt-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Your journey
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              5 days in Goa
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              AI-optimized day-by-day travel plan
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {days.map((day, index) => (
              <DayCard
                key={day.day}
                day={day}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold">
              Want to change your itinerary?
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Tell Travyy what you want to change.
            </p>
          </div>

          <button
            onClick={onBack}
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-[#050816] transition hover:bg-cyan-300"
          >
            Modify Trip
            <ArrowRight size={17} />
          </button>
        </section>
      </div>
    </main>
  );
}

/* ============================================================
   DAY CARD
============================================================ */

function DayCard({
  day,
  index,
}: {
  day: (typeof days)[number];
  index: number;
}) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:border-cyan-400/20 hover:bg-white/[0.035]">
      <div className="flex flex-col gap-5 sm:flex-row">
        {/* Number */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/10 font-bold text-cyan-400">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="min-w-0 flex-1">
          {/* Day header */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                {day.day}
              </p>

              <h3 className="mt-1 text-xl font-semibold">
                {day.title}
              </h3>
            </div>

            <div className="flex h-fit items-center gap-2 text-sm text-slate-400">
              <CloudSun
                size={17}
                className="text-amber-300"
              />

              {day.weather}
            </div>
          </div>

          {/* Places */}
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {day.places.map((place) => (
              <div
                key={place}
                className="rounded-xl border border-white/5 bg-white/[0.025] p-3 transition hover:border-cyan-400/10"
              >
                <div className="flex items-center gap-2">
                  <MapPin
                    size={14}
                    className="shrink-0 text-cyan-400"
                  />

                  <span className="text-sm text-slate-300">
                    {place}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Hotel size={14} />
              Hotel included
            </span>

            <span className="flex items-center gap-1.5">
              <Utensils size={14} />
              Food recommendations
            </span>

            <span className="flex items-center gap-1.5">
              <Check
                size={14}
                className="text-emerald-400"
              />
              Route optimized
            </span>
          </div>
        </div>

        <ChevronRight
          size={18}
          className="hidden shrink-0 text-slate-700 transition group-hover:text-cyan-400 sm:block"
        />
      </div>
    </article>
  );
}

/* ============================================================
   SMALL COMPONENTS
============================================================ */

function QuickOption({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <button className="group rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-left transition hover:border-cyan-400/20 hover:bg-cyan-400/[0.03]">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
          {icon}
        </div>

        <div>
          <p className="text-xs text-slate-500">
            {label}
          </p>

          <p className="mt-1 text-sm font-medium text-slate-300 group-hover:text-white">
            {value}
          </p>
        </div>
      </div>
    </button>
  );
}

function InfoPill({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300">
      <span className="text-cyan-400">{icon}</span>
      {text}
    </div>
  );
}

function BudgetRow({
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
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Compass,
  IndianRupee,
  MapPin,
  Mountain,
  Palmtree,
  Sparkles,
  Trees,
  Umbrella,
} from "lucide-react";

type TravelStyle =
  | "Adventure"
  | "Relaxation"
  | "Nature"
  | "Culture";

const popularDestinations = [
  {
    name: "Goa",
    subtitle: "Beaches & nightlife",
    icon: Palmtree,
  },
  {
    name: "Mumbai",
    subtitle: "City & culture",
    icon: Compass,
  },
  {
    name: "Kerala",
    subtitle: "Nature & backwaters",
    icon: Trees,
  },
  {
    name: "Ladakh",
    subtitle: "Mountains & adventure",
    icon: Mountain,
  },
];

const travelStyles: {
  name: TravelStyle;
  icon: typeof Mountain;
}[] = [
  {
    name: "Adventure",
    icon: Mountain,
  },
  {
    name: "Relaxation",
    icon: Umbrella,
  },
  {
    name: "Nature",
    icon: Trees,
  },
  {
    name: "Culture",
    icon: Compass,
  },
];

export default function Hero() {
  const navigate = useNavigate();

  const [destination, setDestination] =
    useState("");

  const [duration, setDuration] =
    useState("3");

  const [budget, setBudget] =
    useState("30000");

  const [travelStyle, setTravelStyle] =
    useState<TravelStyle>("Adventure");

  function handlePlanTrip() {
    const cleanDestination =
      destination.trim();

    if (!cleanDestination) {
      return;
    }

    const prompt =
      `Plan a ${duration}-day ${travelStyle.toLowerCase()} trip ` +
      `to ${cleanDestination} with a budget of ₹${Number(
        budget
      ).toLocaleString("en-IN")}.`;

    navigate("/ai", {
      state: {
        prompt,
      },
    });
  }

  function handleDestinationClick(
    city: string
  ) {
    setDestination(city);
  }

  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-[#020817]">
      {/* Background glow */}

      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />

      <div className="pointer-events-none absolute -left-40 top-40 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-8">
        {/* Top badge */}

        <div className="mx-auto flex max-w-4xl justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
            <Sparkles size={16} />

            AI Powered Travel Planning
          </div>
        </div>

        {/* Heading */}

        <div className="mx-auto mt-8 max-w-4xl text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Your next journey
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              starts here.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Tell Travyy where you want to go and let AI create
            your personalized itinerary with attractions,
            restaurants, hotels, weather and budget planning.
          </p>
        </div>

        {/* Main Trip Planner */}

        <div className="mx-auto mt-12 max-w-5xl">
          <div className="rounded-[2rem] border border-white/10 bg-[#0b1220]/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-7">
            {/* Planner header */}

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                <Sparkles size={21} />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Plan your trip with AI
                </p>

                <p className="text-xs text-slate-500">
                  Customize your journey in seconds
                </p>
              </div>
            </div>

            {/* Planner inputs */}

            <div className="grid gap-4 lg:grid-cols-4">
              {/* Destination */}

              <div className="lg:col-span-2">
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
                  Destination
                </label>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 transition focus-within:border-cyan-400/50">
                  <MapPin
                    size={20}
                    className="shrink-0 text-cyan-400"
                  />

                  <input
                    value={destination}
                    onChange={(event) =>
                      setDestination(
                        event.target.value
                      )
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        handlePlanTrip();
                      }
                    }}
                    placeholder="Where do you want to go?"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>

              {/* Duration */}

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
                  Duration
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
                  />

                  <select
                    value={duration}
                    onChange={(event) =>
                      setDuration(
                        event.target.value
                      )
                    }
                    className="h-[52px] w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.03] pl-11 pr-10 text-sm text-white outline-none transition focus:border-cyan-400/50"
                  >
                    <option
                      value="2"
                      className="bg-slate-900"
                    >
                      2 Days
                    </option>

                    <option
                      value="3"
                      className="bg-slate-900"
                    >
                      3 Days
                    </option>

                    <option
                      value="4"
                      className="bg-slate-900"
                    >
                      4 Days
                    </option>

                    <option
                      value="5"
                      className="bg-slate-900"
                    >
                      5 Days
                    </option>

                    <option
                      value="7"
                      className="bg-slate-900"
                    >
                      7 Days
                    </option>

                    <option
                      value="10"
                      className="bg-slate-900"
                    >
                      10 Days
                    </option>
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
              </div>

              {/* Budget */}

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-500">
                  Budget
                </label>

                <div className="relative">
                  <IndianRupee
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
                  />

                  <select
                    value={budget}
                    onChange={(event) =>
                      setBudget(
                        event.target.value
                      )
                    }
                    className="h-[52px] w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.03] pl-11 pr-10 text-sm text-white outline-none transition focus:border-cyan-400/50"
                  >
                    <option
                      value="10000"
                      className="bg-slate-900"
                    >
                      ₹10,000
                    </option>

                    <option
                      value="20000"
                      className="bg-slate-900"
                    >
                      ₹20,000
                    </option>

                    <option
                      value="30000"
                      className="bg-slate-900"
                    >
                      ₹30,000
                    </option>

                    <option
                      value="50000"
                      className="bg-slate-900"
                    >
                      ₹50,000
                    </option>

                    <option
                      value="75000"
                      className="bg-slate-900"
                    >
                      ₹75,000
                    </option>

                    <option
                      value="100000"
                      className="bg-slate-900"
                    >
                      ₹1,00,000
                    </option>
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                </div>
              </div>
            </div>

            {/* Travel style */}

            <div className="mt-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                What kind of trip do you want?
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {travelStyles.map(
                  ({ name, icon: Icon }) => {
                    const active =
                      travelStyle === name;

                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() =>
                          setTravelStyle(name)
                        }
                        className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
                          active
                            ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300"
                            : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:bg-white/[0.04]"
                        }`}
                      >
                        <Icon size={17} />

                        {name}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* CTA */}

            <button
              type="button"
              onClick={handlePlanTrip}
              disabled={!destination.trim()}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:scale-[1.01] hover:shadow-xl hover:shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Sparkles size={19} />

              Generate My AI Trip

              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Popular destinations */}

        <div className="mx-auto mt-16 max-w-6xl">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                Explore popular destinations
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Start planning your next adventure
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/destinations")}
              className="flex items-center gap-2 text-sm text-cyan-300 transition hover:text-cyan-200"
            >
              Explore all destinations

              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularDestinations.map(
              ({
                name,
                subtitle,
                icon: Icon,
              }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() =>
                    handleDestinationClick(name)
                  }
                  className="group rounded-2xl border border-white/10 bg-[#0b1220] p-5 text-left transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-[#101a2a]"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <Icon size={21} />
                    </div>

                    <ArrowRight
                      size={17}
                      className="text-slate-600 transition group-hover:translate-x-1 group-hover:text-cyan-300"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-white">
                    {name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {subtitle}
                  </p>
                </button>
              )
            )}
          </div>
        </div>

        {/* Feature strip */}

        <div className="mx-auto mt-16 grid max-w-6xl gap-4 border-t border-white/5 pt-10 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
            <Sparkles
              size={21}
              className="text-cyan-300"
            />

            <h3 className="mt-4 font-semibold text-white">
              AI Itineraries
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Personalized day-by-day travel plans created
              around your preferences.
            </p>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
            <IndianRupee
              size={21}
              className="text-cyan-300"
            />

            <h3 className="mt-4 font-semibold text-white">
              Smart Budgeting
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Get recommendations designed to fit your travel
              budget.
            </p>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
            <MapPin
              size={21}
              className="text-cyan-300"
            />

            <h3 className="mt-4 font-semibold text-white">
              Local Discovery
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Discover attractions, restaurants and stays for
              your destination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
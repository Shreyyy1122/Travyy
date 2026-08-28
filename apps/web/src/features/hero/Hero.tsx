import {
  ArrowRight,
  MapPin,
  Sparkles,
  Navigation,
  CalendarDays,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020817] pt-28 text-white">
      {/* Background glow */}

      <div className="absolute left-[10%] top-[15%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="absolute right-[5%] top-[20%] h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[140px]" />

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #94a3b8 1px, transparent 1px),
            linear-gradient(to bottom, #94a3b8 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
        {/* LEFT */}

        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <Sparkles size={16} />

            <span>AI Powered Travel Planning</span>
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Travel smarter.
            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Explore India
            </span>

            <br />

            your way.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
            Travyy creates personalized travel plans with destinations,
            hotels, restaurants, attractions, weather insights and budget
            planning — all powered by AI.
          </p>

          {/* CTA */}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => navigate("/ai")}
              className="flex items-center justify-center gap-3 rounded-2xl bg-cyan-500 px-7 py-4 font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-400"
            >
              <Sparkles size={19} />

              Plan with Travyy AI

              <ArrowRight size={19} />
            </button>

            <button
              onClick={() => navigate("/destinations")}
              className="flex items-center justify-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/60 px-7 py-4 font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:bg-slate-800"
            >
              <Navigation size={19} />

              Explore destinations
            </button>
          </div>

          {/* Stats */}

          <div className="mt-14 flex flex-wrap gap-8">
            <div>
              <p className="text-2xl font-bold text-white">100+</p>

              <p className="mt-1 text-sm text-slate-500">
                Destinations
              </p>
            </div>

            <div className="h-12 w-px bg-slate-800" />

            <div>
              <p className="text-2xl font-bold text-white">AI</p>

              <p className="mt-1 text-sm text-slate-500">
                Personalized plans
              </p>
            </div>

            <div className="h-12 w-px bg-slate-800" />

            <div>
              <p className="text-2xl font-bold text-white">India</p>

              <p className="mt-1 text-sm text-slate-500">
                Travel focused
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}

        <div className="relative mx-auto w-full max-w-xl">
          {/* Main AI card */}

          <div className="relative rounded-[2rem] border border-slate-700/80 bg-[#0b1424]/90 p-6 shadow-2xl backdrop-blur-xl">
            {/* Header */}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400">
                  <Sparkles size={22} />
                </div>

                <div>
                  <p className="font-semibold">Travyy AI</p>

                  <p className="text-sm text-slate-500">
                    Planning your journey
                  </p>
                </div>
              </div>

              <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_20px_#34d399]" />
            </div>

            {/* Destination */}

            <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/70 p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">
                    Destination
                  </p>

                  <p className="mt-1 text-lg font-semibold">
                    Kerala, India
                  </p>
                </div>
              </div>
            </div>

            {/* Planning items */}

            <div className="mt-5 space-y-3">
              <PlanningItem
                icon={<MapPin size={18} />}
                title="Finding hidden destinations"
                complete
              />

              <PlanningItem
                icon={<CalendarDays size={18} />}
                title="Building your itinerary"
                complete
              />

              <PlanningItem
                icon={<Wallet size={18} />}
                title="Optimizing your budget"
                complete
              />

              <PlanningItem
                icon={<Sparkles size={18} />}
                title="Personalizing your trip"
                active
              />
            </div>
          </div>

          {/* Floating destination card */}

          <div className="absolute -bottom-10 -left-10 hidden w-56 rounded-3xl border border-slate-700 bg-[#111b2b]/95 p-5 shadow-2xl backdrop-blur-xl md:block">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-400/10 p-3 text-orange-300">
                <CalendarDays size={20} />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Trip duration
                </p>

                <p className="font-semibold">
                  5 Days
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-700 pt-4">
              <p className="text-xs text-slate-500">
                Perfect for
              </p>

              <p className="mt-1 text-sm text-cyan-300">
                Nature • Culture • Food
              </p>
            </div>
          </div>

          {/* Floating location */}

          <div className="absolute -right-8 top-20 hidden rounded-2xl border border-slate-700 bg-[#111b2b]/95 px-5 py-4 shadow-2xl backdrop-blur-xl lg:block">
            <div className="flex items-center gap-3">
              <div className="text-cyan-400">
                <MapPin size={20} />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  AI Recommendation
                </p>

                <p className="font-semibold">
                  Munnar
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanningItem({
  icon,
  title,
  complete = false,
  active = false,
}: {
  icon: React.ReactNode;
  title: string;
  complete?: boolean;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-4 transition ${
        active
          ? "border-cyan-400/30 bg-cyan-400/5"
          : "border-slate-800 bg-slate-900/50"
      }`}
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          active
            ? "bg-cyan-500/15 text-cyan-400"
            : "bg-slate-800 text-slate-400"
        }`}
      >
        {icon}
      </div>

      <p className="flex-1 text-sm font-medium text-slate-300">
        {title}
      </p>

      {complete && (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/10 text-xs text-emerald-400">
          ✓
        </div>
      )}

      {active && (
        <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
      )}
    </div>
  );
}
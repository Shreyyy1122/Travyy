import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Plane,
  Route,
  Bot,
  CheckCircle2,
} from "lucide-react";

const destinations = [
  "Goa",
  "Mumbai",
  "Kerala",
  "Ladakh",
  "Rajasthan",
];

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-[#020817] px-6 py-24">
      {/* Background decorations */}

      <div className="pointer-events-none absolute inset-0">
        {/* Main cyan glow */}

        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.07] blur-[140px]" />

        {/* Blue glow */}

        <div className="absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-blue-600/[0.08] blur-[120px]" />

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-cyan-400/20 bg-gradient-to-br from-[#102433] via-[#111b2b] to-[#07111f] px-8 py-16 shadow-[0_30px_100px_rgba(0,0,0,0.45)] md:px-16 md:py-20">

          {/* Top glow line */}

          <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          {/* Decorative circles */}

          <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full border border-cyan-400/10" />

          <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full border border-blue-400/10" />

          <div className="relative grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

            {/* LEFT SIDE */}

            <div>
              {/* Badge */}

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>

                Travyy AI is ready
              </div>

              {/* Heading */}

              <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
                Your next adventure
                <span className="block bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  starts with a conversation.
                </span>
              </h2>

              {/* Description */}

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
                Tell Travyy where you want to go, how long you have and what
                you love. Our AI will build a personalized journey with
                attractions, hotels, restaurants, weather and optimized routes.
              </p>

              {/* Features */}

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Feature text="Personalized day-wise itinerary" />

                <Feature text="Hotels and restaurant suggestions" />

                <Feature text="Weather-aware travel planning" />

                <Feature text="Smart budget optimization" />
              </div>

              {/* Buttons */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => navigate("/ai")}
                  className="group flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-7 py-4 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] hover:shadow-cyan-500/30"
                >
                  <Sparkles
                    size={19}
                    className="transition group-hover:rotate-12"
                  />

                  Plan My Trip

                  <ArrowRight
                    size={19}
                    className="transition group-hover:translate-x-1"
                  />
                </button>

                <button
                  onClick={() => navigate("/destinations")}
                  className="flex items-center justify-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/70 px-7 py-4 font-semibold text-white transition hover:border-cyan-400/50 hover:bg-slate-800"
                >
                  Explore destinations

                  <MapPin size={18} className="text-cyan-400" />
                </button>
              </div>
            </div>

            {/* RIGHT SIDE */}

            <div className="relative mx-auto w-full max-w-md">

              {/* Main AI card */}

              <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0b1625]/90 p-6 shadow-2xl backdrop-blur">

                {/* Card glow */}

                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

                {/* Header */}

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <Bot size={23} />
                    </div>

                    <div>
                      <p className="font-semibold text-white">
                        Travyy AI
                      </p>

                      <p className="text-xs text-slate-500">
                        Building your journey
                      </p>
                    </div>
                  </div>

                  <div className="flex h-3 w-3">
                    <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_15px_rgba(74,222,128,0.8)]" />
                  </div>
                </div>

                {/* Destination */}

                <div className="relative mt-7 rounded-2xl border border-slate-700 bg-slate-900/70 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Planning destination
                      </p>

                      <p className="mt-1 text-lg font-semibold text-white">
                        Explore incredible India
                      </p>
                    </div>
                  </div>
                </div>

                {/* AI progress */}

                <div className="relative mt-5 space-y-3">
                  <ProgressRow
                    icon={<Plane size={17} />}
                    text="Finding the best destinations"
                    active
                  />

                  <ProgressRow
                    icon={<Route size={17} />}
                    text="Optimizing travel routes"
                    active
                  />

                  <ProgressRow
                    icon={<Sparkles size={17} />}
                    text="Personalizing your itinerary"
                    active
                  />
                </div>

                {/* Bottom result */}

                <div className="relative mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.06] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <CheckCircle2 size={20} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-white">
                        Your journey is almost ready
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Personalized recommendations powered by AI
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating destinations */}

              <div className="absolute -left-16 top-10 hidden rounded-2xl border border-slate-700 bg-[#111b2b]/95 px-4 py-3 shadow-xl backdrop-blur lg:block">
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="text-cyan-400" />

                  <span className="text-sm text-white">
                    Goa
                  </span>
                </div>
              </div>

              <div className="absolute -right-14 bottom-14 hidden rounded-2xl border border-slate-700 bg-[#111b2b]/95 px-4 py-3 shadow-xl backdrop-blur lg:block">
                <div className="flex items-center gap-2">
                  <Plane size={15} className="text-cyan-400" />

                  <span className="text-sm text-white">
                    Ladakh
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Destination chips */}

          <div className="relative mt-16 border-t border-slate-800 pt-8">
            <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
              Explore popular destinations
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {destinations.map((destination) => (
                <button
                  key={destination}
                  onClick={() =>
                    navigate(
                      `/trip/${destination.toLowerCase()}`
                    )
                  }
                  className="rounded-full border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  {destination}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-slate-300">
      <CheckCircle2
        size={17}
        className="shrink-0 text-cyan-400"
      />

      {text}
    </div>
  );
}

function ProgressRow({
  icon,
  text,
  active = false,
}: {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
          active
            ? "bg-cyan-400/10 text-cyan-400"
            : "bg-slate-800 text-slate-500"
        }`}
      >
        {icon}
      </div>

      <span className="flex-1 text-sm text-slate-300">
        {text}
      </span>

      {active && (
        <CheckCircle2
          size={17}
          className="text-emerald-400"
        />
      )}
    </div>
  );
}
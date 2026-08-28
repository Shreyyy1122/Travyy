import {
  MapPin,
  Sparkles,
  Route,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MapPin,
    title: "Tell us your destination",
    description:
      "Choose where you want to travel and share your trip duration, budget and preferences.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Travyy understands your trip",
    description:
      "Our AI analyzes your requirements, travel preferences and available destination data.",
  },
  {
    number: "03",
    icon: Route,
    title: "AI builds your journey",
    description:
      "Travyy creates a personalized itinerary with attractions, hotels, restaurants and routes.",
  },
  {
    number: "04",
    icon: CalendarDays,
    title: "Start exploring",
    description:
      "Get your complete travel plan and modify it anytime using the AI travel assistant.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-slate-800 bg-[#020817] px-6 py-28"
    >
      {/* Background glow */}

      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}

        <div className="mx-auto mb-20 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm font-medium text-cyan-300">
            <Sparkles size={16} />

            Intelligent Travel Planning
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            From idea to itinerary
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              in just a few seconds
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Travyy combines AI, destination intelligence and personalized
            recommendations to create a complete travel experience.
          </p>
        </div>

        {/* Steps */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-3xl border border-slate-800 bg-slate-900/50 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-slate-900"
              >
                {/* Number */}

                <div className="absolute right-6 top-5 text-5xl font-bold text-slate-800 transition group-hover:text-cyan-400/10">
                  {step.number}
                </div>

                {/* Icon */}

                <div className="relative mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950">
                  <Icon size={25} />
                </div>

                {/* Content */}

                <h3 className="relative text-xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>

                {/* Bottom line */}

                <div className="mt-7 flex items-center gap-2 text-sm font-medium text-cyan-400 opacity-0 transition group-hover:opacity-100">
                  Learn more

                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>

                {/* Connector */}

                {index !== steps.length - 1 && (
                  <div className="absolute left-full top-1/2 hidden h-px w-6 bg-gradient-to-r from-cyan-400/40 to-transparent lg:block" />
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom AI indicator */}

        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900 px-6 py-3 text-sm text-slate-400">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>

            Travyy AI is ready to plan your next journey
          </div>
        </div>
      </div>
    </section>
  );
}
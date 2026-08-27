import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CloudSun,
  Hotel,
  MapPin,
  Sparkles,
  Wallet,
} from "lucide-react";

export default function HeroRight() {
  return (
    <div className="relative mx-auto h-[560px] w-full max-w-[620px]">
      {/* Main glow */}
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Main AI Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="absolute left-1/2 top-1/2 z-20 w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-[#0b1424]/90 p-5 shadow-2xl backdrop-blur-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
              <Sparkles size={20} />
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Travyy AI
              </p>

              <p className="font-semibold text-white">
                Planning your journey
              </p>
            </div>
          </div>

          <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
        </div>

        {/* Destination */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">
                Trip destination
              </p>

              <div className="mt-1 flex items-center gap-2">
                <MapPin
                  size={16}
                  className="text-cyan-400"
                />

                <span className="font-semibold text-white">
                  Kerala, India
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-300">
              7 days
            </div>
          </div>
        </div>

        {/* AI Progress */}
        <div className="mt-5 space-y-3">
          <PlanningItem
            icon={<Hotel size={15} />}
            text="Finding the best hotels"
            completed
          />

          <PlanningItem
            icon={<CloudSun size={15} />}
            text="Checking weather conditions"
            completed
          />

          <PlanningItem
            icon={<Wallet size={15} />}
            text="Optimizing your budget"
            completed
          />

          <PlanningItem
            icon={<CalendarDays size={15} />}
            text="Building your itinerary"
            active
          />
        </div>

        {/* Result */}
        <div className="mt-5 flex items-center justify-between rounded-2xl border border-emerald-400/10 bg-emerald-400/[0.06] p-4">
          <div>
            <p className="text-xs text-slate-500">
              Estimated trip budget
            </p>

            <p className="mt-1 text-lg font-bold text-white">
              ₹42,500
            </p>
          </div>

          <div className="flex items-center gap-1 text-xs text-emerald-400">
            <Check size={14} />
            Optimized
          </div>
        </div>
      </motion.div>

      {/* Destination Card */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute right-0 top-12 z-30 w-48 rounded-2xl border border-white/10 bg-[#0b1424]/90 p-3 shadow-xl backdrop-blur-xl"
      >
        <div className="h-28 rounded-xl bg-gradient-to-br from-emerald-300 via-teal-500 to-cyan-700" />

        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">
              Featured
            </p>

            <p className="font-semibold text-white">
              Munnar
            </p>
          </div>

          <ArrowUpRight
            size={16}
            className="text-cyan-400"
          />
        </div>
      </motion.div>

      {/* Weather */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.45 }}
        className="absolute bottom-16 left-0 z-30 rounded-2xl border border-white/10 bg-[#0b1424]/90 p-4 shadow-xl backdrop-blur-xl"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
            <CloudSun size={20} />
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Weather
            </p>

            <p className="font-semibold text-white">
              27°C
            </p>

            <p className="text-xs text-slate-500">
              Partly cloudy
            </p>
          </div>
        </div>
      </motion.div>

      {/* Route decoration */}
      <div className="absolute bottom-8 right-20 h-24 w-48 rotate-[-18deg] rounded-full border-t border-dashed border-cyan-400/20" />

      {/* Floating location */}
      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-4 right-0 z-30 flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,.2)]"
      >
        <MapPin size={15} />
        Kerala
      </motion.div>
    </div>
  );
}

function PlanningItem({
  icon,
  text,
  completed,
  active,
}: {
  icon: React.ReactNode;
  text: string;
  completed?: boolean;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border p-3 ${
        active
          ? "border-cyan-400/20 bg-cyan-400/[0.06]"
          : "border-white/5 bg-white/[0.02]"
      }`}
    >
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
          completed
            ? "bg-emerald-400/10 text-emerald-400"
            : "bg-cyan-400/10 text-cyan-400"
        }`}
      >
        {completed ? <Check size={15} /> : icon}
      </div>

      <span className="flex-1 text-xs text-slate-300">
        {text}
      </span>

      {active && (
        <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
      )}
    </div>
  );
}
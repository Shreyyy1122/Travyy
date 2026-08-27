import {
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  CloudSun,
  Hotel,
  MapPin,
  Pencil,
  Plane,
  Sparkles,
  Utensils,
  Wallet,
} from "lucide-react";
import type { ReactNode } from "react";

const tripDays = [
  {
    day: "01",
    label: "DAY 1",
    title: "Arrival & North Goa",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
    morning: "Visit Basilica of Bom Jesus",
    afternoon: "Lunch at a local Goan restaurant",
    evening: "Visit Dudhsagar Falls",
    transport: "Cab • 20 mins • ₹300",
    hotel: "Taj Fort Aguada Resort & Spa",
    cost: "₹1,630",
  },
  {
    day: "02",
    label: "DAY 2",
    title: "Beaches & Sunset",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85",
    morning: "Visit Calangute Beach",
    afternoon: "Lunch near Calangute",
    evening: "Watch sunset at Candolim Beach",
    transport: "Cab • 20 mins • ₹300",
    hotel: "Taj Fort Aguada Resort & Spa",
    cost: "₹1,630",
  },
  {
    day: "03",
    label: "DAY 3",
    title: "North Goa Vibes",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85",
    morning: "Explore Baga Beach",
    afternoon: "Lunch at a beachside restaurant",
    evening: "Visit Anjuna Beach",
    transport: "Cab • 20 mins • ₹300",
    hotel: "Taj Fort Aguada Resort & Spa",
    cost: "₹1,630",
  },
  {
    day: "04",
    label: "DAY 4",
    title: "Forts & Heritage",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85",
    morning: "Explore Chapora Fort",
    afternoon: "Lunch in North Goa",
    evening: "Visit Fort Aguada",
    transport: "Cab • 20 mins • ₹300",
    hotel: "Taj Fort Aguada Resort & Spa",
    cost: "₹1,630",
  },
  {
    day: "05",
    label: "DAY 5",
    title: "Vagator & Old Goa",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=85",
    morning: "Visit Vagator Beach",
    afternoon: "Lunch at a local restaurant",
    evening: "Explore Fontainhas",
    transport: "Cab • 20 mins • ₹300",
    hotel: "Taj Fort Aguada Resort & Spa",
    cost: "₹1,630",
  },
];

const attractions = [
  "Basilica of Bom Jesus",
  "Dudhsagar Falls",
  "Calangute Beach",
  "Candolim Beach",
  "Baga Beach",
  "Anjuna Beach",
  "Chapora Fort",
  "Fort Aguada",
  "Vagator Beach",
  "Fontainhas",
];

const packingTips = [
  "☀️ Sunscreen",
  "🕶️ Sunglasses",
  "👕 Light Clothing",
  "🏊 Swimwear",
  "🥾 Comfortable Shoes",
  "📷 Camera",
];

export default function TripResult() {
  return (
    <section className="mt-12 w-full pb-32">
      {/* ================================================================ */}
      {/* HEADER                                                           */}
      {/* ================================================================ */}

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.08)]">
              <CalendarDays size={23} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
                Your AI Generated Journey
              </p>

              <h2 className="mt-1 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Daily Itinerary
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                A personalized day-by-day travel experience created by Travyy AI.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-slate-400 transition hover:border-cyan-400/20 hover:bg-cyan-400/[0.04] hover:text-white"
        >
          <CalendarDays size={15} />
          View Timeline
        </button>
      </div>

      {/* ================================================================ */}
      {/* TRIP HERO SUMMARY                                                */}
      {/* ================================================================ */}

      <TripHero />

      {/* ================================================================ */}
      {/* MAIN CONTENT                                                      */}
      {/* ================================================================ */}

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_350px]">
        {/* LEFT */}
        <div className="space-y-6">
          {tripDays.map((day) => (
            <DayCard key={day.day} day={day} />
          ))}
        </div>

        {/* RIGHT */}
        <aside className="space-y-5 xl:sticky xl:top-6 xl:self-start">
          <TripSummary />

          <BudgetBreakdown />

          <RecommendedHotel />

          <TopAttractions />

          <PackingTips />

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-4 text-sm font-black text-slate-950 shadow-[0_10px_40px_rgba(34,211,238,0.12)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_50px_rgba(34,211,238,0.2)]"
          >
            <Pencil size={17} />
            Modify This Trip
          </button>
        </aside>
      </div>
    </section>
  );
}

/* ====================================================================== */
/* TRIP HERO                                                              */
/* ====================================================================== */

function TripHero() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-cyan-400/10 bg-gradient-to-br from-[#0d1b2e] via-[#0a1424] to-[#07101e] p-6 shadow-2xl sm:p-8">
      {/* Glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-[100px]" />

      <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-cyan-400">
            <Sparkles size={16} />

            <span className="text-xs font-bold uppercase tracking-[0.2em]">
              Travyy AI Recommendation
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
            <h3 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Goa
            </h3>

            <span className="mb-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
              5 Days
            </span>

            <span className="mb-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-slate-400">
              2 Travelers
            </span>
          </div>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            A balanced Goa experience combining beaches, heritage,
            local culture and relaxed evenings.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <HeroStat
              icon={<Wallet size={16} />}
              label="Budget"
              value="₹25,000"
            />

            <HeroStat
              icon={<CloudSun size={16} />}
              label="Weather"
              value="28°C Sunny"
            />

            <HeroStat
              icon={<Hotel size={16} />}
              label="Stay"
              value="Taj Fort Aguada"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] p-5 lg:min-w-[190px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Estimated Cost
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-400">
            ₹8,150
          </p>

          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <CheckCircle2 size={14} />
            Within Budget
          </div>

          <p className="mt-1 text-[10px] text-slate-600">
            ₹16,850 remaining
          </p>
        </div>
      </div>
    </div>
  );
}

function HeroStat({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] px-3 py-2.5">
      <div className="text-cyan-400">{icon}</div>

      <div>
        <p className="text-[9px] uppercase tracking-wider text-slate-600">
          {label}
        </p>

        <p className="text-xs font-semibold text-slate-300">
          {value}
        </p>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* DAY CARD                                                               */
/* ====================================================================== */

function DayCard({
  day,
}: {
  day: (typeof tripDays)[number];
}) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#091321] shadow-2xl shadow-black/10 transition duration-300 hover:border-cyan-400/20">
      <div className="grid lg:grid-cols-[290px_minmax(0,1fr)]">
        {/* IMAGE */}
        <div className="relative min-h-[300px] overflow-hidden lg:min-h-full">
          <img
            src={day.image}
            alt={`${day.title} - Goa`}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />

          {/* Day number */}
          <div className="absolute bottom-6 left-6">
            <p className="text-6xl font-black leading-none tracking-tight text-white">
              {day.day}
            </p>

            <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
              {day.label}
            </p>
          </div>

          {/* Floating badge */}
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-xl">
            <MapPin size={12} className="text-cyan-400" />
            Goa, India
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 sm:p-7">
          {/* Title */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-400">
                {day.label}
              </p>

              <h3 className="mt-2 max-w-lg text-2xl font-black tracking-tight text-white sm:text-3xl">
                {day.title}
              </h3>
            </div>

            <div className="shrink-0 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] px-4 py-3">
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-500">
                Estimated
              </p>

              <p className="mt-1 text-xl font-black text-emerald-400">
                {day.cost}
              </p>

              <p className="text-[9px] text-slate-600">
                per day
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="my-6 h-px bg-white/5" />

          {/* ACTIVITIES */}
          <div className="space-y-3">
            <Activity
              icon="☀️"
              period="Morning"
              text={day.morning}
            />

            <Activity
              icon="🍴"
              period="Afternoon"
              text={day.afternoon}
            />

            <Activity
              icon="🌅"
              period="Evening"
              text={day.evening}
            />
          </div>

          {/* TRANSPORT + HOTEL */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <InfoBox
              icon={<Plane size={17} />}
              label="Transport"
              value={day.transport}
              iconClass="text-cyan-400"
            />

            <InfoBox
              icon={<Hotel size={17} />}
              label="Hotel"
              value={day.hotel}
              iconClass="text-emerald-400"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ====================================================================== */
/* ACTIVITY                                                               */
/* ====================================================================== */

function Activity({
  icon,
  period,
  text,
}: {
  icon: string;
  period: string;
  text: string;
}) {
  return (
    <div className="group/activity rounded-2xl border border-white/7 bg-[#101b2c] p-4 transition duration-200 hover:border-cyan-400/20 hover:bg-[#132238]">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/[0.06] text-lg">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-cyan-300">
              {period}
            </p>

            <ChevronRight
              size={14}
              className="text-slate-700 transition group-hover/activity:translate-x-1 group-hover/activity:text-cyan-400"
            />
          </div>

          <p className="mt-1.5 text-sm font-semibold leading-6 text-white">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* INFO BOX                                                               */
/* ====================================================================== */

function InfoBox({
  icon,
  label,
  value,
  iconClass,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  iconClass: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/5 bg-[#101b2c] px-4 py-3.5">
      <div className={`shrink-0 ${iconClass}`}>
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-600">
          {label}
        </p>

        <p className="mt-1 truncate text-xs font-semibold text-slate-300">
          {value}
        </p>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* TRIP SUMMARY                                                           */
/* ====================================================================== */

function TripSummary() {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">
      <SectionTitle
        icon={<MapPin size={16} />}
        title="Trip Summary"
      />

      <div className="mt-6 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
          <MapPin size={25} />
        </div>

        <div>
          <h3 className="text-xl font-black text-white">
            Goa
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            5 Days • 2 Travelers
          </p>
        </div>
      </div>

      <div className="my-6 h-px bg-white/5" />

      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
        Total Estimated Cost
      </p>

      <div className="mt-2 flex items-end justify-between gap-3">
        <div>
          <p className="text-3xl font-black text-emerald-400">
            ₹8,150
          </p>

          <p className="mt-1 text-xs text-slate-600">
            of ₹25,000 budget
          </p>
        </div>

        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] px-3 py-2 text-center">
          <CheckCircle2
            size={16}
            className="mx-auto text-emerald-400"
          />

          <p className="mt-1 text-[9px] font-bold text-emerald-400">
            Within Budget
          </p>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/5">
        <div className="h-full w-[33%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
      </div>

      <p className="mt-2 text-right text-[10px] text-slate-600">
        33% of budget used
      </p>
    </div>
  );
}

/* ====================================================================== */
/* BUDGET                                                                 */
/* ====================================================================== */

function BudgetBreakdown() {
  const items = [
    {
      name: "Accommodation",
      amount: "₹3,000",
      percentage: "37%",
      color: "bg-blue-500",
      width: "w-[37%]",
    },
    {
      name: "Food",
      amount: "₹2,250",
      percentage: "28%",
      color: "bg-emerald-500",
      width: "w-[28%]",
    },
    {
      name: "Transport",
      amount: "₹1,400",
      percentage: "17%",
      color: "bg-violet-500",
      width: "w-[17%]",
    },
    {
      name: "Activities",
      amount: "₹1,000",
      percentage: "12%",
      color: "bg-orange-400",
      width: "w-[12%]",
    },
    {
      name: "Miscellaneous",
      amount: "₹500",
      percentage: "6%",
      color: "bg-yellow-400",
      width: "w-[6%]",
    },
  ];

  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">
      <SectionTitle
        icon={<Wallet size={16} />}
        title="Budget Breakdown"
      />

      {/* Bar */}
      <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-white/5">
        {items.map((item) => (
          <div
            key={item.name}
            className={`${item.color} ${item.width}`}
          />
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${item.color}`}
              />

              <span className="text-xs text-slate-400">
                {item.name}
              </span>
            </div>

            <div className="text-right">
              <span className="text-xs font-semibold text-slate-300">
                {item.amount}
              </span>

              <span className="ml-1 text-[10px] text-slate-600">
                ({item.percentage})
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====================================================================== */
/* HOTEL                                                                  */
/* ====================================================================== */

function RecommendedHotel() {
  return (
    <div className="overflow-hidden rounded-[26px] border border-white/10 bg-[#091321]">
      <div className="relative h-40 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=700&q=85"
          alt="Recommended hotel"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#091321] via-black/10 to-transparent" />

        <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur-xl">
          ⭐ Recommended Stay
        </div>
      </div>

      <div className="p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-400">
          Hotel
        </p>

        <h3 className="mt-2 text-lg font-black text-white">
          Taj Fort Aguada Resort & Spa
        </h3>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          Beachfront stay with easy access to North Goa attractions.
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-semibold text-yellow-400">
            ★ 4.6
          </span>

          <span className="text-xs text-slate-600">
            Premium stay
          </span>
        </div>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* ATTRACTIONS                                                            */
/* ====================================================================== */

function TopAttractions() {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">
      <SectionTitle
        icon={<Camera size={16} />}
        title="Top Attractions"
      />

      <div className="mt-5 space-y-2">
        {attractions.slice(0, 6).map((attraction, index) => (
          <div
            key={attraction}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-[10px] font-bold text-cyan-400">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="text-xs font-medium text-slate-400">
              {attraction}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====================================================================== */
/* PACKING                                                                */
/* ====================================================================== */

function PackingTips() {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">
      <SectionTitle
        icon={<Check size={16} />}
        title="Packing Tips"
      />

      <div className="mt-5 grid grid-cols-2 gap-2">
        {packingTips.map((tip) => (
          <div
            key={tip}
            className="rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 text-[10px] font-medium text-slate-400"
          >
            {tip}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====================================================================== */
/* SECTION TITLE                                                           */
/* ====================================================================== */

function SectionTitle({
  icon,
  title,
}: {
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-cyan-400">
        {icon}
      </div>

      <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-400">
        {title}
      </p>
    </div>
  );
}
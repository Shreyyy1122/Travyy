import {
  CalendarDays,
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

export interface TripDay {
  day: string | number;
  label?: string;
  title: string;

  image?: string;

  morning?: string;
  morningLocation?: string;

  afternoon?: string;
  afternoonLocation?: string;

  evening?: string;
  eveningLocation?: string;

  transport?: string;

  hotel?: string;
  hotelLocation?: string;

  cost?: string;
}

export interface TripResultData {
  destination: string;

  duration: number;

  budget: number;

  temperature?: string | number;

  wind?: string | number;

  weatherDescription?: string;

  travellers?: number;

  estimatedCost?: number;

  hotel?: string;

  days: TripDay[];

  attractions?: string[];

  packingTips?: string[];
}

interface TripResultProps {
  trip?: TripResultData | null;
}

export default function TripResult({
  trip,
}: TripResultProps) {
  // -------------------------------------------------------
  // IMPORTANT
  // -------------------------------------------------------
  // No hardcoded Goa fallback.
  //
  // If no trip data exists, don't render anything.
  // This prevents Goa from appearing for other destinations.
  // -------------------------------------------------------

  if (!trip) {
    return null;
  }

  const destination =
    trip.destination?.trim() || "Your Destination";

  const duration =
    Number(trip.duration) || trip.days.length;

  const budget =
    Number(trip.budget) || 0;

  const estimatedCost =
    Number(trip.estimatedCost) || 0;

  const remainingBudget =
    Math.max(budget - estimatedCost, 0);

  const budgetUsed =
    budget > 0
      ? Math.min(
          Math.round(
            (estimatedCost / budget) * 100,
          ),
          100,
        )
      : 0;

  return (
    <section className="mt-12 w-full pb-32">

      {/* ================================================= */}
      {/* HEADER                                            */}
      {/* ================================================= */}

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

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
              A personalized travel experience created by Travyy AI.
            </p>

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

      {/* ================================================= */}
      {/* HERO                                              */}
      {/* ================================================= */}

      <TripHero
        destination={destination}
        duration={duration}
        budget={budget}
        estimatedCost={estimatedCost}
        remainingBudget={remainingBudget}
        temperature={trip.temperature}
        wind={trip.wind}
        hotel={trip.hotel}
        travellers={trip.travellers}
      />

      {/* ================================================= */}
      {/* MAIN                                              */}
      {/* ================================================= */}

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_350px]">

        {/* LEFT */}

        <div className="space-y-6">

          {trip.days.map((day, index) => (

            <DayCard
              key={`${day.day}-${index}`}
              day={day}
              destination={destination}
              index={index}
            />

          ))}

        </div>

        {/* RIGHT */}

        <aside className="space-y-5 xl:sticky xl:top-6 xl:self-start">

          <TripSummary
            destination={destination}
            duration={duration}
            travellers={trip.travellers}
            budget={budget}
            estimatedCost={estimatedCost}
            budgetUsed={budgetUsed}
          />

          <BudgetBreakdown
            estimatedCost={estimatedCost}
          />

          {trip.hotel && (
            <RecommendedHotel
              hotel={trip.hotel}
            />
          )}

          {trip.attractions &&
            trip.attractions.length > 0 && (
              <TopAttractions
                attractions={trip.attractions}
              />
            )}

          {trip.packingTips &&
            trip.packingTips.length > 0 && (
              <PackingTips
                tips={trip.packingTips}
              />
            )}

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


/* ======================================================= */
/* HERO                                                    */
/* ======================================================= */

function TripHero({
  destination,
  duration,
  budget,
  estimatedCost,
  remainingBudget,
  temperature,
  wind,
  hotel,
  travellers,
}: {
  destination: string;
  duration: number;
  budget: number;
  estimatedCost: number;
  remainingBudget: number;
  temperature?: string | number;
  wind?: string | number;
  hotel?: string;
  travellers?: number;
}) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-cyan-400/10 bg-gradient-to-br from-[#0d1b2e] via-[#0a1424] to-[#07101e] p-6 shadow-2xl sm:p-8">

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
              {destination}
            </h3>

            <span className="mb-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-300">
              {duration} Days
            </span>

            {travellers && (
              <span className="mb-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-slate-400">
                {travellers} Traveler
                {travellers > 1 ? "s" : ""}
              </span>
            )}

          </div>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            A personalized travel experience designed using your
            destination, budget, preferences and local recommendations.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">

            <HeroStat
              icon={<Wallet size={16} />}
              label="Budget"
              value={`₹${budget.toLocaleString("en-IN")}`}
            />

            <HeroStat
              icon={<CloudSun size={16} />}
              label="Weather"
              value={
                temperature !== undefined
                  ? `${temperature}°C${
                      wind !== undefined
                        ? ` • ${wind} km/h`
                        : ""
                    }`
                  : "Weather unavailable"
              }
            />

            {hotel && (
              <HeroStat
                icon={<Hotel size={16} />}
                label="Stay"
                value={hotel}
              />
            )}

          </div>

        </div>

        <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] p-5 lg:min-w-[190px]">

          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Estimated Cost
          </p>

          <p className="mt-2 text-3xl font-black text-emerald-400">
            ₹{estimatedCost.toLocaleString("en-IN")}
          </p>

          <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">

            <CheckCircle2 size={14} />

            {estimatedCost <= budget
              ? "Within Budget"
              : "Over Budget"}

          </div>

          <p className="mt-1 text-[10px] text-slate-600">

            {estimatedCost <= budget
              ? `₹${remainingBudget.toLocaleString(
                  "en-IN",
                )} remaining`
              : `₹${Math.abs(
                  estimatedCost - budget,
                ).toLocaleString("en-IN")} over budget`}

          </p>

        </div>

      </div>

    </div>
  );
}


/* ======================================================= */
/* HERO STAT                                               */
/* ======================================================= */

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

      <div className="text-cyan-400">
        {icon}
      </div>

      <div>

        <p className="text-[9px] uppercase tracking-wider text-slate-600">
          {label}
        </p>

        <p className="max-w-[180px] truncate text-xs font-semibold text-slate-300">
          {value}
        </p>

      </div>

    </div>
  );
}


/* ======================================================= */
/* DAY CARD                                                */
/* ======================================================= */

function DayCard({
  day,
  destination,
  index,
}: {
  day: TripDay;
  destination: string;
  index: number;
}) {
  const dayNumber =
    String(day.day || index + 1).padStart(2, "0");

  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#091321] shadow-2xl shadow-black/10 transition duration-300 hover:border-cyan-400/20">

      <div className="grid lg:grid-cols-[290px_minmax(0,1fr)]">

        {/* IMAGE */}

        <div className="relative min-h-[300px] overflow-hidden bg-gradient-to-br from-cyan-950 via-slate-900 to-[#07101e] lg:min-h-full">

          {day.image ? (

            <img
              src={day.image}
              alt={`${day.title} - ${destination}`}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

          ) : (

            <div className="absolute inset-0 flex items-center justify-center">

              <MapPin
                size={70}
                className="text-cyan-400/20"
              />

            </div>

          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/5" />

          {/* DAY NUMBER */}

          <div className="absolute bottom-6 left-6">

            <p className="text-6xl font-black leading-none tracking-tight text-white">
              {dayNumber}
            </p>

            <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
              {day.label || `DAY ${index + 1}`}
            </p>

          </div>

          {/* DESTINATION */}

          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-xl">

            <MapPin
              size={12}
              className="text-cyan-400"
            />

            {destination}

          </div>

        </div>

        {/* CONTENT */}

        <div className="p-6 sm:p-7">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

            <div>

              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-400">
                {day.label || `DAY ${index + 1}`}
              </p>

              <h3 className="mt-2 max-w-lg text-2xl font-black tracking-tight text-white sm:text-3xl">
                {day.title}
              </h3>

            </div>

            {day.cost && (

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

            )}

          </div>

          <div className="my-6 h-px bg-white/5" />

          <div className="space-y-3">

            {day.morning && (

              <Activity
                icon="🌅"
                period="Morning"
                text={day.morning}
                location={day.morningLocation}
              />

            )}

            {day.afternoon && (

              <Activity
                icon="🍽️"
                period="Afternoon"
                text={day.afternoon}
                location={day.afternoonLocation}
              />

            )}

            {day.evening && (

              <Activity
                icon="🌇"
                period="Evening"
                text={day.evening}
                location={day.eveningLocation}
              />

            )}

          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">

            {day.transport && (

              <InfoBox
                icon={<Plane size={17} />}
                label="Transport"
                value={day.transport}
                iconClass="text-cyan-400"
              />

            )}

            {day.hotel && (

              <InfoBox
                icon={<Hotel size={17} />}
                label="Hotel"
                value={
                  day.hotelLocation
                    ? `${day.hotel} • ${day.hotelLocation}`
                    : day.hotel
                }
                iconClass="text-emerald-400"
              />

            )}

          </div>

        </div>

      </div>

    </article>
  );
}


/* ======================================================= */
/* ACTIVITY                                                */
/* ======================================================= */

function Activity({
  icon,
  period,
  text,
  location,
}: {
  icon: string;
  period: string;
  text: string;
  location?: string;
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

          {location && (

            <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">

              <MapPin
                size={12}
                className="text-cyan-400"
              />

              {location}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}


/* ======================================================= */
/* INFO BOX                                                */
/* ======================================================= */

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


/* ======================================================= */
/* TRIP SUMMARY                                            */
/* ======================================================= */

function TripSummary({
  destination,
  duration,
  travellers,
  budget,
  estimatedCost,
  budgetUsed,
}: {
  destination: string;
  duration: number;
  travellers?: number;
  budget: number;
  estimatedCost: number;
  budgetUsed: number;
}) {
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
            {destination}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {duration} Days

            {travellers
              ? ` • ${travellers} Traveler${
                  travellers > 1 ? "s" : ""
                }`
              : ""}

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
            ₹{estimatedCost.toLocaleString("en-IN")}
          </p>

          <p className="mt-1 text-xs text-slate-600">
            of ₹{budget.toLocaleString("en-IN")} budget
          </p>

        </div>

        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] px-3 py-2 text-center">

          <CheckCircle2
            size={16}
            className="mx-auto text-emerald-400"
          />

          <p className="mt-1 text-[9px] font-bold text-emerald-400">
            {estimatedCost <= budget
              ? "Within Budget"
              : "Over Budget"}
          </p>

        </div>

      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/5">

        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
          style={{
            width: `${budgetUsed}%`,
          }}
        />

      </div>

      <p className="mt-2 text-right text-[10px] text-slate-600">
        {budgetUsed}% of budget used
      </p>

    </div>
  );
}


/* ======================================================= */
/* BUDGET BREAKDOWN                                        */
/* ======================================================= */

function BudgetBreakdown({
  estimatedCost,
}: {
  estimatedCost: number;
}) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">

      <SectionTitle
        icon={<Wallet size={16} />}
        title="Budget"
      />

      <div className="mt-6 rounded-2xl border border-white/5 bg-[#101b2c] p-5">

        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
          Estimated Trip Cost
        </p>

        <p className="mt-2 text-3xl font-black text-emerald-400">
          ₹{estimatedCost.toLocaleString("en-IN")}
        </p>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          Detailed budget categories will be generated dynamically
          from your AI itinerary.
        </p>

      </div>

    </div>
  );
}


/* ======================================================= */
/* HOTEL                                                   */
/* ======================================================= */

function RecommendedHotel({
  hotel,
}: {
  hotel: string;
}) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">

      <SectionTitle
        icon={<Hotel size={16} />}
        title="Recommended Stay"
      />

      <div className="mt-5 flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-400">

          <Hotel size={22} />

        </div>

        <p className="min-w-0 text-sm font-bold text-white">
          {hotel}
        </p>

      </div>

    </div>
  );
}


/* ======================================================= */
/* ATTRACTIONS                                             */
/* ======================================================= */

function TopAttractions({
  attractions,
}: {
  attractions: string[];
}) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">

      <SectionTitle
        icon={<MapPin size={16} />}
        title="Top Attractions"
      />

      <div className="mt-5 space-y-3">

        {attractions.map((attraction, index) => (

          <div
            key={`${attraction}-${index}`}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-[#101b2c] px-4 py-3"
          >

            <MapPin
              size={14}
              className="shrink-0 text-cyan-400"
            />

            <span className="text-xs font-medium text-slate-300">
              {attraction}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}


/* ======================================================= */
/* PACKING                                                 */
/* ======================================================= */

function PackingTips({
  tips,
}: {
  tips: string[];
}) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-[#091321] p-6">

      <SectionTitle
        icon={<Utensils size={16} />}
        title="Packing Tips"
      />

      <div className="mt-5 flex flex-wrap gap-2">

        {tips.map((tip, index) => (

          <span
            key={`${tip}-${index}`}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-400"
          >
            {tip}
          </span>

        ))}

      </div>

    </div>
  );
}


/* ======================================================= */
/* SECTION TITLE                                           */
/* ======================================================= */

function SectionTitle({
  icon,
  title,
}: {
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 text-cyan-400">

      {icon}

      <h3 className="text-sm font-black tracking-tight text-white">
        {title}
      </h3>

    </div>
  );
}
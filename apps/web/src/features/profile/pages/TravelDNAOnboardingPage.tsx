import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Backpack,
  BedDouble,
  Car,
  Check,
  Crown,
  Heart,
  Hotel,
  Mountain,
  Plane,
  Sparkles,
  Train,
  Users,
  UserRound,
  Wallet,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import useAuth from "@/features/auth/hooks/useAuth";

import useTravelProfile from "../hooks/useTravelProfile";

import type {
  BudgetStyle,
  StayPreference,
  TransportPreference,
  TravelCompanion,
  TravelPace,
} from "../types/travelProfile.types";

type Option = {
  id: string;

  title: string;

  description: string;

  icon?: React.ElementType;
};

const companionOptions: Option[] = [
  {
    id: "solo",
    title: "Solo Explorer",
    description:
      "I love travelling independently",
    icon: UserRound,
  },

  {
    id: "friends",
    title: "Friends",
    description:
      "Trips with my favourite people",
    icon: Users,
  },

  {
    id: "family",
    title: "Family",
    description:
      "Comfortable trips with family",
    icon: Heart,
  },

  {
    id: "couple",
    title: "Couple",
    description:
      "Romantic experiences and stays",
    icon: Heart,
  },

  {
    id: "religious",
    title: "Spiritual",
    description:
      "Religious and spiritual journeys",
    icon: Sparkles,
  },
];

const budgetOptions: Option[] = [
  {
    id: "budget",
    title: "Budget Traveller",
    description:
      "Maximum experiences for less money",
    icon: Wallet,
  },

  {
    id: "comfortable",
    title: "Comfort Traveller",
    description:
      "A balance between comfort and price",
    icon: Hotel,
  },

  {
    id: "luxury",
    title: "Luxury Traveller",
    description:
      "Premium stays and experiences",
    icon: Crown,
  },
];

const stayOptions: Option[] = [
  {
    id: "hostel",
    title: "Hostels",
    description:
      "Social, affordable and fun",
    icon: Backpack,
  },

  {
    id: "budget_hotel",
    title: "Budget Hotels",
    description:
      "Affordable and comfortable",
    icon: BedDouble,
  },

  {
    id: "hotel",
    title: "Hotels",
    description:
      "Comfort and convenience",
    icon: Hotel,
  },

  {
    id: "resort",
    title: "Resorts",
    description:
      "Premium relaxing experiences",
    icon: Crown,
  },

  {
    id: "any",
    title: "No Preference",
    description:
      "Travyy can decide for me",
    icon: Sparkles,
  },
];

const paceOptions: Option[] = [
  {
    id: "relaxed",
    title: "Slow & Relaxed",
    description:
      "Less rushing, more enjoying",
  },

  {
    id: "balanced",
    title: "Balanced",
    description:
      "Explore without getting exhausted",
  },

  {
    id: "packed",
    title: "Action Packed",
    description:
      "I want to explore everything",
  },
];

const transportOptions: Option[] = [
  {
    id: "flight",
    title: "Flights",
    description:
      "Fast and convenient",
    icon: Plane,
  },

  {
    id: "train",
    title: "Train",
    description:
      "Scenic and comfortable",
    icon: Train,
  },

  {
    id: "road_trip",
    title: "Road Trip",
    description:
      "The journey is part of the adventure",
    icon: Car,
  },

  {
    id: "any",
    title: "No Preference",
    description:
      "Choose the best option",
    icon: Sparkles,
  },
];

const interestOptions = [
  "Adventure",
  "Beaches",
  "Mountains",
  "Food",
  "Nightlife",
  "Culture",
  "History",
  "Nature",
  "Photography",
  "Shopping",
  "Spiritual",
  "Wildlife",
];

export default function TravelDNAOnboardingPage() {
  const navigate = useNavigate();

  const { user } = useAuth();

  const { saveProfile } =
    useTravelProfile();

  const [step, setStep] =
    useState(1);

  const [travelCompanion, setTravelCompanion] =
    useState<TravelCompanion | null>(
      null
    );

  const [budgetStyle, setBudgetStyle] =
    useState<BudgetStyle | null>(
      null
    );

  const [stayPreference, setStayPreference] =
    useState<StayPreference | null>(
      null
    );

  const [interests, setInterests] =
    useState<string[]>([]);

  const [travelPace, setTravelPace] =
    useState<TravelPace | null>(
      null
    );

  const [
    transportPreference,
    setTransportPreference,
  ] =
    useState<TransportPreference | null>(
      null
    );

  const totalSteps = 6;

  function toggleInterest(
    interest: string
  ) {
    setInterests((current) => {
      if (
        current.includes(interest)
      ) {
        return current.filter(
          (item) =>
            item !== interest
        );
      }

      return [
        ...current,
        interest,
      ];
    });
  }

  function canContinue() {
    switch (step) {
      case 1:
        return travelCompanion !== null;

      case 2:
        return budgetStyle !== null;

      case 3:
        return stayPreference !== null;

      case 4:
        return interests.length > 0;

      case 5:
        return travelPace !== null;

      case 6:
        return (
          transportPreference !== null
        );

      default:
        return false;
    }
  }

  function handleNext() {
    if (!canContinue()) {
      return;
    }

    if (step < totalSteps) {
      setStep(
        (current) =>
          current + 1
      );

      return;
    }

    if (!user) {
      navigate("/login");

      return;
    }

    saveProfile({
      userId: user.id,

      travelCompanion,

      budgetStyle,

      stayPreference,

      interests,

      travelPace,

      transportPreference,

      completed: true,
    });

    navigate("/chat");
  }

  function handleBack() {
    if (step > 1) {
      setStep(
        (current) =>
          current - 1
      );
    }
  }

  function selectCard(
    id: string,
    callback: (
      value: string
    ) => void
  ) {
    callback(id);
  }

  function renderOptions(
    options: Option[],
    selected: string | null,
    onSelect: (
      value: string
    ) => void
  ) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const Icon =
            option.icon || Sparkles;

          const active =
            selected === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() =>
                selectCard(
                  option.id,
                  onSelect
                )
              }
              className={`relative rounded-2xl border p-5 text-left transition ${
                active
                  ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-500/10"
                  : "border-white/10 bg-white/[0.03] hover:border-cyan-400/40 hover:bg-white/[0.06]"
              }`}
            >
              {active && (
                <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400 text-[#020817]">
                  <Check size={15} />
                </div>
              )}

              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${
                  active
                    ? "bg-cyan-400 text-[#020817]"
                    : "bg-white/5 text-cyan-300"
                }`}
              >
                <Icon size={21} />
              </div>

              <h3 className="font-bold text-white">
                {option.title}
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-400">
                {option.description}
              </p>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020817] text-white">
      {/* Background */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-150px] top-[-150px] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute bottom-[-200px] right-[-150px] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-5 py-10">
        {/* ======================================
            TOP SECTION
        ====================================== */}

        <div className="mb-8">
          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                <Sparkles size={22} />
              </div>

              <div>
                <p className="text-sm font-medium text-cyan-300">
                  YOUR TRAVEL DNA
                </p>

                <h1 className="text-2xl font-black sm:text-3xl">
                  Let's understand your
                  travel style
                </h1>
              </div>
            </div>

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-white">
                Step {step} of{" "}
                {totalSteps}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Personalized travel starts
                here
              </p>
            </div>
          </div>

          {/* Progress */}

          <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
              style={{
                width: `${
                  (step /
                    totalSteps) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        {/* ======================================
            CARD
        ====================================== */}

        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-xl sm:p-9">
          {/* STEP 1 */}

          {step === 1 && (
            <>
              <StepHeader
                icon={Users}
                title="Who do you usually travel with?"
                description="This helps Travyy recommend destinations, activities and stays suitable for your group."
              />

              {renderOptions(
                companionOptions,
                travelCompanion,
                (value) =>
                  setTravelCompanion(
                    value as TravelCompanion
                  )
              )}
            </>
          )}

          {/* STEP 2 */}

          {step === 2 && (
            <>
              <StepHeader
                icon={Wallet}
                title="What is your travel budget style?"
                description="Travyy will use this to recommend suitable stays, transport and experiences."
              />

              {renderOptions(
                budgetOptions,
                budgetStyle,
                (value) =>
                  setBudgetStyle(
                    value as BudgetStyle
                  )
              )}
            </>
          )}

          {/* STEP 3 */}

          {step === 3 && (
            <>
              <StepHeader
                icon={BedDouble}
                title="Where do you prefer to stay?"
                description="Tell Travyy what kind of accommodation feels right for you."
              />

              {renderOptions(
                stayOptions,
                stayPreference,
                (value) =>
                  setStayPreference(
                    value as StayPreference
                  )
              )}
            </>
          )}

          {/* STEP 4 */}

          {step === 4 && (
            <>
              <StepHeader
                icon={Mountain}
                title="What do you love to explore?"
                description="Select one or more interests. Travyy will use these to personalize your recommendations."
              />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {interestOptions.map(
                  (interest) => {
                    const active =
                      interests.includes(
                        interest
                      );

                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() =>
                          toggleInterest(
                            interest
                          )
                        }
                        className={`rounded-xl border px-4 py-4 text-sm font-medium transition ${
                          active
                            ? "border-cyan-400 bg-cyan-400 text-[#020817]"
                            : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40"
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  }
                )}
              </div>
            </>
          )}

          {/* STEP 5 */}

          {step === 5 && (
            <>
              <StepHeader
                icon={Sparkles}
                title="How do you like to travel?"
                description="Tell Travyy how packed you want your itinerary to be."
              />

              {renderOptions(
                paceOptions,
                travelPace,
                (value) =>
                  setTravelPace(
                    value as TravelPace
                  )
              )}
            </>
          )}

          {/* STEP 6 */}

          {step === 6 && (
            <>
              <StepHeader
                icon={Car}
                title="How do you prefer to travel?"
                description="Travyy will consider this when planning transport and routes."
              />

              {renderOptions(
                transportOptions,
                transportPreference,
                (value) =>
                  setTransportPreference(
                    value as TransportPreference
                  )
              )}
            </>
          )}

          {/* ======================================
              ACTIONS
          ====================================== */}

          <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
                step === 1
                  ? "cursor-not-allowed text-slate-700"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <ArrowLeft size={17} />

              Back
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canContinue()}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-6 py-3 font-bold text-[#020817] shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {step === totalSteps
                ? "Create My Travel DNA"
                : "Continue"}

              {step === totalSteps ? (
                <Sparkles size={18} />
              ) : (
                <ArrowRight size={18} />
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ==========================================
   STEP HEADER
========================================== */

function StepHeader({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;

  title: string;

  description: string;
}) {
  return (
    <div className="mb-7">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
        <Icon size={23} />
      </div>

      <h2 className="text-2xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-2 max-w-2xl leading-7 text-slate-400">
        {description}
      </p>
    </div>
  );
}
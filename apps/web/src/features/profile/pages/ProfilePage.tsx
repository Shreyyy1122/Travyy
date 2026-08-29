import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Check,
  Edit3,
  Globe2,
  Hotel,
  Plane,
  Save,
  User,
  Users,
} from "lucide-react";

import useAuth from "@/features/auth/hooks/useAuth";
import useTravelProfile from "../hooks/useTravelProfile";

export default function ProfilePage() {
  const navigate = useNavigate();

  const { user } = useAuth();

  const {
    getProfile,
    saveProfile,
  } = useTravelProfile();

  const [editing, setEditing] = useState(false);

  const [travelStyle, setTravelStyle] = useState("");
  const [travelComfort, setTravelComfort] = useState("");
  const [interests, setInterests] = useState<string[]>([]);

  useEffect(() => {
    if (!user?.id) return;

    const profile = getProfile(user.id);

    if (profile) {
      setTravelStyle(profile.travelStyle || "");
      setTravelComfort(profile.travelComfort || "");
      setInterests(profile.interests || []);
    }
  }, [user]);

  function toggleInterest(interest: string) {
    setInterests((current) => {
      if (current.includes(interest)) {
        return current.filter(
          (item) => item !== interest
        );
      }

      return [...current, interest];
    });
  }

  function handleSave() {
    if (!user?.id) return;

    saveProfile({
      userId: user.id,
      travelStyle,
      travelComfort,
      interests,
    });

    setEditing(false);
  }

  const travelStyles = [
    {
      value: "solo",
      label: "Solo",
      icon: User,
      description: "Independent exploration",
    },
    {
      value: "friends",
      label: "Friends",
      icon: Users,
      description: "Fun group experiences",
    },
    {
      value: "family",
      label: "Family",
      icon: Users,
      description: "Comfortable family trips",
    },
    {
      value: "religious",
      label: "Religious",
      icon: Globe2,
      description: "Spiritual journeys",
    },
  ];

  const comfortLevels = [
    {
      value: "budget",
      title: "Budget Explorer",
      description:
        "Hostels, budget hotels and affordable experiences",
    },
    {
      value: "balanced",
      title: "Comfort Traveller",
      description:
        "Balanced comfort, quality and price",
    },
    {
      value: "luxury",
      title: "Luxury Traveller",
      description:
        "Premium hotels and premium experiences",
    },
  ];

  const interestOptions = [
    "Beaches",
    "Mountains",
    "Food",
    "Adventure",
    "History",
    "Culture",
    "Nightlife",
    "Nature",
    "Shopping",
    "Photography",
    "Spiritual",
    "Wildlife",
  ];

  return (
    <div className="min-h-screen bg-[#020817] text-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        {/* BACK */}

        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />

          Back
        </button>

        {/* PROFILE HEADER */}

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-2xl">
          <div className="h-32 bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/20" />

          <div className="px-8 pb-8">
            <div className="-mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex items-end gap-5">
                {/* AVATAR */}

                <div className="flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-[#020817] bg-gradient-to-br from-cyan-400 to-blue-600 text-4xl font-bold text-white shadow-xl">
                  {user?.name?.charAt(0)?.toUpperCase() ||
                    "T"}
                </div>

                <div className="pb-2">
                  <h1 className="text-3xl font-bold">
                    {user?.name || "Traveller"}
                  </h1>

                  <p className="mt-1 text-slate-400">
                    {user?.email}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-sm text-cyan-400">
                    <Plane size={15} />

                    Travyy Explorer
                  </div>
                </div>
              </div>

              {/* EDIT BUTTON */}

              <button
                onClick={() =>
                  editing
                    ? handleSave()
                    : setEditing(true)
                }
                className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-[#020817] transition hover:bg-cyan-300"
              >
                {editing ? (
                  <>
                    <Save size={18} />
                    Save Preferences
                  </>
                ) : (
                  <>
                    <Edit3 size={18} />
                    Edit Profile
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* TRAVEL DNA */}

        <div className="mt-8">
          <div className="mb-6">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
              YOUR TRAVEL DNA
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Travel preferences
            </h2>

            <p className="mt-2 text-slate-400">
              Travyy uses these preferences to personalize
              your recommendations and itineraries.
            </p>
          </div>

          {/* TRAVEL STYLE */}

          <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
                <Users size={20} />
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  Who do you usually travel with?
                </h3>

                <p className="text-sm text-slate-400">
                  Choose your preferred travel style
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {travelStyles.map((style) => {
                const Icon = style.icon;

                const active =
                  travelStyle === style.value;

                return (
                  <button
                    key={style.value}
                    disabled={!editing}
                    onClick={() =>
                      setTravelStyle(style.value)
                    }
                    className={`relative rounded-2xl border p-5 text-left transition ${
                      active
                        ? "border-cyan-400 bg-cyan-400/10"
                        : "border-white/10 bg-white/[0.02]"
                    } ${
                      editing
                        ? "cursor-pointer hover:border-cyan-400/60"
                        : "cursor-default"
                    }`}
                  >
                    {active && (
                      <div className="absolute right-3 top-3 rounded-full bg-cyan-400 p-1 text-[#020817]">
                        <Check size={13} />
                      </div>
                    )}

                    <Icon
                      size={24}
                      className="mb-4 text-cyan-400"
                    />

                    <h4 className="font-bold">
                      {style.label}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      {style.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* COMFORT */}

          <section className="mt-6 rounded-3xl border border-white/10 bg-slate-900/50 p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                <Hotel size={20} />
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  Your travel comfort
                </h3>

                <p className="text-sm text-slate-400">
                  Choose how you prefer to travel
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {comfortLevels.map((level) => {
                const active =
                  travelComfort === level.value;

                return (
                  <button
                    key={level.value}
                    disabled={!editing}
                    onClick={() =>
                      setTravelComfort(level.value)
                    }
                    className={`rounded-2xl border p-6 text-left transition ${
                      active
                        ? "border-cyan-400 bg-cyan-400/10"
                        : "border-white/10 bg-white/[0.02]"
                    } ${
                      editing
                        ? "cursor-pointer hover:border-cyan-400/60"
                        : "cursor-default"
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div
                        className={`h-3 w-3 rounded-full ${
                          active
                            ? "bg-cyan-400"
                            : "bg-slate-600"
                        }`}
                      />

                      {active && (
                        <Check
                          size={18}
                          className="text-cyan-400"
                        />
                      )}
                    </div>

                    <h4 className="font-bold">
                      {level.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {level.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* INTERESTS */}

          <section className="mt-6 rounded-3xl border border-white/10 bg-slate-900/50 p-7">
            <div className="mb-6">
              <h3 className="text-xl font-bold">
                Things you love
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Travyy will prioritize these experiences
                while planning your trips.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {interestOptions.map(
                (interest) => {
                  const active =
                    interests.includes(
                      interest
                    );

                  return (
                    <button
                      key={interest}
                      disabled={!editing}
                      onClick={() =>
                        toggleInterest(
                          interest
                        )
                      }
                      className={`rounded-full border px-5 py-2.5 text-sm transition ${
                        active
                          ? "border-cyan-400 bg-cyan-400 text-[#020817]"
                          : "border-white/10 bg-white/[0.03] text-slate-300"
                      } ${
                        editing
                          ? "cursor-pointer hover:border-cyan-400"
                          : "cursor-default"
                      }`}
                    >
                      {interest}
                    </button>
                  );
                }
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
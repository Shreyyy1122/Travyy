import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock3,
  CloudSun,
  Compass,
  Hotel,
  IndianRupee,
  MapPin,
  Navigation,
  Sparkles,
  Star,
  Utensils,
  Wallet,
} from "lucide-react";

type Activity = {
  time: string;
  icon: "location" | "food";
  title: string;
  description: string;
};

type DayPlan = {
  day: number;
  title: string;
  subtitle: string;
  activities: Activity[];
};

type DestinationData = {
  name: string;
  tagline: string;
  description: string;
  duration: string;
  budget: string;
  weather: string;
  image: string;
  hotel: string;
  hotelLocation: string;
  totalCost: string;
  highlights: string[];
  days: DayPlan[];
};

const destinationData: Record<string, DestinationData> = {
  goa: {
    name: "Goa",
    tagline: "Beaches, culture and unforgettable sunsets",
    description:
      "Explore beautiful beaches, Portuguese heritage, vibrant restaurants and peaceful coastal experiences.",
    duration: "5 Days",
    budget: "₹25,000",
    weather: "25°C",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=85",
    hotel: "Fairfield by Marriott Goa",
    hotelLocation: "Anjuna",
    totalCost: "₹20,125",
    highlights: [
      "Dudhsagar Falls",
      "Calangute Beach",
      "Fort Aguada",
      "Chapora Fort",
      "Basilica of Bom Jesus",
    ],
    days: [
      {
        day: 1,
        title: "Explore",
        subtitle: "Start your Goa journey",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Dudhsagar Falls",
            description: "Explore the famous waterfall and lush surroundings.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Fisherman's Wharf",
            description: "Enjoy a relaxing Goan lunch experience.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Basilica of Bom Jesus",
            description: "Experience Goa's history and Portuguese architecture.",
          },
        ],
      },
      {
        day: 2,
        title: "Sightseeing",
        subtitle: "Discover North Goa",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Calangute Beach",
            description: "Relax by one of Goa's most popular beaches.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Pousada by the Beach",
            description: "Enjoy lunch with a beautiful beachside atmosphere.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Candolim Beach",
            description: "Spend the evening enjoying the coastal sunset.",
          },
        ],
      },
      {
        day: 3,
        title: "Culture",
        subtitle: "Experience local Goa",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Baga Beach",
            description: "Enjoy the energetic beach atmosphere.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Thalassa",
            description: "Experience one of Goa's popular restaurants.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Anjuna Beach",
            description: "Relax and enjoy Goa's famous sunset.",
          },
        ],
      },
    ],
  },

  mumbai: {
    name: "Mumbai",
    tagline: "The city of dreams, history and coastline",
    description:
      "Experience Mumbai through iconic landmarks, coastal drives, street food, culture and vibrant city life.",
    duration: "3 Days",
    budget: "₹20,000",
    weather: "28°C",
    image:
      "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&q=85",
    hotel: "The Lalit Mumbai",
    hotelLocation: "Andheri",
    totalCost: "₹15,500",
    highlights: [
      "Marine Drive",
      "Gateway of India",
      "Bandra",
      "Colaba Causeway",
      "Elephanta Caves",
    ],
    days: [
      {
        day: 1,
        title: "Explore",
        subtitle: "Experience South Mumbai",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Gateway of India",
            description:
              "Start your Mumbai journey at one of India's most iconic landmarks.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Colaba",
            description:
              "Explore local cafés, restaurants and shopping streets.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Marine Drive",
            description:
              "Enjoy the famous Mumbai coastline and sunset.",
          },
        ],
      },
      {
        day: 2,
        title: "Culture",
        subtitle: "Discover Mumbai's character",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Chhatrapati Shivaji Maharaj Terminus",
            description:
              "Explore the architecture and heritage of this historic landmark.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Mohammed Ali Road",
            description:
              "Experience Mumbai's diverse local food culture.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Bandra Bandstand",
            description:
              "Enjoy the evening by the Arabian Sea.",
          },
        ],
      },
      {
        day: 3,
        title: "Discover",
        subtitle: "Finish your Mumbai adventure",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Elephanta Caves",
            description:
              "Take a ferry and explore the historic cave complex.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Bandra Cafés",
            description:
              "Enjoy a relaxed lunch in Mumbai's popular neighbourhood.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Juhu Beach",
            description:
              "End your trip with a relaxing Mumbai sunset.",
          },
        ],
      },
    ],
  },

  kerala: {
    name: "Kerala",
    tagline: "Backwaters, mountains and natural beauty",
    description:
      "Discover peaceful backwaters, hill stations, beaches, local cuisine and Kerala's beautiful landscapes.",
    duration: "5 Days",
    budget: "₹30,000",
    weather: "24°C",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=85",
    hotel: "Taj Green Cove Resort",
    hotelLocation: "Kovalam",
    totalCost: "₹24,000",
    highlights: [
      "Munnar",
      "Alleppey Backwaters",
      "Kovalam Beach",
      "Tea Gardens",
      "Fort Kochi",
    ],
    days: [
      {
        day: 1,
        title: "Munnar",
        subtitle: "Explore the hills",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Tea Gardens",
            description: "Enjoy Kerala's scenic tea plantations.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Local Kerala Cuisine",
            description: "Try authentic Kerala food.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Munnar Viewpoint",
            description: "Enjoy mountain views and sunset.",
          },
        ],
      },
      {
        day: 2,
        title: "Backwaters",
        subtitle: "Relax and explore",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Alleppey Backwaters",
            description: "Experience Kerala's famous backwaters.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Houseboat Lunch",
            description: "Enjoy local cuisine on the water.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Sunset Cruise",
            description: "Relax during a peaceful evening cruise.",
          },
        ],
      },
    ],
  },

  rajasthan: {
    name: "Rajasthan",
    tagline: "Royal palaces, forts and desert adventures",
    description:
      "Explore colourful cities, historic forts, royal architecture, local markets and desert landscapes.",
    duration: "6 Days",
    budget: "₹35,000",
    weather: "30°C",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=85",
    hotel: "The Oberoi Rajvilas",
    hotelLocation: "Jaipur",
    totalCost: "₹29,000",
    highlights: [
      "Amber Fort",
      "Hawa Mahal",
      "City Palace",
      "Jaisalmer Fort",
      "Desert Safari",
    ],
    days: [
      {
        day: 1,
        title: "Royal Jaipur",
        subtitle: "Explore the Pink City",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Amber Fort",
            description: "Explore Jaipur's famous hilltop fort.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Traditional Rajasthani Lunch",
            description: "Experience authentic local cuisine.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Hawa Mahal",
            description: "Explore Jaipur's famous historic architecture.",
          },
        ],
      },
    ],
  },

  ladakh: {
    name: "Ladakh",
    tagline: "Mountains, lakes and high-altitude adventures",
    description:
      "Experience dramatic Himalayan landscapes, monasteries, lakes and unforgettable road journeys.",
    duration: "7 Days",
    budget: "₹45,000",
    weather: "12°C",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=85",
    hotel: "The Grand Dragon Ladakh",
    hotelLocation: "Leh",
    totalCost: "₹38,000",
    highlights: [
      "Pangong Lake",
      "Nubra Valley",
      "Khardung La",
      "Shanti Stupa",
      "Leh Palace",
    ],
    days: [
      {
        day: 1,
        title: "Leh",
        subtitle: "Acclimatize and explore",
        activities: [
          {
            time: "Morning",
            icon: "location",
            title: "Shanti Stupa",
            description: "Enjoy panoramic views of Leh.",
          },
          {
            time: "Afternoon",
            icon: "food",
            title: "Leh Market",
            description: "Explore local food and shopping.",
          },
          {
            time: "Evening",
            icon: "location",
            title: "Leh Palace",
            description: "Discover Ladakh's royal history.",
          },
        ],
      },
    ],
  },
};

function ActivityIcon({
  type,
}: {
  type: Activity["icon"];
}) {
  if (type === "food") {
    return <Utensils size={19} />;
  }

  return <MapPin size={19} />;
}

export default function TripDetailsPage() {
  const navigate = useNavigate();

  const { destination } = useParams<{
    destination: string;
  }>();

  const slug = destination?.toLowerCase() || "goa";

  const trip =
    destinationData[slug] ||
    destinationData.goa;

  const formattedName =
    trip.name.charAt(0).toUpperCase() +
    trip.name.slice(1);

  return (
    <main className="min-h-screen bg-[#020817] text-white">
      {/* Background */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[140px]" />

        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[140px]" />
      </div>

      {/* Navigation */}

      <nav className="relative z-20 border-b border-white/10 bg-[#020817]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft size={18} />

            Back
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
              <Compass size={20} />
            </div>

            <div className="text-left">
              <div className="text-xl font-bold">
                Travyy
              </div>

              <div className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
                AI Travel Companion
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate("/chat")}
            className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Plan Another Trip
          </button>
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10">
        {/* Hero */}

        <section className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/60">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            {/* Content */}

            <div className="p-8 md:p-12">
              <div className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles size={17} />

                Travyy AI Recommendation
              </div>

              <h1 className="max-w-2xl text-5xl font-black tracking-tight md:text-7xl">
                {formattedName}
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                {trip.tagline}
              </p>

              <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                {trip.description}
              </p>

              {/* Stats */}

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                <InfoCard
                  icon={<CalendarDays size={19} />}
                  label="Duration"
                  value={trip.duration}
                />

                <InfoCard
                  icon={<Wallet size={19} />}
                  label="Budget"
                  value={trip.budget}
                />

                <InfoCard
                  icon={<CloudSun size={19} />}
                  label="Weather"
                  value={trip.weather}
                />
              </div>
            </div>

            {/* Image */}

            <div className="relative min-h-[350px]">
              <img
                src={trip.image}
                alt={trip.name}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/20 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/10 bg-slate-950/70 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-400">
                      AI Planned Trip
                    </div>

                    <div className="mt-1 text-2xl font-bold">
                      {trip.duration}
                    </div>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                    <Navigation size={22} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Grid */}

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* Itinerary */}

          <section>
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <CalendarDays size={21} />
                </div>

                <div>
                  <h2 className="text-2xl font-bold">
                    Your Itinerary
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Your personalized day-by-day travel plan
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {trip.days.map((day) => (
                <article
                  key={day.day}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60"
                >
                  {/* Day Header */}

                  <div className="flex flex-col gap-5 border-b border-white/10 p-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400 text-lg font-black text-slate-950">
                        {String(day.day).padStart(2, "0")}
                      </div>

                      <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                          Day {day.day}
                        </div>

                        <h3 className="mt-1 text-2xl font-bold">
                          {day.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {day.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-sm text-cyan-300">
                      AI Optimized
                    </div>
                  </div>

                  {/* Activities */}

                  <div className="p-6">
                    <div className="space-y-4">
                      {day.activities.map(
                        (activity, index) => (
                          <div
                            key={`${activity.title}-${index}`}
                            className="group flex gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.03]"
                          >
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                activity.icon === "food"
                                  ? "bg-orange-400/10 text-orange-300"
                                  : "bg-cyan-400/10 text-cyan-300"
                              }`}
                            >
                              <ActivityIcon
                                type={activity.icon}
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                                {activity.time}
                              </div>

                              <h4 className="mt-1 text-lg font-bold text-white">
                                {activity.title}
                              </h4>

                              <p className="mt-2 text-sm leading-6 text-slate-400">
                                {activity.description}
                              </p>
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    {/* Transport */}

                    <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/5 bg-slate-950/40 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                        <Navigation size={19} />
                      </div>

                      <div>
                        <div className="text-xs uppercase tracking-[0.15em] text-slate-500">
                          Transport
                        </div>

                        <div className="mt-1 text-sm font-semibold">
                          Optimized local transport route
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Sidebar */}

          <aside className="space-y-6">
            {/* Budget */}

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                  <IndianRupee size={20} />
                </div>

                <div>
                  <div className="text-sm text-slate-400">
                    Estimated Cost
                  </div>

                  <div className="text-2xl font-black">
                    {trip.totalCost}
                  </div>
                </div>
              </div>

              <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[75%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-emerald-300">
                <Check size={16} />

                Within your planned budget
              </div>
            </div>

            {/* Hotel */}

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-400/10 text-purple-300">
                  <Hotel size={20} />
                </div>

                <h3 className="font-bold">
                  Recommended Stay
                </h3>
              </div>

              <div className="mt-5 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <div className="font-semibold">
                  {trip.hotel}
                </div>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={15} />

                  {trip.hotelLocation}
                </div>

                <div className="mt-4 flex items-center gap-1 text-yellow-300">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      fill="currentColor"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Highlights */}

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <Sparkles size={20} />
                </div>

                <h3 className="font-bold">
                  Trip Highlights
                </h3>
              </div>

              <div className="mt-5 space-y-3">
                {trip.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <div className="h-2 w-2 rounded-full bg-cyan-400" />

                    {highlight}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}

            <button
              onClick={() =>
                navigate("/chat")
              }
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-cyan-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              <Sparkles size={19} />

              Create My AI Trip
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center gap-2 text-cyan-300">
        {icon}

        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          {label}
        </span>
      </div>

      <div className="mt-3 font-bold text-white">
        {value}
      </div>
    </div>
  );
}
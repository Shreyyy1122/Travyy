import { MapPin, Star } from "lucide-react";

interface Props {
  image: string;
  city: string;
  state: string;
  rating: number;
}

export default function DestinationCard({
  image,
  city,
  state,
  rating,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition duration-500 hover:-translate-y-2 hover:border-cyan-400">

      <div className="overflow-hidden">

        <img
          src={image}
          alt={city}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
        />

      </div>

      <div className="space-y-4 p-6">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-2xl font-bold text-white">
              {city}
            </h3>

            <div className="mt-2 flex items-center gap-2 text-slate-400">

              <MapPin size={16} />

              {state}

            </div>

          </div>

          <div className="flex items-center gap-1 rounded-full bg-cyan-500 px-3 py-2 text-white">

            <Star
              size={15}
              fill="white"
            />

            {rating}

          </div>

        </div>

        <button className="w-full rounded-xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-400">
          Explore Destination
        </button>

      </div>

    </div>
  );
}
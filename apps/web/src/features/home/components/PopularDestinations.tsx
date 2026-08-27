import DestinationCard from "./DestinationCard";

const destinations = [
  {
    city: "Goa",
    state: "Goa",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200",
  },
  {
    city: "Jaipur",
    state: "Rajasthan",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200",
  },
  {
    city: "Kerala",
    state: "Kerala",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200",
  },
];

export default function PopularDestinations() {
  return (
    <section className="py-24">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-5xl font-bold text-white">
          Popular Destinations
        </h2>

        <p className="mt-4 text-center text-slate-400">
          Explore India's most loved destinations curated by Travyy AI.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {destinations.map((place) => (
            <DestinationCard
              key={place.city}
              {...place}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
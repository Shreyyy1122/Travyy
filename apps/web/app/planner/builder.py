from app.planner.models import (
    Attraction,
    DayPlan,
    Hotel,
    Restaurant,
    TripPlan,
)


def build_trip(destination, days, budget, hotels, restaurants, attractions):

    hotel = None

    if hotels:
        h = hotels[0]
        hotel = Hotel(
            name=h["name"],
            location=h.get("location", ""),
            price=int(h.get("price", 0)),
            rating=float(h.get("rating", 0)),
            description=h.get("description", ""),
        )

    restaurant_models = [
        Restaurant(
            name=r["name"],
            location=r.get("location", ""),
            rating=float(r.get("rating", 0)),
            description=r.get("description", ""),
        )
        for r in restaurants
    ]

    attraction_models = [
        Attraction(
            name=a["name"],
            location=a.get("location", ""),
            rating=float(a.get("rating", 0)),
            description=a.get("description", ""),
        )
        for a in attractions
    ]

    itinerary = []

    daily_budget = budget // max(days, 1)

    for day in range(days):

        attraction = (
            attraction_models[day % len(attraction_models)]
            if attraction_models
            else None
        )

        restaurant = (
            restaurant_models[day % len(restaurant_models)]
            if restaurant_models
            else None
        )

        itinerary.append(
            DayPlan(
                day=day + 1,
                morning=(
                    f"Visit {attraction.name}"
                    if attraction
                    else "Free time"
                ),
                afternoon=(
                    f"Lunch at {restaurant.name}"
                    if restaurant
                    else "Lunch"
                ),
                evening=(
                    f"Relax at {hotel.name}"
                    if hotel
                    else "Relax"
                ),
                estimated_cost=daily_budget,
            )
        )

    return TripPlan(
        destination=destination,
        days=days,
        budget=budget,
        hotel=hotel,
        restaurants=restaurant_models,
        attractions=attraction_models,
        itinerary=itinerary,
    )
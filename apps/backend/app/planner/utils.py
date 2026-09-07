from collections import defaultdict


def allocate_budget(total_budget: int, duration: int):
    """
    Split total trip budget into hotel, food, transport and activities.
    """

    hotel_total = int(total_budget * 0.45)
    food_total = int(total_budget * 0.20)
    transport_total = int(total_budget * 0.15)
    activity_total = total_budget - (
        hotel_total
        + food_total
        + transport_total
    )

    return {
        "hotel_total": hotel_total,
        "food_total": food_total,
        "transport_total": transport_total,
        "activity_total": activity_total,
        "hotel_per_day": hotel_total // max(duration, 1),
        "food_per_day": food_total // max(duration, 1),
        "transport_per_day": transport_total // max(duration, 1),
    }


def score_attraction(attraction, interests=None):
    """
    Score attractions according to user interests.
    """

    score = attraction.get("rating", 0) * 10

    text = (
        attraction.get("name", "")
        + " "
        + attraction.get("description", "")
        + " "
        + attraction.get("location", "")
    ).lower()

    if interests:

        for interest in interests:

            if interest.lower() in text:
                score += 40

    return score


def choose_hotel(
    hotels,
    hotel_budget,
    duration,
    hotel_type=None,
):
    """
    Pick the highest rated hotel within budget.
    """

    if not hotels:
        return {
            "name": "No Hotel Available",
            "price": 0,
            "rating": 0,
            "location": "",
        }

    max_price = hotel_budget // max(duration, 1)

    candidates = []

    for hotel in hotels:

        price = hotel.get("price", 999999)

        if price <= max_price:

            if hotel_type:

                text = (
                    hotel.get("description", "")
                    + " "
                    + hotel.get("name", "")
                ).lower()

                if str(hotel_type).lower() not in text:
                    continue

            candidates.append(hotel)

    if not candidates:
        candidates = hotels

    candidates.sort(
        key=lambda x: (
            x.get("rating", 0),
            -x.get("price", 0),
        ),
        reverse=True,
    )

    return candidates[0]


def traveller_themes(traveller):
    """
    Daily themes according to traveller type.
    """

    traveller = str(traveller or "").lower()

    if traveller == "family":
        return [
            "Family Fun",
            "Nature",
            "Adventure",
            "Relaxation",
            "Culture",
        ]

    if traveller == "couple":
        return [
            "Romantic",
            "Beach",
            "Sunset",
            "Luxury",
            "Memories",
        ]

    if traveller == "solo":
        return [
            "Explore",
            "Adventure",
            "Photography",
            "Local Culture",
            "Hidden Gems",
        ]

    return [
        "Explore",
        "Sightseeing",
        "Culture",
        "Nature",
        "Relax",
    ]
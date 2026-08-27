def build_context(
    destination,
    days,
    budget,
    weather,
    hotels,
    restaurants,
    attractions,
):
    context = {
        "destination": destination,
        "days": days,
        "budget": budget,
        "weather": weather,
        "hotels": hotels,
        "restaurants": restaurants,
        "attractions": attractions,
    }

    return context
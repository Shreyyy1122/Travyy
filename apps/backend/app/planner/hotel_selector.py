def choose_hotel(
    hotels,
    hotel_budget,
    duration,
    hotel_type=None,
):
    """
    Select the best available hotel while respecting
    the user's total accommodation budget as closely as possible.

    hotel_budget = total accommodation budget for the trip.
    """

    if not hotels:
        return {
            "name": "Not Available",
            "price": 0,
            "rating": 0,
            "location": "",
            "description": "",
        }

    duration = max(duration, 1)

    max_price_per_night = hotel_budget / duration

    candidates = []

    for hotel in hotels:

        price = float(hotel.get("price", 0) or 0)

        if price <= 0:
            continue

        # Optional hotel-type preference
        if hotel_type:
            text = " ".join(
                [
                    str(hotel.get("name", "")),
                    str(hotel.get("description", "")),
                    str(hotel.get("location", "")),
                ]
            ).lower()

            if hotel_type.lower() not in text:
                continue

        candidates.append(hotel)

    # If hotel type filtering removed everything,
    # use all hotels.
    if not candidates:

        candidates = [
            hotel
            for hotel in hotels
            if float(hotel.get("price", 0) or 0) > 0
        ]

    if not candidates:
        return {
            "name": "Not Available",
            "price": 0,
            "rating": 0,
            "location": "",
            "description": "",
        }

    # --------------------------------------------------
    # Prefer hotels within the actual nightly budget
    # --------------------------------------------------

    within_budget = [
        hotel
        for hotel in candidates
        if float(hotel.get("price", 0) or 0)
        <= max_price_per_night
    ]

    if within_budget:

        within_budget.sort(
            key=lambda hotel: (
                float(hotel.get("rating", 0) or 0),
                -float(hotel.get("price", 0) or 0),
            ),
            reverse=True,
        )

        return within_budget[0]

    # --------------------------------------------------
    # No hotel fits the budget.
    #
    # Instead of silently selecting a ₹14k hotel,
    # select the CHEAPEST available option.
    # --------------------------------------------------

    candidates.sort(
        key=lambda hotel: (
            float(hotel.get("price", 0) or 0),
            -float(hotel.get("rating", 0) or 0),
        )
    )

    return candidates[0]
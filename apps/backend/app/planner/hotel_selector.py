def choose_hotel(
    hotels,
    hotel_budget,
    duration,
    hotel_type=None,
):
    """
    Select the best hotel while considering the user's
    total accommodation budget.

    hotel_budget = allocated accommodation budget
    for the complete trip.

    If no hotel fits the allocated budget, select the
    cheapest suitable real hotel instead of inventing
    a fake accommodation.
    """

    if not hotels:
        return {
            "name": "Budget stay",
            "price": 0,
            "rating": 0,
            "location": "",
            "description": "No accommodation data available.",
            "type": "budget",
        }

    try:
        duration = max(int(duration or 1), 1)
    except (TypeError, ValueError):
        duration = 1

    try:
        hotel_budget = max(
            float(hotel_budget or 0),
            0,
        )
    except (TypeError, ValueError):
        hotel_budget = 0

    max_price_per_night = (
        hotel_budget / duration
        if duration > 0
        else hotel_budget
    )

    candidates = []

    for hotel in hotels:

        try:
            price = float(
                hotel.get("price", 0) or 0
            )
        except (TypeError, ValueError):
            continue

        if price <= 0:
            continue

        # --------------------------------------------------------
        # HOTEL TYPE FILTER
        # --------------------------------------------------------

        if hotel_type:

            text = " ".join([
                str(hotel.get("name", "")),
                str(hotel.get("description", "")),
                str(hotel.get("location", "")),
                str(hotel.get("type", "")),
                " ".join(
                    str(x)
                    for x in hotel.get(
                        "tags",
                        [],
                    )
                ),
            ]).lower()

            requested_type = (
                str(hotel_type)
                .strip()
                .lower()
            )

            if requested_type not in text:
                continue

        candidates.append(hotel)

    # ------------------------------------------------------------
    # FALLBACK IF HOTEL TYPE FILTER REMOVED EVERYTHING
    # ------------------------------------------------------------

    if not candidates:

        for hotel in hotels:

            try:
                price = float(
                    hotel.get("price", 0) or 0
                )
            except (TypeError, ValueError):
                continue

            if price > 0:
                candidates.append(hotel)

    if not candidates:

        return {
            "name": "Budget stay",
            "price": 0,
            "rating": 0,
            "location": "",
            "description": "No valid accommodation found.",
            "type": "budget",
        }

    # ------------------------------------------------------------
    # HOTELS THAT FIT THE ALLOCATED BUDGET
    # ------------------------------------------------------------

    within_budget = []

    for hotel in candidates:

        try:
            price = float(
                hotel.get("price", 0) or 0
            )
        except (TypeError, ValueError):
            continue

        if price <= max_price_per_night:
            within_budget.append(hotel)

    if within_budget:

        within_budget.sort(
            key=lambda hotel: (
                float(
                    hotel.get(
                        "rating",
                        0,
                    )
                    or 0
                ),
                -float(
                    hotel.get(
                        "price",
                        0,
                    )
                    or 0
                ),
            ),
            reverse=True,
        )

        selected = within_budget[0]

    else:

        # --------------------------------------------------------
        # NO HOTEL FITS ALLOCATED BUDGET
        #
        # Instead of creating a fake "Budget stay",
        # select the cheapest REAL hotel.
        # --------------------------------------------------------

        candidates.sort(
            key=lambda hotel: (
                float(
                    hotel.get(
                        "price",
                        0,
                    )
                    or 0
                ),
                -float(
                    hotel.get(
                        "rating",
                        0,
                    )
                    or 0
                ),
            )
        )

        selected = candidates[0]

    # ------------------------------------------------------------
    # ADD CALCULATED TRIP COST INFORMATION
    # ------------------------------------------------------------

    try:
        nightly_price = float(
            selected.get(
                "price",
                0,
            )
            or 0
        )
    except (TypeError, ValueError):
        nightly_price = 0

    selected = dict(selected)

    selected["price_per_night"] = int(
        nightly_price
    )

    selected["total_stay_cost"] = int(
        nightly_price * duration
    )

    selected["allocated_hotel_budget"] = int(
        hotel_budget
    )

    selected["hotel_budget_exceeded"] = (
        nightly_price * duration
        > hotel_budget
    )

    return selected
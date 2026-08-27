from app.rag.vector_store import collection


# ============================================================
# SAFE TYPE HELPERS
# ============================================================

def safe_string(value) -> str:
    """
    Safely convert a value into a lowercase string.

    Handles:
    - None
    - int
    - float
    - str
    """

    if value is None:
        return ""

    return str(value).lower().strip()


def safe_number(value, default=0):
    """
    Safely convert a value into a number.
    """

    try:
        return float(value)
    except (TypeError, ValueError):
        return default


# ============================================================
# SCORE ITEM
# ============================================================

def score_item(
    item,
    interests=None,
    travellers=None,
):
    """
    Score hotels, restaurants and attractions.

    The current `travellers` value is treated as the number
    of travellers, because the intent extractor currently
    returns values such as:

        1
        2
        4

    It may also safely support traveller profile strings such
    as:

        family
        couple
        solo
    """

    # --------------------------------------------------------
    # Base rating score
    # --------------------------------------------------------

    rating = safe_number(
        item.get("rating", 0),
        default=0,
    )

    score = rating * 10

    # --------------------------------------------------------
    # Build searchable description safely
    # --------------------------------------------------------

    description_parts = [
        safe_string(item.get("description")),
        safe_string(item.get("category")),
        safe_string(item.get("name")),
        safe_string(item.get("location")),
        safe_string(item.get("cuisine")),
    ]

    description = " ".join(
        description_parts
    ).lower()

    # ========================================================
    # INTEREST MATCHING
    # ========================================================

    if interests:

        # If a single string is provided,
        # convert it into a list.
        if isinstance(interests, str):

            interests = [interests]

        if isinstance(interests, list):

            for interest in interests:

                interest_text = safe_string(
                    interest
                )

                if (
                    interest_text
                    and interest_text in description
                ):
                    score += 30

    # ========================================================
    # TRAVELLER PROFILE MATCHING
    # ========================================================
    #
    # IMPORTANT:
    #
    # Your current extractor returns travellers as a NUMBER.
    #
    # Example:
    #
    # travellers = 2
    #
    # Therefore we should NOT call:
    #
    # travellers.lower()
    #
    # We only apply family/couple/solo scoring when
    # travellers is actually a descriptive string.
    # ========================================================

    if isinstance(travellers, str):

        traveller = safe_string(
            travellers
        )

        # ----------------------------------------------------
        # FAMILY
        # ----------------------------------------------------

        if traveller == "family":

            for word in [
                "family",
                "kids",
                "park",
                "beach",
                "safe",
                "resort",
            ]:

                if word in description:
                    score += 10

        # ----------------------------------------------------
        # COUPLE
        # ----------------------------------------------------

        elif traveller == "couple":

            for word in [
                "romantic",
                "sunset",
                "luxury",
                "view",
                "cafe",
            ]:

                if word in description:
                    score += 10

        # ----------------------------------------------------
        # SOLO
        # ----------------------------------------------------

        elif traveller == "solo":

            for word in [
                "hostel",
                "adventure",
                "trek",
                "backpacker",
                "cafe",
            ]:

                if word in description:
                    score += 10

    # ========================================================
    # NUMERIC TRAVELLER COUNT
    # ========================================================
    #
    # We don't need to score destinations differently yet
    # based only on the number of travellers.
    #
    # But this safely validates the value so it can later be
    # used for group-size-aware hotel and budget planning.
    # ========================================================

    elif isinstance(
        travellers,
        (int, float),
    ):

        traveller_count = int(
            safe_number(
                travellers,
                default=1,
            )
        )

        # Keep score unchanged for now.
        #
        # Future logic can use traveller_count for:
        #
        # - hotel room requirements
        # - transport cost
        # - group discounts
        # - restaurant budget
        # - attraction ticket costs
        #
        # Example:
        #
        # if traveller_count >= 4:
        #     ...
        #
        _ = traveller_count

    return score


# ============================================================
# SEARCH DESTINATION
# ============================================================

def search_destination(
    destination: str,
    interests=None,
    travellers=None,
    budget=None,
):

    # ========================================================
    # NORMALIZE DESTINATION
    # ========================================================

    destination = safe_string(
        destination
    )

    if not destination:

        return {
            "hotels": [],
            "restaurants": [],
            "attractions": [],
        }

    # ========================================================
    # NORMALIZE BUDGET
    # ========================================================

    budget_value = safe_number(
        budget,
        default=0,
    )

    # ========================================================
    # QUERY CHROMADB
    # ========================================================

    results = collection.query(
        query_texts=[
            f"""
            {destination}
            attractions
            hotels
            restaurants
            tourism
            travel places
            sightseeing
            accommodation
            food
            """
        ],
        n_results=200,
    )

    # ========================================================
    # OUTPUT LISTS
    # ========================================================

    hotels = []
    restaurants = []
    attractions = []

    # ========================================================
    # DUPLICATE TRACKING
    # ========================================================

    seen = set()

    # ========================================================
    # DEBUG
    # ========================================================

    print("\n" + "=" * 80)
    print("RAW CHROMADB RESULTS")
    print("=" * 80)

    # Defensive result extraction

    metadata_groups = results.get(
        "metadatas",
        [],
    )

    if not metadata_groups:

        print(
            "No metadata returned from ChromaDB."
        )

        return {
            "hotels": [],
            "restaurants": [],
            "attractions": [],
        }

    metadata_list = metadata_groups[0] or []

    print(
        f"Returned Documents : {len(metadata_list)}"
    )

    # ========================================================
    # PROCESS RESULTS
    # ========================================================

    for metadata in metadata_list:

        # ----------------------------------------------------
        # Skip invalid metadata
        # ----------------------------------------------------

        if not metadata:

            continue

        print(metadata)

        # ----------------------------------------------------
        # Convert metadata safely
        # ----------------------------------------------------

        item = dict(metadata)

        # ====================================================
        # NORMALIZE CITY
        # ====================================================

        city = safe_string(
            item.get("city")
        )

        # Only use places belonging to the requested
        # destination.
        if city != destination:
            continue

        # ====================================================
        # NORMALIZE ITEM TYPE
        # ====================================================

        item_type = safe_string(
            item.get("type")
        )

        # ====================================================
        # NORMALIZE NAME
        # ====================================================

        item_name = safe_string(
            item.get("name")
        )

        if not item_type or not item_name:
            continue

        # ====================================================
        # DUPLICATE KEY
        # ====================================================

        key = (
            item_type,
            item_name,
        )

        if key in seen:
            continue

        seen.add(key)

        # ====================================================
        # NORMALIZE NUMERIC FIELDS
        # ====================================================

        item["rating"] = safe_number(
            item.get("rating"),
            default=0,
        )

        # Keep price numeric.

        if item.get("price") is not None:

            item["price"] = int(
                safe_number(
                    item.get("price"),
                    default=0,
                )
            )

        # ====================================================
        # SCORE ITEM
        # ====================================================

        item["score"] = score_item(
            item=item,
            interests=interests,
            travellers=travellers,
        )

        # ====================================================
        # HOTEL
        # ====================================================

        if item_type == "hotel":

            hotel_price = safe_number(
                item.get("price"),
                default=999999,
            )

            # ------------------------------------------------
            # Budget filtering
            # ------------------------------------------------

            if budget_value > 0:

                # Low budget trip
                if budget_value <= 15000:

                    if hotel_price > 5000:
                        continue

                # Medium budget trip
                elif budget_value <= 40000:

                    if hotel_price > 15000:
                        continue

                # High budget trips are not restricted here.
                # The planner will later make the final hotel
                # decision based on:
                #
                # duration
                # travellers
                # total budget
                # ------------------------------------------------

            hotels.append(
                item
            )

        # ====================================================
        # RESTAURANT
        # ====================================================

        elif item_type == "restaurant":

            restaurants.append(
                item
            )

        # ====================================================
        # ATTRACTION
        # ====================================================

        elif item_type == "attraction":

            attractions.append(
                item
            )

    # ========================================================
    # SORT RESULTS
    # ========================================================

    hotels.sort(
        key=lambda x: (
            safe_number(
                x.get("score"),
                0,
            ),
            safe_number(
                x.get("rating"),
                0,
            ),
        ),
        reverse=True,
    )

    restaurants.sort(
        key=lambda x: (
            safe_number(
                x.get("score"),
                0,
            ),
            safe_number(
                x.get("rating"),
                0,
            ),
        ),
        reverse=True,
    )

    attractions.sort(
        key=lambda x: (
            safe_number(
                x.get("score"),
                0,
            ),
            safe_number(
                x.get("rating"),
                0,
            ),
        ),
        reverse=True,
    )

    # ========================================================
    # DEBUG RESULTS
    # ========================================================

    print("\n" + "=" * 80)
    print("FILTERED RESULTS")
    print("=" * 80)

    print(
        "Hotels      :",
        len(hotels),
    )

    print(
        "Restaurants :",
        len(restaurants),
    )

    print(
        "Attractions :",
        len(attractions),
    )

    print("=" * 80)

    if hotels:

        print("\nSample Hotel:")

        print(
            hotels[0].get("name")
        )

    if restaurants:

        print("\nSample Restaurant:")

        print(
            restaurants[0].get("name")
        )

    if attractions:

        print("\nSample Attraction:")

        print(
            attractions[0].get("name")
        )

    # ========================================================
    # RETURN RAG RESULTS
    # ========================================================

    return {
        "hotels": hotels[:8],
        "restaurants": restaurants[:12],
        "attractions": attractions[:25],
    }
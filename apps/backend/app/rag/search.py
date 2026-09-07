from app.rag.vector_store import collection


# ============================================================
# SAFE TYPE HELPERS
# ============================================================

def safe_string(value) -> str:
    """
    Safely convert a value into a lowercase string.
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
    semantic_distance=None,
):
    """
    Score hotels, restaurants and attractions.

    Combines:
    - semantic relevance from ChromaDB
    - rating
    - interest matching
    - traveller profile matching
    """

    # --------------------------------------------------------
    # BASE RATING SCORE
    # --------------------------------------------------------

    rating = safe_number(
        item.get("rating", 0),
        default=0,
    )

    score = rating * 10

    # --------------------------------------------------------
    # SEMANTIC RELEVANCE
    # --------------------------------------------------------

    if semantic_distance is not None:

        distance = safe_number(
            semantic_distance,
            default=1,
        )

        # Chroma distance is better when it is smaller.
        # Convert it into a relevance score.
        semantic_score = max(
            0,
            (1 - distance) * 100
        )

        score += semantic_score

    # --------------------------------------------------------
    # BUILD SEARCHABLE DESCRIPTION
    # --------------------------------------------------------

    description_parts = [
        safe_string(item.get("description")),
        safe_string(item.get("category")),
        safe_string(item.get("name")),
        safe_string(item.get("location")),
        safe_string(item.get("cuisine")),
    ]

    description = " ".join(description_parts)

    # ========================================================
    # INTEREST MATCHING
    # ========================================================

    if interests:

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

        # Reserved for future group-size-aware scoring.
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
            travel attractions hotels restaurants
            tourism sightseeing accommodation food
            """
        ],
        n_results=200,
        include=[
            "metadatas",
            "documents",
            "distances",
        ],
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

    # ========================================================
    # DEFENSIVE RESULT EXTRACTION
    # ========================================================

    metadata_groups = results.get(
        "metadatas",
        [],
    )

    distance_groups = results.get(
        "distances",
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

    distance_list = []

    if distance_groups:
        distance_list = distance_groups[0] or []

    print(
        f"Returned Documents : {len(metadata_list)}"
    )

    # ========================================================
    # PROCESS RESULTS
    # ========================================================

    for index, metadata in enumerate(
        metadata_list
    ):

        # ----------------------------------------------------
        # SKIP INVALID METADATA
        # ----------------------------------------------------

        if not metadata:
            continue

        # ----------------------------------------------------
        # GET SEMANTIC DISTANCE
        # ----------------------------------------------------

        semantic_distance = None

        if index < len(distance_list):

            semantic_distance = distance_list[index]

        # ----------------------------------------------------
        # CONVERT METADATA SAFELY
        # ----------------------------------------------------

        item = dict(metadata)

        # ====================================================
        # NORMALIZE CITY
        # ====================================================

        city = safe_string(
            item.get("city")
        )

        # Only use places belonging to
        # the requested destination.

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

        if item.get("price") is not None:

            item["price"] = int(
                safe_number(
                    item.get("price"),
                    default=0,
                )
            )

        # ====================================================
        # STORE SEMANTIC DISTANCE
        # ====================================================

        if semantic_distance is not None:

            item["semantic_distance"] = (
                semantic_distance
            )

        # ====================================================
        # SCORE ITEM
        # ====================================================

        item["score"] = score_item(
            item=item,
            interests=interests,
            travellers=travellers,
            semantic_distance=semantic_distance,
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

                # High budget trips
                # are not restricted here.
                #
                # The planner will make
                # the final hotel decision.

            hotels.append(item)

        # ====================================================
        # RESTAURANT
        # ====================================================

        elif item_type == "restaurant":

            restaurants.append(item)

        # ====================================================
        # ATTRACTION
        # ====================================================

        elif item_type == "attraction":

            attractions.append(item)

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

        print("\nTop Hotel:")

        print(
            hotels[0].get("name"),
            "| score:",
            hotels[0].get("score"),
            "| distance:",
            hotels[0].get("semantic_distance"),
        )

    if restaurants:

        print("\nTop Restaurant:")

        print(
            restaurants[0].get("name"),
            "| score:",
            restaurants[0].get("score"),
            "| distance:",
            restaurants[0].get("semantic_distance"),
        )

    if attractions:

        print("\nTop Attraction:")

        print(
            attractions[0].get("name"),
            "| score:",
            attractions[0].get("score"),
            "| distance:",
            attractions[0].get("semantic_distance"),
        )

    # ========================================================
    # RETURN RAG RESULTS
    # ========================================================

    return {
        "hotels": hotels[:8],
        "restaurants": restaurants[:12],
        "attractions": attractions[:25],
    }
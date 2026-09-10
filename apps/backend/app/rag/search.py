from app.rag.vector_store import collection


# ============================================================
# SAFE HELPERS
# ============================================================

def safe_string(value) -> str:
    """Safely convert a value to lowercase string."""
    if value is None:
        return ""

    return str(value).lower().strip()


def safe_number(value, default=0):
    """Safely convert a value to float."""
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


# ============================================================
# INTEREST ALIASES
# ============================================================

INTEREST_ALIASES = {
    "beach": [
        "beach",
        "sea",
        "coast",
        "shore",
        "waterfront",
        "swimming",
        "sunset",
    ],

    "beaches": [
        "beach",
        "sea",
        "coast",
        "shore",
        "waterfront",
        "swimming",
        "sunset",
    ],

    "nature": [
        "nature",
        "waterfall",
        "forest",
        "wildlife",
        "garden",
        "lake",
        "river",
        "mountain",
    ],

    "adventure": [
        "adventure",
        "trek",
        "trekking",
        "hiking",
        "rafting",
        "water sports",
        "scuba",
        "paragliding",
        "camping",
    ],

    "sightseeing": [
        "sightseeing",
        "attraction",
        "tourist",
        "landmark",
        "fort",
        "monument",
        "heritage",
        "museum",
        "temple",
        "church",
    ],

    "heritage": [
        "heritage",
        "historic",
        "historical",
        "fort",
        "palace",
        "monument",
        "museum",
        "architecture",
    ],

    "food": [
        "food",
        "restaurant",
        "cuisine",
        "dining",
        "cafe",
        "seafood",
        "local food",
    ],

    "nightlife": [
        "nightlife",
        "club",
        "party",
        "bar",
        "pub",
        "music",
    ],

    "shopping": [
        "shopping",
        "market",
        "bazaar",
        "mall",
        "handicraft",
        "souvenir",
    ],

    "religious": [
        "religious",
        "temple",
        "church",
        "mosque",
        "shrine",
        "pilgrimage",
    ],

    "spiritual": [
        "spiritual",
        "temple",
        "ashram",
        "meditation",
        "yoga",
        "peaceful",
    ],

    "romantic": [
        "romantic",
        "couple",
        "sunset",
        "view",
        "luxury",
        "cafe",
        "beach",
        "resort",
    ],
}


# ============================================================
# INTEREST MATCHING
# ============================================================

def interest_match_score(item, interests=None):
    """
    Calculate how strongly a place matches
    the user's requested interests.
    """

    if not interests:
        return 0, 0

    if isinstance(interests, str):
        interests = [interests]

    if not isinstance(interests, list):
        return 0, 0

    name = safe_string(item.get("name"))
    category = safe_string(item.get("category"))
    item_type = safe_string(item.get("type"))
    tags = safe_string(item.get("tags"))
    best_for = safe_string(item.get("best_for"))
    item_interests = safe_string(item.get("interests"))
    activities = safe_string(item.get("activities"))
    description = safe_string(item.get("description"))

    searchable = " ".join(
        [
            name,
            category,
            item_type,
            tags,
            best_for,
            item_interests,
            activities,
            description,
        ]
    )

    score = 0
    matched_interests = 0

    for interest in interests:

        interest_text = safe_string(interest)

        if not interest_text:
            continue

        # ----------------------------------------------------
        # Exact structured metadata match
        # ----------------------------------------------------

        structured_fields = [
            category,
            tags,
            best_for,
            item_interests,
            activities,
        ]

        exact_match = False

        for field in structured_fields:

            if not field:
                continue

            normalized_field = (
                field
                .replace(",", " ")
                .replace("|", " ")
                .replace("/", " ")
            )

            if interest_text in normalized_field:
                exact_match = True
                break

        if exact_match:
            score += 80
            matched_interests += 1
            continue

        # ----------------------------------------------------
        # Name match
        # ----------------------------------------------------

        if interest_text in name:
            score += 70
            matched_interests += 1
            continue

        # ----------------------------------------------------
        # Alias match
        # ----------------------------------------------------

        aliases = INTEREST_ALIASES.get(
            interest_text,
            [],
        )

        alias_matches = 0

        for alias in aliases:
            if alias in searchable:
                alias_matches += 1

        if alias_matches > 0:

            score += min(
                45,
                alias_matches * 10,
            )

            matched_interests += 1

    # --------------------------------------------------------
    # Multiple-interest bonus
    # --------------------------------------------------------

    if matched_interests >= 3:
        score += 40

    elif matched_interests >= 2:
        score += 25

    return score, matched_interests


# ============================================================
# TRAVELLER PROFILE MATCHING
# ============================================================

def traveller_profile_score(item, travellers=None):
    """
    Match places against traveller type.

    Supported:
    - family
    - couple
    - solo
    """

    if not isinstance(travellers, str):
        return 0

    traveller = safe_string(travellers)

    searchable = " ".join(
        [
            safe_string(item.get("name")),
            safe_string(item.get("description")),
            safe_string(item.get("category")),
            safe_string(item.get("tags")),
            safe_string(item.get("best_for")),
            safe_string(item.get("activities")),
        ]
    )

    score = 0

    # --------------------------------------------------------
    # FAMILY
    # --------------------------------------------------------

    if traveller == "family":

        keywords = [
            "family",
            "kids",
            "children",
            "park",
            "beach",
            "safe",
            "resort",
            "museum",
            "sightseeing",
        ]

        for keyword in keywords:

            if keyword in searchable:
                score += 10

    # --------------------------------------------------------
    # COUPLE
    # --------------------------------------------------------

    elif traveller == "couple":

        keywords = [
            "romantic",
            "sunset",
            "luxury",
            "view",
            "cafe",
            "beach",
            "resort",
        ]

        for keyword in keywords:

            if keyword in searchable:
                score += 10

    # --------------------------------------------------------
    # SOLO
    # --------------------------------------------------------

    elif traveller == "solo":

        keywords = [
            "hostel",
            "adventure",
            "trek",
            "backpacker",
            "cafe",
            "beach",
            "market",
        ]

        for keyword in keywords:

            if keyword in searchable:
                score += 10

    return score


# ============================================================
# BUILD RAG QUERY
# ============================================================

def build_interest_query(interests=None):
    """
    Expand user interests into semantic search terms.
    """

    if not interests:
        return "", ""

    if isinstance(interests, str):
        interests = [interests]

    if not isinstance(interests, list):
        return "", ""

    direct_terms = []
    expanded_terms = []

    for interest in interests:

        interest_text = safe_string(interest)

        if not interest_text:
            continue

        direct_terms.append(interest_text)

        aliases = INTEREST_ALIASES.get(
            interest_text,
            [],
        )

        expanded_terms.extend(aliases)

    expanded_terms = list(
        dict.fromkeys(expanded_terms)
    )

    return (
        " ".join(direct_terms),
        " ".join(expanded_terms),
    )


# ============================================================
# FINAL ITEM SCORE
# ============================================================

def score_item(
    item,
    interests=None,
    travellers=None,
    semantic_distance=None,
):
    """
    Final ranking score.

    User preferences are given more weight than
    generic rating.
    """

    # --------------------------------------------------------
    # Rating
    # --------------------------------------------------------

    rating = safe_number(
        item.get("rating"),
        default=0,
    )

    score = rating * 5

    # --------------------------------------------------------
    # User interests
    # --------------------------------------------------------

    interest_score, matched_interests = (
        interest_match_score(
            item,
            interests,
        )
    )

    score += interest_score

    # --------------------------------------------------------
    # Traveller type
    # --------------------------------------------------------

    score += traveller_profile_score(
        item,
        travellers,
    )

    # --------------------------------------------------------
    # Semantic similarity
    # --------------------------------------------------------

    if semantic_distance is not None:

        distance = safe_number(
            semantic_distance,
            default=1,
        )

        semantic_score = max(
            0,
            (1 - distance) * 35,
        )

        score += semantic_score

    # --------------------------------------------------------
    # Multiple preference bonus
    # --------------------------------------------------------

    if matched_interests >= 2:
        score += 15

    return score


# ============================================================
# RELEVANCE FILTER
# ============================================================

def filter_relevant_items(
    items,
    minimum_score,
):
    """
    Remove weak results before the planner
    receives them.
    """

    filtered = []

    for item in items:

        score = safe_number(
            item.get("score"),
            default=0,
        )

        if score >= minimum_score:
            filtered.append(item)

    return filtered


# ============================================================
# MAIN RAG SEARCH
# ============================================================

def search_destination(
    destination: str,
    interests=None,
    travellers=None,
    budget=None,
):
    """
    Search ChromaDB for a destination and
    rerank the results according to:

    1. User interests
    2. Traveller profile
    3. Semantic relevance
    4. Rating
    5. Budget
    """

    # ========================================================
    # NORMALIZE INPUT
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

    budget_value = safe_number(
        budget,
        default=0,
    )

    # ========================================================
    # BUILD INTEREST QUERY
    # ========================================================

    direct_interests, expanded_interests = (
        build_interest_query(
            interests
        )
    )

    # ========================================================
    # RAG QUERY
    # ========================================================

    query_text = f"""
    {destination}

    User interests:
    {direct_interests}

    Related travel concepts:
    {expanded_interests}

    travel attractions hotels restaurants
    tourism sightseeing accommodation food
    """

    print("\n" + "=" * 80)
    print("RAG QUERY")
    print("=" * 80)

    print(query_text)

    print("=" * 80)

    # ========================================================
    # CHROMADB SEARCH
    # ========================================================

    results = collection.query(
        query_texts=[
            query_text
        ],
        n_results=200,
        include=[
            "metadatas",
            "documents",
            "distances",
        ],
    )

    # ========================================================
    # EXTRACT RESULTS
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

    metadata_list = (
        metadata_groups[0]
        or []
    )

    distance_list = []

    if distance_groups:

        distance_list = (
            distance_groups[0]
            or []
        )

    print("\n" + "=" * 80)
    print("RAW CHROMADB RESULTS")
    print("=" * 80)

    print(
        "Returned Documents :",
        len(metadata_list),
    )

    # ========================================================
    # RESULT COLLECTIONS
    # ========================================================

    hotels = []
    restaurants = []
    attractions = []

    seen = set()

    # ========================================================
    # PROCESS EACH RESULT
    # ========================================================

    for index, metadata in enumerate(
        metadata_list
    ):

        if not metadata:
            continue

        # ----------------------------------------------------
        # Distance
        # ----------------------------------------------------

        semantic_distance = None

        if index < len(distance_list):

            semantic_distance = (
                distance_list[index]
            )

        # ----------------------------------------------------
        # Copy metadata
        # ----------------------------------------------------

        item = dict(metadata)

        # ----------------------------------------------------
        # Destination filter
        # ----------------------------------------------------

        city = safe_string(
            item.get("city")
        )

        if city != destination:
            continue

        # ----------------------------------------------------
        # Type
        # ----------------------------------------------------

        item_type = safe_string(
            item.get("type")
        )

        # ----------------------------------------------------
        # Name
        # ----------------------------------------------------

        item_name = safe_string(
            item.get("name")
        )

        if not item_type or not item_name:
            continue

        # ----------------------------------------------------
        # Duplicate protection
        # ----------------------------------------------------

        key = (
            item_type,
            item_name,
        )

        if key in seen:
            continue

        seen.add(key)

        # ----------------------------------------------------
        # Normalize rating
        # ----------------------------------------------------

        item["rating"] = safe_number(
            item.get("rating"),
            default=0,
        )

        # ----------------------------------------------------
        # Normalize price
        # ----------------------------------------------------

        if item.get("price") is not None:

            item["price"] = int(
                safe_number(
                    item.get("price"),
                    default=0,
                )
            )

        # ----------------------------------------------------
        # Semantic distance
        # ----------------------------------------------------

        if semantic_distance is not None:

            item["semantic_distance"] = (
                semantic_distance
            )

        # ----------------------------------------------------
        # Final RAG score
        # ----------------------------------------------------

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

            # -----------------------------------------------
            # Budget filtering
            # -----------------------------------------------

            if budget_value > 0:

                # Low total budget
                if budget_value <= 15000:

                    if hotel_price > 5000:
                        continue

                # Medium total budget
                elif budget_value <= 40000:

                    if hotel_price > 15000:
                        continue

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
    # RELEVANCE FILTERING
    # ========================================================

    hotels = filter_relevant_items(
        hotels,
        minimum_score=25,
    )

    restaurants = filter_relevant_items(
        restaurants,
        minimum_score=25,
    )

    attractions = filter_relevant_items(
        attractions,
        minimum_score=40,
    )

    # ========================================================
    # SORT HOTELS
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

    # ========================================================
    # SORT RESTAURANTS
    # ========================================================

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

    # ========================================================
    # SORT ATTRACTIONS
    # ========================================================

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
    # DEBUG OUTPUT
    # ========================================================

    print("\n" + "=" * 80)
    print("FILTERED + RELEVANCE-RANKED RESULTS")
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

    # ========================================================
    # TOP HOTEL
    # ========================================================

    if hotels:

        print("\nTop Hotel:")

        print(
            hotels[0].get("name"),
            "| score:",
            round(
                safe_number(
                    hotels[0].get("score"),
                    0,
                ),
                2,
            ),
            "| distance:",
            hotels[0].get(
                "semantic_distance"
            ),
        )

    # ========================================================
    # TOP RESTAURANT
    # ========================================================

    if restaurants:

        print("\nTop Restaurant:")

        print(
            restaurants[0].get("name"),
            "| score:",
            round(
                safe_number(
                    restaurants[0].get("score"),
                    0,
                ),
                2,
            ),
            "| distance:",
            restaurants[0].get(
                "semantic_distance"
            ),
        )

    # ========================================================
    # TOP ATTRACTION
    # ========================================================

    if attractions:

        print("\nTop Attraction:")

        print(
            attractions[0].get("name"),
            "| score:",
            round(
                safe_number(
                    attractions[0].get("score"),
                    0,
                ),
                2,
            ),
            "| distance:",
            attractions[0].get(
                "semantic_distance"
            ),
        )

    # ========================================================
    # FINAL RESULT
    # ========================================================

    return {
        "hotels": hotels[:8],
        "restaurants": restaurants[:12],
        "attractions": attractions[:25],
    }
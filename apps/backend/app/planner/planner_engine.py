from collections import defaultdict

from app.planner.budget import allocate_budget
from app.planner.hotel_selector import choose_hotel
from app.planner.models import Transport
from app.planner.routing import estimate_transport, nearest_place
from app.planner.utils import score_attraction, traveller_themes


# ============================================================
# CONSTANTS
# ============================================================

DEFAULT_DURATION = 1
DEFAULT_TRAVELLERS = 1

MAX_ATTRACTIONS_PER_DAY = 2

DEFAULT_TRANSPORT_MODE = "Local transport"
DEFAULT_TRANSPORT_DURATION = "Flexible"

# Small tolerance for integer rounding.
BUDGET_TOLERANCE = 0


# ============================================================
# TRAVELLER NORMALIZER
# ============================================================

def normalize_traveller_count(value) -> int:
    """
    Convert traveller input into a safe positive integer.

    Examples:
        2
        "2"
        "2 travellers"
        "2 travelers"
        "2 people"

    All become:
        2
    """

    if value is None:
        return DEFAULT_TRAVELLERS

    if isinstance(value, bool):
        return DEFAULT_TRAVELLERS

    if isinstance(value, int):
        return max(value, DEFAULT_TRAVELLERS)

    try:
        text = str(value).strip().lower()

        digits = "".join(
            char
            for char in text
            if char.isdigit()
        )

        if digits:
            return max(
                int(digits),
                DEFAULT_TRAVELLERS,
            )

    except Exception:
        pass

    return DEFAULT_TRAVELLERS


# ============================================================
# SAFE INTEGER
# ============================================================

def safe_price(
    value,
    default: int = 0,
) -> int:
    """
    Safely convert a value into a non-negative integer.

    This function never creates a price.
    It only protects the planner from malformed data.
    """

    try:
        return max(
            int(
                float(
                    value
                    if value is not None
                    else default
                )
            ),
            0,
        )

    except (
        TypeError,
        ValueError,
    ):
        try:
            return max(
                int(default),
                0,
            )
        except Exception:
            return 0


# ============================================================
# SAFE RATING
# ============================================================

def safe_rating(
    value,
    default: float = 0.0,
) -> float:
    """
    Safely convert rating to float.
    """

    try:
        return max(
            float(
                value
                if value is not None
                else default
            ),
            0.0,
        )

    except (
        TypeError,
        ValueError,
    ):
        return max(
            float(default),
            0.0,
        )


# ============================================================
# SAFE TEXT
# ============================================================

def safe_text(
    value,
    default: str = "",
) -> str:
    """
    Safely normalize text values.
    """

    if value is None:
        return default

    try:
        text = str(value).strip()

        return text if text else default

    except Exception:
        return default


# ============================================================
# LOCATION NORMALIZER
# ============================================================

def normalize_location(value) -> str:
    """
    Normalize location strings.
    """

    text = safe_text(
        value,
        "Unknown",
    )

    return text


# ============================================================
# NAME NORMALIZER
# ============================================================

def normalize_name(value) -> str:
    """
    Normalize place names for duplicate detection.
    """

    return safe_text(
        value
    ).strip().lower()


# ============================================================
# TRANSPORT NORMALIZER
# ============================================================

def normalize_transport(value) -> Transport:
    """
    Convert any transport representation into a Transport object.
    """

    if isinstance(
        value,
        Transport,
    ):
        return value

    # --------------------------------------------------------
    # Dictionary
    # --------------------------------------------------------

    if isinstance(
        value,
        dict,
    ):

        return Transport(
            mode=safe_text(
                value.get(
                    "mode",
                    DEFAULT_TRANSPORT_MODE,
                ),
                DEFAULT_TRANSPORT_MODE,
            ),
            duration=safe_text(
                value.get(
                    "duration",
                    DEFAULT_TRANSPORT_DURATION,
                ),
                DEFAULT_TRANSPORT_DURATION,
            ),
            cost=safe_price(
                value.get(
                    "cost",
                    0,
                )
            ),
        )

    # --------------------------------------------------------
    # Pydantic v2
    # --------------------------------------------------------

    if hasattr(
        value,
        "model_dump",
    ):

        try:

            data = value.model_dump()

            return Transport(
                mode=safe_text(
                    data.get(
                        "mode",
                        DEFAULT_TRANSPORT_MODE,
                    ),
                    DEFAULT_TRANSPORT_MODE,
                ),
                duration=safe_text(
                    data.get(
                        "duration",
                        DEFAULT_TRANSPORT_DURATION,
                    ),
                    DEFAULT_TRANSPORT_DURATION,
                ),
                cost=safe_price(
                    data.get(
                        "cost",
                        0,
                    )
                ),
            )

        except Exception:
            pass

    # --------------------------------------------------------
    # Pydantic v1
    # --------------------------------------------------------

    if hasattr(
        value,
        "dict",
    ):

        try:

            data = value.dict()

            return Transport(
                mode=safe_text(
                    data.get(
                        "mode",
                        DEFAULT_TRANSPORT_MODE,
                    ),
                    DEFAULT_TRANSPORT_MODE,
                ),
                duration=safe_text(
                    data.get(
                        "duration",
                        DEFAULT_TRANSPORT_DURATION,
                    ),
                    DEFAULT_TRANSPORT_DURATION,
                ),
                cost=safe_price(
                    data.get(
                        "cost",
                        0,
                    )
                ),
            )

        except Exception:
            pass

    # --------------------------------------------------------
    # Generic object
    # --------------------------------------------------------

    try:

        return Transport(
            mode=safe_text(
                getattr(
                    value,
                    "mode",
                    DEFAULT_TRANSPORT_MODE,
                ),
                DEFAULT_TRANSPORT_MODE,
            ),
            duration=safe_text(
                getattr(
                    value,
                    "duration",
                    DEFAULT_TRANSPORT_DURATION,
                ),
                DEFAULT_TRANSPORT_DURATION,
            ),
            cost=safe_price(
                getattr(
                    value,
                    "cost",
                    0,
                )
            ),
        )

    except Exception:

        return Transport(
            mode=DEFAULT_TRANSPORT_MODE,
            duration=DEFAULT_TRANSPORT_DURATION,
            cost=0,
        )


# ============================================================
# TRANSPORT SERIALIZER
# ============================================================

def transport_to_dict(
    transport: Transport,
) -> dict:
    """
    Convert Transport into a plain dictionary.
    """

    transport = normalize_transport(
        transport
    )

    return {
        "mode": safe_text(
            transport.mode,
            DEFAULT_TRANSPORT_MODE,
        ),
        "duration": safe_text(
            transport.duration,
            DEFAULT_TRANSPORT_DURATION,
        ),
        "cost": safe_price(
            transport.cost
        ),
    }


# ============================================================
# GOA ZONE
# ============================================================

def get_goa_zone(
    location,
) -> str:
    """
    Determine broad Goa geographic zone.

    Used only when the destination is Goa.
    """

    text = safe_text(
        location
    ).lower()

    if not text:
        return ""

    north_places = [
        "north goa",
        "calangute",
        "baga",
        "candolim",
        "sinquerim",
        "anjuna",
        "vagator",
        "chapora",
        "siolim",
        "morjim",
        "ashwem",
        "mandrem",
        "arambol",
        "mapusa",
        "porvorim",
    ]

    south_places = [
        "south goa",
        "cavelossim",
        "colva",
        "benaulim",
        "varca",
        "palolem",
        "canacona",
        "margao",
        "majorda",
        "betalbatim",
        "mobor",
        "agonda",
    ]

    central_places = [
        "old goa",
        "panjim",
        "panaji",
        "central goa",
        "fontainhas",
        "miramar",
        "dona paula",
        "taleigao",
    ]

    for place in north_places:

        if place in text:
            return "north"

    for place in south_places:

        if place in text:
            return "south"

    for place in central_places:

        if place in text:
            return "central"

    return ""


# ============================================================
# DESTINATION MATCH
# ============================================================

def destination_matches(
    item,
    destination,
) -> bool:
    """
    Determine whether a dataset item belongs to the
    requested destination.

    This is defensive because RAG results can contain
    metadata from nearby places.
    """

    destination_text = safe_text(
        destination
    ).lower()

    if not destination_text:
        return True

    item_city = safe_text(
        item.get(
            "city",
            "",
        )
    ).lower()

    item_location = safe_text(
        item.get(
            "location",
            "",
        )
    ).lower()

    if item_city:
        return (
            item_city == destination_text
        )

    return (
        destination_text
        in item_location
    )


# ============================================================
# UNIQUE ITEMS
# ============================================================

def unique_items(
    items,
    item_type: str = "",
):
    """
    Remove duplicate dataset records.

    Duplicate detection uses name + location.
    """

    result = []
    seen = set()

    for item in items or []:

        if not isinstance(
            item,
            dict,
        ):
            continue

        name = normalize_name(
            item.get(
                "name",
                "",
            )
        )

        location = normalize_name(
            item.get(
                "location",
                "",
            )
        )

        if not name:
            continue

        key = (
            item_type,
            name,
            location,
        )

        if key in seen:
            continue

        seen.add(key)

        result.append(
            item
        )

    return result


# ============================================================
# HOTEL CANDIDATE SELECTION
# ============================================================

def select_hotel_for_trip(
    hotels,
    total_budget,
    duration,
    hotel_type=None,
):
    """
    Select a real hotel while considering the TOTAL trip budget.

    Hotel price represents price per night.

    Unlike the old approach, this function checks whether:

        nightly_price × number_of_nights

    can actually fit inside the requested TOTAL budget.

    If a suitable hotel fits, it is selected.

    If no hotel fits, the cheapest real hotel is returned
    together with a budget-feasibility flag.
    """

    hotels = [
        hotel
        for hotel in hotels
        if isinstance(
            hotel,
            dict,
        )
    ]

    if not hotels:

        return {
            "hotel": None,
            "fits_total_budget": False,
            "total_cost": 0,
            "warning": (
                "No real accommodation data "
                "was available."
            ),
        }

    duration = max(
        safe_price(duration, 1),
        1,
    )

    total_budget = max(
        safe_price(total_budget),
        0,
    )

    hotel_type_text = safe_text(
        hotel_type
    ).lower()

    candidates = []

    # --------------------------------------------------------
    # TYPE FILTER
    # --------------------------------------------------------

    for hotel in hotels:

        if hotel_type_text:

            searchable_text = " ".join(
                [
                    safe_text(
                        hotel.get(
                            "name",
                            "",
                        )
                    ),
                    safe_text(
                        hotel.get(
                            "description",
                            "",
                        )
                    ),
                    safe_text(
                        hotel.get(
                            "location",
                            "",
                        )
                    ),
                    safe_text(
                        hotel.get(
                            "type",
                            "",
                        )
                    ),
                    " ".join(
                        safe_text(tag)
                        for tag in (
                            hotel.get(
                                "tags",
                                [],
                            )
                            or []
                        )
                    ),
                ]
            ).lower()

            if (
                hotel_type_text
                not in searchable_text
            ):
                continue

        price = safe_price(
            hotel.get(
                "price",
                0,
            )
        )

        if price <= 0:
            continue

        candidates.append(
            hotel
        )

    # --------------------------------------------------------
    # TYPE FALLBACK
    # --------------------------------------------------------

    if not candidates:

        candidates = [
            hotel
            for hotel in hotels
            if safe_price(
                hotel.get(
                    "price",
                    0,
                )
            ) > 0
        ]

    if not candidates:

        return {
            "hotel": None,
            "fits_total_budget": False,
            "total_cost": 0,
            "warning": (
                "No valid hotel with a "
                "usable price was available."
            ),
        }

    # --------------------------------------------------------
    # CALCULATE TOTAL STAY COST
    # --------------------------------------------------------

    enriched = []

    for hotel in candidates:

        nightly_price = safe_price(
            hotel.get(
                "price",
                0,
            )
        )

        total_stay_cost = (
            nightly_price
            * duration
        )

        hotel_copy = dict(
            hotel
        )

        hotel_copy[
            "price_per_night"
        ] = nightly_price

        hotel_copy[
            "total_stay_cost"
        ] = total_stay_cost

        hotel_copy[
            "hotel_budget_exceeded"
        ] = (
            total_stay_cost
            > total_budget
        )

        enriched.append(
            hotel_copy
        )

    # --------------------------------------------------------
    # HOTELS THAT FIT THE ENTIRE TRIP BUDGET
    # --------------------------------------------------------

    affordable = [
        hotel
        for hotel in enriched
        if (
            hotel[
                "total_stay_cost"
            ]
            <= total_budget
            + BUDGET_TOLERANCE
        )
    ]

    # --------------------------------------------------------
    # SELECT AFFORDABLE HOTEL
    # --------------------------------------------------------

    if affordable:

        affordable.sort(
            key=lambda hotel: (
                -safe_rating(
                    hotel.get(
                        "rating",
                        0,
                    )
                ),
                hotel[
                    "total_stay_cost"
                ],
                safe_text(
                    hotel.get(
                        "name",
                        "",
                    )
                ).lower(),
            )
        )

        selected = affordable[0]

        return {
            "hotel": selected,
            "fits_total_budget": True,
            "total_cost": selected[
                "total_stay_cost"
            ],
            "warning": "",
        }

    # --------------------------------------------------------
    # NO HOTEL FITS TOTAL BUDGET
    # --------------------------------------------------------

    enriched.sort(
        key=lambda hotel: (
            hotel[
                "total_stay_cost"
            ],
            -safe_rating(
                hotel.get(
                    "rating",
                    0,
                )
            ),
        )
    )

    selected = enriched[0]

    return {
        "hotel": selected,
        "fits_total_budget": False,
        "total_cost": selected[
            "total_stay_cost"
        ],
        "warning": (
            "No available hotel fits "
            "the requested total trip budget."
        ),
    }


# ============================================================
# RESTAURANT SORTING
# ============================================================

def sort_restaurants(
    restaurants,
    interests=None,
):
    """
    Sort restaurants primarily by rating and then price.
    """

    interests = interests or []

    def restaurant_score(
        item
    ):

        rating = safe_rating(
            item.get(
                "rating",
                0,
            )
        )

        interest_bonus = 0

        searchable = " ".join(
            [
                safe_text(
                    item.get(
                        "name",
                        "",
                    )
                ),
                safe_text(
                    item.get(
                        "description",
                        "",
                    )
                ),
                safe_text(
                    item.get(
                        "cuisine",
                        "",
                    )
                ),
                " ".join(
                    safe_text(x)
                    for x in (
                        item.get(
                            "tags",
                            [],
                        )
                        or []
                    )
                ),
            ]
        ).lower()

        for interest in interests:

            interest_text = safe_text(
                interest
            ).lower()

            if (
                interest_text
                and interest_text
                in searchable
            ):

                interest_bonus += 20

        return (
            rating * 10
            + interest_bonus
        )

    return sorted(
        restaurants,
        key=lambda item: (
            restaurant_score(item),
            -safe_price(
                item.get(
                    "price",
                    0,
                )
            ),
        ),
        reverse=True,
    )


# ============================================================
# ATTRACTION SORTING
# ============================================================

def sort_attractions(
    attractions,
    interests=None,
):
    """
    Sort attractions using the existing project
    attraction scoring system.
    """

    interests = interests or []

    return sorted(
        attractions,
        key=lambda item: score_attraction(
            item,
            interests,
        ),
        reverse=True,
    )


# ============================================================
# FIND NEXT ATTRACTIONS
# ============================================================

def select_daily_attractions(
    attractions,
    grouped,
    locations,
    location_index,
    used_places,
    max_count=MAX_ATTRACTIONS_PER_DAY,
):
    """
    Select attractions while prioritizing geographic locality.

    Returns:

        selected
        new_location_index
    """

    selected = []

    # --------------------------------------------------------
    # CURRENT LOCATION
    # --------------------------------------------------------

    while (
        location_index
        < len(locations)
    ):

        current_location = locations[
            location_index
        ]

        remaining = [
            attraction
            for attraction
            in grouped[
                current_location
            ]
            if normalize_name(
                attraction.get(
                    "name",
                    "",
                )
            )
            not in used_places
        ]

        if remaining:
            break

        location_index += 1

    # --------------------------------------------------------
    # SELECT FROM CURRENT LOCATION
    # --------------------------------------------------------

    if (
        location_index
        < len(locations)
    ):

        current_location = locations[
            location_index
        ]

        for attraction in grouped[
            current_location
        ]:

            name = normalize_name(
                attraction.get(
                    "name",
                    "",
                )
            )

            if not name:
                continue

            if name in used_places:
                continue

            selected.append(
                attraction
            )

            used_places.add(
                name
            )

            if (
                len(selected)
                >= max_count
            ):
                break

        # Move to next locality if exhausted.
        remaining = [
            attraction
            for attraction
            in grouped[
                current_location
            ]
            if normalize_name(
                attraction.get(
                    "name",
                    "",
                )
            )
            not in used_places
        ]

        if not remaining:
            location_index += 1

    # --------------------------------------------------------
    # GLOBAL FALLBACK
    # --------------------------------------------------------

    if (
        len(selected)
        < max_count
    ):

        for attraction in attractions:

            name = normalize_name(
                attraction.get(
                    "name",
                    "",
                )
            )

            if not name:
                continue

            if name in used_places:
                continue

            selected.append(
                attraction
            )

            used_places.add(
                name
            )

            if (
                len(selected)
                >= max_count
            ):
                break

    return (
        selected,
        location_index,
    )


# ============================================================
# RESTAURANT SELECTION
# ============================================================

def select_restaurant(
    restaurants,
    morning,
    food_budget,
    traveller_count,
    used_restaurants,
    interests=None,
):
    """
    Select a real restaurant.

    Restaurant price = estimated price PER PERSON.

    Total restaurant cost:

        price_per_person × traveller_count

    The result is selected against the TOTAL daily
    food budget.
    """

    if not restaurants:

        return None

    food_budget = max(
        safe_price(
            food_budget
        ),
        0,
    )

    traveller_count = max(
        normalize_traveller_count(
            traveller_count
        ),
        1,
    )

    interests = interests or []

    # --------------------------------------------------------
    # BUILD CANDIDATES
    # --------------------------------------------------------

    candidates = []

    for restaurant in restaurants:

        if not isinstance(
            restaurant,
            dict,
        ):
            continue

        name = normalize_name(
            restaurant.get(
                "name",
                "",
            )
        )

        if not name:
            continue

        price_per_person = safe_price(
            restaurant.get(
                "price",
                0,
            )
        )

        if price_per_person <= 0:
            continue

        total_cost = (
            price_per_person
            * traveller_count
        )

        candidates.append(
            (
                restaurant,
                price_per_person,
                total_cost,
                name,
            )
        )

    if not candidates:
        return None

    # --------------------------------------------------------
    # AFFORDABLE RESTAURANTS
    # --------------------------------------------------------

    affordable = [
        item
        for item in candidates
        if (
            item[2]
            <= food_budget
        )
    ]

    # --------------------------------------------------------
    # FALLBACK IF DAILY FOOD ALLOCATION IS TOO LOW
    # --------------------------------------------------------

    if not affordable:

        # Choose the cheapest real restaurant.
        candidates.sort(
            key=lambda item: (
                item[2],
                -safe_rating(
                    item[0].get(
                        "rating",
                        0,
                    )
                ),
            )
        )

        affordable = candidates

    # --------------------------------------------------------
    # PREFER UNUSED
    # --------------------------------------------------------

    unused = [
        item
        for item in affordable
        if item[3]
        not in used_restaurants
    ]

    if unused:
        affordable = unused

    # --------------------------------------------------------
    # GEOGRAPHIC MATCHING
    # --------------------------------------------------------

    morning_location = ""

    if morning:

        morning_location = normalize_location(
            morning.get(
                "location",
                "",
            )
        )

    morning_zone = get_goa_zone(
        morning_location
    )

    # Exact locality
    exact_location = [
        item
        for item in affordable
        if (
            normalize_location(
                item[0].get(
                    "location",
                    "",
                )
            ).lower()
            == morning_location.lower()
            and morning_location
        )
    ]

    if exact_location:

        affordable = exact_location

    else:

        # Same Goa zone
        same_zone = [
            item
            for item in affordable
            if (
                morning_zone
                and get_goa_zone(
                    item[0].get(
                        "location",
                        "",
                    )
                )
                == morning_zone
            )
        ]

        if same_zone:

            affordable = same_zone

    # --------------------------------------------------------
    # SCORE FINAL CANDIDATES
    # --------------------------------------------------------

    def candidate_score(
        item
    ):

        restaurant = item[0]

        rating = safe_rating(
            restaurant.get(
                "rating",
                0,
            )
        )

        price = item[1]

        interest_bonus = 0

        searchable = " ".join(
            [
                safe_text(
                    restaurant.get(
                        "name",
                        "",
                    )
                ),
                safe_text(
                    restaurant.get(
                        "description",
                        "",
                    )
                ),
                safe_text(
                    restaurant.get(
                        "cuisine",
                        "",
                    )
                ),
                " ".join(
                    safe_text(x)
                    for x in (
                        restaurant.get(
                            "tags",
                            [],
                        )
                        or []
                    )
                ),
            ]
        ).lower()

        for interest in interests:

            interest_text = safe_text(
                interest
            ).lower()

            if (
                interest_text
                and interest_text
                in searchable
            ):
                interest_bonus += 20

        return (
            rating * 10
            + interest_bonus
            - (price / 1000)
        )

    affordable.sort(
        key=candidate_score,
        reverse=True,
    )

    return affordable[0][0]


# ============================================================
# TRANSPORT INTELLIGENCE
# ============================================================

def select_transport(
    morning,
    evening,
    transport_preference=None,
):
    """
    Determine transport between the morning and evening
    attractions.

    Transport cost is treated as a GROUP cost.
    """

    if not morning or not evening:

        return Transport(
            mode=DEFAULT_TRANSPORT_MODE,
            duration=DEFAULT_TRANSPORT_DURATION,
            cost=0,
        )

    morning_location = normalize_location(
        morning.get(
            "location",
            "",
        )
    )

    evening_location = normalize_location(
        evening.get(
            "location",
            "",
        )
    )

    morning_zone = get_goa_zone(
        morning_location
    )

    evening_zone = get_goa_zone(
        evening_location
    )

    # ========================================================
    # USER PREFERENCE
    # ========================================================

    if transport_preference:

        preference = safe_text(
            transport_preference
        ).lower()

        # ----------------------------------------------------
        # WALK
        # ----------------------------------------------------

        if "walk" in preference:

            return Transport(
                mode="Walk",
                duration="15-30 mins",
                cost=0,
            )

        # ----------------------------------------------------
        # BIKE / SCOOTER
        # ----------------------------------------------------

        if (
            "bike" in preference
            or "bicycle" in preference
            or "scooter" in preference
        ):

            if (
                morning_zone
                and evening_zone
                and morning_zone
                != evening_zone
            ):

                return Transport(
                    mode="Bike",
                    duration="30-50 mins",
                    cost=250,
                )

            return Transport(
                mode="Bike",
                duration="15-30 mins",
                cost=150,
            )

        # ----------------------------------------------------
        # CAB / TAXI / CAR
        # ----------------------------------------------------

        if (
            "cab" in preference
            or "taxi" in preference
            or "car" in preference
        ):

            if (
                morning_zone
                and evening_zone
                and morning_zone
                != evening_zone
            ):

                return Transport(
                    mode="Cab",
                    duration="30-45 mins",
                    cost=500,
                )

            return Transport(
                mode="Cab",
                duration="15-30 mins",
                cost=300,
            )

        # ----------------------------------------------------
        # BUS / PUBLIC TRANSPORT
        # ----------------------------------------------------

        if (
            "bus" in preference
            or "public" in preference
            or "local" in preference
        ):

            return Transport(
                mode="Local transport",
                duration="30-60 mins",
                cost=100,
            )

    # ========================================================
    # AUTOMATIC TRANSPORT
    # ========================================================

    if (
        morning_location
        and evening_location
        and morning_location.lower()
        == evening_location.lower()
    ):

        return Transport(
            mode="Walk",
            duration="10-15 mins",
            cost=0,
        )

    if (
        morning_zone
        and evening_zone
        and morning_zone
        == evening_zone
    ):

        return Transport(
            mode="Bike",
            duration="15-25 mins",
            cost=150,
        )

    # ========================================================
    # EXISTING ROUTING ENGINE
    # ========================================================

    try:

        return normalize_transport(
            estimate_transport(
                morning,
                evening,
            )
        )

    except Exception:

        return Transport(
            mode="Cab",
            duration="30-45 mins",
            cost=500,
        )


# ============================================================
# ACTIVITY COST
# ============================================================

def get_activity_cost(
    attraction,
):
    """
    Read the attraction's estimated cost.

    Dataset priority:

        estimated_cost
        ↓
        price
        ↓
        0

    Current project assumption:
    attraction estimated_cost is already the intended
    trip-level activity expense unless the dataset
    explicitly defines another unit.
    """

    if not attraction:
        return 0

    return safe_price(
        attraction.get(
            "estimated_cost",
            attraction.get(
                "price",
                0,
            ),
        )
    )


# ============================================================
# CREATE ITINERARY
# ============================================================

def create_itinerary(
    destination: str,
    duration: int,
    budget: int,
    weather: dict,
    hotels: list,
    restaurants: list,
    attractions: list,
    travellers: str | None = None,
    interests: list | None = None,
    hotel_type: str | None = None,
    transport_preference: str | None = None,
    notes: str | None = None,
    user_prompt: str = "",
):
    """
    Main deterministic itinerary generation engine.

    ARCHITECTURE:

        LLM
          ↓
        Structured intent
          ↓
        RAG retrieval
          ↓
        THIS PLANNER
          ↓
        Deterministic itinerary
          ↓
        LLM formatting

    The planner is the source of truth for:

        - places
        - hotels
        - restaurants
        - costs
        - traveller count
        - daily structure
        - budget summary
        - transport

    The LLM must NOT decide these values.
    """

    # ========================================================
    # NORMALIZE INPUT
    # ========================================================

    destination = safe_text(
        destination
    )

    duration = max(
        safe_price(
            duration,
            DEFAULT_DURATION,
        ),
        DEFAULT_DURATION,
    )

    budget = max(
        safe_price(
            budget,
            0,
        ),
        0,
    )

    traveller_count = normalize_traveller_count(
        travellers
    )

    interests = (
        interests
        if isinstance(
            interests,
            list,
        )
        else []
    )

    hotels = (
        hotels
        if isinstance(
            hotels,
            list,
        )
        else []
    )

    restaurants = (
        restaurants
        if isinstance(
            restaurants,
            list,
        )
        else []
    )

    attractions = (
        attractions
        if isinstance(
            attractions,
            list,
        )
        else []
    )

    weather = (
        weather
        if isinstance(
            weather,
            dict,
        )
        else {}
    )

    # ========================================================
    # CLEAN DATA
    # ========================================================

    hotels = unique_items(
        hotels,
        "hotel",
    )

    restaurants = unique_items(
        restaurants,
        "restaurant",
    )

    attractions = unique_items(
        attractions,
        "attraction",
    )

    # ========================================================
    # DESTINATION FILTER
    # ========================================================

    destination_hotels = [
        hotel
        for hotel in hotels
        if destination_matches(
            hotel,
            destination,
        )
    ]

    destination_restaurants = [
        restaurant
        for restaurant in restaurants
        if destination_matches(
            restaurant,
            destination,
        )
    ]

    destination_attractions = [
        attraction
        for attraction in attractions
        if destination_matches(
            attraction,
            destination,
        )
    ]

    # If metadata is incomplete, preserve RAG results
    # instead of deleting potentially valid data.
    if not destination_hotels:
        destination_hotels = hotels[:]

    if not destination_restaurants:
        destination_restaurants = restaurants[:]

    if not destination_attractions:
        destination_attractions = attractions[:]

    hotels = destination_hotels
    restaurants = destination_restaurants
    attractions = destination_attractions

    # ========================================================
    # BUDGET PLAN
    # ========================================================

    budget_plan = allocate_budget(
        total_budget=budget,
        duration=duration,
        travellers=traveller_count,
    )

    print(
        "=" * 70
    )

    print(
        "PLANNER INPUT"
    )

    print(
        "Destination:",
        destination,
    )

    print(
        "Duration:",
        duration,
    )

    print(
        "Total Budget:",
        budget,
    )

    print(
        "Travellers:",
        traveller_count,
    )

    print(
        "Hotel Allocation:",
        budget_plan.get(
            "hotel_total",
            0,
        ),
    )

    print(
        "Food Allocation:",
        budget_plan.get(
            "food_total",
            0,
        ),
    )

    print(
        "Transport Allocation:",
        budget_plan.get(
            "transport_total",
            0,
        ),
    )

    print(
        "Activity Allocation:",
        budget_plan.get(
            "activity_total",
            0,
        ),
    )

    print(
        "=" * 70
    )

    # ========================================================
    # HOTEL
    # ========================================================

    hotel_selection = select_hotel_for_trip(
        hotels=hotels,
        total_budget=budget,
        duration=duration,
        hotel_type=hotel_type,
    )

    hotel = hotel_selection.get(
        "hotel"
    )

    hotel_budget_warning = hotel_selection.get(
        "warning",
        "",
    )

    hotel_fits_total_budget = bool(
        hotel_selection.get(
            "fits_total_budget",
            False,
        )
    )

    # --------------------------------------------------------
    # FALLBACK THROUGH EXISTING HOTEL SELECTOR
    # --------------------------------------------------------

    if hotel is None and hotels:

        try:

            hotel = choose_hotel(
                hotels=hotels,
                hotel_budget=budget_plan.get(
                    "hotel_total",
                    0,
                ),
                duration=duration,
                hotel_type=hotel_type,
            )

        except Exception:

            hotel = None

    # ========================================================
    # HOTEL FINAL NORMALIZATION
    # ========================================================

    if hotel:

        hotel = dict(
            hotel
        )

        hotel_price_per_night = safe_price(
            hotel.get(
                "price",
                hotel.get(
                    "price_per_night",
                    0,
                ),
            )
        )

        hotel_total_cost = (
            hotel_price_per_night
            * duration
        )

        hotel[
            "price_per_night"
        ] = hotel_price_per_night

        hotel[
            "total_stay_cost"
        ] = hotel_total_cost

        hotel[
            "hotel_budget_exceeded"
        ] = (
            hotel_total_cost
            > budget
        )

        if (
            hotel_total_cost
            <= budget
        ):

            hotel_fits_total_budget = True

        else:

            hotel_fits_total_budget = False

            if not hotel_budget_warning:

                hotel_budget_warning = (
                    "The selected real hotel "
                    "exceeds the requested total "
                    "trip budget."
                )

    else:

        hotel_price_per_night = 0
        hotel_total_cost = 0
        hotel_fits_total_budget = False

    # ========================================================
    # RESTAURANTS
    # ========================================================

    restaurants = sort_restaurants(
        restaurants,
        interests,
    )

    # ========================================================
    # ATTRACTIONS
    # ========================================================

    attractions = sort_attractions(
        attractions,
        interests,
    )

    # ========================================================
    # GROUP ATTRACTIONS BY LOCATION
    # ========================================================

    grouped = defaultdict(list)

    for attraction in attractions:

        location = normalize_location(
            attraction.get(
                "location",
                "Unknown",
            )
        )

        grouped[
            location
        ].append(
            attraction
        )

    # ========================================================
    # SORT EACH LOCATION
    # ========================================================

    for location in grouped:

        grouped[
            location
        ].sort(
            key=lambda item: score_attraction(
                item,
                interests,
            ),
            reverse=True,
        )

    # ========================================================
    # LOCATION ORDER
    # ========================================================

    locations = [
        location
        for location, items
        in grouped.items()
        if items
    ]

    locations.sort(
        key=lambda location: (
            -len(
                grouped[
                    location
                ]
            ),
            location.lower(),
        )
    )

    # ========================================================
    # STATE
    # ========================================================

    used_places = set()
    used_restaurants = set()

    location_index = 0

    spent_hotel = 0
    spent_food = 0
    spent_transport = 0
    spent_activity = 0

    itinerary = []

    # ========================================================
    # THEMES
    # ========================================================

    try:

        themes = traveller_themes(
            travellers
        )

    except Exception:

        themes = []

    if not themes:

        themes = [
            "Explore",
            "Discover",
            "Relax",
        ]

    # ========================================================
    # BUILD DAYS
    # ========================================================

    for day_index in range(
        duration
    ):

        day_number = (
            day_index + 1
        )

        # ====================================================
        # SELECT ATTRACTIONS
        # ====================================================

        selected, location_index = (
            select_daily_attractions(
                attractions=attractions,
                grouped=grouped,
                locations=locations,
                location_index=location_index,
                used_places=used_places,
                max_count=MAX_ATTRACTIONS_PER_DAY,
            )
        )

        morning = (
            selected[0]
            if len(selected) >= 1
            else None
        )

        evening = (
            selected[1]
            if len(selected) >= 2
            else None
        )

        # ====================================================
        # DAILY FOOD BUDGET
        # ====================================================

        food_budget = safe_price(
            budget_plan.get(
                "food_per_day",
                0,
            )
        )

        # ====================================================
        # RESTAURANT
        # ====================================================

        restaurant = select_restaurant(
            restaurants=restaurants,
            morning=morning,
            food_budget=food_budget,
            traveller_count=traveller_count,
            used_restaurants=used_restaurants,
            interests=interests,
        )

        if restaurant:

            restaurant_name = normalize_name(
                restaurant.get(
                    "name",
                    "",
                )
            )

            if restaurant_name:

                used_restaurants.add(
                    restaurant_name
                )

        # ====================================================
        # TRANSPORT
        # ====================================================

        transport = select_transport(
            morning=morning,
            evening=evening,
            transport_preference=transport_preference,
        )

        transport = normalize_transport(
            transport
        )

        transport_data = transport_to_dict(
            transport
        )

        transport_cost = safe_price(
            transport_data.get(
                "cost",
                0,
            )
        )

        # ====================================================
        # ACTIVITIES
        # ====================================================

        activities = []

        # ----------------------------------------------------
        # MORNING
        # ----------------------------------------------------

        if morning:

            activities.append(
                {
                    "time": "Morning",
                    "name": safe_text(
                        morning.get(
                            "name",
                            "Explore",
                        ),
                        "Explore",
                    ),
                    "location": normalize_location(
                        morning.get(
                            "location",
                            destination,
                        )
                    ),
                    "description": safe_text(
                        morning.get(
                            "description",
                            "",
                        )
                    ),
                    "category": safe_text(
                        morning.get(
                            "category",
                            "Attraction",
                        ),
                        "Attraction",
                    ),
                    "estimated_cost": get_activity_cost(
                        morning
                    ),
                    "best_for": morning.get(
                        "best_for",
                        [],
                    ),
                    "best_time": safe_text(
                        morning.get(
                            "best_time",
                            "",
                        )
                    ),
                    "travel_tip": safe_text(
                        morning.get(
                            "travel_tip",
                            "",
                        )
                    ),
                }
            )

        # ----------------------------------------------------
        # EVENING
        # ----------------------------------------------------

        if evening:

            activities.append(
                {
                    "time": "Evening",
                    "name": safe_text(
                        evening.get(
                            "name",
                            "Explore",
                        ),
                        "Explore",
                    ),
                    "location": normalize_location(
                        evening.get(
                            "location",
                            destination,
                        )
                    ),
                    "description": safe_text(
                        evening.get(
                            "description",
                            "",
                        )
                    ),
                    "category": safe_text(
                        evening.get(
                            "category",
                            "Attraction",
                        ),
                        "Attraction",
                    ),
                    "estimated_cost": get_activity_cost(
                        evening
                    ),
                    "best_for": evening.get(
                        "best_for",
                        [],
                    ),
                    "best_time": safe_text(
                        evening.get(
                            "best_time",
                            "",
                        )
                    ),
                    "travel_tip": safe_text(
                        evening.get(
                            "travel_tip",
                            "",
                        )
                    ),
                }
            )

        # ====================================================
        # DAILY COSTS
        # ====================================================

        # Hotel is a ROOM/NIGHT cost.
        hotel_cost = hotel_price_per_night

        # Restaurant price is PER PERSON.
        restaurant_price_per_person = (
            safe_price(
                restaurant.get(
                    "price",
                    0,
                )
            )
            if restaurant
            else 0
        )

        # Total food expense for all travellers.
        food_cost = (
            restaurant_price_per_person
            * traveller_count
        )

        # Activity expenses.
        activity_cost = sum(
            get_activity_cost(
                activity
            )
            for activity in selected
        )

        # ====================================================
        # DAILY TOTAL
        # ====================================================

        estimated_daily_cost = (
            hotel_cost
            + food_cost
            + transport_cost
            + activity_cost
        )

        # ====================================================
        # ACCUMULATED COSTS
        # ====================================================

        spent_hotel += hotel_cost
        spent_food += food_cost
        spent_transport += transport_cost
        spent_activity += activity_cost

        # ====================================================
        # DAILY BUDGET STATUS
        # ====================================================

        cumulative_spent = (
            spent_hotel
            + spent_food
            + spent_transport
            + spent_activity
        )

        cumulative_remaining = (
            budget
            - cumulative_spent
        )

        daily_budget_status = (
            "within_budget"
            if cumulative_remaining >= 0
            else "over_budget"
        )

        # ====================================================
        # COST BREAKDOWN
        # ====================================================

        cost_breakdown = {
            "hotel": hotel_cost,
            "food": food_cost,
            "transport": transport_cost,
            "activities": activity_cost,
            "total": estimated_daily_cost,
        }

        # ====================================================
        # DAY DATA
        # ====================================================

        day_data = {
            "day": day_number,

            "theme": themes[
                day_index
                % len(themes)
            ],

            "location": (
                normalize_location(
                    morning.get(
                        "location",
                        destination,
                    )
                )
                if morning
                else destination
            ),

            "morning": (
                activities[0]
                if len(activities) >= 1
                else None
            ),

            "restaurant": (
                {
                    "name": safe_text(
                        restaurant.get(
                            "name",
                            "Local restaurant",
                        ),
                        "Local restaurant",
                    ),
                    "location": normalize_location(
                        restaurant.get(
                            "location",
                            destination,
                        )
                    ),
                    "price": restaurant_price_per_person,
                    "price_per_person": (
                        restaurant_price_per_person
                    ),
                    "total_cost": food_cost,
                    "travellers": traveller_count,
                    "rating": safe_rating(
                        restaurant.get(
                            "rating",
                            0,
                        )
                    ),
                    "cuisine": safe_text(
                        restaurant.get(
                            "cuisine",
                            "",
                        )
                    ),
                    "description": safe_text(
                        restaurant.get(
                            "description",
                            "",
                        )
                    ),
                    "travel_tip": safe_text(
                        restaurant.get(
                            "travel_tip",
                            "",
                        )
                    ),
                }
                if restaurant
                else None
            ),

            "evening": (
                activities[1]
                if len(activities) >= 2
                else None
            ),

            "transport": transport_data,

            "hotel": (
                {
                    "name": safe_text(
                        hotel.get(
                            "name",
                            "Budget stay",
                        ),
                        "Budget stay",
                    ),
                    "location": normalize_location(
                        hotel.get(
                            "location",
                            destination,
                        )
                    ),
                    "price": hotel_price_per_night,
                    "price_per_night": hotel_price_per_night,
                    "total_stay_cost": hotel_total_cost,
                    "rating": safe_rating(
                        hotel.get(
                            "rating",
                            0,
                        )
                    ),
                    "type": safe_text(
                        hotel.get(
                            "type",
                            "hotel",
                        ),
                        "hotel",
                    ),
                    "description": safe_text(
                        hotel.get(
                            "description",
                            "",
                        )
                    ),
                    "hotel_budget_exceeded": (
                        hotel_total_cost
                        > budget
                    ),
                }
                if hotel
                else None
            ),

            "estimated_cost": estimated_daily_cost,

            "cost_breakdown": cost_breakdown,

            "budget_status": daily_budget_status,

            "cumulative_spent": cumulative_spent,

            "cumulative_remaining_budget": (
                max(
                    cumulative_remaining,
                    0,
                )
            ),

            "budget_overage": (
                max(
                    -cumulative_remaining,
                    0,
                )
            ),
        }

        itinerary.append(
            day_data
        )

    # ========================================================
    # FINAL COST
    # ========================================================

    total_spent = (
        spent_hotel
        + spent_food
        + spent_transport
        + spent_activity
    )

    # IMPORTANT:
    # Do NOT hide overspending.
    actual_remaining_budget = (
        budget
        - total_spent
    )

    remaining_budget = max(
        actual_remaining_budget,
        0,
    )

    budget_overage = max(
        -actual_remaining_budget,
        0,
    )

    # ========================================================
    # BUDGET STATUS
    # ========================================================

    if total_spent <= budget:

        budget_status = "within_budget"

    else:

        budget_status = "over_budget"

    # ========================================================
    # BUDGET FEASIBILITY
    # ========================================================

    warnings = []

    if budget <= 0:

        warnings.append(
            "No usable trip budget was provided."
        )

    if not hotel:

        warnings.append(
            "No real accommodation was available "
            "in the retrieved data."
        )

    elif not hotel_fits_total_budget:

        warnings.append(
            hotel_budget_warning
        )

    if (
        total_spent
        > budget
    ):

        warnings.append(
            "The generated itinerary exceeds "
            "the requested total trip budget. "
            "The planner has reported the actual "
            "overage instead of hiding it."
        )

    # Remove duplicate warnings.
    warnings = list(
        dict.fromkeys(
            warning
            for warning in warnings
            if warning
        )
    )

    # ========================================================
    # FINAL BUDGET SUMMARY
    # ========================================================

    budget_summary = {
        "total_budget": budget,

        "estimated_total": total_spent,

        "remaining_budget": remaining_budget,

        "actual_remaining_budget": (
            actual_remaining_budget
        ),

        "budget_overage": budget_overage,

        "budget_status": budget_status,

        "budget_feasible": (
            budget_status
            == "within_budget"
        ),

        "hotel": spent_hotel,

        "food": spent_food,

        "transport": spent_transport,

        "activities": spent_activity,

        "travellers": traveller_count,

        "duration": duration,

        "hotel_fits_total_budget": (
            hotel_fits_total_budget
        ),

        "warnings": warnings,
    }

    # ========================================================
    # FINAL VALIDATION
    # ========================================================

    # Validate that our category sum equals total.
    calculated_total = (
        budget_summary["hotel"]
        + budget_summary["food"]
        + budget_summary["transport"]
        + budget_summary["activities"]
    )

    if calculated_total != total_spent:

        raise ValueError(
            "Planner cost breakdown does not "
            "match estimated total."
        )

    # Validate day totals.
    day_total_sum = sum(
        safe_price(
            day.get(
                "estimated_cost",
                0,
            )
        )
        for day in itinerary
    )

    if day_total_sum != total_spent:

        raise ValueError(
            "Planner daily totals do not "
            "match final estimated total."
        )

    # ========================================================
    # DEBUG OUTPUT
    # ========================================================

    print(
        "=" * 70
    )

    print(
        "FINAL PLANNER RESULT"
    )

    print(
        "Total Budget:",
        budget,
    )

    print(
        "Estimated Total:",
        total_spent,
    )

    print(
        "Remaining Budget:",
        remaining_budget,
    )

    print(
        "Budget Overage:",
        budget_overage,
    )

    print(
        "Budget Status:",
        budget_status,
    )

    print(
        "Hotel:",
        spent_hotel,
    )

    print(
        "Food:",
        spent_food,
    )

    print(
        "Transport:",
        spent_transport,
    )

    print(
        "Activities:",
        spent_activity,
    )

    print(
        "Hotel Fits Budget:",
        hotel_fits_total_budget,
    )

    print(
        "Warnings:",
        warnings,
    )

    print(
        "=" * 70
    )

    # ========================================================
    # RETURN
    # ========================================================

    return {
        "destination": destination,

        "duration": duration,

        "budget": budget,

        "travellers": traveller_count,

        "weather": weather,

        "days": itinerary,

        "budget_summary": budget_summary,

        "planner_metadata": {
            "notes": safe_text(
                notes
            ),

            "user_prompt": safe_text(
                user_prompt
            ),

            "hotel_selected": bool(
                hotel
            ),

            "hotel_fits_total_budget": (
                hotel_fits_total_budget
            ),

            "attractions_available": len(
                attractions
            ),

            "restaurants_available": len(
                restaurants
            ),

            "hotels_available": len(
                hotels
            ),

            "attractions_used": len(
                used_places
            ),

            "restaurants_used": len(
                used_restaurants
            ),

            "budget_status": budget_status,

            "budget_feasible": (
                budget_status
                == "within_budget"
            ),

            "warnings": warnings,
        },
    }
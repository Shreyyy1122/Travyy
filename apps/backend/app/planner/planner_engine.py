from collections import defaultdict

from app.planner.budget import allocate_budget
from app.planner.hotel_selector import choose_hotel
from app.planner.models import Transport
from app.planner.routing import estimate_transport, nearest_place
from app.planner.utils import score_attraction, traveller_themes


# ============================================================
# TRANSPORT NORMALIZER
# ============================================================

def normalize_transport(value) -> Transport:
    """
    Convert any transport representation into a Transport object.

    The routing layer may return:
        - Transport
        - dict
        - Pydantic model
        - object with mode/duration/cost attributes

    The planner always converts it to Transport before using it.
    """

    # Already a Transport object
    if isinstance(value, Transport):
        return value

    # Dictionary returned by routing.py
    if isinstance(value, dict):
        return Transport(
            mode=str(value.get("mode", "Local transport")),
            duration=str(value.get("duration", "Flexible")),
            cost=int(value.get("cost", 0) or 0),
        )

    # Pydantic v2 object
    if hasattr(value, "model_dump"):
        try:
            data = value.model_dump()

            return Transport(
                mode=str(data.get("mode", "Local transport")),
                duration=str(data.get("duration", "Flexible")),
                cost=int(data.get("cost", 0) or 0),
            )

        except Exception:
            pass

    # Pydantic v1 object
    if hasattr(value, "dict"):
        try:
            data = value.dict()

            return Transport(
                mode=str(data.get("mode", "Local transport")),
                duration=str(data.get("duration", "Flexible")),
                cost=int(data.get("cost", 0) or 0),
            )

        except Exception:
            pass

    # Generic object with attributes
    try:
        return Transport(
            mode=str(
                getattr(
                    value,
                    "mode",
                    "Local transport",
                )
            ),
            duration=str(
                getattr(
                    value,
                    "duration",
                    "Flexible",
                )
            ),
            cost=int(
                getattr(
                    value,
                    "cost",
                    0,
                )
                or 0
            ),
        )

    except Exception:
        return Transport(
            mode="Local transport",
            duration="Flexible",
            cost=0,
        )


# ============================================================
# TRANSPORT SERIALIZER
# ============================================================

def transport_to_dict(transport: Transport) -> dict:
    """
    Convert Transport into a plain dictionary.

    This deliberately does NOT depend on model_dump(),
    so it works regardless of Pydantic version.
    """

    transport = normalize_transport(transport)

    return {
        "mode": transport.mode,
        "duration": transport.duration,
        "cost": int(transport.cost or 0),
    }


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

    Responsibilities:
    - Allocate budget
    - Select hotel
    - Group attractions geographically
    - Avoid repeating attractions
    - Select restaurants
    - Estimate transport
    - Build structured day-by-day itinerary

    The LLM is NOT responsible for choosing places.
    It only formats the completed itinerary later.
    """

    # ============================================================
    # NORMALIZE INPUT
    # ============================================================

    duration = max(
        int(duration or 1),
        1,
    )

    budget = max(
        int(budget or 0),
        0,
    )

    interests = interests or []

    hotels = hotels or []
    restaurants = restaurants or []
    attractions = attractions or []

    if not isinstance(hotels, list):
        hotels = []

    if not isinstance(restaurants, list):
        restaurants = []

    if not isinstance(attractions, list):
        attractions = []

    # ============================================================
    # BUDGET
    # ============================================================

    budget_plan = allocate_budget(
        budget,
        duration,
    )

    # ============================================================
    # HOTEL
    # ============================================================

    hotel = choose_hotel(
        hotels=hotels,
        hotel_budget=budget_plan["hotel_total"],
        duration=duration,
        hotel_type=hotel_type,
    )

    # ------------------------------------------------------------
    # Defensive hotel fallback
    # ------------------------------------------------------------

    if hotel is None:
        hotel = {
            "name": "Budget stay",
            "price": budget_plan.get(
                "hotel_per_day",
                0,
            ),
            "location": destination,
            "rating": 0,
            "description": "Budget accommodation",
            "type": "hotel",
        }

    # ============================================================
    # RESTAURANTS
    # ============================================================

    restaurants = sorted(
        restaurants,
        key=lambda item: (
            float(
                item.get(
                    "rating",
                    0,
                )
                or 0
            ),
            -float(
                item.get(
                    "price",
                    0,
                )
                or 0
            ),
        ),
        reverse=True,
    )

    # ============================================================
    # ATTRACTIONS
    # ============================================================

    attractions = sorted(
        attractions,
        key=lambda item: score_attraction(
            item,
            interests,
        ),
        reverse=True,
    )

    # ============================================================
    # GROUP ATTRACTIONS BY LOCATION
    # ============================================================

    grouped = defaultdict(list)

    for attraction in attractions:

        location = attraction.get(
            "location",
            "Unknown",
        )

        grouped[location].append(
            attraction
        )

    locations = list(
        grouped.keys()
    )

    # ============================================================
    # STATE
    # ============================================================

    used_places = set()
    used_restaurants = set()

    restaurant_index = 0

    # ============================================================
    # TRAVELLER THEMES
    # ============================================================

    themes = traveller_themes(
        travellers
    )

    if not themes:
        themes = [
            "Explore",
            "Discover",
            "Relax",
        ]

    # ============================================================
    # ITINERARY
    # ============================================================

    itinerary = []

    # ============================================================
    # BUILD DAYS
    # ============================================================

    for day_index in range(duration):

        day_number = day_index + 1

        selected = []

        # ========================================================
        # PREFER NEW GEOGRAPHIC LOCATION
        # ========================================================

        if locations:

            location = locations[
                day_index % len(locations)
            ]

            for attraction in grouped[
                location
            ]:

                name = attraction.get(
                    "name"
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

                if len(selected) == 2:
                    break

        # ========================================================
        # FILL FROM OTHER LOCATIONS
        # ========================================================

        if len(selected) < 2:

            for attraction in attractions:

                name = attraction.get(
                    "name"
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

                if len(selected) == 2:
                    break

        # ========================================================
        # ACTIVITIES
        # ========================================================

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

        # ========================================================
        # RESTAURANT
        # ========================================================

        restaurant = None

        food_budget = budget_plan[
            "food_per_day"
        ]

        affordable = [
            restaurant_item
            for restaurant_item in restaurants
            if float(
                restaurant_item.get(
                    "price",
                    0,
                )
                or 0
            )
            <= food_budget
        ]

        # --------------------------------------------------------
        # Prefer unused restaurants
        # --------------------------------------------------------

        unused_affordable = [
            restaurant_item
            for restaurant_item in affordable
            if restaurant_item.get(
                "name"
            )
            not in used_restaurants
        ]

        if unused_affordable:

            affordable = (
                unused_affordable
            )

        # ========================================================
        # RESTAURANT NEAR MORNING LOCATION
        # ========================================================

        if morning and affordable:

            try:

                restaurant = nearest_place(
                    morning,
                    affordable,
                    used_restaurants,
                )

            except Exception:

                restaurant = None

        # ========================================================
        # RESTAURANT FALLBACK
        # ========================================================

        if (
            restaurant is None
            and affordable
        ):

            restaurant = affordable[
                restaurant_index
                % len(affordable)
            ]

            restaurant_index += 1

        # ========================================================
        # MARK RESTAURANT USED
        # ========================================================

        if restaurant:

            restaurant_name = (
                restaurant.get(
                    "name"
                )
            )

            if restaurant_name:

                used_restaurants.add(
                    restaurant_name
                )

        # ========================================================
        # TRANSPORT
        # ========================================================

        transport = None

        # --------------------------------------------------------
        # Automatic transport
        # --------------------------------------------------------

        if (
            morning
            and evening
            and not transport_preference
        ):

            transport = (
                estimate_transport(
                    morning,
                    evening,
                )
            )

        # --------------------------------------------------------
        # User requested transport
        # --------------------------------------------------------

        elif transport_preference:

            preference = (
                transport_preference
                .lower()
                .strip()
            )

            if "walk" in preference:

                transport = Transport(
                    mode="Walk",
                    duration="15-20 mins",
                    cost=0,
                )

            elif "bike" in preference:

                transport = Transport(
                    mode="Bike",
                    duration="20-30 mins",
                    cost=200,
                )

            elif (
                "cab" in preference
                or "car" in preference
            ):

                transport = Transport(
                    mode="Cab",
                    duration="25-40 mins",
                    cost=600,
                )

            else:

                if morning and evening:

                    transport = (
                        estimate_transport(
                            morning,
                            evening,
                        )
                    )

                else:

                    transport = Transport(
                        mode="Local transport",
                        duration="Flexible",
                        cost=0,
                    )

        # --------------------------------------------------------
        # Morning + evening but no preference
        # --------------------------------------------------------

        elif morning and evening:

            transport = (
                estimate_transport(
                    morning,
                    evening,
                )
            )

        # --------------------------------------------------------
        # No attractions
        # --------------------------------------------------------

        else:

            transport = Transport(
                mode="Local transport",
                duration="Flexible",
                cost=0,
            )

        # ========================================================
        # IMPORTANT FIX
        # ========================================================
        #
        # estimate_transport() may return a dictionary.
        #
        # Convert it to Transport BEFORE doing:
        #
        # transport.cost
        #
        # or:
        #
        # transport.model_dump()
        #
        # ========================================================

        transport = normalize_transport(
            transport
        )

        # ========================================================
        # ACTIVITIES LIST
        # ========================================================

        activities = []

        if morning:
            activities.append(
                morning
            )

        if evening:
            activities.append(
                evening
            )

        # ========================================================
        # DAY THEME
        # ========================================================

        theme = themes[
            day_index % len(themes)
        ]

        # ========================================================
        # HOTEL COST
        # ========================================================

        hotel_cost = float(
            hotel.get(
                "price",
                budget_plan[
                    "hotel_per_day"
                ],
            )
            or 0
        )

        # ========================================================
        # FOOD COST
        # ========================================================

        food_cost = float(
            restaurant.get(
                "price",
                budget_plan[
                    "food_per_day"
                ],
            )
            if restaurant
            else budget_plan[
                "food_per_day"
            ]
        )

        # ========================================================
        # TRANSPORT COST
        # ========================================================

        transport_cost = int(
            transport.cost
            or 0
        )

        # ========================================================
        # ESTIMATED DAILY COST
        # ========================================================

        estimated_cost = int(
            hotel_cost
            + food_cost
            + transport_cost
        )

        # ========================================================
        # BUILD DAY
        # ========================================================

        itinerary.append(
            {
                "day": day_number,

                "theme": theme,

                "morning": morning,

                "afternoon": restaurant,

                "restaurant": restaurant,

                "evening": evening,

                "hotel": hotel,

                "transport": transport_to_dict(
                    transport
                ),

                "estimated_cost": (
                    estimated_cost
                ),

                "activities": activities,

                "attractions": activities,

                "is_free_day": (
                    morning is None
                    and evening is None
                ),
            }
        )

    # ============================================================
    # SUMMARY
    # ============================================================

    return {
        "destination": destination.title(),

        "duration": duration,

        "budget": budget,

        "budget_plan": budget_plan,

        "weather": weather,

        "hotel": hotel,

        "travellers": travellers,

        "interests": interests,

        "notes": notes,

        "days": itinerary,

        "user_prompt": user_prompt,
    }
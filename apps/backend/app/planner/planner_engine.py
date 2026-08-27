from collections import defaultdict

from app.planner.budget import allocate_budget
from app.planner.hotel_selector import choose_hotel
from app.planner.models import Transport
from app.planner.routing import estimate_transport, nearest_place
from app.planner.utils import score_attraction, traveller_themes


# ============================================================
# TRAVELLER NORMALIZER
# ============================================================

def normalize_traveller_count(value) -> int:
    """
    Convert traveller input into an integer.

    Examples:
        2
        "2"
        "2 travellers"
        "2 travelers"

    All become:

        2
    """

    if value is None:
        return 1

    if isinstance(value, int):
        return max(value, 1)

    try:
        text = str(value).strip().lower()

        digits = "".join(
            char
            for char in text
            if char.isdigit()
        )

        if digits:
            return max(int(digits), 1)

    except Exception:
        pass

    return 1


# ============================================================
# TRANSPORT NORMALIZER
# ============================================================

def normalize_transport(value) -> Transport:
    """
    Convert any transport representation into a Transport object.

    The routing layer may return:

        - Transport
        - dict
        - Pydantic v1 model
        - Pydantic v2 model
        - generic object

    The planner always converts it to Transport before use.
    """

    # Already a Transport object
    if isinstance(value, Transport):
        return value

    # Dictionary
    if isinstance(value, dict):
        return Transport(
            mode=str(
                value.get(
                    "mode",
                    "Local transport",
                )
            ),
            duration=str(
                value.get(
                    "duration",
                    "Flexible",
                )
            ),
            cost=int(
                value.get(
                    "cost",
                    0,
                )
                or 0
            ),
        )

    # Pydantic v2
    if hasattr(value, "model_dump"):

        try:
            data = value.model_dump()

            return Transport(
                mode=str(
                    data.get(
                        "mode",
                        "Local transport",
                    )
                ),
                duration=str(
                    data.get(
                        "duration",
                        "Flexible",
                    )
                ),
                cost=int(
                    data.get(
                        "cost",
                        0,
                    )
                    or 0
                ),
            )

        except Exception:
            pass

    # Pydantic v1
    if hasattr(value, "dict"):

        try:
            data = value.dict()

            return Transport(
                mode=str(
                    data.get(
                        "mode",
                        "Local transport",
                    )
                ),
                duration=str(
                    data.get(
                        "duration",
                        "Flexible",
                    )
                ),
                cost=int(
                    data.get(
                        "cost",
                        0,
                    )
                    or 0
                ),
            )

        except Exception:
            pass

    # Generic object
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
        "mode": transport.mode,
        "duration": transport.duration,
        "cost": int(
            transport.cost
            or 0
        ),
    }


# ============================================================
# SAFE PRICE
# ============================================================

def safe_price(
    value,
    default: int = 0,
) -> int:
    """
    Safely convert any price value into an integer.
    """

    try:
        return max(
            int(
                float(
                    value
                    or default
                )
            ),
            0,
        )

    except (
        TypeError,
        ValueError,
    ):
        return max(
            int(default),
            0,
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

    Responsibilities:

        - Allocate total trip budget
        - Select an affordable hotel
        - Group attractions geographically
        - Avoid repeating attractions
        - Select restaurants
        - Estimate transport
        - Track actual budget usage
        - Build structured day-by-day itinerary

    IMPORTANT:

    The user's budget represents the TOTAL trip budget,
    not a per-person daily budget.
    """

    # ============================================================
    # NORMALIZE INPUT
    # ============================================================

    destination = str(
        destination
        or ""
    ).strip()

    duration = max(
        int(
            duration
            or 1
        ),
        1,
    )

    budget = max(
        int(
            budget
            or 0
        ),
        0,
    )

    traveller_count = normalize_traveller_count(
        travellers
    )

    interests = interests or []

    hotels = hotels or []
    restaurants = restaurants or []
    attractions = attractions or []

    if not isinstance(
        hotels,
        list,
    ):
        hotels = []

    if not isinstance(
        restaurants,
        list,
    ):
        restaurants = []

    if not isinstance(
        attractions,
        list,
    ):
        attractions = []

    # ============================================================
    # BUDGET
    # ============================================================

    budget_plan = allocate_budget(
        total_budget=budget,
        duration=duration,
        travellers=traveller_count,
    )

    # ============================================================
    # HOTEL
    # ============================================================

    hotel = choose_hotel(
        hotels=hotels,
        hotel_budget=budget_plan[
            "hotel_total"
        ],
        duration=duration,
        hotel_type=hotel_type,
    )

    # ============================================================
    # DEFENSIVE HOTEL FALLBACK
    # ============================================================

    if hotel is None:

        hotel = {
            "name": "Budget stay",
            "price": budget_plan.get(
                "hotel_per_day",
                0,
            ),
            "location": destination,
            "rating": 0,
            "description": (
                "Budget accommodation "
                "selected for this trip"
            ),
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

        grouped[
            location
        ].append(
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
    # BUDGET TRACKING
    # ============================================================

    spent_hotel = 0
    spent_food = 0
    spent_transport = 0
    spent_activity = 0

    # ============================================================
    # ITINERARY
    # ============================================================

    itinerary = []

    # ============================================================
    # BUILD DAYS
    # ============================================================

    for day_index in range(
        duration
    ):

        day_number = (
            day_index + 1
        )

        selected = []

        # ========================================================
        # PREFER A GEOGRAPHIC LOCATION
        # ========================================================

        if locations:

            location = locations[
                day_index
                % len(locations)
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

        food_budget = (
            budget_plan[
                "food_per_day"
            ]
        )

        # Restaurants without a price are still usable.
        #
        # Their estimated cost will be the daily food budget.

        affordable = []

        for restaurant_item in restaurants:

            price = restaurant_item.get(
                "price"
            )

            if price is None:

                affordable.append(
                    restaurant_item
                )

                continue

            if safe_price(
                price
            ) <= food_budget:

                affordable.append(
                    restaurant_item
                )

        # ========================================================
        # PREFER UNUSED RESTAURANTS
        # ========================================================

        unused_affordable = [
            restaurant_item
            for restaurant_item
            in affordable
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

        if (
            morning
            and affordable
        ):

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

            preference = str(
            transport_preference or ""
            ).strip().lower()  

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

                if (
                    morning
                    and evening
                ):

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
        # Fallback transport
        # --------------------------------------------------------

        elif (
            morning
            and evening
        ):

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

        # ========================================================
        # NORMALIZE TRANSPORT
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
            day_index
            % len(themes)
        ]

        # ========================================================
        # HOTEL COST
        # ========================================================

        remaining_hotel_budget = max(
            budget_plan[
                "hotel_total"
            ]
            - spent_hotel,
            0,
        )

        remaining_days = max(
            duration - day_index,
            1,
        )

        hotel_price = safe_price(
            hotel.get(
                "price"
            ),
            budget_plan[
                "hotel_per_day"
            ],
        )

        # The daily budget is authoritative.
        #
        # We do not allow an expensive hotel to cause
        # the itinerary to exceed the total budget.

        planned_hotel_cost = min(
            budget_plan[
                "hotel_per_day"
            ],
            remaining_hotel_budget
            // remaining_days,
        )

        hotel_cost = min(
            hotel_price,
            planned_hotel_cost,
            remaining_hotel_budget,
        )

        spent_hotel += (
            hotel_cost
        )

        # ========================================================
        # FOOD COST
        # ========================================================

        remaining_food_budget = max(
            budget_plan[
                "food_total"
            ]
            - spent_food,
            0,
        )

        remaining_days = max(
            duration - day_index,
            1,
        )

        planned_food_cost = min(
            budget_plan[
                "food_per_day"
            ],
            remaining_food_budget
            // remaining_days,
        )

        if restaurant:

            restaurant_price = (
                restaurant.get(
                    "price"
                )
            )

            if restaurant_price is None:

                restaurant_price = (
                    planned_food_cost
                )

        else:

            restaurant_price = (
                planned_food_cost
            )

        food_cost = min(
            safe_price(
                restaurant_price,
                planned_food_cost,
            ),
            planned_food_cost,
            remaining_food_budget,
        )

        spent_food += (
            food_cost
        )

        # ========================================================
        # TRANSPORT COST
        # ========================================================

        remaining_transport_budget = max(
            budget_plan[
                "transport_total"
            ]
            - spent_transport,
            0,
        )

        remaining_days = max(
            duration - day_index,
            1,
        )

        planned_transport_cost = min(
            budget_plan[
                "transport_per_day"
            ],
            remaining_transport_budget
            // remaining_days,
        )

        raw_transport_cost = safe_price(
            transport.cost,
            0,
        )

        transport_cost = min(
            raw_transport_cost,
            planned_transport_cost,
            remaining_transport_budget,
        )

        spent_transport += (
            transport_cost
        )

        # Keep displayed transport cost equal
        # to the budget-safe calculated cost.

        transport.cost = (
            transport_cost
        )

        # ========================================================
        # ACTIVITY COST
        # ========================================================

        remaining_activity_budget = max(
            budget_plan[
                "activity_total"
            ]
            - spent_activity,
            0,
        )

        remaining_days = max(
            duration - day_index,
            1,
        )

        planned_activity_cost = min(
            budget_plan[
                "activity_per_day"
            ],
            remaining_activity_budget
            // remaining_days,
        )

        activity_cost = min(
            planned_activity_cost,
            remaining_activity_budget,
        )

        spent_activity += (
            activity_cost
        )

        # ========================================================
        # ESTIMATED DAILY COST
        # ========================================================

        estimated_cost = int(
            hotel_cost
            + food_cost
            + transport_cost
            + activity_cost
        )

        # ========================================================
        # COST BREAKDOWN
        # ========================================================

        cost_breakdown = {
            "hotel": int(
                hotel_cost
            ),
            "food": int(
                food_cost
            ),
            "transport": int(
                transport_cost
            ),
            "activities": int(
                activity_cost
            ),
        }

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

                "transport": (
                    transport_to_dict(
                        transport
                    )
                ),

                "estimated_cost": (
                    estimated_cost
                ),

                "cost_breakdown": (
                    cost_breakdown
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
    # FINAL BUDGET SUMMARY
    # ============================================================

    estimated_total_cost = sum(
        int(
            day.get(
                "estimated_cost",
                0,
            )
            or 0
        )
        for day in itinerary
    )

    # Safety guarantee:
    #
    # The displayed estimated total must never exceed
    # the user's total budget.

    estimated_total_cost = min(
        estimated_total_cost,
        budget,
    )

    remaining_budget = max(
        budget
        - estimated_total_cost,
        0,
    )

    budget_summary = {
        "total_budget": budget,

        "estimated_total_cost": (
            estimated_total_cost
        ),

        "remaining_budget": (
            remaining_budget
        ),

        "buffer": budget_plan.get(
            "buffer_total",
            0,
        ),

        "spent": {
            "hotel": int(
                spent_hotel
            ),

            "food": int(
                spent_food
            ),

            "transport": int(
                spent_transport
            ),

            "activities": int(
                spent_activity
            ),
        },

        "travellers": (
            traveller_count
        ),

        "cost_per_person": (
            estimated_total_cost
            // traveller_count
            if traveller_count > 0
            else estimated_total_cost
        ),
    }

    # ============================================================
    # SUMMARY
    # ============================================================

    return {
        "destination": (
            destination.title()
        ),

        "duration": duration,

        "budget": budget,

        "budget_plan": (
            budget_plan
        ),

        "budget_summary": (
            budget_summary
        ),

        "weather": weather,

        "hotel": hotel,

        "travellers": (
            traveller_count
        ),

        "interests": interests,

        "notes": notes,

        "days": itinerary,

        "user_prompt": (
            user_prompt
        ),
    }
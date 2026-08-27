from pydantic import BaseModel, Field


# ============================================================
# PLACE
# ============================================================

class Place(BaseModel):
    name: str
    location: str = ""
    rating: float = 0.0
    description: str = ""

    lat: float | None = None
    lng: float | None = None

    price: int | None = None


# ============================================================
# HOTEL
# ============================================================

class Hotel(Place):
    price: int = 0


# ============================================================
# RESTAURANT
# ============================================================

class Restaurant(Place):
    cuisine: str | None = None


# ============================================================
# ATTRACTION
# ============================================================

class Attraction(Place):
    visit_time: int | None = None
    category: str | None = None


# ============================================================
# TRANSPORT
# ============================================================

class Transport(BaseModel):
    mode: str = "Local transport"
    duration: str = "Flexible"
    cost: int = 0


# ============================================================
# DAY PLAN
# ============================================================

class DayPlan(BaseModel):
    day: int
    theme: str = "Explore"

    # These can be missing when RAG does not provide
    # enough attractions/restaurants.
    morning: Attraction | None = None
    afternoon: Restaurant | None = None
    evening: Attraction | None = None

    hotel: Hotel | None = None

    transport: Transport = Field(
        default_factory=Transport
    )

    estimated_cost: int = 0

    # --------------------------------------------------------
    # Extra fields returned by planner_engine.py
    # --------------------------------------------------------

    restaurant: Restaurant | None = None

    activities: list[dict] = Field(
        default_factory=list
    )

    attractions: list[dict] = Field(
        default_factory=list
    )

    is_free_day: bool = False


# ============================================================
# ITINERARY
# ============================================================

class Itinerary(BaseModel):
    destination: str
    duration: int
    budget: int

    weather: dict = Field(
        default_factory=dict
    )

    hotel: Hotel | None = None

    days: list[DayPlan] = Field(
        default_factory=list
    )

    # --------------------------------------------------------
    # Additional planner information
    # --------------------------------------------------------

    budget_plan: dict = Field(
        default_factory=dict
    )

    travellers: str | None = None

    interests: list = Field(
        default_factory=list
    )

    notes: str | None = None

    user_prompt: str = ""
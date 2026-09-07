from typing import Literal

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from app.memory.memory_store import get_memory, update_memory
from app.planner.planner_engine import create_itinerary
from app.rag.search import search_destination
from app.services.intent import extract_trip_details
from app.services.llm import stream_trip
from app.services.weather import get_weather


router = APIRouter(
    prefix="/chat",
    tags=["chat"],
)


# ============================================================
# REQUEST MODELS
# ============================================================

class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    messages: list[Message]


# ============================================================
# USER MEMORY
# ============================================================

USER_ID = "default"


# ============================================================
# SAFE STREAM RESPONSE
# ============================================================

def error_stream(message: str) -> StreamingResponse:
    """
    Safely return an error through StreamingResponse.
    """

    safe_message = str(message)

    def generate():
        yield safe_message

    return StreamingResponse(
        generate(),
        media_type="text/plain",
    )


# ============================================================
# CHAT STREAM
# ============================================================

@router.post("/stream")
def chat_stream(req: ChatRequest):

    # ========================================================
    # 0. VALIDATE REQUEST
    # ========================================================

    if not req.messages:

        return error_stream(
            "Please send a message."
        )

    latest = req.messages[-1].content.strip()

    if not latest:

        return error_stream(
            "Please enter a travel request."
        )

    print("\n" + "=" * 80)
    print("TRAVYY CHAT REQUEST")
    print("=" * 80)
    print("USER:", latest)
    print("=" * 80)

    # ========================================================
    # 1. EXTRACT TRIP DETAILS
    # ========================================================

    try:

        trip = extract_trip_details(
            latest
        )

        if not isinstance(
            trip,
            dict,
        ):

            raise ValueError(
                "Trip detail extraction returned an invalid response."
            )

        print("\n" + "=" * 80)
        print("EXTRACTED TRIP DETAILS")
        print("=" * 80)
        print(trip)
        print("=" * 80)

    except Exception as exc:

        error_message = (
            "I couldn't understand the trip details.\n\n"
            f"Error: {str(exc)}"
        )

        print("\n" + "=" * 80)
        print("INTENT EXTRACTION ERROR")
        print("=" * 80)
        print(
            "ERROR:",
            repr(exc),
        )
        print("=" * 80)

        return error_stream(
            error_message
        )

    # ========================================================
    # 2. DESTINATION
    # ========================================================

    city = trip.get(
        "destination"
    )

    # --------------------------------------------------------
    # If destination wasn't detected, try memory.
    # --------------------------------------------------------

    if not city:

        try:

            memory = get_memory(
                USER_ID
            )

            if not isinstance(
                memory,
                dict,
            ):

                memory = {}

            city = memory.get(
                "destination"
            )

            print(
                "\nMEMORY DESTINATION:",
                city,
            )

        except Exception as exc:

            print("\n" + "=" * 80)
            print("MEMORY READ ERROR")
            print("=" * 80)

            print(
                "ERROR:",
                repr(exc),
            )

            print("=" * 80)

            city = None

    # --------------------------------------------------------
    # Still no destination.
    # --------------------------------------------------------

    if not city:

        return error_stream(
            "Please mention a destination.\n\n"
            "For example:\n"
            "Plan a 7 day trip to Kerala with a budget of ₹40,000."
        )

    city = str(
        city
    ).strip()

    if not city:

        return error_stream(
            "Please mention a valid destination."
        )

    # ========================================================
    # 3. DEFAULT VALUES
    # ========================================================

    duration = trip.get(
        "duration"
    )

    budget = trip.get(
        "budget"
    )

    # --------------------------------------------------------
    # Duration
    # --------------------------------------------------------

    if duration is None:

        duration = 3

    try:

        duration = int(
            duration
        )

    except (
        TypeError,
        ValueError,
    ):

        duration = 3

    if duration <= 0:

        duration = 3

    # --------------------------------------------------------
    # Budget
    # --------------------------------------------------------

    if budget is None:

        budget = 30000

    try:

        budget = int(
            budget
        )

    except (
        TypeError,
        ValueError,
    ):

        budget = 30000

    if budget <= 0:

        budget = 30000

    # ========================================================
    # NORMALIZED TRIP
    # ========================================================

    print("\n" + "=" * 80)
    print("NORMALIZED TRIP")
    print("=" * 80)

    print(
        "Destination:",
        city,
    )

    print(
        "Duration:",
        duration,
    )

    print(
        "Budget:",
        budget,
    )

    print(
        "Travellers:",
        trip.get("travellers"),
    )

    print(
        "Interests:",
        trip.get("interests"),
    )

    print(
        "Hotel type:",
        trip.get("hotel_type"),
    )

    print(
        "Transport:",
        trip.get("transport"),
    )

    print(
        "Notes:",
        trip.get("notes"),
    )

    print("=" * 80)

    # ========================================================
    # 4. UPDATE MEMORY
    # ========================================================

    try:

        update_memory(
            USER_ID,
            destination=city,
        )

    except Exception as exc:

        print("\n" + "=" * 80)
        print("MEMORY UPDATE WARNING")
        print("=" * 80)

        print(
            "ERROR:",
            repr(exc),
        )

        print("=" * 80)

    # ========================================================
    # 5. WEATHER
    # ========================================================

    try:

        weather = get_weather(
            city
        )

        print("\n" + "=" * 80)
        print("WEATHER")
        print("=" * 80)

        print(
            weather
        )

        print("=" * 80)

    except Exception as exc:

        print("\n" + "=" * 80)
        print("WEATHER ERROR")
        print("=" * 80)

        print(
            "ERROR:",
            repr(exc),
        )

        print("=" * 80)

        weather = {
            "temperature": None,
            "wind": None,
            "description": "Weather unavailable",
        }

    # ========================================================
    # 6. RAG SEARCH
    # ========================================================

    try:

        rag = search_destination(
            destination=city,
            interests=trip.get(
                "interests"
            ),
            travellers=trip.get(
                "travellers"
            ),
            budget=budget,
        )

        # ----------------------------------------------------
        # Defensive check
        # ----------------------------------------------------

        if not isinstance(
            rag,
            dict,
        ):

            raise ValueError(
                "RAG search returned an invalid response."
            )

        hotels = rag.get(
            "hotels"
        ) or []

        restaurants = rag.get(
            "restaurants"
        ) or []

        attractions = rag.get(
            "attractions"
        ) or []

        # ----------------------------------------------------
        # Defensive list checks
        # ----------------------------------------------------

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

        print("\n" + "=" * 80)
        print("RAG RESULT")
        print("=" * 80)

        print(
            "Hotels:",
            len(hotels),
        )

        print(
            "Restaurants:",
            len(restaurants),
        )

        print(
            "Attractions:",
            len(attractions),
        )

        print("=" * 80)

    except Exception as exc:

        error_message = (
            "I couldn't load destination data for this trip.\n\n"
            f"Destination: {city}\n"
            f"Backend error: {str(exc)}"
        )

        print("\n" + "=" * 80)
        print("RAG ERROR")
        print("=" * 80)

        print(
            "ERROR:",
            repr(exc),
        )

        print("=" * 80)

        return error_stream(
            error_message
        )

    # ========================================================
    # 7. PLANNER
    # ========================================================

    try:

        print("\n" + "=" * 80)
        print("STARTING PLANNER")
        print("=" * 80)

        print(
            "Destination:",
            city,
        )

        print(
            "Duration:",
            duration,
        )

        print(
            "Budget:",
            budget,
        )

        print(
            "Travellers:",
            trip.get(
                "travellers"
            ),
        )

        print(
            "Hotel count:",
            len(hotels),
        )

        print(
            "Restaurant count:",
            len(restaurants),
        )

        print(
            "Attraction count:",
            len(attractions),
        )

        print("=" * 80)

        itinerary = create_itinerary(
            destination=city,
            duration=duration,
            budget=budget,
            weather=weather,
            hotels=hotels,
            restaurants=restaurants,
            attractions=attractions,
            travellers=trip.get(
                "travellers"
            ),
            interests=trip.get(
                "interests"
            ),
            hotel_type=trip.get(
                "hotel_type"
            ),
            transport_preference=trip.get(
                "transport"
            ),
            notes=trip.get(
                "notes"
            ),
            user_prompt=latest,
        )

        # ----------------------------------------------------
        # Defensive check
        # ----------------------------------------------------

        if not isinstance(
            itinerary,
            dict,
        ):

            raise ValueError(
                "Planner returned an invalid itinerary."
            )

        # ----------------------------------------------------
        # Validate days
        # ----------------------------------------------------

        days = itinerary.get(
            "days"
        )

        if not isinstance(
            days,
            list,
        ):

            raise ValueError(
                "Planner returned invalid days data."
            )

        if len(days) == 0:

            raise ValueError(
                "Planner returned an itinerary with no days."
            )

        print("\n" + "=" * 80)
        print("ITINERARY CREATED")
        print("=" * 80)

        print(
            "Destination:",
            itinerary.get(
                "destination"
            ),
        )

        print(
            "Duration:",
            itinerary.get(
                "duration"
            ),
        )

        print(
            "Budget:",
            itinerary.get(
                "budget"
            ),
        )

        print(
            "Days:",
            len(days),
        )

        print("=" * 80)

    except Exception as exc:

        # ====================================================
        # IMPORTANT DEBUG INFORMATION
        # ====================================================

        import traceback

        error_message = (
            "I found the destination data, but I couldn't "
            "build the itinerary.\n\n"
            f"Backend error: {str(exc)}"
        )

        print("\n" + "=" * 80)
        print("PLANNER ERROR")
        print("=" * 80)

        print(
            "ERROR TYPE:",
            type(exc).__name__,
        )

        print(
            "ERROR:",
            repr(exc),
        )

        print("\nFULL TRACEBACK:")

        traceback.print_exc()

        print("=" * 80)

        return error_stream(
            error_message
        )

    # ========================================================
    # 8. READ MEMORY FOR LLM CONTEXT
    # ========================================================

    try:

        memory = get_memory(
            USER_ID
        )

        if not isinstance(
            memory,
            dict,
        ):

            memory = {}

    except Exception as exc:

        print("\n" + "=" * 80)
        print("MEMORY READ WARNING")
        print("=" * 80)

        print(
            "ERROR:",
            repr(exc),
        )

        print("=" * 80)

        memory = {}

    # ========================================================
    # 9. BUILD LLM CONTEXT
    # ========================================================

    context = {
        "trip": trip,
        "weather": weather,
        "itinerary": itinerary,
        "memory": memory,
    }

    # ========================================================
    # 10. STREAM LLM RESPONSE
    # ========================================================

    try:

        generator = stream_trip(
            req.messages,
            context,
        )

        if generator is None:

            raise ValueError(
                "LLM stream returned no response."
            )

        return StreamingResponse(
            generator,
            media_type="text/plain",
        )

    except Exception as exc:

        error_message = (
            "The itinerary was created, but the AI response "
            "could not be generated.\n\n"
            f"LLM error: {str(exc)}"
        )

        print("\n" + "=" * 80)
        print("LLM ERROR")
        print("=" * 80)

        print(
            "ERROR TYPE:",
            type(exc).__name__,
        )

        print(
            "ERROR:",
            repr(exc),
        )

        print("=" * 80)

        return error_stream(
            error_message
        )
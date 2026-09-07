import json
import os
import pprint

import requests


OLLAMA_URL = os.getenv(
    "OLLAMA_URL",
    "http://localhost:11434/api/chat",
)

MODEL = os.getenv(
    "MODEL",
    "qwen2.5:7b",
)


SYSTEM_PROMPT = """
You are Travyy AI, an AI travel assistant.

The backend has already generated the travel itinerary.

Your job is ONLY to present the supplied itinerary clearly and naturally.

IMPORTANT RULES:

1. NEVER create a new itinerary.
2. NEVER invent places.
3. NEVER invent hotels.
4. NEVER invent restaurants.
5. NEVER change place names.
6. NEVER change prices.
7. NEVER calculate new prices.
8. NEVER change the number of days.
9. NEVER change the number of travellers.
10. Use ONLY the information supplied by the backend.
11. If information is missing, say "Not specified".
12. Keep the response concise but attractive.
13. Use emojis naturally.
14. Use Markdown.
15. Do not repeat the same attraction unnecessarily.
16. Do not write "Lunch at Free Time" when a restaurant is provided.
17. If a restaurant is provided, show its actual name.
18. Keep each day's information clearly separated.
19. The backend's "Estimated Day Cost" is the authoritative total cost for that day.
20. The backend's "Restaurant Total Cost" is the authoritative total food cost for all travellers.
21. The backend's "Restaurant Price Per Person" is the estimated food price for one person.
22. NEVER multiply, divide, add, or otherwise modify any supplied cost.
23. Display the exact costs supplied by the backend.
24. The hotel price is the price per night.
25. Restaurant price per person and restaurant total cost are different values. Show both when supplied.
26. The final budget summary supplied by the backend is authoritative.
27. If a final budget summary is supplied, show the total estimated trip cost and remaining budget exactly as supplied.

FORMAT:

# 🌴 Trip Summary

**Destination:** ...
**Duration:** ... days
**Budget:** ₹...
**Temperature:** ...°C
**Wind:** ... km/h
**Travellers:** ...

---

# 🗓️ Daily Itinerary

## DAY 1 — [Theme]

### 🌅 Morning
📍 [place]
Location: [location]

### 🍽️ Afternoon
🍴 [restaurant]
Location: [location]

**Price per person:** ₹[price]
**Total food cost:** ₹[total_cost]

### 🌇 Evening
📍 [place]
Location: [location]

### 🚕 Transport
[mode]
Duration: [duration]
Cost: ₹[cost]

### 🏨 Hotel
[hotel name]
Location: [location]
Cost: ₹[price] per night

### 💰 Estimated Day Cost
₹[estimated_cost]

---

Repeat for every day.

Then provide:

# 💰 Trip Budget Summary

**Total Budget:** ₹[total_budget]
**Estimated Total:** ₹[estimated_total]
**Remaining Budget:** ₹[remaining_budget]

**Hotel:** ₹[hotel]
**Food:** ₹[food]
**Transport:** ₹[transport]
**Activities:** ₹[activities]

---

# 🏨 Hotels

- hotel

# 🍴 Restaurants

- restaurant

# 📍 Attractions

- attraction

# 🎒 Packing Tips

- tip

# 🌤️ Best Time to Visit

...

# 💡 Important Advice

- advice

Do not add information that is not supplied by the backend.
"""


def build_messages(messages, context=None):

    chat = [
        {
            "role": "system",
            "content": SYSTEM_PROMPT,
        }
    ]

    if context:

        itinerary = context.get(
            "itinerary",
            {},
        )

        weather = itinerary.get(
            "weather",
            {},
        )

        # ========================================================
        # TRIP SUMMARY
        # ========================================================

        text = f"""
TRIP SUMMARY

Destination: {itinerary.get("destination", "Not specified")}

Duration: {itinerary.get("duration", "Not specified")} days

Budget: ₹{itinerary.get("budget", "Not specified")}

Travellers: {itinerary.get("travellers", "Not specified")}

Temperature: {weather.get("temperature", "Not specified")}°C

Wind: {weather.get("wind", "Not specified")} km/h

"""

        # ========================================================
        # ITINERARY
        # ========================================================

        text += "\nDAILY ITINERARY\n"

        hotels = set()
        restaurants = set()
        attractions = set()

        for day in itinerary.get("days", []):

            day_number = day.get(
                "day",
                "?",
            )

            theme = day.get(
                "theme",
                "Explore",
            )

            # ----------------------------------------------------
            # Morning
            # ----------------------------------------------------

            morning = day.get(
                "morning"
            )

            if morning:

                morning_name = morning.get(
                    "name",
                    "Not specified",
                )

                morning_location = morning.get(
                    "location",
                    "",
                )

                attractions.add(
                    morning_name
                )

            else:

                morning_name = "Free Time"
                morning_location = ""

            # ----------------------------------------------------
            # Afternoon / Restaurant
            # ----------------------------------------------------

            restaurant = day.get(
                "restaurant"
            )

            if not restaurant:

                restaurant = day.get(
                    "afternoon"
                )

            if restaurant:

                restaurant_name = restaurant.get(
                    "name",
                    "Not specified",
                )

                restaurant_location = restaurant.get(
                    "location",
                    "",
                )

                # Price per person
                restaurant_price_per_person = safe_context_price(
                    restaurant.get(
                        "price",
                        0,
                    )
                )

                # Total cost for all travellers
                restaurant_total_cost = safe_context_price(
                    restaurant.get(
                        "total_cost",
                        0,
                    )
                )

                restaurants.add(
                    restaurant_name
                )

            else:

                restaurant_name = "Free Time"
                restaurant_location = ""
                restaurant_price_per_person = 0
                restaurant_total_cost = 0

            # ----------------------------------------------------
            # Evening
            # ----------------------------------------------------

            evening = day.get(
                "evening"
            )

            if evening:

                evening_name = evening.get(
                    "name",
                    "Not specified",
                )

                evening_location = evening.get(
                    "location",
                    "",
                )

                attractions.add(
                    evening_name
                )

            else:

                evening_name = "Free Time"
                evening_location = ""

            # ----------------------------------------------------
            # Hotel
            # ----------------------------------------------------

            hotel = day.get(
                "hotel"
            )

            if hotel:

                hotel_name = hotel.get(
                    "name",
                    "Not specified",
                )

                hotel_location = hotel.get(
                    "location",
                    "",
                )

                hotel_price = safe_context_price(
                    hotel.get(
                        "price",
                        0,
                    )
                )

                hotels.add(
                    hotel_name
                )

            else:

                hotel_name = "Not specified"
                hotel_location = ""
                hotel_price = 0

            # ----------------------------------------------------
            # Transport
            # ----------------------------------------------------

            transport = day.get(
                "transport",
                {},
            )

            transport_mode = transport.get(
                "mode",
                "Not specified",
            )

            transport_duration = transport.get(
                "duration",
                "Not specified",
            )

            transport_cost = safe_context_price(
                transport.get(
                    "cost",
                    0,
                )
            )

            # ----------------------------------------------------
            # Estimated day cost
            # ----------------------------------------------------

            estimated_cost = safe_context_price(
                day.get(
                    "estimated_cost",
                    0,
                )
            )

            # ----------------------------------------------------
            # Cost breakdown
            # ----------------------------------------------------

            cost_breakdown = day.get(
                "cost_breakdown",
                {},
            )

            day_hotel_cost = safe_context_price(
                cost_breakdown.get(
                    "hotel",
                    hotel_price,
                )
            )

            day_food_cost = safe_context_price(
                cost_breakdown.get(
                    "food",
                    restaurant_total_cost,
                )
            )

            day_transport_cost = safe_context_price(
                cost_breakdown.get(
                    "transport",
                    transport_cost,
                )
            )

            day_activity_cost = safe_context_price(
                cost_breakdown.get(
                    "activities",
                    0,
                )
            )

            # ----------------------------------------------------
            # Add day
            # ----------------------------------------------------

            text += f"""

DAY {day_number}

Theme:
{theme}

Morning:
{morning_name}

Morning Location:
{morning_location}

Afternoon Restaurant:
{restaurant_name}

Restaurant Location:
{restaurant_location}

Restaurant Price Per Person:
₹{restaurant_price_per_person}

Restaurant Total Cost:
₹{restaurant_total_cost}

Evening:
{evening_name}

Evening Location:
{evening_location}

Transport:
{transport_mode}

Transport Duration:
{transport_duration}

Transport Cost:
₹{transport_cost}

Hotel:
{hotel_name}

Hotel Location:
{hotel_location}

Hotel Price:
₹{hotel_price} per night

COST BREAKDOWN

Hotel Cost:
₹{day_hotel_cost}

Food Cost:
₹{day_food_cost}

Transport Cost:
₹{day_transport_cost}

Activity Cost:
₹{day_activity_cost}

Estimated Day Cost:
₹{estimated_cost}

"""

        # ========================================================
        # FINAL BUDGET SUMMARY
        # ========================================================

        budget_summary = itinerary.get(
            "budget_summary",
            {},
        )

        if budget_summary:

            text += f"""

FINAL BUDGET SUMMARY

Total Budget:
₹{safe_context_price(
    budget_summary.get(
        "total_budget",
        itinerary.get(
            "budget",
            0,
        ),
    )
)}

Estimated Total:
₹{safe_context_price(
    budget_summary.get(
        "estimated_total",
        0,
    )
)}

Remaining Budget:
₹{safe_context_price(
    budget_summary.get(
        "remaining_budget",
        0,
    )
)}

Hotel Total:
₹{safe_context_price(
    budget_summary.get(
        "hotel",
        0,
    )
)}

Food Total:
₹{safe_context_price(
    budget_summary.get(
        "food",
        0,
    )
)}

Transport Total:
₹{safe_context_price(
    budget_summary.get(
        "transport",
        0,
    )
)}

Activities Total:
₹{safe_context_price(
    budget_summary.get(
        "activities",
        0,
    )
)}

"""

        # ========================================================
        # HOTELS
        # ========================================================

        text += "\nHOTELS\n"

        for hotel_name in sorted(hotels):

            text += f"- {hotel_name}\n"

        # ========================================================
        # RESTAURANTS
        # ========================================================

        text += "\nRESTAURANTS\n"

        for restaurant_name in sorted(restaurants):

            text += f"- {restaurant_name}\n"

        # ========================================================
        # ATTRACTIONS
        # ========================================================

        text += "\nATTRACTIONS\n"

        for attraction_name in sorted(attractions):

            text += f"- {attraction_name}\n"

        # ========================================================
        # ADD CONTEXT
        # ========================================================

        chat.append(
            {
                "role": "system",
                "content": text,
            }
        )

    # ============================================================
    # LATEST USER MESSAGE
    # ============================================================

    latest_user = None

    for message in reversed(messages):

        if message.role == "user":

            latest_user = message
            break

    if latest_user:

        chat.append(
            {
                "role": "user",
                "content": latest_user.content,
            }
        )

    return chat


# ============================================================
# SAFE CONTEXT PRICE
# ============================================================

def safe_context_price(
    value,
    default=0,
):
    """
    Safely read a numeric cost from planner output.

    This function does NOT calculate or modify costs.
    It only prevents malformed values from breaking
    the LLM prompt.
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
# STREAM TRIP
# ============================================================

def stream_trip(
    messages,
    context=None,
):

    payload = {
        "model": MODEL,
        "messages": build_messages(
            messages,
            context,
        ),
        "stream": True,
    }

    print("=" * 80)
    print("FINAL PROMPT")
    pprint.pp(payload)
    print("=" * 80)

    response = requests.post(
        OLLAMA_URL,
        json=payload,
        stream=True,
        timeout=600,
    )

    if response.status_code != 200:

        raise Exception(
            response.text
        )

    for line in response.iter_lines():

        if not line:
            continue

        try:

            obj = json.loads(
                line.decode()
            )

            if "message" in obj:

                content = obj[
                    "message"
                ].get(
                    "content",
                    "",
                )

                if content:

                    yield content

        except Exception as error:

            print(
                "Streaming error:",
                error,
            )
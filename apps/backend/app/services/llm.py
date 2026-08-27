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
7. NEVER change the number of days.
8. Use ONLY the information supplied by the backend.
9. If information is missing, say "Not specified".
10. Keep the response concise but attractive.
11. Use emojis naturally.
12. Use Markdown.
13. Do not repeat the same attraction unnecessarily.
14. Do not write "Lunch at Free Time" when a restaurant is provided.
15. If a restaurant is provided, show its actual name.
16. Keep each day's information clearly separated.

FORMAT:

# 🌴 Trip Summary

**Destination:** ...
**Duration:** ... days
**Budget:** ₹...
**Temperature:** ...°C
**Wind:** ... km/h

---

# 🗓️ Daily Itinerary

## DAY 1 — [Theme]

### 🌅 Morning
📍 [place]

### 🍽️ Afternoon
🍴 [restaurant]

### 🌇 Evening
📍 [place]

### 🚕 Transport
[mode] • [duration] • ₹[cost]

### 🏨 Hotel
[hotel name]

### 💰 Estimated Cost
₹[cost]

---

Repeat for every day.

Then provide:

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
                "?"
            )

            theme = day.get(
                "theme",
                "Explore"
            )

            # ----------------------------------------------------
            # Morning
            # ----------------------------------------------------

            morning = day.get("morning")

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

                restaurant_price = restaurant.get(
                    "price",
                    0,
                )

                restaurants.add(
                    restaurant_name
                )

            else:

                restaurant_name = "Free Time"
                restaurant_location = ""
                restaurant_price = 0

            # ----------------------------------------------------
            # Evening
            # ----------------------------------------------------

            evening = day.get("evening")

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

            hotel = day.get("hotel")

            if hotel:

                hotel_name = hotel.get(
                    "name",
                    "Not specified",
                )

                hotel_location = hotel.get(
                    "location",
                    "",
                )

                hotel_price = hotel.get(
                    "price",
                    0,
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

            transport_cost = transport.get(
                "cost",
                0,
            )

            # ----------------------------------------------------
            # Estimated cost
            # ----------------------------------------------------

            estimated_cost = day.get(
                "estimated_cost",
                0,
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

Restaurant Price:
₹{restaurant_price}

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

Estimated Day Cost:
₹{estimated_cost}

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
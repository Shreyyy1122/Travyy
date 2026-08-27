def extract_preferences(message: str):
    text = message.lower()

    memory = {}

    # Travel Style
    if "budget" in text:
        memory["travel_style"] = "budget"

    if "luxury" in text:
        memory["travel_style"] = "luxury"

    # Transport
    if "train" in text:
        memory["transport"] = "train"

    if "flight" in text or "plane" in text:
        memory["transport"] = "flight"

    if "car" in text:
        memory["transport"] = "car"

    # Destination Preference
    if "mountain" in text:
        memory["favorite_destination"] = "mountains"

    if "beach" in text:
        memory["favorite_destination"] = "beaches"

    if "hill station" in text:
        memory["favorite_destination"] = "hill stations"

    # Trip Type
    if "solo" in text:
        memory["trip_type"] = "solo"

    if "family" in text:
        memory["trip_type"] = "family"

    if "friends" in text:
        memory["trip_type"] = "friends"

    # Food
    if "vegetarian" in text:
        memory["food_preference"] = "vegetarian"

    if "non vegetarian" in text:
        memory["food_preference"] = "non vegetarian"

    if "south indian" in text:
        memory["food_preference"] = "south indian"

    return memory
import re


def parse_profile(text: str):

    text = text.lower()

    profile = {
        "group": "solo",
        "interests": [],
    }

    if "couple" in text:
        profile["group"] = "couple"

    elif "family" in text:
        profile["group"] = "family"

    elif "friends" in text:
        profile["group"] = "friends"

    elif "senior" in text:
        profile["group"] = "senior"

    interests = {
        "beach": [
            "beach",
            "sea",
            "sunset",
        ],
        "food": [
            "food",
            "restaurant",
            "cuisine",
        ],
        "adventure": [
            "adventure",
            "trek",
            "rafting",
            "hiking",
        ],
        "nature": [
            "nature",
            "waterfall",
            "forest",
        ],
        "shopping": [
            "shopping",
            "market",
        ],
        "heritage": [
            "heritage",
            "history",
            "fort",
            "museum",
            "church",
            "temple",
        ],
        "luxury": [
            "luxury",
            "premium",
        ],
        "nightlife": [
            "nightlife",
            "party",
            "club",
        ],
    }

    for key, words in interests.items():

        if any(word in text for word in words):
            profile["interests"].append(key)

    return profile
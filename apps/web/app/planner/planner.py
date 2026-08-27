import re

from app.planner.builder import build_trip


def extract_days(text: str) -> int:
    text = text.lower()

    match = re.search(r"(\d+)\s*day", text)

    if match:
        return int(match.group(1))

    return 3


def extract_budget(text: str) -> int:
    text = text.replace(",", "")

    match = re.search(r"(\d{4,7})", text)

    if match:
        return int(match.group(1))

    return 30000


def create_plan(
    destination,
    user_message,
    hotels,
    restaurants,
    attractions,
):
    days = extract_days(user_message)
    budget = extract_budget(user_message)

    return build_trip(
        destination=destination,
        days=days,
        budget=budget,
        hotels=hotels,
        restaurants=restaurants,
        attractions=attractions,
    )
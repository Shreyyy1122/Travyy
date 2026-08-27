from math import radians, sin, cos, sqrt, atan2

EARTH_RADIUS = 6371


def haversine(lat1, lon1, lat2, lon2):
    lat1 = radians(lat1)
    lon1 = radians(lon1)
    lat2 = radians(lat2)
    lon2 = radians(lon2)

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        sin(dlat / 2) ** 2
        + cos(lat1)
        * cos(lat2)
        * sin(dlon / 2) ** 2
    )

    c = 2 * atan2(sqrt(a), sqrt(1 - a))

    return EARTH_RADIUS * c


def nearest_place(current, places, used):
    nearest = None
    nearest_distance = float("inf")

    for place in places:

        if place["name"] in used:
            continue

        if (
            current.get("lat") is None
            or current.get("lng") is None
            or place.get("lat") is None
            or place.get("lng") is None
        ):
            continue

        distance = haversine(
            current["lat"],
            current["lng"],
            place["lat"],
            place["lng"],
        )

        if distance < nearest_distance:
            nearest_distance = distance
            nearest = place

    return nearest


def estimate_transport(place1, place2):
    """
    Estimate transport between two attractions.
    """

    if (
        place1.get("lat") is None
        or place1.get("lng") is None
        or place2.get("lat") is None
        or place2.get("lng") is None
    ):
        distance = 8
    else:
        distance = haversine(
            place1["lat"],
            place1["lng"],
            place2["lat"],
            place2["lng"],
        )

    if distance < 2:
        return {
            "mode": "Walk",
            "duration": "15 mins",
            "cost": 0,
        }

    if distance < 10:
        return {
            "mode": "Bike",
            "duration": "20 mins",
            "cost": 200,
        }

    if distance < 30:
        return {
            "mode": "Cab",
            "duration": "35 mins",
            "cost": 600,
        }

    return {
        "mode": "Car",
        "duration": "60 mins",
        "cost": 1200,
    }
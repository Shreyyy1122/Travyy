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
        + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2
    )

    c = 2 * atan2(sqrt(a), sqrt(1 - a))

    return EARTH_RADIUS * c


def nearest_places(start, places, limit=3):

    if start.get("lat") is None:
        return places[:limit]

    ranked = []

    for place in places:

        if place["name"] == start["name"]:
            continue

        if place.get("lat") is None:
            continue

        distance = haversine(
            start["lat"],
            start["lng"],
            place["lat"],
            place["lng"],
        )

        ranked.append((distance, place))

    ranked.sort(key=lambda x: x[0])

    return [p for _, p in ranked[:limit]]
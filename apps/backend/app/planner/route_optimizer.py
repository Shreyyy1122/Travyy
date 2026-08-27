from collections import defaultdict


def optimize_route(attractions):

    grouped = defaultdict(list)

    for place in attractions:
        grouped[place.get("location", "Unknown")].append(place)

    ordered = []

    for location in sorted(grouped.keys()):
        ordered.extend(grouped[location])

    return ordered
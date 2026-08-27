def format_itinerary(plan: dict) -> str:

    md = []

    md.append("# Trip Summary\n")

    md.append(f"**Destination:** {plan['destination']}")
    md.append(f"**Duration:** {plan['duration']} days")
    md.append(f"**Budget:** ₹{plan['budget']}\n")

    md.append("---\n")

    for day in plan["days"]:

        md.append(f"## Day {day['day']}\n")

        md.append(f"**Area:** {day['location']}\n")

        attractions = day["attractions"]

        if len(attractions) >= 1:
            md.append(f"**Morning:** {attractions[0]['name']}")

        if len(attractions) >= 2:
            md.append(f"**Afternoon:** {attractions[1]['name']}")

        if len(attractions) >= 3:
            md.append(f"**Evening:** {attractions[2]['name']}")
        else:
            md.append(
                f"**Evening:** Dinner at {day['restaurant']['name']}"
            )

        md.append(f"**Restaurant:** {day['restaurant']['name']}")
        md.append(f"**Hotel:** {day['hotel']['name']}")

        md.append("")

        estimated = (
            day["hotel"]["price"] // plan["duration"]
        ) + 1500

        md.append(f"**Estimated Cost:** ₹{estimated}")

        md.append("\n---\n")

    md.append("## Hotel\n")
    md.append(
        f"- {plan['hotel']['name']} ({plan['hotel']['location']})"
    )

    md.append("\n## Restaurants\n")

    restaurants = set()

    for day in plan["days"]:
        restaurants.add(day["restaurant"]["name"])

    for r in sorted(restaurants):
        md.append(f"- {r}")

    md.append("\n## Attractions\n")

    seen = set()

    for day in plan["days"]:
        for place in day["attractions"]:
            if place["name"] not in seen:
                md.append(f"- {place['name']}")
                seen.add(place["name"])

    md.append("\n## Packing Tips\n")

    md.append("- Comfortable shoes")
    md.append("- Sunscreen")
    md.append("- Water bottle")
    md.append("- Light clothing")

    md.append("\n## Best Time to Visit\n")

    md.append(
        "October to March offers the most pleasant weather."
    )

    md.append("\n## Important Advice\n")

    md.append(
        "- Book hotels in advance.\n"
        "- Keep digital copies of important documents.\n"
        "- Carry cash for local markets."
    )

    return "\n".join(md)
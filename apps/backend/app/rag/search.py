from app.rag.vector_store import collection


def score_item(item, interests=None, travellers=None):
    score = item.get("rating", 0) * 10

    description = (
        item.get("description", "")
        + " "
        + item.get("category", "")
        + " "
        + item.get("name", "")
    ).lower()

    if interests:
        for interest in interests:
            if interest.lower() in description:
                score += 30

    if travellers:

        traveller = travellers.lower()

        if traveller == "family":

            for word in [
                "family",
                "kids",
                "park",
                "beach",
                "safe",
                "resort",
            ]:
                if word in description:
                    score += 10

        elif traveller == "couple":

            for word in [
                "romantic",
                "sunset",
                "luxury",
                "view",
                "cafe",
            ]:
                if word in description:
                    score += 10

        elif traveller == "solo":

            for word in [
                "hostel",
                "adventure",
                "trek",
                "backpacker",
                "cafe",
            ]:
                if word in description:
                    score += 10

    return score


def search_destination(
    destination: str,
    interests=None,
    travellers=None,
    budget=None,
):

    destination = destination.lower().strip()

    results = collection.query(
        query_texts=[
            f"""
            {destination}
            attractions
            hotels
            restaurants
            tourism
            """
        ],
        n_results=200,
    )

    hotels = []
    restaurants = []
    attractions = []

    seen = set()

    print("\n" + "=" * 80)
    print("RAW CHROMADB RESULTS")
    print("=" * 80)
    print(f"Returned Documents : {len(results['metadatas'][0])}")

    for metadata in results["metadatas"][0]:

        print(metadata)

        item = dict(metadata)

        city = item.get("city", "").lower().strip()

        if city != destination:
            continue

        key = (
            item.get("type"),
            item.get("name"),
        )

        if key in seen:
            continue

        seen.add(key)

        item["score"] = score_item(
            item,
            interests,
            travellers,
        )

        item_type = item.get("type", "").lower()

        if item_type == "hotel":

            if budget:

                if budget <= 15000:

                    if item.get("price", 999999) > 5000:
                        continue

                elif budget <= 40000:

                    if item.get("price", 999999) > 15000:
                        continue

            hotels.append(item)

        elif item_type == "restaurant":

            restaurants.append(item)

        elif item_type == "attraction":

            attractions.append(item)

    hotels.sort(
        key=lambda x: (
            x["score"],
            x.get("rating", 0),
        ),
        reverse=True,
    )

    restaurants.sort(
        key=lambda x: (
            x["score"],
            x.get("rating", 0),
        ),
        reverse=True,
    )

    attractions.sort(
        key=lambda x: (
            x["score"],
            x.get("rating", 0),
        ),
        reverse=True,
    )

    print("\n" + "=" * 80)
    print("FILTERED RESULTS")
    print("=" * 80)
    print("Hotels      :", len(hotels))
    print("Restaurants :", len(restaurants))
    print("Attractions :", len(attractions))
    print("=" * 80)

    if hotels:
        print("\nSample Hotel:")
        print(hotels[0]["name"])

    if restaurants:
        print("\nSample Restaurant:")
        print(restaurants[0]["name"])

    if attractions:
        print("\nSample Attraction:")
        print(attractions[0]["name"])

    return {
        "hotels": hotels[:8],
        "restaurants": restaurants[:12],
        "attractions": attractions[:25],
    }
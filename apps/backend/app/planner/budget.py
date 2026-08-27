def allocate_budget(total_budget: int, duration: int):

    hotel_budget = int(total_budget * 0.45)

    food_budget = int(total_budget * 0.20)

    transport_budget = int(total_budget * 0.15)

    activity_budget = int(total_budget * 0.20)

    return {
        "hotel_total": hotel_budget,
        "food_total": food_budget,
        "transport_total": transport_budget,
        "activity_total": activity_budget,
        "hotel_per_day": hotel_budget // duration,
        "food_per_day": food_budget // duration,
        "transport_per_day": transport_budget // duration,
        "activity_per_day": activity_budget // duration,
    }
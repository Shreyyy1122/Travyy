from __future__ import annotations


def allocate_budget(
    total_budget: int,
    duration: int,
    travellers: int = 1,
) -> dict:
    """
    Allocate the TOTAL trip budget.

    Important:
    - total_budget represents the budget for the entire trip.
    - It is NOT a per-person budget.
    - All generated costs must stay within total_budget.
    """

    total_budget = max(int(total_budget or 0), 0)
    duration = max(int(duration or 1), 1)
    travellers = max(int(travellers or 1), 1)

    # Keep a small safety buffer.
    buffer_total = int(total_budget * 0.10)

    usable_budget = total_budget - buffer_total

    # Budget distribution of usable budget.
    hotel_total = int(usable_budget * 0.45)
    food_total = int(usable_budget * 0.25)
    transport_total = int(usable_budget * 0.15)

    # Remaining amount goes to activities.
    activity_total = (
        usable_budget
        - hotel_total
        - food_total
        - transport_total
    )

    hotel_per_day = hotel_total // duration
    food_per_day = food_total // duration
    transport_per_day = transport_total // duration
    activity_per_day = activity_total // duration

    return {
        # Original trip information
        "total_budget": total_budget,
        "duration": duration,
        "travellers": travellers,

        # Safety
        "buffer_total": buffer_total,
        "usable_budget": usable_budget,

        # Category totals
        "hotel_total": hotel_total,
        "food_total": food_total,
        "transport_total": transport_total,
        "activity_total": activity_total,

        # Daily totals for ALL travellers
        "hotel_per_day": hotel_per_day,
        "food_per_day": food_per_day,
        "transport_per_day": transport_per_day,
        "activity_per_day": activity_per_day,

        # Informational only
        "budget_per_person": total_budget // travellers,
        "budget_per_person_per_day": (
            total_budget // travellers // duration
        ),
    }
from typing import List


HOTELS = {
    "goa": [
        {
            "name": "Taj Fort Aguada Resort & Spa",
            "price": 12000,
            "rating": 4.8,
            "type": "Luxury",
            "area": "Candolim",
        },
        {
            "name": "Novotel Goa Resort",
            "price": 6500,
            "rating": 4.5,
            "type": "Premium",
            "area": "Candolim",
        },
        {
            "name": "Zostel Goa",
            "price": 1200,
            "rating": 4.3,
            "type": "Budget",
            "area": "Anjuna",
        },
    ],

    "kerala": [
        {
            "name": "The Leela Kovalam",
            "price": 9000,
            "rating": 4.9,
            "type": "Luxury",
            "area": "Kovalam",
        },
        {
            "name": "Taj Bekal Resort",
            "price": 10000,
            "rating": 4.8,
            "type": "Luxury",
            "area": "Bekal",
        },
        {
            "name": "Treebo Trend Palm",
            "price": 2800,
            "rating": 4.2,
            "type": "Budget",
            "area": "Kochi",
        },
    ],
}


RESTAURANTS = {
    "goa": [
        {
            "name": "Martin's Corner",
            "rating": 4.7,
            "speciality": "Seafood",
        },
        {
            "name": "Thalassa",
            "rating": 4.8,
            "speciality": "Greek",
        },
    ],

    "kerala": [
        {
            "name": "Paragon Restaurant",
            "rating": 4.8,
            "speciality": "Malabar Cuisine",
        },
        {
            "name": "Villa Maya",
            "rating": 4.7,
            "speciality": "Fine Dining",
        },
    ],
}


ATTRACTIONS = {
    "goa": [
        {
            "name": "Baga Beach",
            "type": "Beach",
        },
        {
            "name": "Fort Aguada",
            "type": "Historic",
        },
        {
            "name": "Dudhsagar Falls",
            "type": "Nature",
        },
    ],

    "kerala": [
        {
            "name": "Kovalam Beach",
            "type": "Beach",
        },
        {
            "name": "Alleppey Backwaters",
            "type": "Nature",
        },
        {
            "name": "Munnar Tea Gardens",
            "type": "Hill Station",
        },
    ],
}


def hotels(city: str) -> List[dict]:
    return HOTELS.get(city.lower(), [])


def restaurants(city: str) -> List[dict]:
    return RESTAURANTS.get(city.lower(), [])


def attractions(city: str) -> List[dict]:
    return ATTRACTIONS.get(city.lower(), [])
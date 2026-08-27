from dataclasses import dataclass
from typing import List


@dataclass
class Hotel:
    name: str
    location: str
    price: int
    rating: float
    description: str


@dataclass
class Restaurant:
    name: str
    location: str
    rating: float
    description: str


@dataclass
class Attraction:
    name: str
    location: str
    rating: float
    description: str


@dataclass
class DayPlan:
    day: int
    morning: str
    afternoon: str
    evening: str
    estimated_cost: int


@dataclass
class TripPlan:
    destination: str
    days: int
    budget: int
    hotel: Hotel | None
    restaurants: List[Restaurant]
    attractions: List[Attraction]
    itinerary: List[DayPlan]
    
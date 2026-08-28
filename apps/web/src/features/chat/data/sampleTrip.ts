import type { TripPlan } from "../types/itinerary";

export const sampleGoaTrip: TripPlan = {
  destination: "Goa",

  duration: 5,

  budget: 25000,

  travellers: 2,

  weather: {
    temperature: 25.5,
    wind: 8.3,
    description: "Sunny",
  },

  days: [
    {
      day: 1,
      title: "Explore",

      morning: {
        name: "Dudhsagar Falls",
        location: "South Goa",
      },

      afternoon: {
        name: "Fisherman's Wharf",
        location: "Cavelossim",
      },

      evening: {
        name: "Basilica of Bom Jesus",
        location: "Old Goa",
      },

      transport: {
        mode: "Bike",
        duration: "20 mins",
        cost: 200,
      },

      hotel: {
        name: "Fairfield by Marriott Goa",
        location: "Anjuna",
      },

      estimatedCost: 4025,
    },

    {
      day: 2,
      title: "Sightseeing",

      morning: {
        name: "Calangute Beach",
        location: "North Goa",
      },

      afternoon: {
        name: "Pousada by the Beach",
        location: "Calangute",
      },

      evening: {
        name: "Candolim Beach",
        location: "North Goa",
      },

      transport: {
        mode: "Bike",
        duration: "20 mins",
        cost: 200,
      },

      hotel: {
        name: "Fairfield by Marriott Goa",
        location: "Anjuna",
      },

      estimatedCost: 4025,
    },

    {
      day: 3,
      title: "Culture",

      morning: {
        name: "Baga Beach",
        location: "North Goa",
      },

      afternoon: {
        name: "Thalassa",
        location: "Siolim",
      },

      evening: {
        name: "Anjuna Beach",
        location: "North Goa",
      },

      transport: {
        mode: "Bike",
        duration: "20 mins",
        cost: 200,
      },

      hotel: {
        name: "Fairfield by Marriott Goa",
        location: "Anjuna",
      },

      estimatedCost: 4025,
    },

    {
      day: 4,
      title: "Nature",

      morning: {
        name: "Chapora Fort",
        location: "Vagator",
      },

      afternoon: {
        name: "Gunpowder",
        location: "Assagao",
      },

      evening: {
        name: "Fort Aguada",
        location: "Candolim",
      },

      transport: {
        mode: "Bike",
        duration: "20 mins",
        cost: 200,
      },

      hotel: {
        name: "Fairfield by Marriott Goa",
        location: "Anjuna",
      },

      estimatedCost: 4025,
    },

    {
      day: 5,
      title: "Relax",

      morning: {
        name: "Vagator Beach",
        location: "North Goa",
      },

      afternoon: {
        name: "Martin's Corner",
        location: "Betalbatim",
      },

      evening: {
        name: "Fontainhas",
        location: "Panaji",
      },

      transport: {
        mode: "Bike",
        duration: "20 mins",
        cost: 200,
      },

      hotel: {
        name: "Fairfield by Marriott Goa",
        location: "Anjuna",
      },

      estimatedCost: 4025,
    },
  ],

  hotels: [
    "Fairfield by Marriott Goa",
  ],

  restaurants: [
    "Fisherman's Wharf",
    "Gunpowder",
    "Martin's Corner",
    "Pousada by the Beach",
    "Thalassa",
  ],

  attractions: [
    "Anjuna Beach",
    "Baga Beach",
    "Basilica of Bom Jesus",
    "Calangute Beach",
    "Candolim Beach",
    "Chapora Fort",
    "Dudhsagar Falls",
    "Fontainhas",
    "Fort Aguada",
    "Vagator Beach",
  ],

  packingTips: [
    "Light and comfortable clothing",
    "Sunscreen",
    "Comfortable walking shoes",
    "Swimsuits",
    "Camera",
  ],

  bestTimeToVisit:
    "Goa is best visited from October to April.",

  importantAdvice: [
    "Always carry some cash as not all places accept credit cards.",
    "Use local transportation to explore better and save money.",
  ],
};
export interface TripLocation {
  name: string;
  location?: string;
}

export interface Transport {
  mode: string;
  duration?: string;
  cost?: number;
}

export interface TripHotel {
  name: string;
  location?: string;
}

export interface TripDay {
  day: number;
  title: string;

  morning: TripLocation;
  afternoon: TripLocation;
  evening: TripLocation;

  transport: Transport;

  hotel: TripHotel;

  estimatedCost: number;

  image?: string;
}

export interface TripWeather {
  temperature?: number | null;
  wind?: number | null;
  description?: string;
}

export interface TripPlan {
  destination: string;

  duration: number;

  budget: number;

  travellers?: number;

  weather: TripWeather;

  days: TripDay[];

  hotels: string[];

  restaurants: string[];

  attractions: string[];

  packingTips: string[];

  bestTimeToVisit?: string;

  importantAdvice: string[];
}
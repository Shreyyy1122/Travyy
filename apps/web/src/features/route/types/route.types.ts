export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type PlaceCategory =
  | "attraction"
  | "restaurant"
  | "hotel";

export interface Place {
  name: string;
  location?: string;
  coordinates: Coordinates;
  category: PlaceCategory;
}

export interface RouteSegment {
  from: Place;
  to: Place;
  distanceKm: number;
}

export interface DayRoute {
  day: number;
  segments: RouteSegment[];
  totalDistanceKm: number;
}
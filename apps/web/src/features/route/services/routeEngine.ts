import type {
  Coordinates,
  DayRoute,
  Place,
  RouteSegment,
} from "../types/route.types";

/**
 * Convert degrees to radians.
 */
function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculate the straight-line geographical distance
 * between two coordinates using the Haversine formula.
 */
export function calculateDistanceKm(
  from: Coordinates,
  to: Coordinates
): number {
  const earthRadiusKm = 6371;

  const latitudeDifference = degreesToRadians(
    to.latitude - from.latitude
  );

  const longitudeDifference = degreesToRadians(
    to.longitude - from.longitude
  );

  const fromLatitude = degreesToRadians(from.latitude);
  const toLatitude = degreesToRadians(to.latitude);

  const a =
    Math.sin(latitudeDifference / 2) *
      Math.sin(latitudeDifference / 2) +
    Math.cos(fromLatitude) *
      Math.cos(toLatitude) *
      Math.sin(longitudeDifference / 2) *
      Math.sin(longitudeDifference / 2);

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  const distance = earthRadiusKm * c;

  return Number(distance.toFixed(2));
}

/**
 * Create one route segment between two places.
 */
export function createRouteSegment(
  from: Place,
  to: Place
): RouteSegment {
  return {
    from,
    to,
    distanceKm: calculateDistanceKm(
      from.coordinates,
      to.coordinates
    ),
  };
}

/**
 * Calculate the complete route for one itinerary day.
 *
 * Example:
 *
 * Hotel
 *   ↓
 * Morning Attraction
 *   ↓
 * Restaurant
 *   ↓
 * Evening Attraction
 *   ↓
 * Hotel
 */
export function calculateDayRoute(
  day: number,
  places: Place[]
): DayRoute {
  const segments: RouteSegment[] = [];

  for (
    let index = 0;
    index < places.length - 1;
    index++
  ) {
    const currentPlace = places[index];
    const nextPlace = places[index + 1];

    segments.push(
      createRouteSegment(
        currentPlace,
        nextPlace
      )
    );
  }

  const totalDistanceKm = Number(
    segments
      .reduce(
        (total, segment) =>
          total + segment.distanceKm,
        0
      )
      .toFixed(2)
  );

  return {
    day,
    segments,
    totalDistanceKm,
  };
}
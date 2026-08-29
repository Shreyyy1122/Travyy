export type TravelCompanion =
  | "solo"
  | "friends"
  | "family"
  | "couple"
  | "religious";

export type BudgetStyle =
  | "budget"
  | "comfortable"
  | "luxury";

export type StayPreference =
  | "hostel"
  | "budget_hotel"
  | "hotel"
  | "resort"
  | "any";

export type TravelPace =
  | "relaxed"
  | "balanced"
  | "packed";

export type TransportPreference =
  | "flight"
  | "train"
  | "road_trip"
  | "any";

export type TravelProfile = {
  userId: string;

  travelCompanion: TravelCompanion | null;

  budgetStyle: BudgetStyle | null;

  stayPreference: StayPreference | null;

  interests: string[];

  travelPace: TravelPace | null;

  transportPreference:
    | TransportPreference
    | null;

  completed: boolean;
};
import type {
  TravelProfile,
} from "../types/travelProfile.types";

const PROFILE_KEY =
  "travyy_travel_profiles";

export default function useTravelProfile() {
  function getProfiles(): TravelProfile[] {
    const stored =
      localStorage.getItem(PROFILE_KEY);

    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }

  function getProfile(
    userId: string
  ): TravelProfile | null {
    const profiles = getProfiles();

    return (
      profiles.find(
        (profile) =>
          profile.userId === userId
      ) || null
    );
  }

  function saveProfile(
    profile: TravelProfile
  ) {
    const profiles = getProfiles();

    const existingIndex =
      profiles.findIndex(
        (item) =>
          item.userId === profile.userId
      );

    if (existingIndex >= 0) {
      profiles[existingIndex] =
        profile;
    } else {
      profiles.push(profile);
    }

    localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify(profiles)
    );
  }

  function hasCompletedProfile(
    userId: string
  ) {
    const profile = getProfile(userId);

    return profile?.completed === true;
  }

  return {
    getProfile,
    saveProfile,
    hasCompletedProfile,
  };
}
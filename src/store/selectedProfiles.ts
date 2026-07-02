import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Platform, UserProfileSummary } from "@/types";

export interface SelectedProfile
  extends Pick<
    UserProfileSummary,
    | "user_id"
    | "username"
    | "url"
    | "picture"
    | "fullname"
    | "is_verified"
    | "followers"
    | "engagement_rate"
    | "engagements"
    | "avg_views"
    | "handle"
  > {
  id: string;
  platform: Platform;
  addedAt: string;
}

interface SelectedProfilesState {
  profiles: SelectedProfile[];
  addProfile: (profile: UserProfileSummary, platform: Platform) => void;
  removeProfile: (profileId: string) => void;
  clearProfiles: () => void;
  isSelected: (profileId: string) => boolean;
}

export function getProfileKey(
  profile: Pick<UserProfileSummary, "user_id" | "username">,
  platform: Platform
): string {
  return `${platform}:${profile.user_id || profile.username}`;
}

function toSelectedProfile(
  profile: UserProfileSummary,
  platform: Platform
): SelectedProfile {
  return {
    id: getProfileKey(profile, platform),
    platform,
    user_id: profile.user_id,
    username: profile.username,
    url: profile.url,
    picture: profile.picture,
    fullname: profile.fullname,
    is_verified: profile.is_verified,
    followers: profile.followers,
    engagement_rate: profile.engagement_rate,
    engagements: profile.engagements,
    avg_views: profile.avg_views,
    handle: profile.handle,
    addedAt: new Date().toISOString(),
  };
}

export const useSelectedProfilesStore = create<SelectedProfilesState>()(
  persist(
    (set, get) => ({
      profiles: [],
      addProfile: (profile, platform) => {
        const id = getProfileKey(profile, platform);

        if (get().profiles.some((selected) => selected.id === id)) {
          return;
        }

        set((state) => ({
          profiles: [toSelectedProfile(profile, platform), ...state.profiles],
        }));
      },
      removeProfile: (profileId) => {
        set((state) => ({
          profiles: state.profiles.filter((profile) => profile.id !== profileId),
        }));
      },
      clearProfiles: () => set({ profiles: [] }),
      isSelected: (profileId) =>
        get().profiles.some((profile) => profile.id === profileId),
    }),
    {
      name: "wobb-selected-profiles",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ profiles: state.profiles }),
    }
  )
);

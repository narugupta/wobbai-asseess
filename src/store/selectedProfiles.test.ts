import { beforeEach, describe, expect, it } from "vitest";
import { getProfileKey, useSelectedProfilesStore } from "@/store/selectedProfiles";
import type { UserProfileSummary } from "@/types";

function makeProfile(overrides: Partial<UserProfileSummary> = {}): UserProfileSummary {
  return {
    user_id: "u1",
    username: "mrbeast",
    url: "https://youtube.com/mrbeast",
    picture: "https://example.com/pic.jpg",
    fullname: "MrBeast",
    is_verified: true,
    followers: 200_000_000,
    engagement_rate: 0.04,
    engagements: 8_000_000,
    avg_views: 50_000_000,
    handle: "mrbeast",
    ...overrides,
  };
}

// Reset the store (and its persisted localStorage snapshot) before every test
// so tests don't leak state into each other.
beforeEach(() => {
  useSelectedProfilesStore.setState({ profiles: [] });
  localStorage.clear();
});

describe("selectedProfiles store", () => {
  it("starts empty", () => {
    expect(useSelectedProfilesStore.getState().profiles).toHaveLength(0);
  });

  it("adds a profile", () => {
    const profile = makeProfile();
    useSelectedProfilesStore.getState().addProfile(profile, "youtube");

    const { profiles } = useSelectedProfilesStore.getState();
    expect(profiles).toHaveLength(1);
    expect(profiles[0]).toMatchObject({
      username: "mrbeast",
      platform: "youtube",
      followers: 200_000_000,
    });
  });

  it("prevents duplicate entries for the same profile + platform", () => {
    const profile = makeProfile();
    const { addProfile } = useSelectedProfilesStore.getState();

    addProfile(profile, "youtube");
    addProfile(profile, "youtube");
    addProfile(profile, "youtube");

    expect(useSelectedProfilesStore.getState().profiles).toHaveLength(1);
  });

  it("treats the same account on different platforms as distinct entries", () => {
    const profile = makeProfile();
    const { addProfile } = useSelectedProfilesStore.getState();

    addProfile(profile, "youtube");
    addProfile(profile, "instagram");

    expect(useSelectedProfilesStore.getState().profiles).toHaveLength(2);
  });

  it("removes a profile by id", () => {
    const profile = makeProfile();
    const { addProfile, removeProfile } = useSelectedProfilesStore.getState();
    addProfile(profile, "youtube");

    const id = useSelectedProfilesStore.getState().profiles[0].id;
    removeProfile(id);

    expect(useSelectedProfilesStore.getState().profiles).toHaveLength(0);
  });

  it("clears all profiles", () => {
    const { addProfile, clearProfiles } = useSelectedProfilesStore.getState();
    addProfile(makeProfile({ user_id: "a" }), "youtube");
    addProfile(makeProfile({ user_id: "b" }), "instagram");

    clearProfiles();

    expect(useSelectedProfilesStore.getState().profiles).toHaveLength(0);
  });

  it("isSelected reflects current membership", () => {
    const profile = makeProfile();
    const key = getProfileKey(profile, "youtube");
    const { addProfile, isSelected } = useSelectedProfilesStore.getState();

    expect(isSelected(key)).toBe(false);
    addProfile(profile, "youtube");
    expect(isSelected(key)).toBe(true);
  });

  it("falls back to username when user_id is missing", () => {
    const profile = makeProfile({ user_id: "" });
    expect(getProfileKey(profile, "tiktok")).toBe("tiktok:mrbeast");
  });

  it("persists selections to localStorage under the expected key", () => {
    useSelectedProfilesStore.getState().addProfile(makeProfile(), "youtube");

    const raw = localStorage.getItem("wobb-selected-profiles");
    expect(raw).not.toBeNull();

    const parsed = JSON.parse(raw as string);
    expect(parsed.state.profiles).toHaveLength(1);
    expect(parsed.state.profiles[0].username).toBe("mrbeast");
  });
});

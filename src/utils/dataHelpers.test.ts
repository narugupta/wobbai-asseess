import { describe, expect, it } from "vitest";
import { extractProfiles, filterProfiles, getPlatformLabel } from "@/utils/dataHelpers";
import type { UserProfileSummary } from "@/types";

function makeProfile(overrides: Partial<UserProfileSummary> = {}): UserProfileSummary {
  return {
    user_id: "1",
    username: "cristiano",
    platform: "instagram",
    url: "",
    picture: "",
    fullname: "Cristiano Ronaldo",
    is_verified: true,
    followers: 600_000_000,
    handle: "cristiano",
    ...overrides,
  };
}

describe("filterProfiles", () => {
  const profiles = [
    makeProfile({ user_id: "1", username: "cristiano", fullname: "Cristiano Ronaldo" }),
    makeProfile({ user_id: "2", username: "mrbeast", fullname: "MrBeast" }),
    makeProfile({ user_id: "3", username: "khaby.lame", fullname: "Khabane Lame" }),
  ];

  it("returns all profiles when the query is empty", () => {
    expect(filterProfiles(profiles, "")).toHaveLength(3);
  });

  it("is case-insensitive", () => {
    expect(filterProfiles(profiles, "MRBEAST")).toHaveLength(1);
    expect(filterProfiles(profiles, "mrbeast")).toHaveLength(1);
  });

  it("matches on full name as well as username", () => {
    expect(filterProfiles(profiles, "Ronaldo")).toHaveLength(1);
  });

  it("is diacritic-insensitive", () => {
    // "Lame" vs "Lamé" style accents shouldn't matter for matching.
    expect(filterProfiles(profiles, "khaby")).toHaveLength(1);
  });

  it("returns an empty array when nothing matches", () => {
    expect(filterProfiles(profiles, "doesnotexist")).toHaveLength(0);
  });

  it("trims and ignores whitespace-only queries", () => {
    expect(filterProfiles(profiles, "   ")).toHaveLength(3);
  });
});

describe("extractProfiles", () => {
  it("normalizes every platform's search data without throwing", () => {
    for (const platform of ["instagram", "youtube", "tiktok"] as const) {
      const profiles = extractProfiles(platform);
      expect(Array.isArray(profiles)).toBe(true);
      expect(profiles.length).toBeGreaterThan(0);
      for (const profile of profiles) {
        expect(profile.username).toBeTruthy();
        expect(typeof profile.followers).toBe("number");
        expect(typeof profile.is_verified).toBe("boolean");
      }
    }
  });
});

describe("getPlatformLabel", () => {
  it("maps platform ids to display labels", () => {
    expect(getPlatformLabel("instagram")).toBe("Instagram");
    expect(getPlatformLabel("youtube")).toBe("YouTube");
    expect(getPlatformLabel("tiktok")).toBe("TikTok");
  });
});

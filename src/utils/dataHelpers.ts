import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";
import type {
  Platform,
  RawUserProfileSummary,
  SearchData,
  UserProfileSummary,
} from "@/types";

const platformData: Record<Platform, SearchData> = {
  instagram: instagramData as SearchData,
  youtube: youtubeData as SearchData,
  tiktok: tiktokData as SearchData,
};

export function getSearchData(platform: Platform): SearchData {
  return platformData[platform];
}

function normalizeSearchText(value: string | undefined): string {
  return (value ?? "")
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function normalizeProfile(
  profile: RawUserProfileSummary,
  platform: Platform
): UserProfileSummary {
  const fallbackUsername =
    profile.username ??
    profile.handle ??
    profile.custom_name ??
    profile.user_id ??
    "unknown";

  return {
    user_id: profile.user_id ?? fallbackUsername,
    username: fallbackUsername,
    platform,
    url: profile.url ?? "",
    picture: profile.picture ?? "",
    fullname: profile.fullname ?? fallbackUsername,
    is_verified: Boolean(profile.is_verified),
    followers: profile.followers ?? 0,
    engagements: profile.engagements,
    engagement_rate: profile.engagement_rate,
    handle: profile.handle,
    avg_views: profile.avg_views,
  };
}

export function extractProfiles(platform: Platform): UserProfileSummary[] {
  const data = getSearchData(platform);
  return data.accounts.map((item) =>
    normalizeProfile(item.account.user_profile, platform)
  );
}

export function filterProfiles(
  profiles: UserProfileSummary[],
  query: string
): UserProfileSummary[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return profiles;

  return profiles.filter((p) => {
    const searchable = [
      p.username,
      p.fullname,
      p.handle,
      p.platform ? getPlatformLabel(p.platform) : undefined,
    ]
      .map(normalizeSearchText)
      .join(" ");

    return searchable.includes(normalizedQuery);
  });
}

export const PLATFORMS: Platform[] = ["instagram", "youtube", "tiktok"];

export function getPlatformLabel(platform: Platform): string {
  if (platform === "instagram") return "Instagram";
  if (platform === "youtube") return "YouTube";
  return "TikTok";
}

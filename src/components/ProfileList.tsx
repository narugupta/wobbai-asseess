import { SearchX } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "@/components/ProfileCard";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  searchQuery: string;
}

export function ProfileList({
  profiles,
  platform,
  searchQuery,
}: ProfileListProps) {
  if (profiles.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-200 bg-white px-6 py-12 text-center">
        <SearchX className="mx-auto size-10 text-gray-300" aria-hidden="true" />
        <p className="mt-4 text-base font-semibold text-gray-950">
          No creators found
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Try a different platform or search term
          {searchQuery ? ` for "${searchQuery}"` : ""}.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {profiles.map((profile) => (
        <ProfileCard
          key={`${platform}-${profile.user_id}`}
          profile={profile}
          platform={platform}
        />
      ))}
    </div>
  );
}

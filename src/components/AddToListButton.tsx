import { Check, Plus } from "lucide-react";
import type { MouseEvent } from "react";
import type { Platform, UserProfileSummary } from "@/types";
import {
  getProfileKey,
  useSelectedProfilesStore,
} from "@/store/selectedProfiles";

interface AddToListButtonProps {
  profile: UserProfileSummary;
  platform: Platform;
  compact?: boolean;
  className?: string;
}

export function AddToListButton({
  profile,
  platform,
  compact = false,
  className = "",
}: AddToListButtonProps) {
  const profileId = getProfileKey(profile, platform);
  const isSelected = useSelectedProfilesStore((state) =>
    state.profiles.some((selected) => selected.id === profileId)
  );
  const addProfile = useSelectedProfilesStore((state) => state.addProfile);
  const Icon = isSelected ? Check : Plus;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    if (!isSelected) {
      addProfile(profile, platform);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isSelected}
      aria-label={
        isSelected
          ? `${profile.fullname} is already in your selected list`
          : `Add ${profile.fullname} to selected list`
      }
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
        isSelected
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-gray-900 bg-gray-950 text-white shadow-sm hover:-translate-y-0.5 hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-sky-500"
      } ${compact ? "size-10 px-0" : ""} ${className}`}
      title={isSelected ? "Already added" : "Add to list"}
    >
      <Icon className="size-4" aria-hidden="true" />
      {!compact && <span>{isSelected ? "Added" : "Add to List"}</span>}
    </button>
  );
}

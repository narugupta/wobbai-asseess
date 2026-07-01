import { ExternalLink, Trash2, UsersRound, X } from "lucide-react";
import { Link } from "react-router-dom";
import { PlatformBadge } from "@/components/PlatformBadge";
import { useSelectedProfilesStore } from "@/store/selectedProfiles";
import { formatCompactNumber } from "@/utils/formatters";

interface SelectedProfilesPanelProps {
  className?: string;
}

export function SelectedProfilesPanel({
  className = "",
}: SelectedProfilesPanelProps) {
  const profiles = useSelectedProfilesStore((state) => state.profiles);
  const removeProfile = useSelectedProfilesStore((state) => state.removeProfile);
  const clearProfiles = useSelectedProfilesStore((state) => state.clearProfiles);

  return (
    <aside
      className={`rounded-lg border border-gray-200 bg-white p-4 shadow-sm ${className}`}
      aria-label="Selected influencer list"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <UsersRound className="size-4 text-emerald-600" aria-hidden="true" />
            Selected List
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {profiles.length === 0
              ? "Shortlist creators as you browse."
              : `${profiles.length} creator${profiles.length === 1 ? "" : "s"} ready for review.`}
          </p>
        </div>

        {profiles.length > 0 && (
          <button
            type="button"
            onClick={clearProfiles}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            aria-label="Clear selected profiles"
            title="Clear all"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {profiles.length === 0 ? (
        <div className="mt-5 rounded-lg border border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center">
          <p className="text-sm font-medium text-gray-700">No profiles added yet</p>
          <p className="mt-1 text-xs text-gray-500">
            Use the Add to List button on any creator card.
          </p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-gray-100">
          {profiles.map((profile) => (
            <li key={profile.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex gap-3">
                <img
                  src={profile.picture}
                  alt=""
                  className="size-11 shrink-0 rounded-full border border-gray-200 object-cover"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/profile/${encodeURIComponent(profile.username)}?platform=${profile.platform}`}
                        className="block truncate text-sm font-semibold text-gray-950 hover:text-sky-700"
                      >
                        {profile.fullname}
                      </Link>
                      <p className="truncate text-xs text-gray-500">
                        @{profile.handle ?? profile.username} -{" "}
                        {formatCompactNumber(profile.followers)} followers
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeProfile(profile.id)}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                      aria-label={`Remove ${profile.fullname} from selected list`}
                      title="Remove"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <PlatformBadge platform={profile.platform} />
                    {profile.url && (
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-sky-700"
                      >
                        Open
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

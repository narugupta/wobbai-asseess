import { memo } from "react";
import { ArrowRight, ExternalLink, Eye, Heart, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { AddToListButton } from "@/components/AddToListButton";
import { PlatformBadge } from "@/components/PlatformBadge";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import type { Platform, UserProfileSummary } from "@/types";
import {
  formatCompactNumber,
  formatEngagementRate,
} from "@/utils/formatters";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function ProfileCardComponent({ profile, platform }: ProfileCardProps) {
  const profilePath = `/profile/${encodeURIComponent(
    profile.username
  )}?platform=${platform}`;
  const handle = profile.handle ?? profile.username;
  const hasAvgViews =
    typeof profile.avg_views === "number" && !Number.isNaN(profile.avg_views);

  return (
    <article className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {profile.picture ? (
            <img
              src={profile.picture}
              alt=""
              className="size-16 shrink-0 rounded-full border border-gray-200 object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-gray-100 text-lg font-bold text-gray-500">
              {getInitials(profile.fullname)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <PlatformBadge platform={platform} />
              {profile.is_verified && <VerifiedBadge verified />}
            </div>

            <Link
              to={profilePath}
              className="mt-3 line-clamp-2 min-h-[2.75rem] text-lg font-bold leading-tight text-gray-950 hover:text-sky-700"
            >
              {profile.fullname}
            </Link>
            <p
              className="mt-1 truncate text-sm text-gray-500"
              title={`@${handle}`}
            >
              @{handle}
            </p>
          </div>
        </div>

        <AddToListButton
          profile={profile}
          platform={platform}
          className="shrink-0 whitespace-nowrap"
        />
      </div>

      <dl
        className={`mt-5 grid gap-3 text-sm ${
          hasAvgViews ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"
        }`}
      >
        <div className="rounded-lg bg-gray-50 p-3">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
            <UsersRound className="size-3.5" aria-hidden="true" />
            Followers
          </dt>
          <dd className="mt-1 font-bold text-gray-950">
            {formatCompactNumber(profile.followers)}
          </dd>
        </div>
        <div className="rounded-lg bg-gray-50 p-3">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
            <Heart className="size-3.5" aria-hidden="true" />
            Engagement
          </dt>
          <dd className="mt-1 font-bold text-gray-950">
            {formatEngagementRate(profile.engagement_rate)}
          </dd>
        </div>
        {hasAvgViews && (
          <div className="rounded-lg bg-gray-50 p-3 max-sm:col-span-2">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
              <Eye className="size-3.5" aria-hidden="true" />
              Avg views
            </dt>
            <dd className="mt-1 font-bold text-gray-950">
              {formatCompactNumber(profile.avg_views)}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        {profile.url ? (
          <a
            href={profile.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-sky-700"
          >
            Platform
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        ) : (
          <span className="text-sm text-gray-400">Platform link unavailable</span>
        )}

        <Link
          to={profilePath}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-950 hover:text-sky-700"
        >
          View details
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export const ProfileCard = memo(ProfileCardComponent);

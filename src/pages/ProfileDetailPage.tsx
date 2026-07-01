import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  Heart,
  Image,
  MessageCircle,
  UsersRound,
} from "lucide-react";
import { AddToListButton } from "@/components/AddToListButton";
import { Layout } from "@/components/Layout";
import { PlatformBadge } from "@/components/PlatformBadge";
import { SelectedProfilesPanel } from "@/components/SelectedProfilesPanel";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import type { FullUserProfile, Platform } from "@/types";
import {
  formatCompactNumber,
  formatEngagementRate,
  formatNumber,
} from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";

type ProfileState =
  | { status: "loading"; username?: string }
  | { status: "not-found"; username: string }
  | { status: "ready"; username: string; profile: FullUserProfile };

function parsePlatform(value: string | null | undefined): Platform | null {
  if (value === "instagram" || value === "youtube" || value === "tiktok") {
    return value;
  }

  return null;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const routePlatform = parsePlatform(searchParams.get("platform"));
  const [profileState, setProfileState] = useState<ProfileState>({
    status: "loading",
    username,
  });

  useEffect(() => {
    if (!username) {
      return;
    }

    let isActive = true;

    loadProfileByUsername(username)
      .then((response) => {
        if (!isActive) return;

        const profile = response?.data.success
          ? response.data.user_profile
          : null;

        setProfileState(
          profile
            ? { status: "ready", username, profile }
            : { status: "not-found", username }
        );
      })
      .catch(() => {
        if (isActive) {
          setProfileState({ status: "not-found", username });
        }
      });

    return () => {
      isActive = false;
    };
  }, [username]);

  if (!username) {
    return (
      <Layout title="Invalid profile">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:text-sky-700"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to dashboard
        </Link>
      </Layout>
    );
  }

  const visibleState =
    profileState.username === username
      ? profileState
      : ({ status: "loading", username } satisfies ProfileState);

  if (visibleState.status === "loading") {
    return (
      <Layout title={`@${username}`} subtitle="Loading creator details">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex animate-pulse gap-4">
              <div className="size-24 rounded-full bg-gray-100" />
              <div className="flex-1 space-y-3">
                <div className="h-5 w-48 rounded bg-gray-100" />
                <div className="h-4 w-64 rounded bg-gray-100" />
                <div className="h-20 rounded bg-gray-100" />
              </div>
            </div>
          </section>
          <SelectedProfilesPanel />
        </div>
      </Layout>
    );
  }

  if (visibleState.status === "not-found") {
    return (
      <Layout
        title={`@${username}`}
        subtitle="This starter data set does not include a detailed JSON profile for every search result."
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-base font-semibold text-gray-950">
              Profile details unavailable
            </p>
            <p className="mt-2 text-sm text-gray-600">
              You can return to the dashboard and continue building your selected
              creator list.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:border-sky-200 hover:text-sky-700"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to dashboard
            </Link>
          </section>
          <SelectedProfilesPanel />
        </div>
      </Layout>
    );
  }

  const user = visibleState.profile;
  const platform = parsePlatform(user.type) ?? routePlatform ?? "instagram";
  const stats = [
    {
      label: "Followers",
      value: formatCompactNumber(user.followers),
      Icon: UsersRound,
    },
    {
      label: "Engagement rate",
      value: formatEngagementRate(user.engagement_rate),
      Icon: Heart,
    },
    {
      label: "Engagements",
      value: formatCompactNumber(user.engagements),
      Icon: Heart,
    },
    {
      label: "Posts",
      value:
        user.posts_count !== undefined ? formatNumber(user.posts_count) : undefined,
      Icon: Image,
    },
    {
      label: "Avg likes",
      value: formatCompactNumber(user.avg_likes),
      Icon: Heart,
    },
    {
      label: "Avg comments",
      value: formatCompactNumber(user.avg_comments),
      Icon: MessageCircle,
    },
    {
      label: "Avg views",
      value: formatCompactNumber(
        user.avg_views && user.avg_views > 0
          ? user.avg_views
          : user.avg_reels_plays
      ),
      Icon: Eye,
    },
  ].filter((stat) => stat.value !== undefined && stat.value !== "N/A");

  return (
    <Layout
      title={user.fullname}
      subtitle={`@${user.username}`}
      actions={
        <>
          <Link
            to="/"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:border-sky-200 hover:text-sky-700"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back
          </Link>
          <AddToListButton profile={user} platform={platform} />
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <section className="space-y-6">
          <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              {user.picture ? (
                <img
                  src={user.picture}
                  alt=""
                  className="size-24 shrink-0 rounded-full border border-gray-200 object-cover"
                />
              ) : (
                <div className="flex size-24 shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-gray-500">
                  {getInitials(user.fullname)}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <PlatformBadge platform={platform} />
                  <VerifiedBadge verified={user.is_verified} />
                  {user.is_business !== undefined && (
                    <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-semibold text-gray-600">
                      {user.is_business ? "Business" : "Creator"}
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-2xl font-bold text-gray-950">
                  {user.fullname}
                </h2>
                <p className="mt-1 text-sm text-gray-500">@{user.username}</p>

                {user.description && (
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-gray-700">
                    {user.description}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  {user.url && (
                    <a
                      href={user.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 hover:border-sky-200 hover:text-sky-700"
                    >
                      View on platform
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  )}
                  <AddToListButton profile={user} platform={platform} />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map(({ label, value, Icon }) => (
              <div
                key={label}
                className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                  <Icon className="size-4 text-sky-600" aria-hidden="true" />
                  {label}
                </div>
                <p className="mt-2 text-2xl font-bold text-gray-950">{value}</p>
              </div>
            ))}
          </div>

          {(user.gender || user.age_group) && (
            <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-950">Audience snapshot</h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {user.gender && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Gender</dt>
                    <dd className="mt-1 text-base font-semibold capitalize text-gray-950">
                      {user.gender.toLowerCase()}
                    </dd>
                  </div>
                )}
                {user.age_group && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Age group</dt>
                    <dd className="mt-1 text-base font-semibold text-gray-950">
                      {user.age_group}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </section>

        <SelectedProfilesPanel className="lg:sticky lg:top-24" />
      </div>
    </Layout>
  );
}

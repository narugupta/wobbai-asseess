import { useDeferredValue, useMemo, useState } from "react";
import { BarChart3, Heart, UsersRound } from "lucide-react";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { SelectedProfilesPanel } from "@/components/SelectedProfilesPanel";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";
import {
  formatCompactNumber,
  formatEngagementRate,
} from "@/utils/formatters";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);
  const filteredProfiles = useMemo(
    () => filterProfiles(allProfiles, deferredSearchQuery),
    [allProfiles, deferredSearchQuery]
  );

  const totalFollowers = useMemo(
    () => allProfiles.reduce((sum, profile) => sum + profile.followers, 0),
    [allProfiles]
  );
  const averageEngagementRate = useMemo(() => {
    const rates = allProfiles
      .map((profile) => profile.engagement_rate)
      .filter((rate): rate is number => rate !== undefined);

    if (rates.length === 0) return undefined;
    return rates.reduce((sum, rate) => sum + rate, 0) / rates.length;
  }, [allProfiles]);

  return (
    <Layout
      title="Find the right creator faster"
      subtitle="Search platform leaders, compare audience signals, and keep a persistent shortlist for outreach planning."
    >
      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
            <UsersRound className="size-4 text-sky-600" aria-hidden="true" />
            Total reach
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            {formatCompactNumber(totalFollowers)}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
            <Heart className="size-4 text-rose-600" aria-hidden="true" />
            Avg engagement
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            {formatEngagementRate(averageEngagementRate)}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
            <BarChart3 className="size-4 text-emerald-600" aria-hidden="true" />
            Active results
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            {filteredProfiles.length}
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="space-y-4">
          <PlatformFilter
            selected={platform}
            onChange={(nextPlatform) => {
              setPlatform(nextPlatform);
              setSearchQuery("");
            }}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            resultCount={filteredProfiles.length}
            totalCount={allProfiles.length}
          />

          <ProfileList
            profiles={filteredProfiles}
            platform={platform}
            searchQuery={searchQuery}
          />
        </div>

        <SelectedProfilesPanel className="lg:sticky lg:top-24" />
      </div>
    </Layout>
  );
}

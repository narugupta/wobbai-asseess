import { Search } from "lucide-react";
import type { Platform } from "@/types";
import { PLATFORMS, getPlatformLabel } from "@/utils/dataHelpers";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}

export function PlatformFilter({
  selected,
  onChange,
  searchQuery,
  onSearchChange,
  resultCount,
  totalCount,
}: PlatformFilterProps) {
  return (
    <section
      className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
      aria-label="Influencer search filters"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-950">Explore by platform</p>
          <p className="mt-1 text-sm text-gray-500">
            Showing {resultCount} of {totalCount} creators
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-lg bg-gray-100 p-1">
          {PLATFORMS.map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() => onChange(platform)}
              aria-pressed={selected === platform}
              className={`min-h-10 rounded-lg px-3 text-sm font-semibold transition ${
                selected === platform
                  ? "bg-gray-950 text-white shadow-sm"
                  : "text-gray-600 hover:bg-white hover:text-gray-950"
              }`}
            >
              {getPlatformLabel(platform)}
            </button>
          ))}
        </div>
      </div>

      <label className="mt-4 block" htmlFor="creator-search">
        <span className="sr-only">Search by username, handle, or full name</span>
        <span className="relative block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="creator-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search username, handle, or full name"
            className="min-h-12 w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-base text-gray-950 outline-none transition placeholder:text-gray-400 focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </span>
      </label>
    </section>
  );
}

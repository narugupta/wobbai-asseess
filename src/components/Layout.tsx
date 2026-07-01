import { Search, UsersRound } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useSelectedProfilesStore } from "@/store/selectedProfiles";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function Layout({ children, title, subtitle, actions }: LayoutProps) {
  const selectedCount = useSelectedProfilesStore(
    (state) => state.profiles.length
  );

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-gray-900">
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-lg bg-gray-950 text-white shadow-sm">
              <Search className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-base font-bold leading-tight text-gray-950">
                Wobb Scout
              </span>
              <span className="block text-xs font-medium text-gray-500">
                Influencer discovery
              </span>
            </span>
          </Link>

          <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
            <UsersRound className="size-4" aria-hidden="true" />
            <span>{selectedCount}</span>
            <span className="hidden sm:inline">selected</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {(title || subtitle || actions) && (
          <div className="mb-6 flex flex-col gap-4 border-b border-gray-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              {title && (
                <h1 className="text-3xl font-bold tracking-normal text-gray-950 sm:text-4xl">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="mt-2 text-base text-gray-600">{subtitle}</p>
              )}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
          </div>
        )}

        {children}
      </main>
    </div>
  );
}

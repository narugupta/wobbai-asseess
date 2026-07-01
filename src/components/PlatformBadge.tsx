import type { Platform } from "@/types";
import { formatPlatformName } from "@/utils/formatters";

interface PlatformBadgeProps {
  platform: Platform;
  className?: string;
}

const platformStyles: Record<Platform, string> = {
  instagram: "border-rose-200 bg-rose-50 text-rose-700",
  youtube: "border-red-200 bg-red-50 text-red-700",
  tiktok: "border-cyan-200 bg-cyan-50 text-cyan-700",
};

export function PlatformBadge({
  platform,
  className = "",
}: PlatformBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${platformStyles[platform]} ${className}`}
    >
      {formatPlatformName(platform)}
    </span>
  );
}

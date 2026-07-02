const compactNumberFormatter = new Intl.NumberFormat("en", {
  maximumFractionDigits: 1,
  notation: "compact",
});

const numberFormatter = new Intl.NumberFormat("en");

export function formatCompactNumber(count: number | undefined): string {
  if (count === undefined || Number.isNaN(count)) return "N/A";
  return compactNumberFormatter.format(count);
}

export function formatNumber(count: number | undefined): string {
  if (count === undefined || Number.isNaN(count)) return "N/A";
  return numberFormatter.format(count);
}

export function formatFollowers(count: number): string {
  return formatCompactNumber(count);
}

export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}

export function formatPlatformName(platform: string | undefined): string {
  if (platform === "youtube") return "YouTube";
  if (platform === "tiktok") return "TikTok";
  return "Instagram";
}

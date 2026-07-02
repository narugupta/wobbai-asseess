import { describe, expect, it } from "vitest";
import {
  formatCompactNumber,
  formatEngagementRate,
  formatNumber,
  formatPlatformName,
} from "@/utils/formatters";

describe("formatCompactNumber", () => {
  it("compacts millions and thousands", () => {
    expect(formatCompactNumber(200_000_000)).toBe("200M");
    expect(formatCompactNumber(1_500)).toBe("1.5K");
  });

  it("returns N/A for undefined or NaN", () => {
    expect(formatCompactNumber(undefined)).toBe("N/A");
    expect(formatCompactNumber(Number.NaN)).toBe("N/A");
  });
});

describe("formatNumber", () => {
  it("adds thousands separators", () => {
    expect(formatNumber(1234567)).toBe("1,234,567");
  });

  it("returns N/A for undefined", () => {
    expect(formatNumber(undefined)).toBe("N/A");
  });
});

describe("formatEngagementRate", () => {
  it("converts a fraction to a percentage with 2 decimals", () => {
    // This is the exact bug that existed in the original detail page:
    // a raw fraction like 0.04 must render as "4.00%", not "400.00%".
    expect(formatEngagementRate(0.04)).toBe("4.00%");
    expect(formatEngagementRate(0.0325)).toBe("3.25%");
  });

  it("returns N/A when the rate is undefined", () => {
    expect(formatEngagementRate(undefined)).toBe("N/A");
  });
});

describe("formatPlatformName", () => {
  it("returns the correct display name per platform", () => {
    expect(formatPlatformName("youtube")).toBe("YouTube");
    expect(formatPlatformName("tiktok")).toBe("TikTok");
    expect(formatPlatformName("instagram")).toBe("Instagram");
  });

  it("defaults to Instagram for unknown/undefined input", () => {
    expect(formatPlatformName(undefined)).toBe("Instagram");
  });
});

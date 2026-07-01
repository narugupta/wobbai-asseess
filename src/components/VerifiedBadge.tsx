import { BadgeCheck } from "lucide-react";

interface VerifiedBadgeProps {
  verified: boolean;
  className?: string;
}

export function VerifiedBadge({ verified, className = "" }: VerifiedBadgeProps) {
  if (!verified) return null;

  return (
    <BadgeCheck
      aria-label="Verified profile"
      className={`inline size-4 text-sky-600 ${className}`}
      strokeWidth={2.4}
    />
  );
}

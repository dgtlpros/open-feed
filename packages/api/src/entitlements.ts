import type { Clip, Entitlement } from "./types";

/**
 * Pure server/client entitlement check.
 * Production deployments MUST enforce this server-side before issuing signed media URLs.
 */
export function canWatchClip(clip: Clip, entitlements: readonly Entitlement[]): boolean {
  if (clip.visibility === "public") {
    return true;
  }

  return entitlements.some((entitlement) => {
    if (!entitlement.active) return false;
    if (clip.visibility === "members_only" && entitlement.creatorId === clip.creatorId) {
      return true;
    }
    if (
      clip.visibility === "single_unlock" &&
      (entitlement.clipId === clip.id || entitlement.creatorId === clip.creatorId)
    ) {
      return true;
    }
    return false;
  });
}

export function formatPriceCents(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}

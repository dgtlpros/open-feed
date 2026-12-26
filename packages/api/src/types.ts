export type ClipVisibility = "public" | "members_only" | "single_unlock";

export type FeedAlgorithmId = "chronological" | "indie_under_10k" | "following";

export interface CreatorProfile {
  id: string;
  handle: string;
  displayName: string;
  niche: string;
  bio: string;
  avatarInitials: string;
  accentFrom: string;
  accentTo: string;
  followerCount: number;
  membershipPriceCents: number;
  verified: boolean;
}

export interface Clip {
  id: string;
  creatorId: string;
  title: string;
  caption: string;
  nicheTag: string;
  visibility: ClipVisibility;
  priceCents: number | null;
  durationSeconds: number;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  accentFrom: string;
  accentTo: string;
  resourceLabel?: string;
}

export interface Entitlement {
  id: string;
  userId: string;
  creatorId?: string;
  clipId?: string;
  source: "stripe_web" | "local_preview";
  active: boolean;
}

export interface OpenBookLedgerSnapshot {
  periodLabel: string;
  creatorPoolPct: number;
  developerPoolPct: number;
  infraCapPct: number;
  webTipPayoutPct: number;
  activeContributors: number;
}

export interface ModerationReport {
  id: string;
  clipId: string;
  reason: "spam" | "copyright" | "non_sfw" | "illegal" | "other";
  status: "queued_for_human_review" | "resolved";
  createdAt: string;
}

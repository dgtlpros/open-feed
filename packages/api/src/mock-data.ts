import type {
  Clip,
  CreatorProfile,
  FeedAlgorithmId,
  OpenBookLedgerSnapshot,
} from "./types";

export const MOCK_CREATORS: readonly CreatorProfile[] = [
  {
    id: "creator-1",
    handle: "maya.builds",
    displayName: "Maya Chen",
    niche: "AI Engineering",
    bio: "Shipping open-source AI agents in 60s demos. Full repos & architecture breakdowns for members.",
    avatarInitials: "MC",
    accentFrom: "#2563eb",
    accentTo: "#7c3aed",
    followerCount: 6420,
    membershipPriceCents: 500,
    verified: true,
  },
  {
    id: "creator-2",
    handle: "devon.edits",
    displayName: "Devon Brooks",
    niche: "Creator Ops",
    bio: "Short-form editing workflows, color grading LUTs, and zero-fluff DaVinci breakdowns.",
    avatarInitials: "DB",
    accentFrom: "#059669",
    accentTo: "#0284c7",
    followerCount: 18900,
    membershipPriceCents: 700,
    verified: true,
  },
  {
    id: "creator-3",
    handle: "kairo.design",
    displayName: "Kairo Patel",
    niche: "UI Systems",
    bio: "Micro-interactions, CSS motion tricks, and clean PWA components built live.",
    avatarInitials: "KP",
    accentFrom: "#db2777",
    accentTo: "#ea580c",
    followerCount: 4150,
    membershipPriceCents: 500,
    verified: false,
  },
];

export const MOCK_CLIPS: readonly Clip[] = [
  {
    id: "clip-1",
    creatorId: "creator-1",
    title: "Zero-Egress Video Storage with Signed URLs in 45 Seconds",
    caption:
      "How to serve vertical HLS video for pennies without getting locked into giant cloud egress bills.",
    nicheTag: "AI Engineering",
    visibility: "public",
    priceCents: null,
    durationSeconds: 47,
    likesCount: 1420,
    commentsCount: 84,
    createdAt: "2026-12-25T18:00:00Z",
    accentFrom: "#1e3a8a",
    accentTo: "#581c87",
    resourceLabel: "GitHub Starter Repo",
  },
  {
    id: "clip-2",
    creatorId: "creator-1",
    title: "Members Deep Dive: Complete Multi-Agent Eval Harness + Repo",
    caption:
      "Full 12-minute walkthrough of our production eval pipeline, prompt diffs, and downloadable TypeScript starter.",
    nicheTag: "Members-Only",
    visibility: "members_only",
    priceCents: 500,
    durationSeconds: 180,
    likesCount: 389,
    commentsCount: 41,
    createdAt: "2026-12-25T16:30:00Z",
    accentFrom: "#312e81",
    accentTo: "#0f172a",
    resourceLabel: "Includes Repo + Eval Prompts",
  },
  {
    id: "clip-3",
    creatorId: "creator-2",
    title: "3 Retention Cuts That Doubled Watch Time Without Clickbait",
    caption:
      "Clean J-cuts, pacing cadence, and audio ducking you can drop straight into any 60-second tutorial.",
    nicheTag: "Creator Ops",
    visibility: "public",
    priceCents: null,
    durationSeconds: 58,
    likesCount: 2890,
    commentsCount: 146,
    createdAt: "2026-12-25T14:15:00Z",
    accentFrom: "#064e3b",
    accentTo: "#0c4a6e",
    resourceLabel: "Free Timeline Cheat Sheet",
  },
  {
    id: "clip-4",
    creatorId: "creator-3",
    title: "Single-Post Unlock: Production Swipe-Feed Scroll Physics Breakdown",
    caption:
      "Exact CSS scroll-snap, preloading state machine, and iOS Safari viewport height fixes for silky PWAs.",
    nicheTag: "Single Unlock",
    visibility: "single_unlock",
    priceCents: 200,
    durationSeconds: 135,
    likesCount: 512,
    commentsCount: 37,
    createdAt: "2026-12-25T11:00:00Z",
    accentFrom: "#831843",
    accentTo: "#7c2d12",
    resourceLabel: "Downloadable Next.js Component",
  },
];

export const MOCK_LEDGER: OpenBookLedgerSnapshot = {
  periodLabel: "Open-Book Target Model",
  creatorPoolPct: 85,
  developerPoolPct: 10,
  infraCapPct: 5,
  webTipPayoutPct: 97,
  activeContributors: 1,
};

export function getCreatorById(creatorId: string): CreatorProfile | undefined {
  return MOCK_CREATORS.find((creator) => creator.id === creatorId);
}

export function getFeedClips(algorithm: FeedAlgorithmId): Clip[] {
  const clips = [...MOCK_CLIPS];

  if (algorithm === "indie_under_10k") {
    return clips.filter((clip) => {
      const creator = getCreatorById(clip.creatorId);
      return creator ? creator.followerCount < 10_000 : false;
    });
  }

  if (algorithm === "following") {
    return clips.filter((clip) => clip.creatorId === "creator-1" || clip.creatorId === "creator-3");
  }

  return clips.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

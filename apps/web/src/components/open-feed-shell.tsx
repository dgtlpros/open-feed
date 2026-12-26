"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Download,
  Flag,
  Heart,
  Lock,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Unlock,
  X,
} from "lucide-react";
import {
  canWatchClip,
  formatPriceCents,
  getCreatorById,
  getFeedClips,
  MOCK_CLIPS,
  MOCK_LEDGER,
  type Clip,
  type CreatorProfile,
  type Entitlement,
  type FeedAlgorithmId,
} from "@open-feed/api";
import { ZivviInstallBanner } from "./zivvi-install-banner";

const FEED_TABS: { id: FeedAlgorithmId; label: string }[] = [
  { id: "chronological", label: "Latest" },
  { id: "indie_under_10k", label: "Indie <10k" },
  { id: "following", label: "Following" },
];

export function OpenFeedShell() {
  const [algorithm, setAlgorithm] = useState<FeedAlgorithmId>("chronological");
  const [entitlements, setEntitlements] = useState<Entitlement[]>([]);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [reportedIds, setReportedIds] = useState<Record<string, boolean>>({});
  const [activeCreator, setActiveCreator] = useState<CreatorProfile | null>(null);
  const [creatorTab, setCreatorTab] = useState<"public" | "locked">("public");
  const [showOpenBooks, setShowOpenBooks] = useState(false);
  const [showInstall, setShowInstall] = useState(false);

  const clips = useMemo(() => getFeedClips(algorithm), [algorithm]);

  const unlockClip = (clip: Clip) => {
    setEntitlements((prev) => [
      ...prev,
      {
        id: `preview-${clip.id}-${Date.now()}`,
        userId: "local-dev",
        clipId: clip.visibility === "single_unlock" ? clip.id : undefined,
        creatorId: clip.visibility === "members_only" ? clip.creatorId : undefined,
        source: "local_preview",
        active: true,
      },
    ]);
  };

  const toggleLike = (clipId: string) => {
    setLikedIds((prev) => ({ ...prev, [clipId]: !prev[clipId] }));
  };

  const reportClip = (clipId: string) => {
    setReportedIds((prev) => ({ ...prev, [clipId]: true }));
  };

  const creatorClips = useMemo(() => {
    if (!activeCreator) return [];
    return MOCK_CLIPS.filter((clip) => {
      if (clip.creatorId !== activeCreator.id) return false;
      return creatorTab === "public" ? clip.visibility === "public" : clip.visibility !== "public";
    });
  }, [activeCreator, creatorTab]);

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-md flex-col overflow-hidden bg-zinc-950 sm:border-x sm:border-zinc-900">
      {/* Minimalist Top Bar */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-zinc-950/90 via-zinc-950/50 to-transparent px-4 pt-4 pb-6">
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-zinc-800/80 bg-zinc-900/80 p-1 backdrop-blur">
          {FEED_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAlgorithm(tab.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                algorithm === tab.id
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowOpenBooks(true)}
            className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900/80 px-2.5 py-1.5 text-[11px] font-medium text-emerald-400 backdrop-blur hover:bg-zinc-800"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            85/10/5
          </button>
          <button
            type="button"
            onClick={() => setShowInstall(true)}
            aria-label="Install PWA via Zivvi"
            className="inline-flex items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/80 p-1.5 text-zinc-200 backdrop-blur hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Full-Viewport Vertical Swipe Feed */}
      <main className="feed-snap h-dvh w-full overflow-y-scroll">
        {clips.map((clip) => {
          const creator = getCreatorById(clip.creatorId);
          const unlocked = canWatchClip(clip, entitlements);
          const liked = Boolean(likedIds[clip.id]);
          const reported = Boolean(reportedIds[clip.id]);

          return (
            <section
              key={clip.id}
              className="feed-item relative flex h-dvh w-full flex-col justify-end overflow-hidden"
              style={{
                background: `radial-gradient(circle at 25% 20%, ${clip.accentFrom}, transparent 60%), linear-gradient(160deg, ${clip.accentFrom} 0%, #09090b 55%, ${clip.accentTo} 100%)`,
              }}
            >
              {/* Center Media Canvas / Paywall Gate */}
              <div className="absolute inset-0 flex items-center justify-center px-6">
                {unlocked ? (
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur">
                      <Play className="ml-1 h-7 w-7 fill-white text-white" />
                    </div>
                    <p className="mt-3 rounded-full border border-white/15 bg-zinc-950/60 px-3 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur">
                      {clip.visibility === "public"
                        ? "Free Public Clip · HLS Hook Ready (#2)"
                        : "Unlocked via Local Preview Entitlement"}
                    </p>
                  </div>
                ) : (
                  <div className="w-full max-w-xs rounded-3xl border border-white/15 bg-zinc-950/80 p-5 text-center shadow-2xl backdrop-blur-xl">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                      <Lock className="h-6 w-6" />
                    </div>
                    <p className="mt-3 text-xs font-semibold tracking-wide text-sky-400 uppercase">
                      {clip.visibility === "members_only" ? "Members-Only Clip" : "Single-Post Unlock"}
                    </p>
                    <h2 className="mt-1 text-base font-semibold text-zinc-100">{clip.title}</h2>
                    <p className="mt-1.5 text-xs text-zinc-400">
                      Web checkout sends <strong className="text-zinc-200">~97% directly to the creator</strong> and syncs across web &amp; native apps.
                    </p>
                    <button
                      type="button"
                      onClick={() => unlockClip(clip)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-white"
                    >
                      <Unlock className="h-4 w-4" />
                      {clip.visibility === "members_only"
                        ? `Preview Join (${formatPriceCents(clip.priceCents ?? 500)}/mo)`
                        : `Preview Unlock (${formatPriceCents(clip.priceCents ?? 200)})`}
                    </button>
                  </div>
                )}
              </div>

              {/* Right Action Rail */}
              <aside className="absolute right-3 bottom-24 z-20 flex flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={() => toggleLike(clip.id)}
                  className="flex flex-col items-center gap-1 text-zinc-100"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur ${
                      liked
                        ? "border-rose-500/50 bg-rose-500/20 text-rose-400"
                        : "border-white/15 bg-zinc-950/60 text-zinc-100"
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${liked ? "fill-rose-400" : ""}`} />
                  </span>
                  <span className="text-[11px] font-medium">
                    {clip.likesCount + (liked ? 1 : 0)}
                  </span>
                </button>

                <div className="flex flex-col items-center gap-1 text-zinc-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-950/60 backdrop-blur">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-medium">{clip.commentsCount}</span>
                </div>

                <button
                  type="button"
                  onClick={() => reportClip(clip.id)}
                  title="Submit to SFW human-review queue"
                  className="flex flex-col items-center gap-1 text-zinc-300"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur ${
                      reported
                        ? "border-amber-500/50 bg-amber-500/20 text-amber-300"
                        : "border-white/15 bg-zinc-950/60"
                    }`}
                  >
                    <Flag className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-medium">
                    {reported ? "Queued" : "Report"}
                  </span>
                </button>
              </aside>

              {/* Bottom Metadata Overlay */}
              <div className="relative z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-transparent px-4 pt-16 pb-6 pr-16">
                {creator && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCreator(creator);
                      setCreatorTab("public");
                    }}
                    className="mb-2 inline-flex items-center gap-2 text-left"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{
                        background: `linear-gradient(135deg, ${creator.accentFrom}, ${creator.accentTo})`,
                      }}
                    >
                      {creator.avatarInitials}
                    </span>
                    <div>
                      <span className="flex items-center gap-1 text-sm font-semibold text-zinc-100">
                        @{creator.handle}
                        {creator.verified && <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />}
                      </span>
                      <span className="block text-[11px] text-zinc-400">
                        Tap for Public &amp; Locked clips · {creator.niche}
                      </span>
                    </div>
                  </button>
                )}

                <h1 className="text-sm font-semibold text-zinc-50">{clip.title}</h1>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-300">{clip.caption}</p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-zinc-700 bg-zinc-900/80 px-2.5 py-0.5 text-[11px] text-zinc-300">
                    #{clip.nicheTag}
                  </span>
                  {clip.resourceLabel && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] text-sky-300">
                      <Sparkles className="h-3 w-3" />
                      {clip.resourceLabel}
                    </span>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* Creator Profile Sheet (Public vs. Locked Tabs) */}
      {activeCreator && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-t-3xl border-t border-zinc-800 bg-zinc-950 p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, ${activeCreator.accentFrom}, ${activeCreator.accentTo})`,
                  }}
                >
                  {activeCreator.avatarInitials}
                </div>
                <div>
                  <h2 className="text-base font-semibold text-zinc-100">
                    {activeCreator.displayName}
                  </h2>
                  <p className="text-xs text-zinc-400">
                    @{activeCreator.handle} · {activeCreator.followerCount.toLocaleString()} followers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveCreator(null)}
                aria-label="Close creator profile"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs text-zinc-300">{activeCreator.bio}</p>

            <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-1">
              <button
                type="button"
                onClick={() => setCreatorTab("public")}
                className={`rounded-lg py-1.5 text-xs font-medium ${
                  creatorTab === "public" ? "bg-zinc-100 text-zinc-950" : "text-zinc-400"
                }`}
              >
                Public Clips
              </button>
              <button
                type="button"
                onClick={() => setCreatorTab("locked")}
                className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium ${
                  creatorTab === "locked" ? "bg-zinc-100 text-zinc-950" : "text-zinc-400"
                }`}
              >
                <Lock className="h-3 w-3" />
                Locked / Members
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {creatorClips.length === 0 ? (
                <p className="rounded-xl border border-zinc-900 bg-zinc-900/40 p-4 text-center text-xs text-zinc-500">
                  No clips in this tab yet.
                </p>
              ) : (
                creatorClips.map((clip) => {
                  const unlocked = canWatchClip(clip, entitlements);
                  return (
                    <div
                      key={clip.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-zinc-100">{clip.title}</p>
                        <p className="text-[11px] text-zinc-400">
                          {clip.durationSeconds}s · {unlocked ? "Unlocked" : "Paywalled"}
                        </p>
                      </div>
                      {!unlocked && (
                        <button
                          type="button"
                          onClick={() => unlockClip(clip)}
                          className="shrink-0 rounded-lg bg-sky-500 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-950 hover:bg-sky-400"
                        >
                          Unlock {formatPriceCents(clip.priceCents ?? activeCreator.membershipPriceCents)}
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Open-Books Transparency Modal */}
      {showOpenBooks && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-100">
                Open-Book Revenue Model ({MOCK_LEDGER.periodLabel})
              </h2>
              <button
                type="button"
                onClick={() => setShowOpenBooks(false)}
                aria-label="Close Open Books modal"
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              Built open source (AGPL-3.0) by the DGTL PROS AI engineering community. Transparent
              splits—zero hidden deductions.
            </p>
            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between rounded-xl bg-zinc-900 px-3 py-2">
                <dt className="text-zinc-300">Web Tips &amp; Memberships</dt>
                <dd className="font-semibold text-emerald-400">~{MOCK_LEDGER.webTipPayoutPct}% to creators</dd>
              </div>
              <div className="flex justify-between rounded-xl bg-zinc-900 px-3 py-2">
                <dt className="text-zinc-300">Ad &amp; Sponsor Creator Pool</dt>
                <dd className="font-semibold text-zinc-100">{MOCK_LEDGER.creatorPoolPct}%</dd>
              </div>
              <div className="flex justify-between rounded-xl bg-zinc-900 px-3 py-2">
                <dt className="text-zinc-300">Open-Source Dev Pool</dt>
                <dd className="font-semibold text-sky-400">{MOCK_LEDGER.developerPoolPct}%</dd>
              </div>
              <div className="flex justify-between rounded-xl bg-zinc-900 px-3 py-2">
                <dt className="text-zinc-300">Audited Infra &amp; CDN Cap</dt>
                <dd className="font-semibold text-zinc-400">{MOCK_LEDGER.infraCapPct}%</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      <ZivviInstallBanner forceOpen={showInstall} onClose={() => setShowInstall(false)} />
    </div>
  );
}

# Open Feed Architecture

This document outlines the technical architecture for **Open Feed** — keeping the MVP ultra-simplistic while ensuring clean multi-client scalability across Web PWA and 100% Native mobile apps.

---

## 1. High-Level Architecture (API-First)

```text
                    ┌──────────────────────────────┐
                    │     packages/api (Open API)  │
                    │  - Auth & Creator Profiles   │
                    │  - Feed Ranking (Selectable) │
                    │  - Entitlements & Paywalls   │
                    │  - Video Upload / HLS CDN    │
                    │  - Human Moderation Queue    │
                    │  - Open-Book Revenue Ledger  │
                    └──────────────┬───────────────┘
                                   │
          ┌────────────────────────┼────────────────────────┐
          ▼                        ▼                        ▼
┌──────────────────┐    ┌──────────────────┐    ┌────────────────────┐
│  apps/web (PWA)  │    │ apps/mobile      │    │ External / Partner │
│  Next.js         │    │ iOS & Android    │    │ Official Upload    │
│  + Zivvi install │    │ (Native Clients) │    │ APIs (SynthPress)  │
└──────────────────┘    └──────────────────┘    └────────────────────┘
```

Every client (Web PWA, iOS, Android) is a thin consumer of the shared Open API. No business logic—especially paywall checks or revenue accounting—lives exclusively on the client.

---

## 2. Core Data Model (Planned MVP Tables)

- **`users` & `creator_profiles`** — Handle, display name, bio, avatar, verification status, payout configuration, portable subscriber settings (email / Web Push / RSS).
- **`clips`** — `id`, `creator_id`, `visibility` (`public` | `members_only` | `single_unlock`), `price_cents` (nullable), `hls_manifest_url`, `preview_poster_url`, `blurred_preview_url`, `duration_seconds`, `status` (`processing` | `published` | `removed`).
- **`entitlements`** — Tracks whether `user_id` has unlocked a specific `clip_id` (single-post unlock) or active `creator_id` membership (`expires_at`, `source`: `stripe_web` | `iap_ios` | `iap_android`).
- **`feed_algorithms`** — Pluggable open-source feed definitions (`following`, `chronological`, `indie_under_10k`, niche topic tags).
- **`moderation_reports` & `appeals`** — Report reason, rule citation, human reviewer decision log, appeal thread. **Zero automated permanent account bans.**
- **`open_book_ledger`** — Monthly snapshots of gross revenue, payment fees, actual infra/CDN costs, creator pool (80–85%), developer contributor pool (10%), and infra cap surplus rollbacks.

---

## 3. Free vs. Paywalled Flow & Web-Checkout Sync

1. **Free Public Clips:** Served openly in the vertical swipe feed and on the creator's public profile tab (`hls_manifest_url` via CDN).
2. **Paywalled Clips:** Public callers receive only metadata + `blurred_preview_url` (or short teaser). Full signed playback URLs are issued **only** after server-side verification against `entitlements`.
3. **Cross-Platform Web Checkout (Patreon / Spotify Pattern):**
   - Primary checkouts run via **Stripe on the Web / Zivvi PWA**, keeping creator net payouts around **~97%** (minus only ~3% Stripe processing).
   - Once webhook confirms payment, `entitlements` updates immediately and unlocks the clip seamlessly inside both the Web PWA and Native iOS/Android clients.
   - If native In-App Purchases are ever added later, pass Apple/Google fees through transparently so creator net earnings stay consistent.

---

## 4. Low-Cost Video Pipeline

To keep operating costs strictly inside the **5–10% cap**:

- **Storage & Delivery:** Zero/low-egress object storage & CDN (e.g., **Cloudflare R2** or **Bunny.net**).
- **Encoding:** Transcode vertical uploads to adaptive **HLS** with strict short-form duration caps during MVP.
- **Signed URLs:** Paywalled clips use short-lived signed URLs so leaked links cannot bypass entitlements.
- **Legal Onboarding Flip (No Scraping):** Creators upload once here, and free public clips syndicate *out* to TikTok, YouTube Shorts, and Instagram Reels via official Upload / Content Posting APIs (e.g., **SynthPress** integration). Back-catalog migration uses official creator Data Export ZIP uploads.

---

## 5. Zivvi PWA Install Handoff (`@zivvi/install`)

Zivvi (`zivvi.app`) provides App-Store-style discovery and installation without store gatekeeping:

1. Zivvi verifies `manifest.json` + Service Worker and renders an **Install App** button linking to `https://<app-domain>/?zivvi_install=1`.
2. **`@zivvi/install`** detects the browser environment:
   - **Android / Desktop (Chrome/Edge):** Triggers native 1-tap `beforeinstallprompt`.
   - **iOS / iPadOS (Safari):** Shows a guided 2-tap overlay pointing to **Share → Add to Home Screen** (enabling full-screen standalone mode + Web Push).
   - **In-App Browsers (TikTok / Instagram):** Prompts **"Open in Safari / Chrome"** so install isn't blocked by webviews.

---

## 6. Moderation Architecture (SFW & Human-Reviewed)

- All public feeds maintain clear, App-Store-compliant **SFW guidelines**.
- Automated checks are limited to **spam/rate-limiting** and **strictly illegal media hashing/safety triage** that places items in a review queue—never permanent automated account deletion.
- Every removed clip records a specific rule citation and offers a **real human appeal workflow**.

# `packages/api` — Shared Open API & Schema

Single open-source backend powering `apps/web` (PWA) and `apps/mobile` (Native iOS & Android).

## Core Domains
- **Auth & Creator Profiles** (portable subscriber settings: email / Web Push / RSS)
- **Clips & Media Pipeline** (Cloudflare R2 / Bunny.net + HLS + signed URLs for locked clips)
- **Entitlements & Paywalls** (`public` | `members_only` | `single_unlock`)
- **Feed Ranking** (open, inspectable, selectable feed algorithms)
- **Moderation & Human Appeals** (rule-cited queue, no automated permanent account bans)
- **Open-Book Revenue Ledger** (80–85% creator pool / 10% dev contributor pool / 5–10% capped infra)

Tracked in the [`area: api`](https://github.com/dgtlpros/open-feed/labels/area%3A%20api) issues.

# Open Feed

**An ultra-simplistic, open-source SFW "TikTok + Patreon" short-form creator platform built in public by the [DGTL PROS](https://www.dgtlpros.com) AI engineering community.**

- **Free public swipe feed + built-in paywalled unlocks** — creators post free discovery clips and locked members-only videos / single-post unlocks right on their profile (no broken "link in bio" drop-off).
- **Fair, transparent human-reviewed moderation** — clear SFW App-Store-compliant rules, no shadowbans, and real human appeals (no automated permanent AI account bans).
- **API-first dual-client architecture** — one shared open-source backend API powering a **Web-First PWA** (distributed via [Zivvi](https://zivvi.app)) and **100% Native iOS & Android** client tracks.
- **Open-book economics** — designed so both **creators** and **open-source contributors** share transparently in the upside.

> **Status:** Early scaffold & architecture phase (`AGPL-3.0`). Jump into the [starter issues](https://github.com/dgtlpros/open-feed/issues) or join us in [Discord](https://discord.gg/zKxDuWM6hN)!

---

## Open-Book Dual Monetization

| Revenue Stream / Pool | Split | Purpose |
|---|---|---|
| **Direct Fan Tips, Unlocks & Memberships** *(web checkout)* | **~97% to creators** | 100% minus ~3% payment processing (syncs across web PWA and native apps). |
| **Ad & Direct-Sponsor Pool — Creators** | **80–85%** | Shared transparently by verified watch time / views. |
| **Ad & Direct-Sponsor Pool — Developers** | **10%** | Monthly pool rewarding DGTL PROS open-source contributors based on merged points. |
| **Operating & Infra Costs** | **5–10%** | Capped at actual audited storage, CDN, transcoding & moderation costs; surplus rolls back to creators. |

See [`REWARDS.md`](https://github.com/dgtlpros/.github/blob/main/REWARDS.md) for the full 3-tier contributor ladder (Verified Resume Proof → Paid Bounties → 10% Monthly Rev-Share Pool).

---

## Monorepo Layout

| Path | Description | Status |
|---|---|---|
| [`apps/web`](./apps/web/README.md) | Next.js Web PWA — vertical swipe feed, locked preview cards, web checkout & Zivvi install handoff | Ready for MVP scaffold |
| [`apps/mobile`](./apps/mobile/README.md) | 100% Native iOS & Android client track consuming the shared Open API | RFC open |
| [`packages/api`](./packages/api/README.md) | Shared Open API — auth, feed ranking, paywall entitlements, video pipeline & open-book ledger | Ready for schema scaffold |
| [`packages/zivvi-install`](./packages/zivvi-install/README.md) | Lightweight `@zivvi/install` PWA handoff widget (`?zivvi_install=1` for Android/Desktop & iOS Safari) | Good first issue |

Read [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the full technical design, video infrastructure plan, web-checkout entitlement sync, and moderation flow.

---

## Local Development (Standalone — No API Keys Required)

Open Feed is **100% standalone** and never requires access to private DGTL PROS infrastructure. The starter workspace runs immediately on local mock data while standalone Supabase migrations are being wired up in issue `#1`.

```bash
# 1. Fork the repo on GitHub, then clone your fork
git clone https://github.com/<your-username>/open-feed.git
cd open-feed

# 2. Install workspace dependencies (Node 22+ & pnpm 10)
pnpm install

# 3. Start the Next.js Web PWA locally
pnpm dev
```

- Open `http://localhost:3000` to swipe through free & paywalled preview clips, test creator Public/Locked tabs, and inspect the Open-Books modal.
- Open `http://localhost:3000/?zivvi_install=1` to preview the `@zivvi/install` PWA install handoff banner.
- Run verification checks before opening a PR: `pnpm lint && pnpm typecheck && pnpm build`.

*(Optional: copy `.env.example` to `.env.local` once standalone Supabase & Stripe test integration lands.)*

---

## Contributing & Community

- **Contribution Guide & AI Code Policy:** [`CONTRIBUTING.md`](https://github.com/dgtlpros/.github/blob/main/CONTRIBUTING.md)
- **Contributor Rewards & Resume Verification:** [`REWARDS.md`](https://github.com/dgtlpros/.github/blob/main/REWARDS.md)
- **Code of Conduct:** [`CODE_OF_CONDUCT.md`](https://github.com/dgtlpros/.github/blob/main/CODE_OF_CONDUCT.md)
- **Security Policy:** [`SECURITY.md`](https://github.com/dgtlpros/.github/blob/main/SECURITY.md) *(never open public issues for security vulnerabilities)*
- **Free Discord Community:** [discord.gg/zKxDuWM6hN](https://discord.gg/zKxDuWM6hN)
- **Discussions:** [GitHub Discussions](https://github.com/dgtlpros/open-feed/discussions)

---

## License

Licensed under the [GNU Affero General Public License v3.0 (AGPL-3.0)](./LICENSE).

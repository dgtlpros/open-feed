# `apps/web` — Open Feed Web PWA

Next.js Progressive Web App (PWA) for Open Feed.

## Planned MVP Scope
- Instant-play vertical swipe feed (`scroll-snap` + adaptive HLS playback)
- Creator profile with **Public** vs. **Locked / Members-Only** tabs
- Blurred/locked preview cards for paywalled clips with **Stripe web checkout** (~97% creator payout)
- Selectable transparent feed switcher (*Following*, *Chronological*, *Indie Under 10k*, niche tags)
- Valid `manifest.json` + Service Worker + Web Push notifications
- Integration with [`@zivvi/install`](../../packages/zivvi-install/README.md) (`?zivvi_install=1`)

Tracked in the [`area: web-pwa`](https://github.com/dgtlpros/open-feed/labels/area%3A%20web-pwa) issues.

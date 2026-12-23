# `packages/zivvi-install` — `@zivvi/install`

Tiny, zero-dependency PWA install handoff widget for web apps listed on [Zivvi](https://zivvi.app).

## Behavior (`?zivvi_install=1`)
- **Android & Desktop (Chrome / Edge):** Intercepts and triggers native 1-tap `beforeinstallprompt`.
- **iOS / iPadOS (Safari):** Displays a clean, dismissible animated 2-tap overlay pointing to **Share → Add to Home Screen**.
- **In-App Browsers (TikTok / Instagram / X webviews):** Shows an *"Open in Safari / Chrome"* escape prompt so PWA installation isn't blocked.

Tracked in the [`area: zivvi-pwa`](https://github.com/dgtlpros/open-feed/labels/area%3A%20zivvi-pwa) issues (great `good first issue`!).

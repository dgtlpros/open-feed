# `apps/mobile` — Open Feed Native Mobile Clients

Dedicated **100% native iOS & Android** client track consuming the shared Open API (`packages/api`).

## Open Architecture Decision
See the starter RFC issue labeled [`area: mobile-native`](https://github.com/dgtlpros/open-feed/labels/area%3A%20mobile-native):
- **Option A (Fastest):** React Native / Expo (true native views, shared TypeScript API types, direct Android `.apk` export for Zivvi)
- **Option B (Pure Native):** Separate Swift (iOS) and Kotlin (Android) directories/apps

## Cross-Platform Entitlement Rule
Content unlocked via Web / Zivvi PWA checkout syncs instantaneously here via server-side `entitlements` (Patreon / Spotify pattern).

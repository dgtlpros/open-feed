// Minimal pass-through Service Worker for PWA installability.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // Pass requests through to network; offline media caching lands in issue #2.
});

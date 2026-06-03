/* NetPlus Prep — offline service worker.
   Bump CACHE when you change any app file to force an update. */
const CACHE = "netplus-prep-v1";

const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/data-core.js",
  "./js/data-d1.js",
  "./js/data-d2.js",
  "./js/data-d3.js",
  "./js/data-d4.js",
  "./js/data-d5.js",
  "./js/tracker.js",
  "./js/app.js",
  "./js/pwa.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

// Precache the whole app on install.
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Drop old caches on activate.
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first; fall back to network; navigations fall back to cached index.
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => { cachePut(req, res.clone()); return res; })
        .catch(() => caches.match(req).then(m => m || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.status === 200 && res.type === "basic") cachePut(req, res.clone());
        return res;
      }).catch(() => cached);
    })
  );
});

function cachePut(req, res) {
  caches.open(CACHE).then(cache => cache.put(req, res)).catch(() => {});
}

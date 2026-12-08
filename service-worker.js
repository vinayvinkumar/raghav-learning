const CACHE_PREFIX = "raghav-learning-";
const CACHE_NAME = `${CACHE_PREFIX}shell-v11-backup`;
const APP_SHELL = [
  "./",
  "./index.html",
  "./progress-export.html",
  "./progress-transfer.css",
  "./progress-transfer.js",
  "./install.html",
  "./favicon.png",
  "./apple-touch-icon.png",
  "./apple-touch-icon-precomposed.png",
  "./english-module.css?v=20261122-1",
  "./english-module.js?v=20261122-1",
  "./dictation-data.js?v=20261207-1",
  "./dictation-module.js?v=20261207-1",
  "./dictation-module.css?v=20261207-1",
  "./manifest.webmanifest",
  "./icons/app-icon.svg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const requestUrl = new URL(request.url);
  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then(async (response) => {
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(request, { ignoreSearch: true });
        if (cachedResponse) return cachedResponse;
        if (request.mode === "navigate") {
          return caches.match(new URL("./index.html", self.registration.scope));
        }
        return Response.error();
      }),
  );
});

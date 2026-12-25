export function createServiceWorkerSource(publicPaths: readonly string[]): string {
  const allowedPaths = JSON.stringify([...new Set(publicPaths)]);
  const precacheUrls = JSON.stringify(["/offline", "/manifest.webmanifest", "/icon.svg", "/apple-icon.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/maskable-512.png"]);
  const staticPaths = JSON.stringify(["/manifest.webmanifest", "/icon.svg", "/apple-icon.png"]);
  return `const CACHE_NAME = "himel-fun-world-v2";
const OFFLINE_URL = "/offline";
const PUBLIC_PATHS = new Set(${allowedPaths});
const PRECACHE_URLS = ${precacheUrls};
const STATIC_PATHS = new Set(${staticPaths});

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("himel-fun-world-") && key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

async function cacheResponse(request, response) {
  if (!response.ok) return response;
  const cache = await caches.open(CACHE_NAME);
  await cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    const isPublic = PUBLIC_PATHS.has(url.pathname);
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        return isPublic ? cacheResponse(request, response) : response;
      } catch (error) {
        if (isPublic) {
          const cached = await caches.match(request);
          if (cached) return cached;
        }
        const offline = await caches.match(OFFLINE_URL);
        if (offline) return offline;
        throw error;
      }
    })());
    return;
  }

  const isImmutableAsset = url.pathname.startsWith("/_next/static/");
  const isStaticAsset = isImmutableAsset || url.pathname.startsWith("/icons/") || STATIC_PATHS.has(url.pathname);
  if (!isStaticAsset) return;
  event.respondWith((async () => {
    const cachedImmutable = isImmutableAsset ? await caches.match(request) : undefined;
    if (cachedImmutable) return cachedImmutable;
    try {
      return await cacheResponse(request, await fetch(request));
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      throw error;
    }
  })());
});
`;
}

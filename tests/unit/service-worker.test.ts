import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { createServiceWorkerSource } from "@/lib/service-worker";

type StaticFetchOptions = {
  cachedResponse?: Response;
  networkResponse?: Response;
};

async function dispatchStaticFetch(source: string, path: string, options: StaticFetchOptions = {}) {
  const listeners = new Map<string, (event: unknown) => void>();
  let networkCalls = 0;
  let cacheWrites = 0;
  runInNewContext(source, {
    self: {
      location: { origin: "https://example.test" },
      addEventListener: (type: string, listener: (event: unknown) => void) => {
        listeners.set(type, listener);
      },
    },
    caches: {
      match: () => Promise.resolve(options.cachedResponse),
      open: () => Promise.resolve({
        put: () => {
          cacheWrites += 1;
          return Promise.resolve();
        },
      }),
    },
    fetch: () => {
      networkCalls += 1;
      return options.networkResponse ? Promise.resolve(options.networkResponse) : Promise.reject(new Error("offline"));
    },
    URL,
  });
  const listener = listeners.get("fetch");
  if (!listener) throw new Error("Fetch listener was not registered");
  let responsePromise: Promise<Response> | undefined;
  listener({
    request: { method: "GET", url: `https://example.test${path}`, mode: "same-origin" },
    respondWith: (response: Promise<Response>) => {
      responsePromise = response;
    },
  });
  if (!responsePromise) throw new Error("Fetch handler did not respond");
  return { response: await responsePromise, networkCalls, cacheWrites };
}

describe("service worker source", () => {
  it("uses only the supplied deduplicated public-route allowlist", () => {
    const source = createServiceWorkerSource(["/", "/tools/meme-maker", "/"]);
    const match = source.match(/const PUBLIC_PATHS = new Set\(([^)]+)\);/);
    expect(match).not.toBeNull();
    expect(JSON.parse(match![1])).toEqual(["/", "/tools/meme-maker"]);
    expect(source).toContain("PUBLIC_PATHS.has(url.pathname)");
    expect(source).toContain('const CACHE_NAME = "himel-fun-world-v2";');
    expect(source).not.toContain('"/dashboard"');
    expect(source).not.toContain('"/login"');
  });

  it("bypasses APIs and non-GET requests and precaches only local assets", () => {
    const source = createServiceWorkerSource(["/"]);
    expect(source).toContain('request.method !== "GET"');
    expect(source).toContain('url.pathname.startsWith("/api/")');
    expect(source).toContain('const OFFLINE_URL = "/offline"');
    expect(source).toContain('"/icons/maskable-512.png"');
    expect(source).not.toContain("https://");
    expect(source).not.toContain("http://");
  });

  it("serves cached fingerprinted assets without using the network", async () => {
    const cachedResponse = new Response("cached");
    const result = await dispatchStaticFetch(createServiceWorkerSource(["/"]), "/_next/static/chunks/app.js", { cachedResponse });
    expect(result.response).toBe(cachedResponse);
    expect(result.networkCalls).toBe(0);
    expect(result.cacheWrites).toBe(0);
  });

  it("fetches and caches fingerprinted assets on a cache miss", async () => {
    const networkResponse = new Response("network");
    const result = await dispatchStaticFetch(createServiceWorkerSource(["/"]), "/_next/static/chunks/app.js", { networkResponse });
    expect(result.response).toBe(networkResponse);
    expect(result.networkCalls).toBe(1);
    expect(result.cacheWrites).toBe(1);
  });

  it("keeps other static assets network-first", async () => {
    const networkResponse = new Response("fresh");
    const result = await dispatchStaticFetch(createServiceWorkerSource(["/"]), "/icons/icon-192.png", {
      cachedResponse: new Response("stale"),
      networkResponse,
    });
    expect(result.response).toBe(networkResponse);
    expect(result.networkCalls).toBe(1);
    expect(result.cacheWrites).toBe(1);
  });
});

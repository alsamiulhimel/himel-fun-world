import { describe, expect, it } from "vitest";
import { createServiceWorkerSource } from "@/lib/service-worker";

describe("service worker source", () => {
  it("uses only the supplied deduplicated public-route allowlist", () => {
    const source = createServiceWorkerSource(["/", "/tools/meme-maker", "/"]);
    const match = source.match(/const PUBLIC_PATHS = new Set\(([^)]+)\);/);
    expect(match).not.toBeNull();
    expect(JSON.parse(match![1])).toEqual(["/", "/tools/meme-maker"]);
    expect(source).toContain("PUBLIC_PATHS.has(url.pathname)");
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
});

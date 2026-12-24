import { describe, expect, it } from "vitest";
import { createPwaManifest } from "@/lib/pwa";

describe("PWA manifest", () => {
  it("provides standalone app metadata within the site scope", () => {
    const manifest = createPwaManifest();
    expect(manifest).toMatchObject({
      id: "/",
      name: "Himel Fun World — AI Funny Poster Studio",
      short_name: "Fun World",
      lang: "bn",
      start_url: "/?source=pwa",
      scope: "/",
      display: "standalone",
      background_color: "#fff9ef",
      theme_color: "#c1121f",
    });
    expect(manifest.description).toContain("বাংলা");
    expect(manifest.description).toContain("English");
  });

  it("ships local any and maskable icons at the required sizes", () => {
    const manifest = createPwaManifest();
    expect(manifest.icons).toEqual([
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ]);
    for (const icon of manifest.icons ?? []) {
      expect(icon.src.startsWith("/icons/")).toBe(true);
      expect(icon.type).toBe("image/png");
    }
  });
});

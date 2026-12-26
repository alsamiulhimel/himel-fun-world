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

  it("provides same-origin shortcuts to public tools", () => {
    const { shortcuts } = createPwaManifest();
    expect(shortcuts).toEqual([
      { name: "Free tools · ফ্রি টুলস", short_name: "Tools", url: "/tools?source=pwa" },
      { name: "Meme maker · মিম মেকার", short_name: "Meme", url: "/tools/meme-maker?source=pwa" },
      { name: "QR maker · QR কোড মেকার", short_name: "QR", url: "/tools/qr-maker?source=pwa" },
      { name: "Tutorials · টিউটোরিয়াল", short_name: "Learn", url: "/tools/tutorials?source=pwa" },
      { name: "Slide maker · স্লাইড মেকার", short_name: "Slides", url: "/tools/slide-maker?source=pwa" },
      { name: "Caption generator · ক্যাপশন জেনারেটর", short_name: "Captions", url: "/tools/caption-generator?source=pwa" },
      { name: "Games · গেমস", short_name: "Games", url: "/games?source=pwa" },
      { name: "Achievements · অর্জন", short_name: "Achievements", url: "/achievements?source=pwa" },
      { name: "Inspiration · অনুপ্রেরণা", short_name: "Inspiration", url: "/inspiration?source=pwa" },
      { name: "Templates · টেমপ্লেট", short_name: "Templates", url: "/templates?source=pwa" },
    ]);
    expect(new Set(shortcuts?.map((shortcut) => shortcut.url)).size).toBe(shortcuts?.length);
    for (const shortcut of shortcuts ?? []) {
      expect(shortcut.url.startsWith("/")).toBe(true);
      expect(shortcut.url.startsWith("//")).toBe(false);
      expect(shortcut.url).toContain("source=pwa");
    }
  });

  it("ships local wide and narrow install screenshots", () => {
    const manifest = createPwaManifest();
    expect(manifest.screenshots).toEqual([
      { src: "/screenshots/home-desktop.png", sizes: "1280x720", type: "image/png", form_factor: "wide", label: "Himel Fun World homepage · হোমপেজ" },
      { src: "/screenshots/home-mobile.png", sizes: "390x844", type: "image/png", form_factor: "narrow", label: "Himel Fun World mobile homepage · মোবাইল হোমপেজ" },
    ]);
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

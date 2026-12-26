import type { MetadataRoute } from "next";

export function createPwaManifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Himel Fun World — AI Funny Poster Studio",
    short_name: "Fun World",
    description: "বাংলা ও English funny poster, meme and social design studio.",
    lang: "bn",
    dir: "ltr",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    background_color: "#fff9ef",
    theme_color: "#c1121f",
    categories: ["design", "utilities", "entertainment"],
    shortcuts: [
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
    ],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    screenshots: [
      { src: "/screenshots/home-desktop.png", sizes: "1280x720", type: "image/png", form_factor: "wide", label: "Himel Fun World homepage · হোমপেজ" },
      { src: "/screenshots/home-mobile.png", sizes: "390x844", type: "image/png", form_factor: "narrow", label: "Himel Fun World mobile homepage · মোবাইল হোমপেজ" },
    ],
  };
}

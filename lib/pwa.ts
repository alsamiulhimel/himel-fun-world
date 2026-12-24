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
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

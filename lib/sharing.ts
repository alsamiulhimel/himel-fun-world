export const SHARE_NETWORKS = ["facebook", "whatsapp", "telegram"] as const;
export type ShareNetwork = (typeof SHARE_NETWORKS)[number];
export type ShareLinks = Record<ShareNetwork, string | null>;

export function canonicalShareUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

export function buildShareLinks(value: string, title: string): ShareLinks {
  const url = canonicalShareUrl(value);
  if (!url) return { facebook: null, whatsapp: null, telegram: null };
  const text = title.trim().slice(0, 200) || "Himel Fun World";
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  };
}

import type { PosterTemplate } from "@/lib/design";

export const DEFAULT_SITE_ORIGIN = "http://127.0.0.1:3000";
export const PUBLIC_STATIC_PATHS = ["/", "/templates", "/inspiration", "/games", "/games/tic-tac-toe", "/achievements", "/developers", "/tools"] as const;
export const PUBLIC_TOOL_PATHS = [
  "/tools/age-bmi-calculator",
  "/tools/book-cover",
  "/tools/brand-kit",
  "/tools/caption-generator",
  "/tools/certificate-maker",
  "/tools/color-palette",
  "/tools/currency-converter",
  "/tools/cv-maker",
  "/tools/eid-card",
  "/tools/emi-calculator",
  "/tools/event-reminders",
  "/tools/faq",
  "/tools/font-pairing",
  "/tools/image-compressor",
  "/tools/infographic",
  "/tools/invoice-maker",
  "/tools/invitation-maker",
  "/tools/jokes-quotes",
  "/tools/meme-maker",
  "/tools/password-generator",
  "/tools/percentage-calculator",
  "/tools/profile-cover-maker",
  "/tools/qr-maker",
  "/tools/quiz-game",
  "/tools/ramadan-card",
  "/tools/sticker-pack",
  "/tools/stream-overlay",
  "/tools/slide-maker",
  "/tools/t-shirt-design",
  "/tools/text-to-speech",
  "/tools/tutorials",
  "/tools/youtube-thumbnail",
  "/tools/zikir-counter",
] as const;

export function siteOrigin(value: string | undefined, vercelProductionDomain?: string): string {
  const fallback = vercelProductionDomain ? `https://${vercelProductionDomain}` : DEFAULT_SITE_ORIGIN;
  const url = new URL(value || fallback);
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("invalid_app_url");
  return url.origin;
}

export function publicSitePaths(templateIds: readonly string[]): string[] {
  return [...new Set([
    ...PUBLIC_STATIC_PATHS,
    ...PUBLIC_TOOL_PATHS,
    ...templateIds.map((id) => `/editor/${id}`),
  ])];
}

export function languageAlternates(canonical: string) {
  if (!canonical.startsWith("/") || canonical.startsWith("//") || /[?#\\\s]/.test(canonical)) throw new Error("invalid_public_path");
  return {
    canonical,
    languages: {
      bn: `${canonical}?lang=bn`,
      en: `${canonical}?lang=en`,
      "x-default": canonical,
    },
  };
}

export function editorAlternates(templateId: string) {
  return languageAlternates(`/editor/${templateId}`);
}

export function websiteJsonLd(origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Himel Fun World",
    url: `${origin}/`,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    inLanguage: ["bn", "en"],
    description: "Create funny posters, memes and social media designs in Bangla and English.",
  };
}

export function templateJsonLd(template: PosterTemplate, origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: template.title.en,
    alternativeHeadline: template.title.bn,
    description: template.description.en,
    abstract: template.description.bn,
    url: `${origin}/editor/${template.id}`,
    inLanguage: ["bn", "en"],
    isAccessibleForFree: true,
    creator: {
      "@type": "Organization",
      name: "Himel Fun World",
      url: `${origin}/`,
    },
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

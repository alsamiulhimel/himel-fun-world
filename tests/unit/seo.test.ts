import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { editorAlternates, languageAlternates, PUBLIC_STATIC_PATHS, PUBLIC_TOOL_PATHS, publicSitePaths, serializeJsonLd, siteOrigin, templateJsonLd, websiteJsonLd } from "@/lib/seo";
import { templates } from "@/lib/templates";

describe("site origin and public routes", () => {
  it("normalizes HTTP(S) origins", () => {
    expect(siteOrigin("https://example.com/some/path")).toBe("https://example.com");
    expect(siteOrigin("http://127.0.0.1:3000")).toBe("http://127.0.0.1:3000");
    expect(siteOrigin(undefined)).toBe("http://127.0.0.1:3000");
    expect(siteOrigin(undefined, "himel-fun-world.vercel.app")).toBe("https://himel-fun-world.vercel.app");
    expect(siteOrigin("https://example.com/some/path", "ignored.vercel.app")).toBe("https://example.com");
  });

  it.each(["javascript:alert(1)", "ftp://example.com", "not a url"])("rejects invalid origin %j", (value) => {
    expect(() => siteOrigin(value)).toThrow();
  });

  it("rejects an invalid Vercel production domain", () => {
    expect(() => siteOrigin(undefined, "javascript:alert(1)")).toThrow();
  });

  it("includes public tools and editors but excludes private routes", () => {
    const paths = publicSitePaths([...templates.map((template) => template.id), templates[0].id]);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain("/inspiration");
    expect(paths).toContain("/games");
    expect(paths).toContain("/games/tic-tac-toe");
    expect(paths).toContain("/achievements");
    expect(paths).toContain("/developers");
    expect(paths).toContain("/tools/meme-maker");
    expect(paths).toContain("/tools/font-pairing");
    expect(paths).toContain("/tools/brand-kit");
    expect(paths).toContain("/tools/sticker-pack");
    expect(paths).toContain("/tools/t-shirt-design");
    expect(paths).toContain("/tools/text-to-speech");
    expect(paths).toContain("/tools/tutorials");
    expect(paths).toContain("/tools/slide-maker");
    expect(paths).toContain("/tools/infographic");
    expect(paths).toContain("/tools/stream-overlay");
    expect(paths).toContain("/tools/certificate-maker");
    expect(paths).toContain("/tools/cv-maker");
    expect(paths).toContain("/tools/invoice-maker");
    expect(paths).toContain("/tools/event-reminders");
    expect(paths).toContain("/tools/faq");
    expect(paths).toContain("/tools/youtube-thumbnail");
    expect(paths).toContain("/tools/book-cover");
    expect(paths).toContain("/tools/invitation-maker");
    expect(paths).toContain("/tools/eid-card");
    expect(paths).toContain("/tools/ramadan-card");
    expect(paths).toContain(`/editor/${templates[0].id}`);
    expect(paths.some((path) => path.startsWith("/api/") || path === "/dashboard" || path === "/developers/keys" || path === "/offline" || path === "/login" || path === "/register")).toBe(false);
  });

  it("declares a matching canonical for every public tool page", () => {
    for (const toolPath of PUBLIC_TOOL_PATHS) {
      const source = readFileSync(path.join(process.cwd(), "app", toolPath.slice(1), "page.tsx"), "utf8");
      expect(source, toolPath).toContain(`alternates: languageAlternates("${toolPath}")`);
    }
  });

  it("declares a matching canonical for every public static page", () => {
    for (const publicPath of PUBLIC_STATIC_PATHS) {
      const pagePath = publicPath === "/" ? path.join(process.cwd(), "app", "page.tsx") : path.join(process.cwd(), "app", publicPath.slice(1), "page.tsx");
      const source = readFileSync(pagePath, "utf8");
      expect(source, publicPath).toContain(`alternates: languageAlternates("${publicPath}")`);
    }
  });

  it("declares clean language alternates for every static and tool path", () => {
    for (const canonical of [...PUBLIC_STATIC_PATHS, ...PUBLIC_TOOL_PATHS]) {
      expect(languageAlternates(canonical)).toEqual({
        canonical,
        languages: { bn: `${canonical}?lang=bn`, en: `${canonical}?lang=en`, "x-default": canonical },
      });
    }
    expect(() => languageAlternates("/tools?project=private")).toThrow("invalid_public_path");
    expect(() => languageAlternates("//example.com")).toThrow("invalid_public_path");
    expect(() => languageAlternates("https://example.com")).toThrow("invalid_public_path");
  });

  it("declares clean language alternates for every template editor", () => {
    for (const template of templates) {
      const canonical = `/editor/${template.id}`;
      const alternates = editorAlternates(template.id);
      expect(alternates).toEqual({
        canonical,
        languages: { bn: `${canonical}?lang=bn`, en: `${canonical}?lang=en`, "x-default": canonical },
      });
      expect(JSON.stringify(alternates)).not.toContain("project=");
      expect(JSON.stringify(alternates)).not.toContain("utm_source");
    }
  });
});

describe("structured data", () => {
  it("describes the web application", () => {
    const data = websiteJsonLd("https://example.com");
    expect(data["@type"]).toBe("WebApplication");
    expect(data.url).toBe("https://example.com/");
    expect(data.inLanguage).toEqual(["bn", "en"]);
  });

  it("describes every template as a free bilingual CreativeWork with a clean canonical URL", () => {
    for (const template of templates) {
      const data = templateJsonLd(template, "https://example.com");
      expect(data).toMatchObject({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: template.title.en,
        alternativeHeadline: template.title.bn,
        description: template.description.en,
        abstract: template.description.bn,
        url: `https://example.com/editor/${template.id}`,
        inLanguage: ["bn", "en"],
        isAccessibleForFree: true,
        creator: { "@type": "Organization", name: "Himel Fun World", url: "https://example.com/" },
      });
      expect(data.url).not.toContain("project=");
    }
  });

  it("escapes script-breaking markup in template structured data", () => {
    const template = templates[0];
    const serialized = serializeJsonLd(templateJsonLd({ ...template, title: { en: "</script><script>alert(1)</script>", bn: template.title.bn } }, "https://example.com"));
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
    expect(JSON.parse(serialized).name).toBe("</script><script>alert(1)</script>");
  });

  it("escapes script-breaking less-than characters", () => {
    const serialized = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
    expect(JSON.parse(serialized).name).toBe("</script><script>alert(1)</script>");
  });
});

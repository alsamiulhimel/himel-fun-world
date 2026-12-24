import { describe, expect, it } from "vitest";
import { buildShareLinks, canonicalShareUrl } from "@/lib/sharing";

describe("canonical share URLs", () => {
  it("keeps HTTP(S) URLs and removes query strings and fragments", () => {
    expect(canonicalShareUrl("https://example.com/editor/funny-face?project=private&utm_source=ad#title")).toBe("https://example.com/editor/funny-face");
    expect(canonicalShareUrl("http://127.0.0.1:3000/editor/funny-face")).toBe("http://127.0.0.1:3000/editor/funny-face");
  });

  it.each(["", "not a url", "javascript:alert(1)", "ftp://example.com/file"])("rejects unsafe or invalid URL %j", (value) => {
    expect(canonicalShareUrl(value)).toBeNull();
  });
});

describe("social share links", () => {
  const links = buildShareLinks("https://example.com/editor/funny-face?project=private", "  MONDay? REALLY?  ");

  it("builds a Facebook share with only the canonical URL", () => {
    const url = new URL(links.facebook!);
    expect(url.origin).toBe("https://www.facebook.com");
    expect(url.pathname).toBe("/sharer/sharer.php");
    expect(url.searchParams.get("u")).toBe("https://example.com/editor/funny-face");
    expect(url.searchParams.has("project")).toBe(false);
  });

  it("builds WhatsApp and Telegram shares with encoded text", () => {
    const whatsapp = new URL(links.whatsapp!);
    expect(whatsapp.origin).toBe("https://wa.me");
    expect(whatsapp.searchParams.get("text")).toBe("MONDay? REALLY? https://example.com/editor/funny-face");
    const telegram = new URL(links.telegram!);
    expect(telegram.origin).toBe("https://t.me");
    expect(telegram.pathname).toBe("/share/url");
    expect(telegram.searchParams.get("url")).toBe("https://example.com/editor/funny-face");
    expect(telegram.searchParams.get("text")).toBe("MONDay? REALLY?");
  });

  it("supports Bangla text and a fallback title", () => {
    const bangla = new URL(buildShareLinks("https://example.com/bangla", "সোমবার? Really?").whatsapp!);
    expect(bangla.searchParams.get("text")).toContain("সোমবার? Really?");
    const fallback = new URL(buildShareLinks("https://example.com", "   ").telegram!);
    expect(fallback.searchParams.get("text")).toBe("Himel Fun World");
  });

  it("returns no links for an invalid URL", () => {
    expect(buildShareLinks("javascript:alert(1)", "Title")).toEqual({ facebook: null, whatsapp: null, telegram: null });
  });

  it("limits shared titles to 200 characters", () => {
    const result = new URL(buildShareLinks("https://example.com", "x".repeat(250)).telegram!);
    expect(result.searchParams.get("text")).toHaveLength(200);
  });
});

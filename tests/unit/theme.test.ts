import { describe, expect, it } from "vitest";
import { resolveTheme, THEME_STORAGE_KEY, themeInitializationScript } from "@/lib/theme";

describe("theme preference", () => {
  it("uses a valid saved dark preference", () => {
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  it("uses a valid saved light preference even when the system is dark", () => {
    expect(resolveTheme("light", true)).toBe("light");
  });

  it("falls back to the system theme", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
  });

  it.each(["", "blue", "DARK", "unknown"])("ignores invalid saved value %j", (saved) => {
    expect(resolveTheme(saved, true)).toBe("dark");
    expect(resolveTheme(saved, false)).toBe("light");
  });

  it("uses the same storage key in the pre-hydration script", () => {
    expect(THEME_STORAGE_KEY).toBe("hfw-theme");
    expect(themeInitializationScript).toContain('localStorage.getItem("hfw-theme")');
    expect(themeInitializationScript).toContain("prefers-color-scheme: dark");
    expect(themeInitializationScript).toContain("document.documentElement.dataset.theme");
  });
});

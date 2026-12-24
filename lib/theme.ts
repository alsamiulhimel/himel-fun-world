export const THEME_STORAGE_KEY = "hfw-theme";
export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

export function resolveTheme(saved: string | null, prefersDark: boolean): Theme {
  if (saved === "light" || saved === "dark") return saved;
  return prefersDark ? "dark" : "light";
}

export const themeInitializationScript = `(function(){try{var saved=localStorage.getItem("${THEME_STORAGE_KEY}");var theme=saved==="light"||saved==="dark"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;}catch(error){document.documentElement.dataset.theme="light";}})();`;

import type { Language } from "@/lib/i18n/dictionaries";

export function resolveLanguage(search: string, saved: string | null): Language | null {
  const requested = new URLSearchParams(search).get("lang");
  if (requested === "en" || requested === "bn") return requested;
  return saved === "en" || saved === "bn" ? saved : null;
}

export function languageSearch(search: string, next: Language): string {
  const params = new URLSearchParams(search);
  params.set("lang", next);
  return params.toString();
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionaries, type Language, type MessageKey } from "@/lib/i18n/dictionaries";
import { languageSearch, resolveLanguage } from "@/lib/i18n/language-url";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: MessageKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("bn");

  useEffect(() => {
    const next = resolveLanguage(window.location.search, window.localStorage.getItem("hfw-language"));
    if (next) {
      setLanguageState(next);
      window.localStorage.setItem("hfw-language", next);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem("hfw-language", next);
    const search = languageSearch(window.location.search, next);
    window.history.replaceState(null, "", `${window.location.pathname}?${search}${window.location.hash}`);
  }, []);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage(language === "bn" ? "en" : "bn"),
    t: (key) => dictionaries[language][key],
  }), [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("language_provider_missing");
  return context;
}

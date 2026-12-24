"use client";

import { useLanguage } from "@/components/language-provider";

export function OfflineNotice() {
  const { t } = useLanguage();
  return (
    <main className="simple-page tool-page">
      <section className="tool-card">
        <span aria-hidden="true">📡</span>
        <h1>{t("offlineTitle")}</h1>
        <p>{t("offlineDescription")}</p>
        <button className="button" type="button" onClick={() => window.location.reload()}>{t("offlineRetry")}</button>
      </section>
    </main>
  );
}

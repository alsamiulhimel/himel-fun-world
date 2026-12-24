"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { buildShareLinks, SHARE_NETWORKS } from "@/lib/sharing";

const networkLabels = { facebook: "Facebook", whatsapp: "WhatsApp", telegram: "Telegram" } as const;

export function ShareButtons({ path, title }: { path: string; title: string }) {
  const { t } = useLanguage();
  const [url, setUrl] = useState("");

  useEffect(() => setUrl(new URL(path, window.location.origin).toString()), [path]);

  const links = buildShareLinks(url, title);

  return (
    <section className="share-panel" aria-label={t("shareTemplate")}>
      <h2>{t("shareTemplate")}</h2>
      <div className="share-links">
        {SHARE_NETWORKS.map((network) => (
          <a
            className="button button-secondary"
            key={network}
            href={links[network] ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!links[network]}
            tabIndex={links[network] ? undefined : -1}
            onClick={(event) => { if (!links[network]) event.preventDefault(); }}
          >
            {networkLabels[network]}
          </a>
        ))}
      </div>
      <p>{t("shareTemplateNote")}</p>
    </section>
  );
}

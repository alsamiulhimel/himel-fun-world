"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";

export function ServiceWorkerRegister() {
  const { t } = useLanguage();
  const [updateReady, setUpdateReady] = useState(false);

  useEffect(() => {
    if (!window.isSecureContext || !("serviceWorker" in navigator)) return;
    let active = true;
    let registration: ServiceWorkerRegistration | null = null;
    let installing: ServiceWorker | null = null;
    const hadController = Boolean(navigator.serviceWorker.controller);

    const onStateChange = () => {
      if (active && hadController && installing?.state === "installed") setUpdateReady(true);
    };
    const watchInstalling = (worker: ServiceWorker | null) => {
      if (!worker || installing === worker) return;
      installing = worker;
      worker.addEventListener("statechange", onStateChange);
    };
    const onUpdateFound = () => watchInstalling(registration?.installing ?? null);

    navigator.serviceWorker.register("/sw.js").then((nextRegistration) => {
      if (!active) return;
      registration = nextRegistration;
      if (hadController && nextRegistration.waiting) setUpdateReady(true);
      nextRegistration.addEventListener("updatefound", onUpdateFound);
      watchInstalling(nextRegistration.installing);
    }).catch(() => undefined);

    return () => {
      active = false;
      registration?.removeEventListener("updatefound", onUpdateFound);
      installing?.removeEventListener("statechange", onStateChange);
    };
  }, []);

  if (!updateReady) return null;
  return (
    <aside className="pwa-install-banner pwa-update-banner" aria-label={t("pwaUpdate")}>
      <span>{t("pwaUpdateDescription")}</span>
      <button className="button button-small" type="button" onClick={() => window.location.reload()}>{t("pwaUpdateRefresh")}</button>
    </aside>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

type InstallStatus = "accepted" | "dismissed" | "installed" | null;

export function PwaInstall() {
  const { t } = useLanguage();
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [status, setStatus] = useState<InstallStatus>(null);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
      setStatus(null);
      setPending(false);
      setFailed(false);
    };
    const onInstalled = () => {
      setPromptEvent(null);
      setStatus("installed");
      setPending(false);
      setFailed(false);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!promptEvent || pending) return;
    const event = promptEvent;
    setPending(true);
    setPromptEvent(null);
    setStatus(null);
    setFailed(false);
    try {
      await event.prompt();
      const choice = await event.userChoice;
      setStatus(choice.outcome === "accepted" ? "accepted" : "dismissed");
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  if (!promptEvent && !status && !failed) return null;
  const statusKey = status === "accepted" ? "pwaInstallAccepted" : status === "dismissed" ? "pwaInstallDismissed" : "pwaInstalled";

  return (
    <aside className="pwa-install-banner" aria-label={t("pwaInstall")}>
      {promptEvent && <>
        <span>{t("pwaInstallDescription")}</span>
        <button className="button button-small" type="button" disabled={pending} onClick={install}>{t("pwaInstall")}</button>
      </>}
      {status && <p className="pwa-install-status" role="status">{t(statusKey)}</p>}
      {failed && <p className="form-error" role="alert">{t("pwaInstallFailed")}</p>}
    </aside>
  );
}

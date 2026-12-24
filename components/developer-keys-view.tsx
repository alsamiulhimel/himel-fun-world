"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";

type DeveloperKeyMetadata = { id: string; name: string; prefix: string; createdAt: string; lastUsedAt: string | null; revokedAt: string | null };
type CreatedKey = { id: string; key: string };

export function DeveloperKeysView() {
  const { t, language } = useLanguage();
  const [keys, setKeys] = useState<DeveloperKeyMetadata[]>([]);
  const [name, setName] = useState("");
  const [created, setCreated] = useState<CreatedKey | null>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const [busy, setBusy] = useState(false);
  const [revokingId, setRevokingId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/developer-keys", { cache: "no-store" });
      if (response.status === 401) {
        setUnauthorized(true);
        return;
      }
      if (!response.ok) throw new Error("load_failed");
      const data = await response.json() as { developerKeys: DeveloperKeyMetadata[] };
      setKeys(data.developerKeys);
      setError("");
    } catch {
      setError(t("developerKeyLoadFailed"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => { void load(); }, [load]);

  function formatDate(value: string | null): string {
    if (!value) return t("developerKeyNeverUsed");
    return new Date(value).toLocaleString(language === "bn" ? "bn-BD" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  }

  async function createKey(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError(t("invalidDeveloperKeyName"));
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/developer-keys", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) });
      const data = await response.json() as { developerKey?: DeveloperKeyMetadata; key?: string; error?: string };
      if (response.status === 401) {
        setUnauthorized(true);
        return;
      }
      if (!response.ok || !data.developerKey || !data.key) {
        setError(t(data.error === "invalid_developer_key_name" ? "invalidDeveloperKeyName" : data.error === "developer_key_limit" ? "developerKeyLimit" : "developerKeyActionFailed"));
        return;
      }
      setCreated({ id: data.developerKey.id, key: data.key });
      setKeys((current) => [data.developerKey!, ...current]);
      setName("");
    } catch {
      setError(t("developerKeyActionFailed"));
    } finally {
      setBusy(false);
    }
  }

  async function copyCreatedKey() {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(created.key);
      setMessage(t("developerKeyCopied"));
      setError("");
    } catch {
      setError(t("developerKeyActionFailed"));
    }
  }

  async function revoke(id: string) {
    setRevokingId(id);
    setError("");
    setMessage("");
    try {
      const response = await fetch(`/api/developer-keys/${encodeURIComponent(id)}`, { method: "DELETE" });
      const data = await response.json() as { revokedAt?: string; error?: string };
      if (response.status === 401) {
        setUnauthorized(true);
        return;
      }
      if (!response.ok || !data.revokedAt) {
        setError(t("developerKeyActionFailed"));
        return;
      }
      setKeys((current) => current.map((key) => key.id === id ? { ...key, revokedAt: data.revokedAt! } : key));
      if (created?.id === id) setCreated(null);
      setMessage(t("developerKeyRevokedMessage"));
    } catch {
      setError(t("developerKeyActionFailed"));
    } finally {
      setRevokingId("");
    }
  }

  if (loading) return <main className="simple-page"><p>{t("loading")}</p></main>;
  if (unauthorized) return <main className="simple-page"><section className="empty-state"><h1>{t("developerKeysTitle")}</h1><p>{t("developerKeyAuthRequired")}</p><Link className="button" href="/login">{t("login")}</Link></section></main>;

  return (
    <main className="simple-page developers-page developer-keys-page">
      <div className="page-heading"><div><span className="eyebrow">API v1</span><h1>{t("developerKeysTitle")}</h1><p>{t("developerKeysDescription")}</p></div><Link className="button button-secondary" href="/developers">{t("developersTitle")}</Link></div>
      <p className="tool-note developer-readonly-note">{t("developerKeySessionNote")}</p>
      <section className="developer-endpoint developer-key-create">
        <h2>{t("developerKeyCreate")}</h2>
        <form className="developer-key-form" onSubmit={createKey} noValidate>
          <label className="field-label" htmlFor="developer-key-name">{t("developerKeyName")}
            <input id="developer-key-name" value={name} maxLength={80} autoComplete="off" onChange={(event) => setName(event.target.value)} required />
          </label>
          <button className="button" type="submit" disabled={busy}>{t("developerKeyCreate")}</button>
        </form>
      </section>
      {created && <section className="developer-key-reveal" aria-label={t("developerKeyShownOnce")}>
        <h2>{t("developerKeyShownOnce")}</h2>
        <p>{t("developerKeySaveWarning")}</p>
        <code data-testid="developer-key-plaintext">{created.key}</code>
        <div className="developer-key-reveal-actions">
          <button className="button button-secondary" type="button" onClick={copyCreatedKey}>{t("developerKeyCopy")}</button>
          <button className="button button-ghost" type="button" onClick={() => setCreated(null)}>{t("developerKeyDismiss")}</button>
        </div>
      </section>}
      {message && <p className="brand-kit-status" role="status">{message}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <section className="developer-key-list" aria-label={t("developerKeyList")}>
        <h2>{t("developerKeyList")}</h2>
        {keys.length === 0 ? <p className="empty-state">{t("developerKeyEmpty")}</p> : keys.map((key) => <article className={`developer-key-item${key.revokedAt ? " is-revoked" : ""}`} data-testid="developer-key-item" data-key-id={key.id} key={key.id}>
          <div><h3>{key.name}</h3><code>{key.prefix}…</code><p>{formatDate(key.createdAt)}</p><p>{t("developerKeyLastUsed")}: {formatDate(key.lastUsedAt)}</p><strong>{key.revokedAt ? t("developerKeyRevoked") : t("developerKeyActive")}</strong></div>
          <button className="danger-button" type="button" disabled={Boolean(key.revokedAt) || revokingId === key.id} onClick={() => revoke(key.id)}>{t("developerKeyRevoke")}</button>
        </article>)}
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json() as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error === "invalid_credentials" ? t("invalidCredentials") : data.error ?? t("error"));
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-emoji">{mode === "login" ? "😎" : "🎉"}</div>
        <h1>{mode === "login" ? t("loginTitle") : t("registerTitle")}</h1>
        <p>{t("tagline")}</p>
        <form onSubmit={submit} className="auth-form">
          {mode === "register" && <label>{t("name")}<input name="name" autoComplete="name" minLength={2} maxLength={80} required /></label>}
          <label>{t("email")}<input name="email" type="email" autoComplete="email" required /></label>
          <label>{t("password")}<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} maxLength={128} required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-full" disabled={pending} type="submit">{pending ? t("loading") : mode === "login" ? t("login") : t("register")}</button>
        </form>
        <Link className="auth-switch" href={mode === "login" ? "/register" : "/login"}>{mode === "login" ? t("noAccount") : t("haveAccount")}</Link>
      </section>
    </main>
  );
}

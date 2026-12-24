"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";

type User = { id: string; name: string; email: string; role: string };

export function SiteHeader() {
  const { t, toggleLanguage } = useLanguage();
  const { theme, loaded, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me").then((response) => response.json()).then((data: { user: User | null }) => setUser(data.user)).catch(() => setUser(null));
  }, [pathname]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label={t("brand")}>
          <span className="brand-mark">HF</span>
          <span><strong>{t("brand")}</strong><small>{t("tagline")}</small></span>
        </Link>
        <button className="menu-button" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? "nav open" : "nav"} aria-label="Main navigation">
          <Link href="/" onClick={() => setOpen(false)}>{t("home")}</Link>
          <Link href="/templates" onClick={() => setOpen(false)}>{t("templates")}</Link>
          <Link href="/inspiration" onClick={() => setOpen(false)}>{t("inspiration")}</Link>
          <Link href="/games" onClick={() => setOpen(false)}>{t("games")}</Link>
          <Link href="/tools" onClick={() => setOpen(false)}>{t("tools")}</Link>
          {user && <Link href="/dashboard" onClick={() => setOpen(false)}>{t("dashboard")}</Link>}
        </nav>
        <div className="header-actions">
          <button
            className="language-button theme-button"
            type="button"
            aria-label={theme === "dark" ? t("lightMode") : t("darkMode")}
            aria-pressed={theme === "dark"}
            title={theme === "dark" ? t("lightMode") : t("darkMode")}
            disabled={!loaded}
            onClick={toggleTheme}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀️" : "🌙"}</span>
            <span className="theme-button-label">{theme === "dark" ? t("lightMode") : t("darkMode")}</span>
          </button>
          <button className="language-button" type="button" onClick={toggleLanguage}>{t("language")}</button>
          {user ? <button className="button button-ghost" type="button" onClick={logout}>{t("logout")}</button> : <>
            <Link className="login-link" href="/login">{t("login")}</Link>
            <Link className="button button-small" href="/register">{t("register")}</Link>
          </>}
        </div>
      </div>
    </header>
  );
}

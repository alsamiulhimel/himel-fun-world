"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

export function SiteFooter() {
  const { t } = useLanguage();
  return <footer className="site-footer"><div><strong>{t("brand")}</strong><p>{t("footer")} 💛</p></div><nav><Link href="/templates">{t("templates")}</Link><Link href="/inspiration">{t("inspiration")}</Link><Link href="/games">{t("games")}</Link><Link href="/achievements">{t("achievementsTitle")}</Link><Link href="/developers">{t("developersTitle")}</Link><Link href="/login">{t("login")}</Link><Link href="/register">{t("register")}</Link></nav><small>© {new Date().getFullYear()} Himel Fun World</small></footer>;
}

"use client";

import Link from "next/link";
import { TemplateGallery } from "@/components/template-gallery";
import { useLanguage } from "@/components/language-provider";
import { templates } from "@/lib/templates";

export function HomeView() {
  const { t } = useLanguage();
  return <>
    <main>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">✦ {t("tagline")}</span><h1>{t("heroTitle")}</h1><p>{t("heroText")}</p><div className="hero-actions"><Link className="button" href="/templates">{t("startCreating")} <span>→</span></Link><Link className="button button-ghost" href="/templates">{t("browseTemplates")}</Link></div><div className="hero-proof"><span>{templates.length}+</span> {t("templates")} <i /> <span>2</span> languages <i /> <span>∞</span> smiles</div></div>
        <div className="hero-art" aria-hidden="true"><div className="hero-burst">😂</div><div className="hero-word hero-word-one">FUN!</div><div className="hero-word hero-word-two">মজা!</div><span className="hero-spark spark-one">✦</span><span className="hero-spark spark-two">✦</span></div>
      </section>
      <section className="popular-section"><div className="section-heading"><div><span className="eyebrow">🔥 Trending</span><h2>{t("popularTemplates")}</h2></div><Link href="/templates">{t("viewAll")} →</Link></div><TemplateGallery popularOnly limit={6} /></section>
      <section className="feature-strip"><div><span>🎨</span><strong>Canva-style</strong><p>Editor</p></div><div><span>🇧🇩</span><strong>বাংলা + English</strong><p>Bilingual</p></div><div><span>⚡</span><strong>PNG / JPG</strong><p>HD export</p></div><div><span>🔒</span><strong>Safe & secure</strong><p>Your designs</p></div></section>
    </main>
  </>;
}

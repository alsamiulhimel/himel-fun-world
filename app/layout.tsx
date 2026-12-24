import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { LanguageProvider } from "@/components/language-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { themeInitializationScript } from "@/lib/theme";
import { siteOrigin } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ServiceWorkerRegister } from "@/components/service-worker-register";
import { PwaInstall } from "@/components/pwa-install";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin(process.env.APP_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL)),
  title: { default: "Himel Fun World · AI Funny Poster Studio", template: "%s" },
  description: "Create funny posters, memes and social media designs in Bangla and English with Himel Fun World.",
  applicationName: "Himel Fun World",
  appleWebApp: { capable: true, title: "Himel Fun World", statusBarStyle: "default" },
  keywords: ["funny poster", "Bangla poster", "meme maker", "poster editor"],
  openGraph: { title: "Himel Fun World", description: "AI Funny Poster Studio", type: "website", locale: "en_US", alternateLocale: "bn_BD" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#c1121f" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="bn" data-scroll-behavior="smooth" data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
        <ThemeProvider><LanguageProvider><ServiceWorkerRegister /><SiteHeader /><PwaInstall />{children}<SiteFooter /></LanguageProvider></ThemeProvider>
      </body>
    </html>
  );
}

import "./globals.css";
import React from "react";
import { type Metadata } from "next";
import {
  Anton,
  Space_Grotesk,
  JetBrains_Mono,
  Instrument_Serif,
} from "next/font/google";
import Script from "next/script";
import { ScrollIsland } from "@/components/ui/scroll-island";
import {
  ANALYTICS_SCRIPT_URL,
  ANALYTICS_WEBSITE_ID,
  BRAND_NAME,
  PERSON_NAME,
  SITE_DOMAIN,
  SITE_URL,
} from "@/lib/identity";

const antonFont = Anton({
  weight: "400",
  display: "swap",
  preload: true,
  subsets: ["latin"],
});

const spaceGroteskFont = Space_Grotesk({
  display: "swap",
  preload: true,
  subsets: ["latin"],
});

const jetbrainsMonoFont = JetBrains_Mono({
  display: "swap",
  preload: true,
  subsets: ["latin"],
});

const instrumentSerifFont = Instrument_Serif({
  weight: "400",
  display: "swap",
  preload: false,
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const LOCAL_INGEST_URL = process.env.NEXT_PUBLIC_ANALYTICS_INGEST_URL;

const TITLE = "SaaS Development & Next.js Developer for Hire - Tabsir CG";
const DESCRIPTION =
  "Custom SaaS development, startup MVP builds and AI workflow automation in Next.js. Freelance full-stack developer, fixed price, shipped end to end.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  icons: "https://media.tabsircg.com/logo.png",
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
    siteName: BRAND_NAME,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  authors: [{ name: PERSON_NAME }],
  creator: PERSON_NAME,
  publisher: BRAND_NAME,
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontVars = {
    "--anton": antonFont.style.fontFamily,
    "--grotesk": spaceGroteskFont.style.fontFamily,
    "--jetbrains": jetbrainsMonoFont.style.fontFamily,
    "--sans": `${spaceGroteskFont.style.fontFamily}, system-ui, sans-serif`,
    "--serif": `${instrumentSerifFont.style.fontFamily}, Georgia, serif`,
    "--mono": `${jetbrainsMonoFont.style.fontFamily}, "SF Mono", Menlo, monospace`,
  } as React.CSSProperties;

  return (
    <html lang="en" style={fontVars} suppressHydrationWarning>
      <body>
        <Script
          src={ANALYTICS_SCRIPT_URL}
          strategy="afterInteractive"
          data-website-id={ANALYTICS_WEBSITE_ID}
          data-domain={SITE_DOMAIN}
          {...(LOCAL_INGEST_URL
            ? {
                "data-api-url": LOCAL_INGEST_URL,
                "data-allow-localhost": "true",
              }
            : {})}
        />
        <ScrollIsland />
        <main>{children}</main>
      </body>
    </html>
  );
}

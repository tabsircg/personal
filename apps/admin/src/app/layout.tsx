import "./globals.css";
import "@zyncat/ui/styles.css";
import "./look.css";
import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Gochi_Hand,
} from "next/font/google";
import { MotionDevtools } from "@zyncat/ui/motion-devtools";
import { ZyncatTheme } from "@zyncat/ui/theme";
import { Toaster } from "@zyncat/ui/toast";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
});
const gochi = Gochi_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gochi",
});

export const metadata: Metadata = {
  title: { default: "Studio", template: "%s · Studio" },
  robots: { index: false, follow: false },
  icons: [
    {
      rel: "icon",
      url: "https://erzrwwwkwpaoyxnz.public.blob.vercel-storage.com/favicon",
      fetchPriority: "high",
      sizes: "48x48",
      type: "image/png",
    },
  ],
  authors: { name: "Tabsir CG", url: "https://tabsircg.com" },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      className={cn(
        geist.variable,
        geistMono.variable,
        bricolage.variable,
        gochi.variable,
      )}
      suppressHydrationWarning
      lang="en"
    >
      <head>
        {process.env.NODE_ENV === "development" && (
          // eslint-disable-next-line @next/next/no-sync-scripts -- dev-only React instrumentation; must run before hydration
          <script src="https://unpkg.com/react-scan/dist/auto.global.js"></script>
        )}
      </head>
      <body className="bg-surface font-body text-body text-default">
        <ZyncatTheme defaultPolarity="light" />
        {children}
        <Toaster />
        {process.env.NODE_ENV === "development" && <MotionDevtools />}
      </body>
    </html>
  );
}

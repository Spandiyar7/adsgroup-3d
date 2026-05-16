import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import {
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  organizationSchema,
  localBusinessSchema,
} from "@/lib/seo";
import { SmoothScroll } from "@/lib/useLenis";
import { ScrollProgressProvider } from "@/components/motion/ScrollProgressProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const sans = Inter({
  variable: "--font-sans-app",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono-app",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: siteConfig.brandName,
  keywords: [
    "инженерная сантехника",
    "трубы PEX-a",
    "фитинги",
    "коллекторы",
    "запорная арматура",
    "монтаж инженерных сетей",
    "ADS Group",
    "Астана",
    "ONE PLUS",
    "IVANCI",
  ],
  authors: [{ name: siteConfig.brandName }],
  alternates: { canonical: siteConfig.siteUrl },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#060a10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <SmoothScroll>
          <ScrollProgressProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </ScrollProgressProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}

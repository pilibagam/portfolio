import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { Instrument_Serif } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CursorGradientWrapper } from "@/components/CursorGradientWrapper";
import { siteConfig } from "../../site.config";
import "./globals.css";

// Fraunces — display font (interim for Tiempos Headline Medium).
// When you have your Tiempos license:
//   1. Copy tiempos-headline-medium.woff2 → public/fonts/
//   2. Add: import localFont from "next/font/local"
//   3. Add: const tiemposHeadline = localFont({ src: "../../public/fonts/tiempos-headline-medium.woff2", variable: "--font-tiempos", weight: "500", style: "normal", display: "swap" })
//   4. Add tiemposHeadline.variable to the html className
//   5. In tailwind.config.ts prepend "var(--font-tiempos)" to the display font array
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],  // 500 = Medium, matches Tiempos Headline Medium weight
  style: ["normal"],
  display: "swap",
});

// Instrument Serif — kept for MDX prose body serif contexts
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.defaultDescription,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    creator: siteConfig.twitterHandle,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${GeistMono.variable} ${fraunces.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col text-foreground" suppressHydrationWarning>
        <CursorGradientWrapper />
        <ThemeProvider>
          {/* Skip to content (a11y) */}
          <a href="#main-content" className="skip-to-content">
            Skip to content
          </a>

          <Header />

          <main id="main-content" className="flex-1 pt-20">
            {children}
          </main>

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

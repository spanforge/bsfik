import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Cormorant_Garamond, IBM_Plex_Mono, Martel } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Martel({
  subsets: ["latin", "devanagari"],
  weight: ["400", "600", "800"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://bsfik.org"),
  title: "BSFIK — Bala Srinivasan Foundation for Indic Knowledge",
  description:
    "Publishing, preserving and teaching Indic intellectual traditions so they remain usable, not merely remembered.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "BSFIK",
    description: "Knowledge built to be lived, not shelved.",
    type: "website",
    url: "/",
    siteName: "BSFIK",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "BSFIK",
    description: "Knowledge built to be lived, not shelved.",
  },
};

export const viewport = { themeColor: "#EDE4D3", colorScheme: "light" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

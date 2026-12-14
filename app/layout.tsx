import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://saudi-gold-rate-jicb.onrender.com";
const siteName = "Saudi Gold Rate";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saudi Gold Rate Today in SAR | 24K, 22K, 21K & 18K",
    template: "%s | Saudi Gold Rate",
  },
  description:
    "Check indicative Saudi gold rates today in SAR per gram for 24K, 22K, 21K, 18K and 14K. View gold and silver spot prices, compare purities and calculate how much gold your budget can buy.",
  applicationName: siteName,
  keywords: [
    "Saudi gold rate today",
    "gold price Saudi Arabia",
    "gold price per gram SAR",
    "24K gold price Saudi Arabia",
    "21K gold price Saudi Arabia",
    "18K gold price Saudi Arabia",
    "gold price calculator Saudi Arabia",
    "silver price Saudi Arabia",
    "أسعار الذهب في السعودية",
    "سعر الذهب اليوم في السعودية",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: "Saudi Gold Rate Today in SAR | Live Gold Price Calculator",
    description:
      "Compare indicative 24K, 22K, 21K and 18K gold prices in Saudi Riyals. Check precious-metal spot references and calculate gold using your budget.",
    locale: "en_US",
    alternateLocale: ["ar_SA"],
  },
  twitter: {
    card: "summary",
    title: "Saudi Gold Rate Today in SAR",
    description:
      "Indicative Saudi gold prices per gram, precious-metal spot references and a gold budget calculator.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteUrl + "/#website",
        url: siteUrl + "/",
        name: siteName,
        description: "Indicative gold and silver spot-price references and a gold budget calculator for Saudi Arabia.",
        inLanguage: ["en", "ar"],
      },
      {
        "@type": "WebPage",
        "@id": siteUrl + "/#webpage",
        url: siteUrl + "/",
        name: "Saudi Gold Rate Today in SAR",
        description: "Indicative Saudi gold prices per gram, precious-metal references and gold budget calculator.",
        isPartOf: { "@id": siteUrl + "/#website" },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}

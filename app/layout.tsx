import type { Metadata, Viewport } from "next";
import "./globals.css";

// Set NEXT_PUBLIC_SITE_URL to the verified production domain when DNS is connected.
// Until then, canonical URLs intentionally use the current Render production URL.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://saudi-gold-rate-jicb.onrender.com").replace(/\/$/, "");
const siteName = "Saudi Gold Rate";
const pageTitle = "Gold Price in Saudi Arabia Today | SAR per Gram";
const pageDescription =
  "Check indicative gold prices in Saudi Arabia per gram in SAR. Compare 24K, 22K, 21K, 18K and 14K, view gold and silver spot references, and calculate gold by budget.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: "%s | Saudi Gold Rate",
  },
  description: pageDescription,
  applicationName: siteName,
  category: "finance",
  keywords: [
    "gold price Saudi Arabia",
    "gold price today Saudi Arabia",
    "Saudi gold rate today",
    "gold price per gram Saudi Riyal",
    "24K gold price Saudi Arabia",
    "22K gold price Saudi Arabia",
    "21K gold price Saudi Arabia",
    "18K gold price Saudi Arabia",
    "14K gold price Saudi Arabia",
    "gold calculator SAR",
    "silver price Saudi Arabia",
    "أسعار الذهب في السعودية",
    "سعر الذهب اليوم في السعودية",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: pageTitle,
    description: pageDescription,
    locale: "en_SA",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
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
        description: pageDescription,
        inLanguage: "en-SA",
      },
      {
        "@type": "WebPage",
        "@id": siteUrl + "/#webpage",
        url: siteUrl + "/",
        name: pageTitle,
        description: pageDescription,
        isPartOf: { "@id": siteUrl + "/#website" },
        inLanguage: "en-SA",
      },
      {
        "@type": "WebApplication",
        "@id": siteUrl + "/#gold-calculator",
        name: "Saudi Gold Price Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        description:
          "A free browser-based calculator for estimating Saudi Riyal gold values by karat and budget using an indicative international spot-price reference.",
        url: siteUrl + "/#calculator",
        isAccessibleForFree: true,
      },
    ],
  };

  return (
    <html lang="en-SA">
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

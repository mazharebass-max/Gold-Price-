import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saudi Gold Rate | أسعار الذهب في السعودية",
  description: "Indicative Saudi gold prices per gram for 24K, 22K, 21K, 18K and 14K. أسعار الذهب في السعودية.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://saudi-gold-rate-jicb.onrender.com"),
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

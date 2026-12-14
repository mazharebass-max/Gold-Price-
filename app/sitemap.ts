import type { MetadataRoute } from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://saudi-gold-rate-jicb.onrender.com").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl + "/",
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: siteUrl + "/about",
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}

import type { MetadataRoute } from "next";
const base=(process.env.NEXT_PUBLIC_SITE_URL||"https://saudi-gold-rate-jicb.onrender.com").replace(/\/$/,"");
const slugs=["gold-price","gold-price-24k","gold-price-22k","gold-price-21k","gold-price-18k","gold-price-14k","gold-calculator","silver-price","silver-calculator","exchange-rate","zakat-calculator"];
export default function sitemap():MetadataRoute.Sitemap {
 const paths=["/en","/ar",...slugs.flatMap(s=>[`/en/${s}`,`/ar/${s}`]),"/about"];
 return paths.map(path=>({url:base+path,changeFrequency:path.includes("price")?"hourly":"weekly",priority:path==="/en"||path==="/ar"?1:path.includes("gold-price")||path.includes("calculator")?0.85:0.65}));
}
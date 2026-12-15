import type { MetadataRoute } from "next";
const base=(process.env.NEXT_PUBLIC_SITE_URL||"https://saudi-gold-rate-jicb.onrender.com").replace(/\/$/,"");
const slugs=["gold-price","gold-calculator","silver-price","silver-calculator","exchange-rate","zakat-calculator"];
export default function sitemap():MetadataRoute.Sitemap{return ["/en","/ar",...slugs.flatMap(s=>[`/en/${s}`,`/ar/${s}`]),"/about"].map((path)=>({url:base+path,changeFrequency:path.includes("price")?"hourly":"weekly",priority:path==="/en"||path==="/ar"?1:0.8}));}

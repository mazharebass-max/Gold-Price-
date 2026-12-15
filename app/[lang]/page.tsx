import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketTool from "../components/MarketTool";

type Lang = "en" | "ar";
const copy = {
 en: { title:"Saudi Gold Prices Today", lead:"Gold and silver reference prices for Saudi Arabia, with transparent karat comparisons and practical calculators.", market:"Explore Saudi gold market tools", links:[["gold-price","Live gold price in Saudi Arabia"],["gold-calculator","Gold price calculator"],["silver-price","Silver price in Saudi Arabia"],["silver-calculator","Silver calculator"],["exchange-rate","USD to SAR reference"],["zakat-calculator","Gold zakat calculator"],["about","About GOLD and our pricing method"]], note:"Prices are indicative spot-derived estimates, not retail shop quotations." },
 ar: { title:"أسعار الذهب اليوم في السعودية", lead:"أسعار مرجعية للذهب والفضة في المملكة العربية السعودية، مع مقارنة واضحة للعيارات وحاسبات عملية.", market:"استكشف أدوات سوق الذهب السعودي", links:[["gold-price","سعر الذهب المباشر في السعودية"],["gold-calculator","حاسبة سعر الذهب"],["silver-price","سعر الفضة في السعودية"],["silver-calculator","حاسبة الفضة"],["exchange-rate","مرجع الدولار مقابل الريال"],["zakat-calculator","حاسبة زكاة الذهب"],["about","عن GOLD ومنهجية التسعير"]], note:"الأسعار تقديرات استرشادية محسوبة من السعر العالمي وليست عروض أسعار من محلات الذهب." }
};
export async function generateMetadata({params}:{params:Promise<{lang:string}>}):Promise<Metadata>{
 const {lang}=await params; if(lang!=="en"&&lang!=="ar") return {};
 const ar=lang==="ar"; const title=ar?"أسعار الذهب اليوم في السعودية | GOLD":"Gold Price in Saudi Arabia Today | GOLD";
 const description=ar?"تابع أسعار الذهب والفضة في السعودية بالريال السعودي، وقارن العيارات واستخدم حاسبات الذهب والفضة.":"Track indicative gold and silver prices in Saudi Arabia in SAR. Compare karats and use gold and silver calculators.";
 return {title,description,alternates:{canonical:`/${lang}`,languages:{en:"/en",ar:"/ar","x-default":"/en"}},openGraph:{title,description,locale:ar?"ar_SA":"en_SA",type:"website"}};
}
export default async function LanguageHome({params}:{params:Promise<{lang:string}>}){
 const {lang}=await params;if(lang!=="en"&&lang!=="ar")notFound();const c=copy[lang as Lang];const ar=lang==="ar";
 return <main dir={ar?"rtl":"ltr"} lang={ar?"ar-SA":"en-SA"} style={{minHeight:"100vh",background:"#080b10",color:"#f7f4ec",fontFamily:"Arial,sans-serif"}}>
 <header style={{borderBottom:"1px solid #303542",padding:"22px max(4vw,20px)",display:"flex",justifyContent:"space-between",alignItems:"center"}}><Link href={`/${lang}`} style={{fontWeight:900,fontSize:28,letterSpacing:3,color:"#e3c36c"}}>GOLD</Link><nav style={{display:"flex",gap:18}}><Link href="/en">EN</Link><Link href="/ar">العربية</Link></nav></header>
 <section style={{padding:"clamp(48px,9vw,110px) max(4vw,20px)",maxWidth:1100,margin:"auto"}}><p style={{color:"#d7b65b",letterSpacing:2,fontSize:12,fontWeight:700}}>SAUDI ARABIA · SAR</p><h1 style={{fontSize:"clamp(36px,6vw,66px)",lineHeight:1.08,maxWidth:850}}>{c.title}</h1><p style={{fontSize:19,lineHeight:1.8,color:"#c6cbd4",maxWidth:760}}>{c.lead}</p><p style={{color:"#9ca6b4",fontSize:14}}>{c.note}</p></section>
 <section style={{padding:"20px max(4vw,20px) 90px",maxWidth:1100,margin:"auto"}}><h2 style={{fontSize:27}}>{c.market}</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:14,marginTop:24}}>{c.links.map(([slug,label])=><Link key={slug} href={slug==="about"?"/about":`/${lang}/${slug}`} style={{padding:22,border:"1px solid #343b47",borderRadius:12,background:"#111722",fontSize:17,fontWeight:700}}>{label} <span style={{color:"#d7b65b"}}>↗</span></Link>)}</div></section>
 <section style={{maxWidth:1100,margin:"0 auto",padding:"0 4vw 70px"}}><MarketTool slug="gold-price" lang={lang as "en"|"ar"}/></section>\n <footer style={{padding:28,borderTop:"1px solid #303542",color:"#9ca6b4",textAlign:"center"}}>GOLD · Saudi market information · {new Date().getFullYear()}</footer></main>;
}

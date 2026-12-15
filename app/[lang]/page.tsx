import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketTool from "../components/MarketTool";

type Lang = "en" | "ar";
const copy = {
 en: { title:"Saudi Gold Prices Today", lead:"Live gold and silver reference prices in Saudi Riyals, with clear karat comparisons and easy calculators.", market:"Live Saudi gold prices", tools:"Explore market tools", links:[["gold-price","Gold price in Saudi Arabia"],["gold-calculator","Gold calculator"],["silver-price","Silver price in Saudi Arabia"],["silver-calculator","Silver calculator"],["exchange-rate","USD to SAR reference"],["zakat-calculator","Gold zakat calculator"],["about","About GOLD and pricing method"]], note:"Indicative spot-derived prices, not retail shop quotations.", cta:"Explore calculators" },
 ar: { title:"أسعار الذهب اليوم في السعودية", lead:"أسعار مرجعية مباشرة للذهب والفضة بالريال السعودي، مع مقارنة واضحة للعيارات وحاسبات سهلة الاستخدام.", market:"أسعار الذهب المباشرة في السعودية", tools:"استكشف أدوات السوق", links:[["gold-price","سعر الذهب في السعودية"],["gold-calculator","حاسبة الذهب"],["silver-price","سعر الفضة في السعودية"],["silver-calculator","حاسبة الفضة"],["exchange-rate","مرجع الدولار مقابل الريال"],["zakat-calculator","حاسبة زكاة الذهب"],["about","عن GOLD ومنهجية التسعير"]], note:"أسعار استرشادية محسوبة من السعر العالمي وليست عروض أسعار من محلات الذهب.", cta:"استكشف الحاسبات" }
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
 <header style={{borderBottom:"1px solid #303542",padding:"16px max(4vw,20px)",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:20,background:"#080b10"}}><Link href={`/${lang}`} style={{fontWeight:900,fontSize:27,letterSpacing:3,color:"#e3c36c"}}>GOLD</Link><nav aria-label={ar?"اختيار اللغة":"Language selection"} style={{display:"flex",gap:18,fontSize:14,fontWeight:700}}><Link href="/en" lang="en">EN</Link><Link href="/ar" lang="ar">العربية</Link></nav></header>
 <section style={{padding:"42px max(4vw,20px) 22px",maxWidth:1180,margin:"auto"}}>
 <p style={{color:"#d7b65b",letterSpacing:2,fontSize:11,fontWeight:800,margin:"0 0 12px"}}>SAUDI ARABIA · SAR</p>
 <div style={{display:"flex",alignItems:"end",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}>
 <div style={{maxWidth:800}}><h1 style={{fontSize:"clamp(34px,4.4vw,54px)",lineHeight:1.08,margin:"0 0 14px",letterSpacing:"-.8px"}}>{c.title}</h1><p style={{fontSize:17,lineHeight:1.65,color:"#c6cbd4",maxWidth:760,margin:"0 0 10px"}}>{c.lead}</p><p style={{color:"#9ca6b4",fontSize:12,margin:0}}>{c.note}</p></div>
 <a href="#calculator" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"13px 18px",borderRadius:7,background:"linear-gradient(180deg,#e2c875,#b18d38)",color:"#080b10",fontWeight:800,fontSize:13,whiteSpace:"nowrap"}}>{c.cta} ↘</a>
 </div></section>
 <section aria-labelledby="market-heading" style={{maxWidth:1180,margin:"0 auto",padding:"8px max(4vw,20px) 36px"}}><h2 id="market-heading" style={{fontSize:22,margin:"8px 0 0",color:"#f2e6c2"}}>{c.market}</h2><MarketTool slug="gold-price" lang={lang as "en"|"ar"}/></section>
 <section id="calculator" aria-labelledby="tools-heading" style={{padding:"20px max(4vw,20px) 64px",maxWidth:1180,margin:"auto",scrollMarginTop:90}}><h2 id="tools-heading" style={{fontSize:26,margin:"0 0 18px"}}>{c.tools}</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:12}}>{c.links.map(([slug,label])=><Link key={slug} href={slug==="about"?"/about":`/${lang}/${slug}`} style={{padding:"17px 18px",border:"1px solid #343b47",borderRadius:10,background:"#111722",fontSize:15,fontWeight:700,display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}><span>{label}</span><span aria-hidden="true" style={{color:"#d7b65b"}}>↗</span></Link>)}</div></section>
 <footer style={{padding:24,borderTop:"1px solid #303542",color:"#9ca6b4",textAlign:"center",fontSize:12}}>GOLD · Saudi market information · {new Date().getFullYear()}</footer></main>;
}

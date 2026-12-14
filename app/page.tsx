"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Quote = { ok:boolean; pricePerGram24?:number; goldUsdPerOunce?:number; silverUsdPerOunce?:number|null; silverSarPerOunce?:number|null; silverSarPerGram999?:number|null; updatedAt?:string; source?:string; error?:string };
const karats=[24,22,21,18,14];
type Trend = "up" | "down" | "flat";
const money=(n:number)=>new Intl.NumberFormat("en-SA",{style:"currency",currency:"SAR",maximumFractionDigits:2}).format(n);
export default function Home(){
 const [quote,setQuote]=useState<Quote|null>(null);
 const [weight,setWeight]=useState("10");
 const [karat,setKarat]=useState("21");
 const [refreshing,setRefreshing]=useState(false);
 const previousQuote=useRef<Quote|null>(null);
 const [trend,setTrend]=useState<{gold:Trend;silver:Trend}>({gold:"flat",silver:"flat"});
 const applyQuote=useCallback((next:Quote)=>{
  const previous=previousQuote.current;
  if(previous?.ok && next.ok){
   const direction=(current?:number|null,old?:number|null):Trend=>current===undefined||old===undefined?"flat":current>old?"up":current<old?"down":"flat";
   setTrend({gold:direction(next.goldUsdPerOunce,previous.goldUsdPerOunce),silver:direction(next.silverUsdPerOunce,previous.silverUsdPerOunce)});
  }
  previousQuote.current=next;
  setQuote(next);
 },[]);
 useEffect(()=>{
  let active=true;
  const load=async()=>{try{const response=await fetch("/api/prices",{cache:"no-store"});const data=await response.json();if(active)applyQuote(data)}catch{if(active)applyQuote({ok:false,error:"Unable to retrieve the market price."})}};
  load();
  const timer=setInterval(load,30000);
  return()=>{active=false;clearInterval(timer)};
 },[applyQuote]);
 const unit=quote?.ok&&quote.pricePerGram24?quote.pricePerGram24*Number(karat)/24:0;
 const total=useMemo(()=>unit*(Number(weight)||0),[unit,weight]);
 const refreshPrices=async()=>{setRefreshing(true);try{const r=await fetch("/api/prices",{cache:"no-store"});applyQuote(await r.json())}catch{applyQuote({ok:false,error:"Unable to retrieve the market price."})}finally{setRefreshing(false)}};
 const updated=quote?.updatedAt?new Date(quote.updatedAt).toLocaleString("en-SA",{timeZone:"Asia/Riyadh"}):"Awaiting market feed";
 return <main className="site-shell">
  <header className="site-header"><div className="container header-inner"><a className="wordmark" href="#">SAUDI<span>GOLD</span><i>RATE</i></a><nav className="main-nav"><a className="selected" href="#market">Market</a><a href="#calculator">Calculator</a><a href="#method">Our pricing</a><a href="#arabic">العربية</a></nav><a className="header-link" href="#calculator">Estimate your gold <b>↗</b></a></div></header>
  <div className="ticker"><div className="container ticker-inner"><span className="ticker-label">SAUDI MARKET WATCH</span><span className="ticker-item"><span>GOLD / OZ</span><b className={`ticker-price ${trend.gold}`}>{trend.gold==="up"?"▲ ":trend.gold==="down"?"▼ ":""}{quote?.ok&&quote.goldUsdPerOunce?new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(quote.goldUsdPerOunce)+" USD":"—"}</b></span><span className="ticker-divider">|</span><span className="ticker-item"><span>SILVER / OZ</span><b className={`ticker-price ${trend.silver}`}>{trend.silver==="up"?"▲ ":trend.silver==="down"?"▼ ":""}{quote?.ok&&quote.silverUsdPerOunce?new Intl.NumberFormat("en-US",{maximumFractionDigits:3}).format(quote.silverUsdPerOunce)+" USD":"—"}</b></span><span className="ticker-divider">|</span><span className="ticker-item"><span>USD / SAR</span><b className="ticker-price">3.7500</b></span><span className="ticker-updated">UPDATED {updated}</span></div></div>
  <section className="market-hero" id="market"><div className="container">
   <div className="eyebrow"><span className="eyebrow-line"></span> THE SAUDI GOLD MARKET, EXPLAINED</div>
   <div className="hero-grid">
    <div className="hero-copy"><p className="overline">TODAY'S INDICATIVE RATE</p><h1>Know the value.<br/><em>Before you buy.</em></h1><p className="hero-description">Independent, spot-based gold price estimates for Saudi Arabia. Clear karat rates, transparent calculations and no confusing shop mark-ups.</p><div className="hero-actions"><a className="gold-button" href="#calculator">Calculate gold value <span>↗</span></a><button className="text-button" onClick={refreshPrices} disabled={refreshing}>{refreshing?"Updating…":"↻  Refresh market data"}</button></div><div className="feed-note"><span className="feed-dot"></span>{quote?.ok?"MARKET FEED CONNECTED":"MARKET FEED UNAVAILABLE"} <span className="feed-source">· {quote?.source||"Gold spot reference"}</span></div></div>
    <div className="featured-quote"><div className="featured-top"><span>01 / PURE GOLD</span><span>24 KARAT</span></div><div className="featured-label">24K <span>999.9</span></div><div className="featured-price">{quote?.ok?money(quote.pricePerGram24||0):"—"}</div><div className="featured-unit">SAUDI RIYALS <span>/ GRAM</span></div><div className="featured-rule"></div><div className="featured-foot"><span>International spot-derived estimate</span><span>24K</span></div></div>
   </div>
  </div></section>
  <section className="rates-section"><div className="container rates-layout"><div className="rates-intro"><p className="overline">PURITY BREAKDOWN</p><h2>One market.<br/><em>Five purities.</em></h2><p>Compare the estimated value per gram across commonly traded gold purities in Saudi Arabia.</p><div className="small-note">All rates are calculated from the same 24K reference price.</div></div><div className="rates-table"><div className="rates-head"><span>KARAT</span><span>PURITY</span><span>PRICE / GRAM</span></div>{karats.filter(k=>k!==24).map((k,i)=><div className="rate-row" key={k}><div className="karat-name"><b>{k}K</b><span>{k===22?"High purity":k===21?"Jewellery standard":k===18?"Everyday jewellery":"Entry-level gold"}</span></div><div className="purity-meter"><span style={{width:(k/24*100)+"%"}}></span></div><div className="rate-value">{quote?.ok?money((quote.pricePerGram24||0)*k/24):"—"}</div></div>)}<div className="rates-foot">Indicative rates only · Not a retailer buy-back or selling quote</div></div></div></section>
  <section className="metals-section" id="live-metals"><div className="container"><div className="metals-heading"><p className="overline">LIVE PRECIOUS METALS</p><h2>Gold &amp; silver <em>at a glance.</em></h2><p>International spot references converted into Saudi Riyals. Prices update when you refresh the market feed.</p></div><div className="metals-grid"><article className="metal-card"><div className="metal-top"><span>GOLD · XAU</span><span>01 / OUNCE</span></div><h3>Gold ounce</h3><strong>{quote?.ok&&quote.goldUsdPerOunce?new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(quote.goldUsdPerOunce)+" USD":"—"}</strong><p>{quote?.ok&&quote.goldUsdPerOunce?money(quote.goldUsdPerOunce*3.75)+" SAR / troy oz":"Gold feed unavailable"}</p><small>24K international spot reference</small></article><article className="metal-card silver-card"><div className="metal-top"><span>SILVER · XAG</span><span>02 / OUNCE</span></div><h3>Silver ounce</h3><strong>{quote?.ok&&quote.silverUsdPerOunce?new Intl.NumberFormat("en-US",{maximumFractionDigits:3}).format(quote.silverUsdPerOunce)+" USD":"—"}</strong><p>{quote?.ok&&quote.silverSarPerOunce?money(quote.silverSarPerOunce)+" SAR / troy oz":"Silver feed unavailable"}</p><small>{quote?.ok&&quote.silverSarPerGram999?money(quote.silverSarPerGram999)+" SAR / gram (999)":"999 silver gram rate unavailable"}</small></article></div><div className="metals-foot">Source: {quote?.source||"Gold-API.com spot feed"} · Last feed timestamp: {updated} (Saudi time). Indicative spot rates, not retailer quotations.</div></div></section>
  <section className="calculator-section" id="calculator"><div className="container calculator-layout"><div><p className="overline">YOUR PERSONAL ESTIMATE</p><h2>What is your gold<br/><em>worth today?</em></h2><p className="calculator-copy">Choose the weight and purity to calculate an indicative metal value using the latest available reference rate.</p><div className="calculator-disclaimer">The estimate excludes workmanship, retailer premiums, gemstones and any applicable taxes.</div></div><div className="calculator-panel"><div className="panel-top"><span>GOLD VALUE ESTIMATOR</span><span>02 / CALCULATOR</span></div><label htmlFor="weight">WEIGHT IN GRAMS</label><div className="input-wrap"><input id="weight" type="number" min="0" step="0.01" value={weight} onChange={e=>setWeight(e.target.value)}/><span>GRAMS</span></div><label htmlFor="karat">GOLD PURITY</label><select id="karat" value={karat} onChange={e=>setKarat(e.target.value)}>{karats.map(k=><option key={k} value={k}>{k} Karat</option>)}</select><div className="estimate-result"><span>ESTIMATED METAL VALUE</span><strong>{quote?.ok?money(total):"—"}</strong><small>Based on current 24K spot reference</small></div></div></div></section>
  <section className="method-section" id="method"><div className="container method-inner"><div><p className="overline">TRANSPARENT BY DESIGN</p><h2>How we calculate<br/>the rate.</h2></div><div className="method-copy"><p>We use an international XAU spot reference, convert it to Saudi Riyals using the configured USD/SAR rate, then calculate each karat by its purity ratio.</p><div className="formula">24K spot price ÷ 31.1034768 × 3.75</div><p className="method-small">Prices are indicative and may differ from actual jewellery shop quotes. Market data can be delayed or temporarily unavailable. Always confirm the final transaction price with your jeweller.</p></div></div></section>
  <section className="arabic-section" id="arabic" lang="ar"><div className="container"><p className="overline">السوق السعودي</p><h2>أسعار الذهب في السعودية</h2><p>أسعار استرشادية محسوبة من سعر الذهب العالمي وسعر صرف الريال السعودي. قد تختلف الأسعار الفعلية لدى محلات الذهب حسب المصنعية وهامش البيع والضرائب المطبقة.</p></div></section>
  <footer className="site-footer"><div className="container footer-inner"><a className="wordmark" href="#">SAUDI<span>GOLD</span><i>RATE</i></a><span>© {new Date().getFullYear()} Saudi Gold Rate</span><span>Market information only · Not financial advice</span></div></footer>
 </main>
}

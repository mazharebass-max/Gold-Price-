"use client";
import { useEffect, useMemo, useState } from "react";

type Quote = { ok:boolean; pricePerGram24?:number; updatedAt?:string; source?:string; error?:string; currency?:string };
const karats=[24,22,21,18,14];
const money=(n:number)=>new Intl.NumberFormat("en-SA",{style:"currency",currency:"SAR",maximumFractionDigits:2}).format(n);
export default function Home(){
 const [quote,setQuote]=useState<Quote|null>(null);
 const [weight,setWeight]=useState("10");
 const [karat,setKarat]=useState("21");
 useEffect(()=>{let active=true; fetch("/api/prices",{cache:"no-store"}).then(r=>r.json()).then(d=>{if(active)setQuote(d)}).catch(()=>{if(active)setQuote({ok:false,error:"Unable to retrieve the market price."})});return()=>{active=false}},[]);
 const gram=quote?.ok&&quote.pricePerGram24 ? quote.pricePerGram24*Number(karat)/24 : 0;
 const total=useMemo(()=>gram*(Number(weight)||0),[gram,weight]);
 return <main>
  <header className="top"><div className="container"><div className="brand">Saudi Gold Rate <span style={{color:"#e6a83c"}}>●</span></div><div>Gold prices in Saudi Arabia | أسعار الذهب في السعودية</div></div></header>
  <section className="market-strip"><div className="container market-row"><span className="live-label">LIVE MARKET</span><span>Gold ounce (USD): <b>{quote?.ok&&quote.usdPerOunce?new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(quote.usdPerOunce):"—"}</b></span><span>24K (SAR/g): <b>{quote?.ok?money(quote.pricePerGram24||0):"—"}</b></span><span>21K (SAR/g): <b>{quote?.ok?money((quote.pricePerGram24||0)*21/24):"—"}</b></span><span>18K (SAR/g): <b>{quote?.ok?money((quote.pricePerGram24||0)*18/24):"—"}</b></span></div></section>
  <section className="hero"><div className="container"><span className="tag">SAUDI ARABIA · SAR / GRAM</span><h1>Saudi Gold Prices Today</h1><p>Indicative gold prices calculated from the international gold spot market and the Saudi riyal exchange rate. Compare common gold purities and estimate the value of your gold.</p><p className="ar" lang="ar">أسعار الذهب التقديرية في السعودية بالريال السعودي لكل جرام.</p></div></section>
  <section className="section"><div className="container"><h2>Gold price by purity</h2>
   {!quote&&<p className="loading">Loading latest available market price…</p>}
   {quote?.ok&&<><div className="grid">{karats.map(k=><article className="card" key={k}><small>{k} Karat Gold</small><div className="price">{money((quote.pricePerGram24||0)*k/24)}</div><small>SAR / gram</small></article>)}</div><p className="muted" style={{marginTop:14}}>Source: {quote.source||"International spot gold"} · Updated: {quote.updatedAt?new Date(quote.updatedAt).toLocaleString("en-SA",{timeZone:"Asia/Riyadh"}):"time not supplied"} (Saudi time)</p></>}
   {quote&&!quote.ok&&<div className="notice">Live price is temporarily unavailable. We are not displaying an invented or estimated live quote. Please try again later. {quote.error||""}</div>}
  </div></section>
  <section className="section" style={{paddingTop:0}}><div className="container"><h2>Gold value calculator</h2><div className="panel"><div className="calc"><div><label htmlFor="weight">Gold weight (grams)</label><input id="weight" type="number" min="0" step="0.01" value={weight} onChange={e=>setWeight(e.target.value)}/></div><div><label htmlFor="karat">Gold purity</label><select id="karat" value={karat} onChange={e=>setKarat(e.target.value)}>{karats.map(k=><option key={k} value={k}>{k}K</option>)}</select></div><div><label>Indicative gold value (SAR)</label><div className="result">{quote?.ok?money(total):"—"}</div></div></div><p className="muted">Excludes making charges, retailer premiums, stones and any applicable taxes. Actual shop buy/sell prices may differ.</p></div></div></section>
  <section className="section" style={{paddingTop:0}}><div className="container"><div className="notice"><b>Important:</b> These are indicative spot-derived prices, not guaranteed Saudi jewellery-shop buying or selling rates. Final transaction prices depend on the retailer, product, workmanship and applicable tax treatment.</div></div></section>
  <section className="section"><div className="container ar" lang="ar"><h2>أسعار الذهب في السعودية</h2><p>يعرض هذا الموقع أسعاراً استرشادية محسوبة من سعر الذهب العالمي وسعر صرف الريال السعودي. قد تختلف أسعار البيع والشراء الفعلية لدى محلات الذهب.</p></div></section>
  <footer className="footer"><div className="container">© {new Date().getFullYear()} Saudi Gold Rate · Indicative market information only; not financial advice. Prices may be delayed or unavailable. Verify rates with your jeweller before transacting.</div></footer>
 </main>
}

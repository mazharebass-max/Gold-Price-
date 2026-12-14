"use client";
import { useEffect, useMemo, useState } from "react";

type Quote = { ok:boolean; pricePerGram24?:number; usdPerOunce?:number; updatedAt?:string; source?:string; error?:string; currency?:string };
const karats=[24,22,21,18,14];
const money=(n:number)=>new Intl.NumberFormat("en-SA",{style:"currency",currency:"SAR",maximumFractionDigits:2}).format(n);
export default function Home(){
 const [quote,setQuote]=useState<Quote|null>(null);
 const [weight,setWeight]=useState("10");
 const [karat,setKarat]=useState("21");
 useEffect(()=>{let active=true; fetch("/api/prices",{cache:"no-store"}).then(r=>r.json()).then(d=>{if(active)setQuote(d)}).catch(()=>{if(active)setQuote({ok:false,error:"Unable to retrieve the market price."})});return()=>{active=false}},[]);
 const gram=quote?.ok&&quote.pricePerGram24 ? quote.pricePerGram24*Number(karat)/24 : 0;
 const total=useMemo(()=>gram*(Number(weight)||0),[gram,weight]);
 const [refreshing,setRefreshing]=useState(false);
 const refreshPrices=async()=>{setRefreshing(true);try{const r=await fetch("/api/prices",{cache:"no-store"});const d=await r.json();setQuote(d)}catch{setQuote({ok:false,error:"Unable to retrieve the market price."})}finally{setRefreshing(false)}};
 return <main>
  <header className="top"><div className="container nav-wrap"><a className="brand" href="#">SAUDI GOLD RATE</a><nav className="main-nav"><a href="#">HOME</a><a className="active" href="#prices">GOLD PRICE</a><a href="#calculator">CALCULATOR</a><a href="#about">ABOUT</a><a href="#arabic">العربية</a></nav><a className="gold-button nav-cta" href="#calculator">CALCULATE VALUE <span>↗</span></a></div></header>
  <section className="price-hero"><div className="container price-heading"><h1>Gold Price</h1><h2>Saudi Arabia Today's Indicative Gold Price</h2><p className="spot-status">{quote?.ok?"● LIVE SPOT PRICE":"● PRICE FEED UNAVAILABLE"}</p><button className="gold-button refresh-button" type="button" onClick={refreshPrices} disabled={refreshing}>{refreshing?"UPDATING…":"↻ REFRESH GOLD PRICE"}</button>
   {!quote&&<p className="loading">Loading latest available market price…</p>}
   {quote?.ok&&<><div className="grid price-grid" id="prices">{karats.map(k=><article className="card price-card" key={k}><small>GOLD {k}K</small><div className="price">{((quote.pricePerGram24||0)*k/24).toFixed(2)}</div><small>SAR / Gram</small></article>)}</div><div className="ounce-grid"><article className="card ounce-card"><small>GOLD OUNCE</small><div className="ounce-value">{quote.usdPerOunce?new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(quote.usdPerOunce):"—"} <span>USD</span></div></article></div><p className="price-updated">Source: {quote.source||"International spot gold"} · Updated: {quote.updatedAt?new Date(quote.updatedAt).toLocaleString("en-SA",{timeZone:"Asia/Riyadh"}):"time not supplied"} (Saudi time)</p></>}
   {quote&&!quote.ok&&<div className="notice">Live price is temporarily unavailable. We are not displaying an invented or estimated live quote. {quote.error||""}</div>}
   <p className="price-intro">Indicative spot-derived prices in Saudi Riyals per gram. Actual jewellery shop prices may differ.</p><a className="gold-button hero-cta" href="#calculator">CALCULATE YOUR GOLD VALUE <span>→</span></a><p className="ar" lang="ar">أسعار الذهب الاسترشادية في المملكة العربية السعودية بالريال السعودي لكل جرام.</p></div></section>
  <section className="section" id="calculator" style={{paddingTop:30}}><div className="container"><h2>Gold Value Calculator</h2><div className="panel"><div className="calc"><div><label htmlFor="weight">Gold weight (grams)</label><input id="weight" type="number" min="0" step="0.01" value={weight} onChange={e=>setWeight(e.target.value)}/></div><div><label htmlFor="karat">Gold purity</label><select id="karat" value={karat} onChange={e=>setKarat(e.target.value)}>{karats.map(k=><option key={k} value={k}>{k}K</option>)}</select></div><div><label>Indicative gold value (SAR)</label><div className="result">{quote?.ok?money(total):"—"}</div></div></div><p className="muted">Excludes making charges, retailer premiums, stones and any applicable taxes. Actual shop buy/sell prices may differ.</p></div></div></section>
  <section className="section" id="about" style={{paddingTop:0}}><div className="container"><div className="notice"><b>Important:</b> These are indicative spot-derived prices, not guaranteed Saudi jewellery-shop buying or selling rates. Final transaction prices depend on the retailer, product, workmanship and applicable tax treatment.</div></div></section>
  <section className="section" id="arabic"><div className="container ar" lang="ar"><h2>أسعار الذهب في السعودية</h2><p>يعرض هذا الموقع أسعاراً استرشادية محسوبة من سعر الذهب العالمي وسعر صرف الريال السعودي. قد تختلف أسعار البيع والشراء الفعلية لدى محلات الذهب.</p></div></section>
  <footer className="footer"><div className="container">© {new Date().getFullYear()} Saudi Gold Rate · Indicative market information only; not financial advice. Prices may be delayed or unavailable. Verify rates with your jeweller before transacting.</div></footer>
 </main>
}

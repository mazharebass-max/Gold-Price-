"use client";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [language,setLanguage]=useState<"en"|"ar">("en");
  const isArabic=language==="ar";
  useEffect(()=>{const saved=localStorage.getItem("sgr-language");if(saved==="ar"||saved==="en")setLanguage(saved)},[]);
  useEffect(()=>{localStorage.setItem("sgr-language",language)},[language]);
  const tr=(english:string,arabic:string)=>isArabic?arabic:english;
  return (
    <main className="site-shell" dir={isArabic?"rtl":"ltr"} lang={language}>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="/">SAUDI<span>GOLD</span><i>RATE</i></a>
          <nav className="main-nav" aria-label={tr("Main navigation","التنقل الرئيسي")}>
            <a href="/">{tr("Market","السوق")}</a>
            <a href="/#calculator">{tr("Calculator","الحاسبة")}</a>
            <a href="/#method">{tr("Our pricing","طريقة التسعير")}</a>
            <a className="selected" href="/about">{tr("About us","من نحن")}</a>
            
          </nav>
          <div className="header-actions"><a className="header-link" href="/#calculator">{tr("Estimate your gold","احسب قيمة الذهب")} <b>↗</b></a><button className="language-toggle" type="button" onClick={()=>setLanguage(isArabic?"en":"ar")}>{isArabic?"EN":"العربية"}</button></div>
        </div>
      </header>

      <section className="about-hero">
        <div className="container">
          <p className="overline">{tr("ABOUT SAUDI GOLD RATE","عن أسعار الذهب في السعودية")}</p>
          <h1>{tr("Clarity in every","وضوح في كل")}<br /><em>{tr("gram of gold.","غرام من الذهب.")}</em></h1>
          <p className="about-lead">{tr("We make gold-market information easier to understand for people in Saudi Arabia—with clear reference prices, simple purity comparisons and practical calculation tools.","نجعل معلومات سوق الذهب أسهل فهماً للمتسوقين في المملكة العربية السعودية، من خلال أسعار مرجعية واضحة ومقارنة مبسطة للعيارات وأدوات حساب عملية.")}</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container about-grid">
          <article className="about-main">
            <p className="overline">{tr("OUR PURPOSE","هدفنا")}</p>
            <h2>{tr("Useful information.","معلومات مفيدة.")}<br />{tr("Clear calculations.","وحسابات واضحة.")}</h2>
            <p>{tr("Gold prices can be quoted in different units and purities, while the final price at a jewellery shop can include workmanship, retailer margins and other product-specific costs. Saudi Gold Rate is designed to help visitors understand the underlying market reference before they compare a quote or estimate the metal value of an item.","قد تُعرض أسعار الذهب بوحدات وعيارات مختلفة، كما قد يشمل السعر النهائي لدى محلات الذهب أجور التصنيع وهامش التاجر وتكاليف أخرى مرتبطة بالمنتج. يهدف الموقع إلى توضيح السعر المرجعي الأساسي قبل مقارنة عروض الأسعار أو تقدير قيمة الذهب في القطعة.")}</p>
            <p>{tr("Our focus is straightforward: present an indicative Saudi Riyal price per gram, show how karat purity affects that estimate, and explain the calculation rather than hiding it behind a number.","هدفنا بسيط: عرض سعر استرشادي للغرام بالريال السعودي، وبيان أثر نقاء العيار على السعر، وشرح طريقة الحساب بوضوح.")}</p>
          </article>
          <aside className="about-aside">
            <span className="about-index">{tr("01 / OUR APPROACH","01 / منهجيتنا")}</span>
            <strong>{tr("Transparent","شفافية")}<br />{tr("by design.","في كل التفاصيل.")}</strong>
            <p>{tr("Reference prices, visible assumptions and clear limitations—so you can make your own comparisons with better context.","أسعار مرجعية وافتراضات معلنة وحدود واضحة، لتتمكن من المقارنة واتخاذ القرار بمعلومات أفضل.")}</p>
          </aside>
        </div>
      </section>

      <section className="about-method">
        <div className="container">
          <p className="overline">{tr("HOW OUR ESTIMATES WORK","كيف نحسب الأسعار الاسترشادية")}</p>
          <h2>{tr("From global spot price","من السعر العالمي")}<br />{tr("to a Saudi Riyal estimate.","إلى تقدير بالريال السعودي.")}</h2>
          <div className="about-steps">
            <article><span>01</span><h3>{tr("Market reference","السعر المرجعي العالمي")}</h3><p>{tr("We retrieve an international gold spot reference for XAU, quoted in US dollars per troy ounce.","نستخدم السعر العالمي للذهب XAU بالدولار الأمريكي لكل أونصة تروي.")}</p></article>
            <article><span>02</span><h3>{tr("Currency conversion","تحويل العملة")}</h3><p>{tr("We convert the ounce price to a per-gram figure using 31.1034768 grams per troy ounce and the USD/SAR rate configured by the service.","نحوّل سعر الأونصة إلى سعر للغرام باستخدام 31.1034768 غراماً لكل أونصة تروي وسعر صرف الدولار مقابل الريال المعتمد في الخدمة.")}</p></article>
            <article><span>03</span><h3>{tr("Purity calculation","حساب النقاء")}</h3><p>{tr("We estimate other karats by multiplying the 24K reference by the karat value divided by 24. For example, 21K is calculated as 24K × 21 ÷ 24.","نقدّر أسعار العيارات الأخرى بضرب سعر عيار 24 في رقم العيار ثم القسمة على 24. مثال: يُحسب عيار 21 وفق المعادلة 24 × 21 ÷ 24.")}</p></article>
          </div>
          <div className="about-formula">24K SAR / gram = (XAU USD / ounce × USD/SAR) ÷ 31.1034768</div>
        </div>
      </section>

      <section className="about-content about-limitations">
        <div className="container about-grid">
          <article className="about-main">
            <p className="overline">{tr("IMPORTANT TO UNDERSTAND","معلومة مهمة")}</p>
            <h2>{tr("A market reference,","سعر مرجعي للسوق،")}<br />{tr("not a shop quotation.","وليس عرض سعر من متجر.")}</h2>
            <p>{tr("The prices shown on this website are indicative spot-derived estimates. They are not guaranteed retail selling prices, jeweller buy-back prices, or a promise that a transaction can be completed at the displayed rate.","الأسعار المعروضة في الموقع تقديرات استرشادية محسوبة من السعر العالمي. وهي ليست أسعار بيع تجزئة مضمونة أو أسعار إعادة شراء من الصائغ، ولا تمثل ضماناً لإتمام أي معاملة بالسعر المعروض.")}</p>
            <p>{tr("Actual jewellery prices may differ because of workmanship, retailer premiums, product design, gemstones, purity verification, supply conditions and applicable taxes. The calculator estimates metal value only; it does not automatically add these costs or determine the tax treatment of a specific transaction.","قد تختلف أسعار المشغولات الفعلية بسبب المصنعية وهامش المتجر وتصميم المنتج والأحجار الكريمة والتحقق من العيار وظروف العرض والضرائب المطبقة. تحسب الأداة قيمة المعدن فقط ولا تضيف هذه التكاليف تلقائياً أو تحدد المعالجة الضريبية لمعاملة بعينها.")}</p>
            <p>{tr("Market data may be delayed or temporarily unavailable. When the feed is unavailable, we aim to show that clearly rather than present an invented live price. Check the displayed source and update time, and confirm a final quote directly with your jeweller before buying or selling.","قد تتأخر بيانات السوق أو لا تتوفر مؤقتاً. عند تعذر الحصول على البيانات نوضح ذلك بدلاً من عرض سعر مباشر غير حقيقي. تحقق من المصدر ووقت التحديث الظاهرين، وأكد السعر النهائي مباشرة مع محل الذهب قبل البيع أو الشراء.")}</p>
          </article>
          <aside className="about-aside about-disclaimer">
            <span className="about-index">{tr("02 / OUR ROLE","02 / دورنا")}</span>
            <strong>{tr("Information,","معلومات،")}<br />{tr("not advice.","وليست استشارة.")}</strong>
            <p>{tr("Saudi Gold Rate is an informational tool. It is not a jewellery retailer, broker, investment adviser, government authority or tax authority.","الموقع أداة معلوماتية، وليس متجراً للمجوهرات أو وسيطاً أو مستشاراً استثمارياً أو جهة حكومية أو ضريبية.")}</p>
          </aside>
        </div>
      </section>

      <section className="about-contact">
        <div className="container about-contact-inner">
          <div><p className="overline">{tr("EXPLORE THE MARKET","استكشف السوق")}</p><h2>{tr("Put the reference","استفد من السعر")}<br />{tr("price to work.","المرجعي.")}</h2></div>
          <a className="gold-button" href="/">View Saudi gold rates <span>↗</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="wordmark" href="/">SAUDI<span>GOLD</span><i>RATE</i></a>
          <a href="/about">About us</a>
          <span>© {new Date().getFullYear()} Saudi Gold Rate</span>
          <span>{tr("Market information only · Not financial advice","معلومات السوق فقط · ليست نصيحة مالية")}</span>
        </div>
      </footer>
    </main>
  );
}

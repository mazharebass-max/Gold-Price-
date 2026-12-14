import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Saudi Gold Rate",
  description: "Learn about Saudi Gold Rate, how our indicative Saudi gold prices are calculated, and what our estimates do and do not include.",
};

export default function AboutPage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="/">SAUDI<span>GOLD</span><i>RATE</i></a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="/">Market</a>
            <a href="/#calculator">Calculator</a>
            <a href="/#method">Our pricing</a>
            <a className="selected" href="/about">About us</a>
            <a href="/#arabic">العربية</a>
          </nav>
          <a className="header-link" href="/#calculator">Estimate your gold <b>↗</b></a>
        </div>
      </header>

      <section className="about-hero">
        <div className="container">
          <p className="overline">ABOUT SAUDI GOLD RATE</p>
          <h1>Clarity in every<br /><em>gram of gold.</em></h1>
          <p className="about-lead">We make gold-market information easier to understand for people in Saudi Arabia—with clear reference prices, simple purity comparisons and practical calculation tools.</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container about-grid">
          <article className="about-main">
            <p className="overline">OUR PURPOSE</p>
            <h2>Useful information.<br />Clear calculations.</h2>
            <p>Gold prices can be quoted in different units and purities, while the final price at a jewellery shop can include workmanship, retailer margins and other product-specific costs. Saudi Gold Rate is designed to help visitors understand the underlying market reference before they compare a quote or estimate the metal value of an item.</p>
            <p>Our focus is straightforward: present an indicative Saudi Riyal price per gram, show how karat purity affects that estimate, and explain the calculation rather than hiding it behind a number.</p>
          </article>
          <aside className="about-aside">
            <span className="about-index">01 / OUR APPROACH</span>
            <strong>Transparent<br />by design.</strong>
            <p>Reference prices, visible assumptions and clear limitations—so you can make your own comparisons with better context.</p>
          </aside>
        </div>
      </section>

      <section className="about-method">
        <div className="container">
          <p className="overline">HOW OUR ESTIMATES WORK</p>
          <h2>From global spot price<br />to a Saudi Riyal estimate.</h2>
          <div className="about-steps">
            <article><span>01</span><h3>Market reference</h3><p>We retrieve an international gold spot reference for XAU, quoted in US dollars per troy ounce.</p></article>
            <article><span>02</span><h3>Currency conversion</h3><p>We convert the ounce price to a per-gram figure using 31.1034768 grams per troy ounce and the USD/SAR rate configured by the service.</p></article>
            <article><span>03</span><h3>Purity calculation</h3><p>We estimate other karats by multiplying the 24K reference by the karat value divided by 24. For example, 21K is calculated as 24K × 21 ÷ 24.</p></article>
          </div>
          <div className="about-formula">24K SAR / gram = (XAU USD / ounce × USD/SAR) ÷ 31.1034768</div>
        </div>
      </section>

      <section className="about-content about-limitations">
        <div className="container about-grid">
          <article className="about-main">
            <p className="overline">IMPORTANT TO UNDERSTAND</p>
            <h2>A market reference,<br />not a shop quotation.</h2>
            <p>The prices shown on this website are indicative spot-derived estimates. They are not guaranteed retail selling prices, jeweller buy-back prices, or a promise that a transaction can be completed at the displayed rate.</p>
            <p>Actual jewellery prices may differ because of workmanship, retailer premiums, product design, gemstones, purity verification, supply conditions and applicable taxes. The calculator estimates metal value only; it does not automatically add these costs or determine the tax treatment of a specific transaction.</p>
            <p>Market data may be delayed or temporarily unavailable. When the feed is unavailable, we aim to show that clearly rather than present an invented live price. Check the displayed source and update time, and confirm a final quote directly with your jeweller before buying or selling.</p>
          </article>
          <aside className="about-aside about-disclaimer">
            <span className="about-index">02 / OUR ROLE</span>
            <strong>Information,<br />not advice.</strong>
            <p>Saudi Gold Rate is an informational tool. It is not a jewellery retailer, broker, investment adviser, government authority or tax authority.</p>
          </aside>
        </div>
      </section>

      <section className="about-contact">
        <div className="container about-contact-inner">
          <div><p className="overline">EXPLORE THE MARKET</p><h2>Put the reference<br />price to work.</h2></div>
          <a className="gold-button" href="/">View Saudi gold rates <span>↗</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="wordmark" href="/">SAUDI<span>GOLD</span><i>RATE</i></a>
          <a href="/about">About us</a>
          <span>© {new Date().getFullYear()} Saudi Gold Rate</span>
          <span>Market information only · Not financial advice</span>
        </div>
      </footer>
    </main>
  );
}

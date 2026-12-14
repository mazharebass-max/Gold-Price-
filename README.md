# Saudi Gold Rate
Bilingual Arabic/English Next.js starter for a Saudi gold-price information and advertising platform.

## Included in this starter
- English homepage and Arabic `/ar` landing page
- Gold purity calculations for 24K, 22K, 21K, 18K and 14K
- Jewellery calculator with separately itemized gold value, making charges and optional illustrative VAT
- API endpoint at `/api/prices`
- GoldAPI XAU/USD integration when `GOLDAPI_KEY` is configured
- Clearly labelled demo fallback (never presented as a live market quote)
- Initial PostgreSQL schema for historical price snapshots, bilingual articles, ad slots, administrators and audit logs
- Render Blueprint starter
- Ad placement placeholders

## Important implementation status
This is a functional website starter, not a fully production-ready monetized platform. The admin route is a setup placeholder, not secure authentication. The PostgreSQL schema is supplied but database persistence, scheduled price snapshots, full article CRUD, role-based admin authentication, historical charts, AdSense consent/configuration and retailer advertising management still require implementation and testing. Do not expose the admin route as a production CMS until these controls are completed.

## Local development
1. Install Node.js 22 LTS.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Optionally add `GOLDAPI_KEY` from a commercial provider account.
5. Run `npm run dev` and open http://localhost:3000.

Without a provider key, the site deliberately displays illustrative demo data. Do not use it as a live price source.

## Production setup
- Create a GitHub repository and push this project.
- Review `render.yaml`; it provisions a free-tier proof-of-concept web service and PostgreSQL database in Frankfurt. Free-tier limits, database expiry/availability and region support must be checked in Render. Do not rely on free-tier resources for production or durable price history.
- Set `NEXT_PUBLIC_SITE_URL`, `GOLDAPI_KEY` and a strong unique `ADMIN_PASSWORD` in Render. Never commit secrets.
- Apply `db/schema.sql` to the provisioned PostgreSQL database.
- Configure the chosen provider's terms, commercial usage rights, rate limits and attribution requirements.
- Add the custom domain and HTTPS, privacy/terms/contact pages, consent controls and real AdSense publisher configuration only after approval.

## Pricing methodology
24K SAR/gram = XAU/USD per troy ounce × USD/SAR ÷ 31.1034768. Other purities are proportional to karat/24. The current starter assumes USD/SAR = 3.75; production should store the actual configured conversion source and timestamp. Spot-derived values are indicative, not retailer quotes.

## Tax and financial disclaimers
Do not imply that every gold product or transaction receives the same Saudi VAT treatment. Validate tax rules for the particular product, purity, supply chain and customer. Zakat calculations are estimates and need user-facing assumptions about nisab, ownership period and eligible assets. Do not provide personalized investment recommendations.

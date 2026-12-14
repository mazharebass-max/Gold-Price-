# Deployment checklist

## Before launch
- [ ] Create GitHub repository and push source
- [ ] Confirm Render workspace and billing plan
- [ ] Review paid Render service and database pricing
- [ ] Configure production domain and DNS
- [ ] Set secrets in Render environment (never in Git)
- [ ] Apply `db/schema.sql`
- [ ] Complete admin authentication, roles, CSRF protections and audit logging
- [ ] Implement scheduled price snapshot worker and historical chart API
- [ ] Verify API data license, source timestamp, rate limits and outage handling
- [ ] Verify Arabic RTL layouts and mobile performance
- [ ] Add real Privacy, Terms, About, Contact and editorial methodology pages
- [ ] Add consent/privacy controls appropriate to visitors and ad providers
- [ ] Add AdSense code only after publisher approval
- [ ] Test price calculations against independent reference data
- [ ] Test backup/restore and monitoring

## Render
The included Blueprint uses free-tier proof-of-concept resources to avoid provisioning paid services without a separate budget confirmation. Verify current availability, expiration/retention limits and region support in Render. Upgrade to persistent paid resources before production. Frankfurt is selected as an initial candidate, subject to account availability and latency testing from Saudi Arabia.

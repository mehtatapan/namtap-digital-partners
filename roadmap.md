# Roadmap: Namtap master specification (62 sections)

## Done
- Central company settings (`src/config/site.ts`): namtap.com, business email and phone; unverified details left blank.
- 47 pages pre-rendered to real HTML at build time: home, services hub + 16 services, 4 solutions, 7 industries, 7 technologies, engagement models, about, contact, case studies, insights, privacy policy, terms of use. /portfolio redirects to /case-studies.
- Per-page titles, descriptions, canonical addresses, sharing tags and structured data; sitemap.xml, robots.txt (AI training crawlers blocked) and llms.txt generated at build.
- Contact form saves enquiries through a server function into the protected `leads` table; honest success and error states.
- Unverified statistics, testimonials, portfolio results, placeholder contact details, social links and the newsletter form removed.
- GitHub workflow builds with the right address and sub-folder.

## Still to do, in order
1. Staff area at /admin to view, filter, update and export enquiries (tables and access rules already exist).
2. Detail pages for individual case studies and articles (`case-studies.$slug`, `insights.$slug`), needed before the first one is published.
3. Automated SEO checks (`scripts/seo-check.mjs`) and a unit test for the enquiry rules; add both to the GitHub workflow.
4. Documents: implementation report, owner checklist, keyword map, 30-article content backlog, monthly AI-visibility review.
5. Performance: shrink the main script (currently about 443 kB), check mobile, accessibility and Core Web Vitals; remove unused components.
6. Location pages (Canada, Ontario, Toronto) once service areas are confirmed.
7. IndexNow, Search Console and Bing verification once namtap.com is live.

## Waiting on the owner
- An email domain set up for sending, so new enquiries trigger an email to namtapconsultancyinc@gmail.com.
- Pointing namtap.com at the hosting.
- Business address, official social profile links, founder biography, approved case studies and testimonials.
- Confirmation of prices ($1,500 websites, $750/month SEO, $85/hour) and legal review of the privacy policy and terms.

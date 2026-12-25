# Implementation report: production preparation

## Scope

The new 40-section production/CRM specification extends the earlier public-site specification. This phase prepares verifiable public output and external hosting without changing the current Lovable Cloud connection. The owner confirmed a created-but-unconnected external production project and required staff profiles.

## Changes

- Vercel static-host configuration: build settings, trailing slashes, Portfolio redirect, baseline security headers and hashed-asset caching; no global homepage rewrite.
- Working Vitest setup and enquiry-schema tests.
- `scripts/seo-check.mjs` validates generated HTML, titles, descriptions, canonical uniqueness, sharing URLs, structured-data parsing, sitemap coverage, noindex 404 and exclusion of private paths.
- Public-only environment example and deployment/environment/database preparation documentation.
- Roadmap tracks the new platform scope without removing prior public-site tasks.

No database migration, generated-client edit, function deployment, authentication change, CRM mockup, production deployment or DNS change was made in this phase.

## Limitations

Staff login/profiles, scoped permissions, CRM modules, notification processing, first-party analytics and improved consent remain unimplemented. Existing form validation tests do not prove backend submission, idempotency or security. Hosted Vercel status codes and external Supabase access have not been tested. Structured-data parsing is not proof of eligibility for search-engine rich results.

## Results

- `bun run test --maxWorkers=2`: passed, 8 tests in 1 file.
- `bun run build`: passed; 46 public pages pre-rendered, plus 404 and Portfolio redirect documents.
- `bun run seo:check`: passed for the 46 public pages and 404 document.
- `bun run lint`: failed with 1,018 errors and 9 warnings at the first run: predominantly existing formatting, plus four hook-naming errors in public detail routes. This phase does not claim lint acceptance.
- Platform typecheck after the preparation edits: build OK.
- Browser check: Case Studies, Contact and the unknown-page view render without page errors. This does not verify Vercel HTTP status codes.
- Targeted lint on the new check/test files: passed.

A separate GitHub quality workflow runs tests, the complete public build and generated-output checks. It does not deploy or disable the existing Pages workflow. Production acceptance remains blocked by external project verification and unfinished application modules, not merely credentials.

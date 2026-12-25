# Vercel deployment preparation

Status: configuration prepared; no deployment or DNS cutover has been performed.

## Project settings

Import the existing GitHub repository into Vercel. Use the repository root, Vite, Node 22, `bun install --frozen-lockfile`, `bun run build`, and output directory `dist`. The repository contains `bun.lock`. Use production branch `main`.

Set build-time values from ENVIRONMENT_VARIABLES.md for each environment. The generated client reads these values at build time: changing them requires a new deployment. Do not edit the generated client or replace this project's Lovable Cloud connection to configure external hosting.

## Routing

`vercel.json` keeps static public HTML, a trailing-slash policy, a permanent Portfolio redirect, baseline security headers, and immutable caching for hashed assets. There is deliberately no homepage fallback. Public routes must serve their generated documents; unknown routes must return HTTP 404. The generated `404.html` supplies a not-found document, but the hosted status and appearance must be checked on Vercel.

The admin application is not implemented yet. Do not add an admin fallback until an admin-only entry document exists, and never use public homepage HTML as its entry. Admin refresh, login callbacks, authorization and private-cache behavior remain acceptance checks for that phase.

## Verification before DNS changes

1. Run `bun run test`, `bun run build`, then `bun run seo:check`.
2. Open a service detail URL directly and refresh it. Inspect the response with JavaScript disabled to confirm meaningful HTML.
3. Request a random unknown URL and confirm HTTP 404, not a homepage with status 200.
4. Check Portfolio redirects, assets, canonical URLs, sitemap, robots.txt and llms.txt.
5. Verify the configured backend belongs to the intended production environment before submitting any enquiry.
6. Check preview isolation and analytics consent. These are not yet implemented sufficiently for production acceptance.
7. Only after these checks, attach namtap.com using the exact DNS records Vercel provides. No DNS values are prescribed here.
8. After the cutover is verified, disable the old GitHub Pages deployment in GitHub settings and retire the Pages workflow through a reviewed change. It remains intact for now.

Rollback: restore the previous known-good Vercel deployment and hosting DNS settings. Database rollback requires a separately tested backup plan; do not reset or drop tables.

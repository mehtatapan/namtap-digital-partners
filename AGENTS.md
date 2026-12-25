# Architecture decisions

- Preserve Vite build-time rendering and TanStack Router for public pages; external Vercel hosting must serve individual generated HTML documents without a global homepage fallback, preserving crawlability and genuine unknown-route 404s.
- Keep the managed Lovable Cloud connection and migration history unchanged while preparing external production deployment; configure separately hosted builds through public build-time environment variables to avoid silently moving existing data.

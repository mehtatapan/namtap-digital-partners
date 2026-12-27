# Architecture decisions

- Preserve Vite build-time rendering and TanStack Router for public pages; external Vercel hosting must serve individual generated HTML documents without a global homepage fallback, preserving crawlability and genuine unknown-route 404s.
- Keep the managed Lovable Cloud connection and migration history unchanged while preparing external production deployment; configure separately hosted builds through public build-time environment variables to avoid silently moving existing data.
- Production (Vercel) builds must take the backend address and public key from Vercel's environment and fail rather than fall back to the committed `.env`; the enquiry form reports success only when the server returns a saved record id, so a wrong backend or a failed save is never silent.

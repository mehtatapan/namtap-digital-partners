import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

// The site is served from the domain root by default. A host that serves it from a
// sub-folder (GitHub project pages) sets BASE_PATH, e.g. "/namtap-digital-partners/".
const normalise = (value: string) => `/${value.replace(/^\/+|\/+$/g, "")}/`.replace("//", "/");

// On Vercel, the Supabase integration provides the project's public values under its own
// names (for example NEXT_PUBLIC_SUPABASE_URL), not the VITE_ names this app reads. Without
// this mapping the committed .env wins and the hosted site talks to the wrong backend.
// Only public values are mapped; service-role and other secrets are never read here.
const firstSet = (...names: string[]) =>
  names.map((name) => process.env[name]?.trim()).find((value) => value);

if (process.env.VERCEL && process.env.VERCEL_ENV !== "production") {
  // Never inherit Cloud credentials or the production integration on preview builds.
  process.env.VITE_ALLOW_INDEXING = "false";
  process.env.VITE_PREVIEW_ONLY = "true";
  process.env.VITE_SUPABASE_URL = "https://preview.invalid";
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY = "preview-only";
  process.env.VITE_SUPABASE_PROJECT_ID = "preview";
} else if (process.env.VERCEL) {
  process.env.VITE_EXTERNAL_CRM = "true";
  process.env.VITE_SITE_URL = "https://www.namtap.com";
  const url = firstSet("VITE_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_URL");
  const key = firstSet(
    "VITE_SUPABASE_PUBLISHABLE_KEY",
    "VITE_SUPABASE_ANON_KEY",
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_ANON_KEY",
  );
  if (!url || !key) {
    throw new Error(
      "Vercel build stopped: no public Supabase URL and key were found. Add VITE_SUPABASE_URL " +
        "and VITE_SUPABASE_PUBLISHABLE_KEY in Vercel's environment variables, then redeploy.",
    );
  }
  if (/(^|\.)lovable\.(cloud|app|dev)$/.test(new URL(url).hostname)) {
    throw new Error(
      "Vercel build stopped: the backend address points at the editor's preview backend, not the " +
        "production Supabase project. Correct VITE_SUPABASE_URL in Vercel, then redeploy.",
    );
  }
  if (url.replace(/\/+$/, "") !== "https://yqdpvjkiecnwcytlpstm.supabase.co" || key.startsWith("sb_secret_")) {
    throw new Error("Unexpected Namtap production backend or private client key");
  }
  process.env.VITE_SUPABASE_URL = url.replace(/\/+$/, "");
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY = key;
  process.env.VITE_SUPABASE_PROJECT_ID =
    firstSet("VITE_SUPABASE_PROJECT_ID") ?? new URL(url).hostname.split(".")[0];
  console.log(`Vercel build: using backend ${new URL(url).hostname}`);
}

export default defineConfig(({ isSsrBuild }) => ({
  base: normalise(process.env.BASE_PATH?.trim() || "/"),
  plugins: [
    // The build-time renderer needs every route in one bundle; the browser build splits per route.
    TanStackRouterVite({ target: "react", autoCodeSplitting: !isSsrBuild }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
}));

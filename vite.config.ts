import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

// The site is served from the domain root by default. A host that serves it from a
// sub-folder (GitHub project pages) sets BASE_PATH, e.g. "/namtap-digital-partners/".
const normalise = (value: string) => `/${value.replace(/^\/+|\/+$/g, "")}/`.replace("//", "/");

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

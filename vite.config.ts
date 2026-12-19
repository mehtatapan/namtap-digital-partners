import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

// Keep the repository subpath for GitHub Pages builds, not the live dev preview.
const REPO_BASE = "/namtap-digital-partners/";

export default defineConfig(({ command }) => {
  const base = command === "build" ? REPO_BASE : "/";

  return {
    base,
    plugins: [
      TanStackRouterVite({ target: "react", autoCodeSplitting: true }),
      react(),
      tailwindcss(),
      tsconfigPaths(),
    ],
    define: {
      __BASE_PATH__: JSON.stringify(base),
    },
  };
});

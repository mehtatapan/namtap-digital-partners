/**
 * Build-time renderer. `bun run build` compiles this file and scripts/prerender.mjs
 * uses it to write real HTML for every public page, plus sitemap.xml, robots.txt and llms.txt.
 */
import { renderToString } from "react-dom/server";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { createAppRouter } from "./router";
import { headHtml } from "./lib/seo";

export { pages, redirects } from "./content/pages";
export { site, canonical } from "./config/site";
export { robotsTxt, sitemapXml, llmsTxt } from "./lib/discovery";

const base = import.meta.env.BASE_URL.replace(/\/+$/, "");

export async function render(path: string) {
  const { router, queryClient } = createAppRouter(createMemoryHistory({ initialEntries: [base + path] }));
  await router.load();
  const html = renderToString(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return { html, head: headHtml(path) };
}

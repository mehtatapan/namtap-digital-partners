import { QueryClient } from "@tanstack/react-query";
import { createRouter, type RouterHistory } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

/** Deployment base path without a trailing slash ("" at the domain root). */
const basepath = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function createAppRouter(history?: RouterHistory) {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    history,
    basepath: basepath || undefined,
    context: { queryClient },
    // Every page lives at a trailing-slash address so static hosts serve it without a redirect.
    trailingSlash: "always",
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
  return { router, queryClient };
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createAppRouter>["router"];
  }
}

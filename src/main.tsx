import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { createAppRouter } from "./router";
import { captureAttribution } from "./lib/attribution";
import { initAnalytics } from "./lib/analytics";
import "./styles.css";

// The private staff area is never tracked.
if (!/\/admin(\/|$)/.test(window.location.pathname)) {
  captureAttribution();
  initAnalytics();
}

const { router, queryClient } = createAppRouter();
const root = document.getElementById("root")!;

// Pages are pre-rendered at build time. Load the route first so the live app
// replaces the static HTML in one step, then let the router own the <head>.
router.load().finally(() => {
  document.head.querySelectorAll("[data-pr]").forEach((el) => el.remove());
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </React.StrictMode>,
  );
});

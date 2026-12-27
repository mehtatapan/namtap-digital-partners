import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { createAppRouter } from "./router";
import { initAnalytics } from "./lib/analytics";
import { authLandingUrl } from "./lib/admin/auth-links";
import "./styles.css";

// Handle legacy email links (including links falling back to the homepage)
// before loading the staff chunk and its auth client.
const authLanding = authLandingUrl(window.location.href, import.meta.env.BASE_URL);
if (authLanding) window.location.replace(authLanding);

const privatePath = /^\/(admin|reset-password)(\/|$)/i.test(window.location.pathname);
const blockedPreview = privatePath && (import.meta.env.VITE_PREVIEW_ONLY === "true" ||
  (import.meta.env.VITE_EXTERNAL_CRM === "true" && location.hostname !== "www.namtap.com"));
if (blockedPreview) document.getElementById("root")!.textContent = "Staff access is available on www.namtap.com only.";

const { router, queryClient } = createAppRouter();
if (!authLanding && !blockedPreview) {
  router.subscribe("onResolved", () => initAnalytics());
  window.addEventListener("storage", (event) => {
    if (!event.key || event.key === "namtap_analytics_consent") initAnalytics();
  });
}
const root = document.getElementById("root")!;

// Pages are pre-rendered at build time. Load the route first so the live app
// replaces the static HTML in one step, then let the router own the <head>.
if (!authLanding && !blockedPreview) router.load().finally(() => {
  initAnalytics();
  document.head.querySelectorAll("[data-pr]").forEach((el) => el.remove());
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </React.StrictMode>,
  );
});

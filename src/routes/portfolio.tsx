import { createFileRoute, redirect } from "@tanstack/react-router";

// The old Portfolio address now leads to Case Studies.
export const Route = createFileRoute("/portfolio")({
  beforeLoad: () => { throw redirect({ to: "/case-studies/", replace: true }); },
});

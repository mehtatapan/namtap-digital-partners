import { createFileRoute } from "@tanstack/react-router";
import { HubPage } from "@/components/pages/HubPage";
import { solutions } from "@/content/solutions";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/solutions/")({
  head: () => headFor("/solutions/"),
  component: () => (
    <HubPage path="/solutions/" eyebrow="Solutions" title="Technology Solutions for Every Business Size"
      intro="A startup, a family-owned business and an enterprise department need different things from a technology partner. Choose the description closest to your organization to see where Namtap focuses and how engagements usually begin."
      items={solutions.map((x) => ({ href: `/solutions/${x.slug}/`, title: x.name, text: x.summary }))} />
  ),
});

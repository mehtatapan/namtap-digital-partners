import { createFileRoute } from "@tanstack/react-router";
import { HubPage } from "@/components/pages/HubPage";
import { industries } from "@/content/industries";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/industries/")({
  head: () => headFor("/industries/"),
  component: () => (
    <HubPage path="/industries/" eyebrow="Industries" title="Industry-Specific Technology Solutions"
      intro="Good software reflects how an industry actually operates. These pages describe the operational challenges we see in each sector and the systems, integrations and reporting that address them."
      items={industries.map((x) => ({ href: `/industries/${x.slug}/`, title: x.name, text: x.summary }))} />
  ),
});

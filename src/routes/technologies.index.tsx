import { createFileRoute } from "@tanstack/react-router";
import { HubPage } from "@/components/pages/HubPage";
import { technologies } from "@/content/technologies";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/technologies/")({
  head: () => headFor("/technologies/"),
  component: () => (
    <HubPage path="/technologies/" eyebrow="Technologies" title="Technology Expertise"
      intro="Namtap's core expertise is the Microsoft .NET platform with Angular and React front ends, SQL databases, REST APIs and automated delivery pipelines. Each page explains where the technology fits and how we use it."
      items={technologies.map((x) => ({ href: `/technologies/${x.slug}/`, title: x.name, text: x.summary }))} />
  ),
});

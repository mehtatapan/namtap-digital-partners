import { createFileRoute, notFound } from "@tanstack/react-router";
import { getIndustry } from "@/content/industries";
import { IndustryPage } from "@/components/pages/OtherPages";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const item = getIndustry(params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params }) => headFor(`/industries/${params.slug}/`),
  component: () => <IndustryPage industry={Route.useLoaderData()} />,
});

import { createFileRoute, notFound } from "@tanstack/react-router";
import { getTechnology } from "@/content/technologies";
import { TechnologyPage } from "@/components/pages/OtherPages";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/technologies/$slug")({
  loader: ({ params }) => {
    const item = getTechnology(params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params }) => headFor(`/technologies/${params.slug}/`),
  component: () => <TechnologyPage technology={Route.useLoaderData()} />,
});

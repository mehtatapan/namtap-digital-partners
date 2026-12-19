import { createFileRoute, notFound } from "@tanstack/react-router";
import { getSolution } from "@/content/solutions";
import { SolutionPage } from "@/components/pages/OtherPages";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const item = getSolution(params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params }) => headFor(`/solutions/${params.slug}/`),
  component: () => <SolutionPage solution={Route.useLoaderData()} />,
});

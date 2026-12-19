import { createFileRoute, notFound } from "@tanstack/react-router";
import { getService } from "@/content/services";
import { ServicePage } from "@/components/pages/ServicePage";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const item = getService(params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ params }) => headFor(`/services/${params.slug}/`),
  component: () => <ServicePage service={Route.useLoaderData()} />,
});

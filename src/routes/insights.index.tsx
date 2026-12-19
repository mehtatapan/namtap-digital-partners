import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTA";
import { LinkCard } from "@/components/site/Cards";
import { AppLink } from "@/components/site/AppLink";
import { publishedArticles } from "@/content/insights";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/insights/")({ head: () => headFor("/insights/"), component: Page });

function Page() {
  const items = publishedArticles();
  return (
    <>
      <PageHero path="/insights/" eyebrow="Insights" title="Insights"
        intro="Practical articles on IT consulting, software development, integration, automation and technology strategy." />
      <section className="container-x py-12 md:py-16">
        {items.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (<li key={a.slug}><LinkCard href={`/insights/${a.slug}/`} title={a.title} text={a.description} level="h2" /></li>))}
          </ul>
        ) : (
          <div className="max-w-3xl space-y-4 text-muted-foreground">
            <h2 className="text-2xl font-bold text-foreground">Articles are in editorial review</h2>
            <p>Our first articles are being written and reviewed. Until they are published, the <AppLink href="/services/" className="font-medium text-primary underline">service pages</AppLink> answer the most common questions about cost, timelines and approach.</p>
          </div>
        )}
      </section>
      <CTASection />
    </>
  );
}

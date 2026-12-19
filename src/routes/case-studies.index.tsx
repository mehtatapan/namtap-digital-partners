import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTA";
import { LinkCard } from "@/components/site/Cards";
import { AppLink } from "@/components/site/AppLink";
import { publishedCaseStudies } from "@/content/case-studies";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/case-studies/")({ head: () => headFor("/case-studies/"), component: Page });

function Page() {
  const items = publishedCaseStudies();
  return (
    <>
      <PageHero path="/case-studies/" eyebrow="Case studies" title="Case Studies"
        intro="Detailed accounts of projects: the business problem, the approach, the technology and the outcome." />
      <section className="container-x py-12 md:py-16">
        {items.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => (<li key={c.slug}><LinkCard href={`/case-studies/${c.slug}/`} title={c.title} text={c.description} level="h2" /></li>))}
          </ul>
        ) : (
          <div className="max-w-3xl space-y-4 text-muted-foreground">
            <h2 className="text-2xl font-bold text-foreground">Case studies are being prepared</h2>
            <p>We publish a case study only once the client has approved it, and we never share confidential screens, data or results. The first case studies are in review and will appear here.</p>
            <p>In the meantime, we are happy to discuss relevant experience directly. <AppLink href="/contact/?type=question" className="font-medium text-primary underline">Ask us about similar work</AppLink> or browse our <AppLink href="/services/" className="font-medium text-primary underline">services</AppLink> and <AppLink href="/industries/" className="font-medium text-primary underline">industry solutions</AppLink>.</p>
          </div>
        )}
      </section>
      <CTASection />
    </>
  );
}

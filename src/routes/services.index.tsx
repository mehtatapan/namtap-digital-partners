import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { LinkCard, SectionHeading } from "@/components/site/Cards";
import { CTASection } from "@/components/site/CTA";
import { serviceCategories, services } from "@/content/services";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/services/")({ head: () => headFor("/services/"), component: ServicesHub });

function ServicesHub() {
  return (
    <>
      <PageHero path="/services/" eyebrow="Services" title="IT Consulting & Software Development Services"
        intro="Namtap advises on technology decisions and builds, integrates, modernizes and supports business software. Choose a service to see what it covers, who it is for, what you receive and how it is priced." />
      {serviceCategories.map((c, i) => (
        <section key={c.id} className={i % 2 ? "bg-subtle" : ""} aria-labelledby={`cat-${c.id}`}>
          <div className="container-x py-12 md:py-16">
            <div className="max-w-3xl">
              <h2 id={`cat-${c.id}`} className="text-2xl font-bold md:text-3xl">{c.name}</h2>
              <p className="mt-2 text-lg text-muted-foreground">{c.blurb}</p>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.filter((s) => s.category === c.id).map((s) => (
                <li key={s.slug}><LinkCard href={`/services/${s.slug}/`} title={s.name} text={s.summary} /></li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <section className="container-x py-12">
        <SectionHeading title="Not sure which service you need?" intro="Most engagements start with a conversation about the problem rather than a service name. Describe what you are trying to achieve and we will recommend where to begin." />
      </section>
      <CTASection />
    </>
  );
}

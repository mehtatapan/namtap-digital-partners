import type { Industry, Solution, Technology } from "@/content/types";
import { CheckList } from "@/components/site/Cards";
import { Block, DetailLayout, Related, serviceLinks } from "./DetailLayout";

const Tiles = ({ items }: { items: { title: string; text: string }[] }) => (
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((i) => (
      <li key={i.title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <h3 className="text-lg font-semibold text-foreground">{i.title}</h3>
        <p className="mt-2 text-sm">{i.text}</p>
      </li>
    ))}
  </ul>
);

export function IndustryPage({ industry: x }: { industry: Industry }) {
  return (
    <DetailLayout path={`/industries/${x.slug}/`} eyebrow="Industry solutions" title={x.h1} intro={x.summary} faqs={x.faqs} updated={x.updated}>
      <Block title={`Technology in ${x.name.toLowerCase()}`}><p className="text-lg text-foreground">{x.intro}</p></Block>
      <Block title="Common operational challenges" tone="muted"><CheckList items={x.challenges} columns={2} /></Block>
      <Block title="How Namtap can help"><Tiles items={x.solutions} /></Block>
      <section className="bg-subtle">
        <div className="container-x grid gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Systems we typically connect</h2>
            <div className="mt-5 text-muted-foreground"><CheckList items={x.integrations} /></div>
          </div>
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Reporting and analytics</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{x.reporting}</p>
          </div>
        </div>
      </section>
      <Block title="Security and privacy considerations"><p>{x.privacy}</p></Block>
      <Related groups={[{ title: "Relevant services", links: serviceLinks(x.relatedServices) }]} />
    </DetailLayout>
  );
}

export function TechnologyPage({ technology: x }: { technology: Technology }) {
  return (
    <DetailLayout path={`/technologies/${x.slug}/`} eyebrow="Technology expertise" title={x.h1} intro={x.summary} faqs={x.faqs} updated={x.updated}>
      <Block title={`What is ${x.name}?`}><p className="text-lg text-foreground">{x.what}</p></Block>
      <section className="bg-subtle">
        <div className="container-x grid gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Where it fits</h2>
            <div className="mt-5 text-muted-foreground"><CheckList items={x.useCases} /></div>
          </div>
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">How we structure it</h2>
            <div className="mt-5 text-muted-foreground"><CheckList items={x.architecture} /></div>
          </div>
        </div>
      </section>
      <Block title="Integration, scalability and security">
        <Tiles items={[
          { title: "Integration", text: x.integration },
          { title: "Scalability", text: x.scalability },
          { title: "Security", text: x.security },
          { title: "Maintenance", text: x.maintenance },
        ]} />
      </Block>
      <Related groups={[{ title: "Services using this technology", links: serviceLinks(x.relatedServices) }]} />
    </DetailLayout>
  );
}

export function SolutionPage({ solution: x }: { solution: Solution }) {
  return (
    <DetailLayout path={`/solutions/${x.slug}/`} eyebrow="Solutions by business size" title={x.h1} intro={x.summary} faqs={x.faqs} updated={x.updated}>
      <Block title={`How Namtap works with ${x.name.toLowerCase()}`}><p className="text-lg text-foreground">{x.intro}</p></Block>
      <Block title="Where we focus" tone="muted"><Tiles items={x.priorities} /></Block>
      <section className="container-x grid gap-10 py-12 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">How to get started</h2>
          <ol className="mt-5 list-decimal space-y-2 pl-5 text-muted-foreground">{x.gettingStarted.map((g) => (<li key={g}>{g}</li>))}</ol>
        </div>
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Typical engagement</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{x.engagement}</p>
        </div>
      </section>
      <Related groups={[{ title: "Relevant services", links: serviceLinks(x.relatedServices) }]} />
    </DetailLayout>
  );
}

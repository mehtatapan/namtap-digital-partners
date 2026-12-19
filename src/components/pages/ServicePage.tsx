import type { Service } from "@/content/types";
import { serviceCategories } from "@/content/services";
import { deliveryProcess } from "@/content/company";
import { CheckList, PillLinks } from "@/components/site/Cards";
import { AppLink } from "@/components/site/AppLink";
import { Block, DetailLayout, Related, industryLinks, serviceLinks, technologyLinks } from "./DetailLayout";

export function ServicePage({ service: s }: { service: Service }) {
  const category = serviceCategories.find((c) => c.id === s.category)!;
  return (
    <DetailLayout path={`/services/${s.slug}/`} eyebrow={category.name} title={s.h1} intro={s.summary} faqs={s.faqs} updated={s.updated}>
      <Block title={`What is ${s.name.toLowerCase().startsWith("it ") || s.name.startsWith("AI") || s.name.startsWith("API") ? s.name : s.name.charAt(0).toLowerCase() + s.name.slice(1)}?`}>
        <p className="text-lg text-foreground">{s.definition}</p>
        <p className="mt-4">{s.value}</p>
        <h3 className="mt-8 mb-3 text-lg font-semibold text-foreground">This service covers</h3>
        <ul className="flex flex-wrap gap-2">
          {s.covers.map((c) => (<li key={c} className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground">{c}</li>))}
        </ul>
      </Block>
      <Block title="Problems this service addresses" tone="muted"><CheckList items={s.problems} columns={2} /></Block>
      <section className="container-x grid gap-10 py-12 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Who it is for</h2>
          <div className="mt-5 text-muted-foreground"><CheckList items={s.audience} /></div>
        </div>
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">What you receive</h2>
          <div className="mt-5 text-muted-foreground"><CheckList items={s.deliverables} /></div>
        </div>
      </section>
      <Block title="How the work is delivered" tone="muted">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deliveryProcess.map((p, i) => (
            <li key={p.step} className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <p className="text-sm font-semibold text-primary">Step {i + 1}</p>
              <h3 className="mt-1 text-lg font-semibold text-foreground">{p.step}</h3>
              <p className="mt-2 text-sm">{p.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6">See the <AppLink href="/engagement-models/" className="font-medium text-primary underline">engagement models</AppLink> for how projects are scoped, priced and governed.</p>
      </Block>
      <Block title="Implementation and integration considerations"><CheckList items={s.considerations} /></Block>
      <section className="bg-subtle">
        <div className="container-x grid gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Security and scalability</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{s.security}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Pricing and timeline</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">{s.pricing}</p>
          </div>
        </div>
      </section>
      <Block title="Technologies we use for this work">
        <ul className="flex flex-wrap gap-2">
          {s.technologies.map((t) => (<li key={t} className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground">{t}</li>))}
        </ul>
        {s.relatedTech.length > 0 && (<div className="mt-6"><h3 className="mb-3 text-lg font-semibold text-foreground">Read more about our expertise</h3><PillLinks links={technologyLinks(s.relatedTech)} /></div>)}
      </Block>
      <Related groups={[{ title: "Related services", links: serviceLinks(s.relatedServices) }, { title: "Industries where this applies", links: industryLinks(s.relatedIndustries) }]} />
    </DetailLayout>
  );
}

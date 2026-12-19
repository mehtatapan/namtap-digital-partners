import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { AppLink } from "@/components/site/AppLink";
import { PageHero } from "@/components/site/PageHero";
import { FAQ } from "@/components/site/FAQ";
import { CTASection } from "@/components/site/CTA";
import { PillLinks } from "@/components/site/Cards";
import { getPage } from "@/content/pages";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { getTechnology } from "@/content/technologies";
import type { Faq } from "@/content/types";

export const serviceLinks = (slugs: string[]) =>
  slugs.map((s) => getService(s)).filter((s) => !!s).map((s) => ({ href: `/services/${s.slug}/`, label: s.name }));
export const industryLinks = (slugs: string[]) =>
  slugs.map((s) => getIndustry(s)).filter((s) => !!s).map((s) => ({ href: `/industries/${s.slug}/`, label: s.name }));
export const technologyLinks = (slugs: string[]) =>
  slugs.map((s) => getTechnology(s)).filter((s) => !!s).map((s) => ({ href: `/technologies/${s.slug}/`, label: s.name }));

export function Block({ title, children, tone }: { title: string; children: ReactNode; tone?: "muted" }) {
  return (
    <section className={tone === "muted" ? "bg-subtle" : ""}>
      <div className="container-x py-12 md:py-16">
        <h2 className="max-w-3xl text-2xl font-bold md:text-3xl">{title}</h2>
        <div className="mt-5 max-w-4xl text-base leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </section>
  );
}

export function Related({ groups }: { groups: { title: string; links: { href: string; label: string }[] }[] }) {
  const shown = groups.filter((g) => g.links.length);
  if (!shown.length) return null;
  return (
    <section className="bg-subtle">
      <div className="container-x grid gap-8 py-12 md:grid-cols-3 md:py-16">
        {shown.map((g) => (
          <div key={g.title}>
            <h2 className="mb-4 text-lg font-semibold">{g.title}</h2>
            <PillLinks links={g.links} />
          </div>
        ))}
      </div>
    </section>
  );
}

/** Shared frame for service, industry, technology and solution pages. */
export function DetailLayout({ path, eyebrow, title, intro, children, faqs, updated, cta }: {
  path: string; eyebrow: string; title: string; intro: string; children: ReactNode; faqs: Faq[]; updated: string;
  cta?: { label: string; href: string };
}) {
  const page = getPage(path);
  const primary = cta ?? { label: "Discuss Your Project", href: "/contact/?type=consultation" };
  return (
    <article>
      <PageHero path={path} eyebrow={eyebrow} title={title} intro={intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <AppLink href={primary.href} className="btn-shine inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-foreground shadow-card hover:opacity-90">
            {primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
          <AppLink href="/contact/?type=proposal" className="glass inline-flex min-h-11 items-center rounded-md px-6 py-3 text-sm font-semibold hover:bg-white/20">Request a Proposal</AppLink>
        </div>
      </PageHero>
      {children}
      <FAQ faqs={faqs} title={`${page?.name ?? title}: common questions`} />
      <p className="container-x text-sm text-muted-foreground">
        Last reviewed <time dateTime={updated}>{new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time> by Namtap Consultancy Inc.
      </p>
      <CTASection />
    </article>
  );
}

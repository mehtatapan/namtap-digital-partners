import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Bot, Cloud, Code2, Globe, LifeBuoy, Network, Compass, Rocket, Store, Building2, Landmark } from "lucide-react";
import { AppLink } from "@/components/site/AppLink";
import { CTASection } from "@/components/site/CTA";
import { FAQ } from "@/components/site/FAQ";
import { Reveal } from "@/components/site/Reveal";
import { CheckList, LinkCard, PillLinks, SectionHeading } from "@/components/site/Cards";
import { serviceCategories, services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { technologies } from "@/content/technologies";
import { deliveryProcess, engagementModels, homeFaqs } from "@/content/company";
import { site } from "@/config/site";
import { headFor } from "@/lib/seo";
import { track } from "@/lib/analytics";

export const Route = createFileRoute("/")({ head: () => headFor("/"), component: Home });

const categoryIcons = { consulting: Compass, software: Code2, ai: Bot, cloud: Cloud, integration: Network, web: Globe, support: LifeBuoy };
const solutionIcons = [Rocket, Store, Building2, Landmark];

const reasons = [
  "One partner from advice to build to long-term support",
  "Vendor-neutral recommendations: we do not resell software licences",
  "No minimum project size, and proposals written in plain language",
  "You own the source code and the accounts your systems run in",
  "Core expertise in .NET, Angular, React, SQL databases and integration",
  "First-hand knowledge of retail, fuel and convenience store operations",
];

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero text-white">
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
        <div className="container-x relative py-20 md:py-28">
          <div className="max-w-3xl animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-sm font-medium">Your Technology Partner. From Startup to Enterprise.</p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] md:text-6xl">
              IT Consulting &amp; Software Development for <span className="text-gradient">Businesses of Every Size</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">
              {site.legalName} helps organizations design, build, modernize and scale their technology through custom software development, IT consulting, artificial intelligence, automation, cloud solutions and digital transformation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AppLink href="/contact/?type=consultation" onClick={() => track("consultation_booking_click", { label: "hero" })}
                className="btn-shine inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-foreground shadow-elegant transition hover:opacity-95">
                Book a Free Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>
              <AppLink href="/contact/?type=proposal" onClick={() => track("proposal_request_click", { label: "hero" })}
                className="glass inline-flex min-h-12 items-center rounded-md px-6 py-3 text-sm font-semibold transition hover:bg-white/20">
                Request a Proposal
              </AppLink>
              <AppLink href="/services/" className="inline-flex min-h-12 items-center px-3 py-3 text-sm font-semibold underline underline-offset-4">View services</AppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-20" aria-labelledby="what">
        <div className="max-w-3xl">
          <h2 id="what" className="text-2xl font-bold md:text-4xl">What Namtap does</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Namtap is a Canadian technology consulting and software engineering company. We advise on technology decisions, then build, connect, modernize and support the software a business runs on, for clients ranging from single-owner businesses to enterprise teams.
          </p>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((c, i) => {
            const Icon = categoryIcons[c.id];
            const items = services.filter((s) => s.category === c.id);
            return (
              <li key={c.id}>
                <Reveal delay={i * 0.04} className="h-full">
                  <div className="group card-hover flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-elegant">
                    <div className="icon-pop grid h-11 w-11 place-items-center rounded-xl bg-hero text-white"><Icon className="h-5 w-5" aria-hidden="true" /></div>
                    <h3 className="mt-4 text-lg font-semibold">{c.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{c.blurb}</p>
                    <ul className="mt-4 space-y-1 text-sm">
                      {items.map((s) => (
                        <li key={s.slug}><AppLink href={`/services/${s.slug}/`} className="inline-flex min-h-8 items-center font-medium text-primary underline-offset-4 hover:underline">{s.name}</AppLink></li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-subtle" aria-labelledby="who">
        <div className="container-x py-16 md:py-20">
          <SectionHeading eyebrow="Who we serve" title="Solutions for your stage of business" intro="Small projects and complex enterprise requirements both have a clear way in." />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s, i) => {
              const Icon = solutionIcons[i];
              return <li key={s.slug}><LinkCard href={`/solutions/${s.slug}/`} title={s.name} text={s.summary} icon={<Icon className="h-5 w-5" aria-hidden="true" />} /></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="container-x py-16 md:py-20">
        <SectionHeading eyebrow="Industry expertise" title="Technology that fits how your industry operates" intro="With particular depth in retail, gas stations and convenience stores." />
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.slice(0, 6).map((x) => (<li key={x.slug}><LinkCard href={`/industries/${x.slug}/`} title={x.name} text={x.summary} /></li>))}
        </ul>
        <p className="mt-6"><AppLink href="/industries/" className="font-semibold text-primary underline underline-offset-4">See all industries</AppLink></p>
      </section>

      <section className="bg-subtle">
        <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why Namtap" title="Why clients choose to work with us" />
            <div className="mt-6"><CheckList items={reasons} /></div>
            <p className="mt-6"><AppLink href="/about/" className="font-semibold text-primary underline underline-offset-4">About Namtap</AppLink></p>
          </div>
          <div>
            <SectionHeading eyebrow="Technologies" title="Core technical expertise" />
            <div className="mt-6"><PillLinks links={technologies.map((t) => ({ href: `/technologies/${t.slug}/`, label: t.name }))} /></div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-20">
        <SectionHeading eyebrow="Delivery methodology" title="How an engagement runs" />
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deliveryProcess.map((p, i) => (
            <li key={p.step} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <p className="text-3xl font-bold text-gradient">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold">{p.step}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-subtle">
        <div className="container-x py-16 md:py-20">
          <SectionHeading eyebrow="Engagement models" title="Flexible ways to work together" />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {engagementModels.map((m) => (
              <li key={m.name} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-lg font-semibold">{m.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{m.fit}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6"><AppLink href="/engagement-models/" className="font-semibold text-primary underline underline-offset-4">Compare engagement models</AppLink></p>
        </div>
      </section>

      <FAQ faqs={homeFaqs} />
      <CTASection />
    </>
  );
}

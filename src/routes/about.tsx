import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTA";
import { CheckList, PillLinks, SectionHeading } from "@/components/site/Cards";
import { AppLink } from "@/components/site/AppLink";
import { technologies } from "@/content/technologies";
import { site } from "@/config/site";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/about")({ head: () => headFor("/about/"), component: AboutPage });

const principles = [
  { title: "Understand before building", text: "We start with how the business works and what is going wrong, not with a technology." },
  { title: "Prefer the simple solution", text: "The simplest design that meets the requirement is cheaper to build, host and maintain." },
  { title: "Make it maintainable", text: "Clear structure, version control, automated deployment and documentation, so another developer can pick it up." },
  { title: "Security by default", text: "Server-side validation, least-privilege access and secrets kept out of code are standard, not extras." },
  { title: "Honest communication", text: "Plain-language proposals, regular progress you can see, and early warning when something changes." },
  { title: "Client ownership", text: "Your source code, your data and your hosting accounts remain yours." },
];

function AboutPage() {
  return (
    <>
      <PageHero path="/about/" eyebrow="About Namtap" title={`About ${site.legalName}`}
        intro="A Canadian IT consulting and software engineering company that works as a long-term technology partner for businesses of every size." />
      <section className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Who we are</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
            <p>{site.description}</p>
            <p>Namtap was founded on practical experience of running business operations as well as building software. That combination, including first-hand knowledge of retail, gas station and convenience store operations, shapes how we work: we look for the change that removes the most manual effort or risk, and build only what is needed to achieve it.</p>
            <p>We serve clients across {site.serviceAreas.join(" and ")}, working remotely with founders, owner-operators, mid-sized companies and enterprise teams.</p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">What we want to achieve</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
            <p><strong className="text-foreground">Mission.</strong> To give every organization, regardless of size, access to dependable technology advice and well-engineered software.</p>
            <p><strong className="text-foreground">Approach.</strong> Modernize in practical steps: keep what works, connect what is disconnected, automate what is repetitive, and build custom software where it creates a real advantage.</p>
            <p><strong className="text-foreground">Partnership.</strong> We aim for long relationships built on delivered results, not on lock-in.</p>
          </div>
        </div>
      </section>
      <section className="bg-subtle">
        <div className="container-x py-14 md:py-20">
          <SectionHeading title="Engineering principles" intro="The standards we hold ourselves to on every engagement." />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Technical expertise</h2>
          <p className="mt-4 text-muted-foreground">Our core stack is C# and .NET with Angular and React front ends, SQL databases, REST APIs, Git and CI/CD pipelines.</p>
          <div className="mt-6"><PillLinks links={technologies.map((t) => ({ href: `/technologies/${t.slug}/`, label: t.name }))} /></div>
        </div>
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">How we communicate</h2>
          <div className="mt-5 text-muted-foreground">
            <CheckList items={[
              "A single point of contact for each engagement",
              "Written scope, assumptions and price before work starts",
              "Regular demonstrations of working software",
              "Changes discussed and quoted before they are made",
            ]} />
          </div>
          <p className="mt-6 text-muted-foreground">See our <AppLink href="/engagement-models/" className="font-medium text-primary underline">engagement models</AppLink> or browse <AppLink href="/services/" className="font-medium text-primary underline">all services</AppLink>.</p>
        </div>
      </section>
      <CTASection />
    </>
  );
}

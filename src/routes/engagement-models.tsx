import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTA";
import { FAQ } from "@/components/site/FAQ";
import { engagementModels } from "@/content/company";
import { headFor } from "@/lib/seo";

export const Route = createFileRoute("/engagement-models")({ head: () => headFor("/engagement-models/"), component: Page });

const governance = [
  { q: "How is project scope established?", a: "Through a free initial conversation followed, for larger work, by a short discovery phase. The outcome is a written scope listing what is included, what is not, and the assumptions behind the estimate." },
  { q: "How are proposals prepared?", a: "A proposal states the objective, deliverables, price or estimate, timeline, payment schedule and responsibilities on both sides, in plain language." },
  { q: "How is communication managed?", a: "Each engagement has one point of contact, an agreed meeting rhythm and regular demonstrations of working software." },
  { q: "How are deliverables reviewed?", a: "Work is delivered in increments. You review each one against the agreed scope, and feedback is addressed before the next stage." },
  { q: "Who owns the source code?", a: "You do. Code written specifically for you is transferred on completion and payment, as set out in the agreement. Open-source components remain under their own licences." },
  { q: "How is maintenance arranged?", a: "After launch you can choose a monthly retainer, hourly support as needed, or a hand-over to your own team with documentation." },
];

function Page() {
  return (
    <>
      <PageHero path="/engagement-models/" eyebrow="Working with Namtap" title="Engagement Models"
        intro="Different work calls for different commercial arrangements. These are the ways to engage Namtap and when each one makes sense." />
      <section className="container-x py-12 md:py-16">
        <ul className="grid gap-6 md:grid-cols-2">
          {engagementModels.map((m) => (
            <li key={m.name} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h2 className="text-xl font-semibold">{m.name}</h2>
              <h3 className="mt-4 font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">Best for</h3>
              <p className="mt-1 text-muted-foreground">{m.fit}</p>
              <h3 className="mt-4 font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">How it works</h3>
              <p className="mt-1 text-muted-foreground">{m.how}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">Published starting prices: websites from $1,500, monthly SEO plans from $750 and hourly consulting from $85 per hour. All other work is quoted individually.</p>
      </section>
      <FAQ faqs={governance} title="How engagements are run" />
      <CTASection />
    </>
  );
}

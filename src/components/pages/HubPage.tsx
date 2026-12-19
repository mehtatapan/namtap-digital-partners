import type { ReactNode } from "react";
import { PageHero } from "@/components/site/PageHero";
import { LinkCard } from "@/components/site/Cards";
import { CTASection } from "@/components/site/CTA";
import { Reveal } from "@/components/site/Reveal";

export function HubPage({ path, eyebrow, title, intro, items, children }: {
  path: string; eyebrow: string; title: string; intro: string;
  items: { href: string; title: string; text: string }[]; children?: ReactNode;
}) {
  return (
    <>
      <PageHero path={path} eyebrow={eyebrow} title={title} intro={intro} />
      <section className="container-x py-12 md:py-16">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.href}><Reveal delay={i * 0.04} className="h-full"><LinkCard {...item} level="h2" /></Reveal></li>
          ))}
        </ul>
      </section>
      {children}
      <CTASection />
    </>
  );
}

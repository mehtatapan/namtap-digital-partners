import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { AppLink } from "./AppLink";

export function SectionHeading({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>}
      <h2 className="mt-2 text-2xl font-bold md:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

/** A whole-card link with a title and description. */
export function LinkCard({ href, title, text, icon, level = "h3" }: { href: string; title: string; text: string; icon?: ReactNode; level?: "h2" | "h3" }) {
  const Heading = level;
  return (
    <AppLink href={href} className="group card-hover flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-elegant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      {icon && <div className="icon-pop mb-4 grid h-11 w-11 place-items-center rounded-xl bg-hero text-white">{icon}</div>}
      <Heading className="text-lg font-semibold">{title}</Heading>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </AppLink>
  );
}

export function CheckList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Small pill links, used for related services, industries and technologies. */
export function PillLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.href}>
          <AppLink href={l.href} className="inline-flex min-h-9 items-center rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium shadow-card hover:border-primary hover:text-primary">
            {l.label}
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{children}</div>;
}

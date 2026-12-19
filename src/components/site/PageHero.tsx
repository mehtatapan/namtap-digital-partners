import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { breadcrumbs, getPage } from "@/content/pages";
import { AppLink } from "./AppLink";

export function PageHero({ path, eyebrow, title, intro, children }: { path: string; eyebrow?: string; title: string; intro?: string; children?: ReactNode }) {
  const page = getPage(path);
  const trail = page ? breadcrumbs(page) : [];
  return (
    <section className="relative overflow-hidden bg-hero text-white">
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />
      <div className="container-x relative py-16 md:py-24">
        {trail.length > 1 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-white/75">
              {trail.map((p, i) => (
                <li key={p.path} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  {i < trail.length - 1 ? (
                    <AppLink href={p.path} className="underline-offset-4 hover:text-white hover:underline">{p.name}</AppLink>
                  ) : (
                    <span aria-current="page" className="text-white">{p.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="max-w-3xl">
          {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>}
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg text-white/85">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

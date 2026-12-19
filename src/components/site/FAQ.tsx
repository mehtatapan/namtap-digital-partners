import { Plus } from "lucide-react";
import type { Faq } from "@/content/types";

/**
 * Questions and answers. Uses native <details>, so every answer is present in the page
 * HTML (readable by search and answer engines) and works with keyboard and screen readers.
 */
export function FAQ({ faqs, title = "Frequently asked questions", id = "faq" }: { faqs: Faq[]; title?: string; id?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="container-x py-16 md:py-20" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="max-w-2xl text-2xl font-bold md:text-4xl">{title}</h2>
      <div className="mt-8 max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card shadow-card">
        {faqs.map((f, i) => (
          <details key={f.q} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 font-semibold transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring md:p-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-sans text-base font-semibold tracking-normal">{f.q}</h3>
              <Plus className="h-5 w-5 flex-shrink-0 text-primary transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground md:px-6 md:pb-6">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

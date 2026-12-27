import { Mail, Phone, MapPin } from "lucide-react";
import { asset, site, socialLinks } from "@/config/site";
import { serviceCategories, services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { showInsightsNav } from "@/content/pages";
import { AppLink } from "./AppLink";
import { track } from "@/lib/analytics";

const socialLabels: Record<string, string> = { linkedin: "LinkedIn", github: "GitHub", clutch: "Clutch", goodfirms: "GoodFirms", googleBusiness: "Google Business Profile" };
const linkClass = "inline-flex min-h-9 items-center text-white/75 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  const a = site.address;
  const location = [a.locality, a.region, a.country].filter(Boolean).join(", ");
  const company = [
    { href: "/about/", label: "About Us" },
    { href: "/industries/", label: "Industries" },
    { href: "/technologies/", label: "Technologies" },
    { href: "/engagement-models/", label: "Engagement Models" },
    { href: "/case-studies/", label: "Case Studies" },
    ...(showInsightsNav ? [{ href: "/insights/", label: "Insights" }] : []),
    { href: "/contact/", label: "Contact" },
  ];
  return (
    <footer className="mt-16 bg-hero text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-2">
          <AppLink href="/" aria-label={`${site.legalName} home`} className="inline-flex max-w-full">
            <img src={asset(site.logoOnDark)} alt={site.legalName} width={684} height={151} loading="lazy" className="h-auto w-56" />
          </AppLink>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">{site.description}</p>
          <ul className="mt-5 space-y-2 text-sm text-white/85">
            {site.email && (
              <li><a href={`mailto:${site.email}`} onClick={() => track("email_click")} className="inline-flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" aria-hidden="true" /><span>{site.email}</span></a></li>
            )}
            {site.phone && (
              <li><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} onClick={() => track("phone_click")} className="inline-flex items-center gap-2 hover:underline"><Phone className="h-4 w-4" aria-hidden="true" /><span>{site.phone}</span></a></li>
            )}
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" /><span>{location}</span></li>
          </ul>
          {socialLinks().length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              {socialLinks().map(([key, href]) => (
                <li key={key}><a href={href} rel="noopener" className={linkClass}>{socialLabels[key] ?? key}</a></li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Services">
          <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
          <ul className="text-sm">
            {serviceCategories.map((c) => {
              const first = services.find((s) => s.category === c.id)!;
              return <li key={c.id}><AppLink href={`/services/${first.slug}/`} className={linkClass}>{c.name}</AppLink></li>;
            })}
            <li><AppLink href="/services/" className={linkClass}>All services</AppLink></li>
          </ul>
        </nav>
        <nav aria-label="Solutions">
          <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wider text-white">Solutions</h2>
          <ul className="text-sm">
            {solutions.map((s) => (
              <li key={s.slug}><AppLink href={`/solutions/${s.slug}/`} className={linkClass}>{s.name}</AppLink></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="text-sm">
            {company.map((l) => (
              <li key={l.href}><AppLink href={l.href} className={linkClass}>{l.label}</AppLink></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-col justify-between gap-2 py-5 text-xs text-white/75 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {site.legalName} All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            <li><button type="button" className={linkClass} onClick={() => window.dispatchEvent(new Event("namtap-preferences"))}>Privacy settings</button></li>
            <li><AppLink href="/privacy-policy/" className={linkClass}>Privacy Policy</AppLink></li>
            <li><AppLink href="/terms-of-use/" className={linkClass}>Terms of Use</AppLink></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

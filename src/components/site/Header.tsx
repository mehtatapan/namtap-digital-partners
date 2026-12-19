import { useEffect, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { asset, site } from "@/config/site";
import { serviceCategories, services } from "@/content/services";
import { showCaseStudiesNav, showInsightsNav } from "@/content/pages";
import { AppLink } from "./AppLink";
import { track } from "@/lib/analytics";

const nav = [
  { href: "/solutions/", label: "Solutions" },
  { href: "/industries/", label: "Industries" },
  { href: "/technologies/", label: "Technologies" },
  ...(showCaseStudiesNav ? [{ href: "/case-studies/", label: "Case Studies" }] : []),
  ...(showInsightsNav ? [{ href: "/insights/", label: "Insights" }] : []),
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact" },
];
const linkClass = "story-link inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

export function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); setMenu(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const onClick = (e: MouseEvent) => !menuRef.current?.contains(e.target as Node) && setMenu(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [menu]);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled || open ? "border-border bg-background/95 backdrop-blur-md" : "border-transparent bg-background"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background">Skip to content</a>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <AppLink href="/" aria-label={`${site.legalName} home`} className="flex shrink-0 items-center">
          <img src={asset(site.logo)} alt={site.legalName} width={684} height={151} className="h-auto w-40 sm:w-44 xl:w-52" />
        </AppLink>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          <div ref={menuRef} className="relative">
            <button type="button" aria-expanded={menu} aria-controls="services-menu" onClick={() => setMenu((v) => !v)} className={linkClass}>
              Services <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${menu ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div id="services-menu" hidden={!menu} className="absolute left-1/2 top-full z-50 mt-2 w-[min(64rem,calc(100vw-2rem))] -translate-x-1/3 rounded-2xl border border-border bg-card p-6 shadow-elegant">
              <div className="grid grid-cols-3 gap-x-8 gap-y-6 xl:grid-cols-4">
                {serviceCategories.map((c) => (
                  <div key={c.id}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.name}</p>
                    <ul className="mt-2 space-y-1">
                      {services.filter((s) => s.category === c.id).map((s) => (
                        <li key={s.slug}>
                          <AppLink href={`/services/${s.slug}/`} className="block rounded-md py-1.5 text-sm font-medium hover:text-primary">{s.name}</AppLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="flex items-end">
                  <AppLink href="/services/" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">View all services</AppLink>
                </div>
              </div>
            </div>
          </div>
          {nav.map((n) => (
            <AppLink key={n.href} href={n.href} className={linkClass}>{n.label}</AppLink>
          ))}
        </nav>

        <AppLink href="/contact/?type=consultation" onClick={() => track("consultation_booking_click", { label: "header" })}
          className="btn-shine hidden min-h-11 items-center justify-center rounded-md bg-foreground px-4 text-sm font-semibold text-background shadow-card transition hover:opacity-90 lg:inline-flex">
          Book a Free Consultation
        </AppLink>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-md hover:bg-muted lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
        <div className="container-x flex flex-col py-3">
          {[{ href: "/services/", label: "Services" }, ...nav].map((n) => (
            <AppLink key={n.href} href={n.href} className="flex min-h-12 items-center border-b border-border px-2 text-base font-medium">{n.label}</AppLink>
          ))}
          <AppLink href="/contact/?type=consultation" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-md bg-foreground px-4 text-sm font-semibold text-background">Book a Free Consultation</AppLink>
          <AppLink href="/contact/?type=proposal" className="mt-2 mb-2 inline-flex min-h-12 items-center justify-center rounded-md border border-border px-4 text-sm font-semibold">Request a Proposal</AppLink>
        </div>
      </nav>
    </header>
  );
}

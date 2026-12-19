import type { Faq, Service, Article, CaseStudy } from "./types";
import { services } from "./services";
import { technologies } from "./technologies";
import { industries } from "./industries";
import { solutions } from "./solutions";
import { publishedArticles } from "./insights";
import { publishedCaseStudies } from "./case-studies";
import { homeFaqs } from "./company";
import { site } from "@/config/site";

export type PageKind =
  | "home" | "hub" | "service" | "technology" | "industry" | "solution"
  | "article" | "case-study" | "about" | "contact" | "page" | "legal" | "private";

export type Page = {
  /** Route path with a trailing slash, e.g. "/services/it-consulting/". */
  path: string;
  /** Short label used in breadcrumbs and navigation. */
  name: string;
  title: string;
  description: string;
  kind: PageKind;
  parent?: string;
  /** ISO date of the last material content change. */
  updated: string;
  /** false = noindex and left out of the sitemap. */
  index: boolean;
  faqs?: Faq[];
  service?: Service;
  article?: Article;
  caseStudy?: CaseStudy;
};

const U = "2026-12-19";
const hasArticles = publishedArticles().length > 0;
const hasCaseStudies = publishedCaseStudies().length > 0;

const staticPages: Page[] = [
  { path: "/", name: "Home", kind: "home", updated: U, index: true, faqs: homeFaqs, title: site.defaultTitle, description: site.defaultDescription },
  { path: "/services/", name: "Services", kind: "hub", parent: "/", updated: U, index: true,
    title: "IT Consulting & Software Development Services | Namtap",
    description: "Explore Namtap's services: IT consulting, custom software development, AI and automation, cloud and DevOps, system integration, websites and ongoing support." },
  { path: "/solutions/", name: "Solutions", kind: "hub", parent: "/", updated: U, index: true,
    title: "Technology Solutions by Business Size: Startup to Enterprise | Namtap",
    description: "Technology solutions matched to your stage: startups, small businesses, mid-market companies and enterprises each get an appropriate approach and engagement." },
  { path: "/industries/", name: "Industries", kind: "hub", parent: "/", updated: U, index: true,
    title: "Industry Technology Solutions: Retail, Fuel, Logistics & More | Namtap",
    description: "Industry-specific software and integration for retail, gas stations and convenience stores, hospitality, logistics, healthcare clinics, real estate and professional services." },
  { path: "/technologies/", name: "Technologies", kind: "hub", parent: "/", updated: U, index: true,
    title: "Technology Expertise: .NET, Angular, React, SQL & APIs | Namtap",
    description: "Namtap's core technology expertise: C# and .NET, ASP.NET Core, Angular, React, TypeScript, SQL databases, REST APIs, Git and CI/CD pipelines." },
  { path: "/engagement-models/", name: "Engagement Models", kind: "page", parent: "/", updated: U, index: true,
    title: "Engagement Models: Fixed Price, Hourly, Retainer & Dedicated Teams | Namtap",
    description: "How to work with Namtap: fixed-price projects, hourly consulting, time and materials, monthly retainers, dedicated developers and long-term partnerships." },
  { path: "/case-studies/", name: "Case Studies", kind: "hub", parent: "/", updated: U, index: hasCaseStudies,
    title: "Case Studies: Software, Integration & Automation Projects | Namtap",
    description: "Case studies of software development, integration and automation projects delivered by Namtap Consultancy Inc., published with client approval." },
  { path: "/insights/", name: "Insights", kind: "hub", parent: "/", updated: U, index: hasArticles,
    title: "Insights on IT Consulting, Software Development & Automation | Namtap",
    description: "Practical articles from Namtap on IT consulting, custom software, .NET and Angular development, AI and automation, integration and technology strategy." },
  { path: "/about/", name: "About Us", kind: "about", parent: "/", updated: U, index: true,
    title: "About Namtap Consultancy Inc. | Canadian IT Consulting Company",
    description: "Namtap Consultancy Inc. is a Canadian IT consulting and software engineering company. Learn about our approach, engineering principles and how we work with clients." },
  { path: "/contact/", name: "Contact", kind: "contact", parent: "/", updated: U, index: true,
    title: "Contact Namtap | Book a Free IT Consultation or Request a Proposal",
    description: "Book a free consultation, request a proposal or ask a question. Tell Namtap about your project and get a clear recommendation on next steps." },
  { path: "/privacy-policy/", name: "Privacy Policy", kind: "legal", parent: "/", updated: U, index: true,
    title: "Privacy Policy | Namtap Consultancy Inc.",
    description: "How Namtap Consultancy Inc. collects, uses, stores and protects personal information submitted through this website." },
  { path: "/terms-of-use/", name: "Terms of Use", kind: "legal", parent: "/", updated: U, index: true,
    title: "Terms of Use | Namtap Consultancy Inc.",
    description: "The terms that apply to the use of the Namtap Consultancy Inc. website and its content." },
  { path: "/admin/", name: "Staff", kind: "private", updated: U, index: false,
    title: "Staff sign-in | Namtap", description: "Staff area." },
];

export const pages: Page[] = [
  ...staticPages,
  ...services.map((s): Page => ({ path: `/services/${s.slug}/`, name: s.name, title: s.seoTitle, description: s.description, kind: "service", parent: "/services/", updated: s.updated, index: true, faqs: s.faqs, service: s })),
  ...solutions.map((s): Page => ({ path: `/solutions/${s.slug}/`, name: s.name, title: s.seoTitle, description: s.description, kind: "solution", parent: "/solutions/", updated: s.updated, index: true, faqs: s.faqs })),
  ...industries.map((s): Page => ({ path: `/industries/${s.slug}/`, name: s.name, title: s.seoTitle, description: s.description, kind: "industry", parent: "/industries/", updated: s.updated, index: true, faqs: s.faqs })),
  ...technologies.map((s): Page => ({ path: `/technologies/${s.slug}/`, name: s.name, title: s.seoTitle, description: s.description, kind: "technology", parent: "/technologies/", updated: s.updated, index: true, faqs: s.faqs })),
  ...publishedCaseStudies().map((c): Page => ({ path: `/case-studies/${c.slug}/`, name: c.title, title: `${c.title} | Namtap Case Study`, description: c.description, kind: "case-study", parent: "/case-studies/", updated: c.updated ?? c.published ?? U, index: true, caseStudy: c })),
  ...publishedArticles().map((a): Page => ({ path: `/insights/${a.slug}/`, name: a.title, title: `${a.title} | Namtap Insights`, description: a.description, kind: "article", parent: "/insights/", updated: a.updated ?? a.published ?? U, index: true, article: a })),
];

/** Old addresses that must keep working. */
export const redirects: { from: string; to: string }[] = [{ from: "/portfolio/", to: "/case-studies/" }];

export const getPage = (path: string) => pages.find((p) => p.path === path);

export const breadcrumbs = (page: Page): Page[] => {
  const trail: Page[] = [page];
  let current = page;
  while (current.parent) {
    const parent = getPage(current.parent);
    if (!parent) break;
    trail.unshift(parent);
    current = parent;
  }
  return trail;
};

export const showCaseStudiesNav = hasCaseStudies;
export const showInsightsNav = hasArticles;

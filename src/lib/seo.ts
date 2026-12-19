import { site, canonical, absoluteAsset, socialLinks } from "@/config/site";
import { breadcrumbs, getPage, type Page } from "@/content/pages";

export type HeadTag =
  | { t: "title"; text: string }
  | { t: "meta"; attrs: Record<string, string> }
  | { t: "link"; attrs: Record<string, string> }
  | { t: "jsonld"; data: Record<string, unknown> };

const orgId = () => `${canonical("/")}#organization`;
const websiteId = () => `${canonical("/")}#website`;

export function organizationSchema(): Record<string, unknown> {
  const a = site.address;
  const hasAddress = Boolean(a.locality);
  const org: Record<string, unknown> = {
    "@type": hasAddress ? ["Organization", "ProfessionalService"] : "Organization",
    "@id": orgId(),
    name: site.legalName,
    legalName: site.legalName,
    alternateName: site.brandName,
    url: canonical("/"),
    description: site.description,
    areaServed: site.serviceAreas.map((name) => ({ "@type": "Country", name })),
    knowsAbout: ["IT consulting", "Custom software development", ".NET", "Angular", "React", "System integration", "Business process automation", "AI integration"],
  };
  const logo = absoluteAsset(site.logo);
  if (logo) { org.logo = logo; org.image = absoluteAsset(site.ogImage); }
  if (site.email) org.email = site.email;
  if (site.phone) org.telephone = site.phone;
  org.address = {
    "@type": "PostalAddress",
    ...(a.street && { streetAddress: a.street }),
    ...(a.locality && { addressLocality: a.locality }),
    ...(a.region && { addressRegion: a.region }),
    ...(a.postalCode && { postalCode: a.postalCode }),
    addressCountry: a.countryCode,
  };
  const same = socialLinks().map(([, href]) => href);
  if (same.length) org.sameAs = same;
  return org;
}

function pageSchemas(page: Page): Record<string, unknown>[] {
  const url = canonical(page.path);
  const out: Record<string, unknown>[] = [organizationSchema()];
  if (page.kind === "home") {
    out.push({ "@type": "WebSite", "@id": websiteId(), url: canonical("/"), name: site.legalName, publisher: { "@id": orgId() }, inLanguage: site.locale });
  }
  const type = page.kind === "about" ? "AboutPage" : page.kind === "contact" ? "ContactPage" : page.kind === "hub" ? "CollectionPage" : "WebPage";
  out.push({
    "@type": type, "@id": `${url}#webpage`, url, name: page.title, description: page.description,
    isPartOf: { "@id": websiteId() }, about: { "@id": orgId() }, inLanguage: site.locale, dateModified: page.updated,
  });
  const trail = breadcrumbs(page);
  if (trail.length > 1) {
    out.push({
      "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, item: canonical(p.path) })),
    });
  }
  if (page.service) {
    out.push({
      "@type": "Service", "@id": `${url}#service`, name: page.service.name, serviceType: page.service.name,
      description: page.service.description, url, provider: { "@id": orgId() },
      areaServed: site.serviceAreas.map((name) => ({ "@type": "Country", name })),
    });
  }
  if (page.article) {
    out.push({
      "@type": "BlogPosting", "@id": `${url}#article`, headline: page.article.title, description: page.article.description,
      datePublished: page.article.published, dateModified: page.article.updated ?? page.article.published,
      author: { "@type": "Person", name: page.article.author }, publisher: { "@id": orgId() }, mainEntityOfPage: { "@id": `${url}#webpage` },
      ...(absoluteAsset(site.ogImage) && { image: absoluteAsset(site.ogImage) }),
    });
  }
  if (page.faqs?.length) {
    out.push({
      "@type": "FAQPage", "@id": `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return out;
}

/** All head tags for a registered page; a noindex set for unknown paths. */
export function buildHeadTags(path: string): HeadTag[] {
  const page = getPage(path);
  if (!page) {
    return [
      { t: "title", text: `Page not found | ${site.brandName}` },
      { t: "meta", attrs: { name: "robots", content: "noindex, follow" } },
    ];
  }
  const url = canonical(page.path);
  const indexable = page.index && site.allowIndexing;
  const image = absoluteAsset(site.ogImage);
  const tags: HeadTag[] = [
    { t: "title", text: page.title },
    { t: "meta", attrs: { name: "description", content: page.description } },
    { t: "meta", attrs: { name: "robots", content: indexable ? "index, follow, max-image-preview:large" : "noindex, follow" } },
    { t: "link", attrs: { rel: "canonical", href: url } },
    { t: "meta", attrs: { property: "og:site_name", content: site.legalName } },
    { t: "meta", attrs: { property: "og:locale", content: site.locale.replace("-", "_") } },
    { t: "meta", attrs: { property: "og:type", content: page.kind === "article" ? "article" : "website" } },
    { t: "meta", attrs: { property: "og:title", content: page.title } },
    { t: "meta", attrs: { property: "og:description", content: page.description } },
    { t: "meta", attrs: { property: "og:url", content: url } },
    { t: "meta", attrs: { name: "twitter:card", content: image ? "summary_large_image" : "summary" } },
    { t: "meta", attrs: { name: "twitter:title", content: page.title } },
    { t: "meta", attrs: { name: "twitter:description", content: page.description } },
  ];
  if (image) {
    tags.push({ t: "meta", attrs: { property: "og:image", content: image } });
    tags.push({ t: "meta", attrs: { property: "og:image:width", content: "1200" } });
    tags.push({ t: "meta", attrs: { property: "og:image:height", content: "630" } });
    tags.push({ t: "meta", attrs: { name: "twitter:image", content: image } });
  }
  if (page.kind === "home") {
    if (site.verification.google) tags.push({ t: "meta", attrs: { name: "google-site-verification", content: site.verification.google } });
    if (site.verification.bing) tags.push({ t: "meta", attrs: { name: "msvalidate.01", content: site.verification.bing } });
  }
  if (page.kind !== "private") tags.push({ t: "jsonld", data: { "@context": "https://schema.org", "@graph": pageSchemas(page) } });
  return tags;
}

/** Head in the shape TanStack Router's `head` option expects. */
export function headFor(path: string) {
  const tags = buildHeadTags(path);
  const meta: Record<string, unknown>[] = [];
  const links: Record<string, string>[] = [];
  for (const tag of tags) {
    if (tag.t === "title") meta.push({ title: tag.text });
    else if (tag.t === "meta") meta.push(tag.attrs);
    else if (tag.t === "link") links.push(tag.attrs);
    else meta.push({ "script:ld+json": tag.data });
  }
  return { meta, links } as { meta: never[]; links: never[] };
}

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Static HTML for the pre-rendered <head>. Tags carry data-pr so the app can replace them on load. */
export function headHtml(path: string): string {
  return buildHeadTags(path)
    .map((tag) => {
      if (tag.t === "title") return `<title data-pr>${esc(tag.text)}</title>`;
      if (tag.t === "jsonld") return `<script data-pr type="application/ld+json">${JSON.stringify(tag.data).replace(/</g, "\\u003c")}</script>`;
      const attrs = Object.entries(tag.attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(" ");
      return `<${tag.t} data-pr ${attrs} />`;
    })
    .join("\n    ");
}

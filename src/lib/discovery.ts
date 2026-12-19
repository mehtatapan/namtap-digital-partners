import { site, canonical } from "@/config/site";
import { pages } from "@/content/pages";
import { serviceCategories, services } from "@/content/services";
import { industries } from "@/content/industries";
import { technologies } from "@/content/technologies";
import { solutions } from "@/content/solutions";

/** Search and user-requested retrieval crawlers that should reach public pages. */
const searchCrawlers = ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User"];
/** Crawlers that collect content for AI model training. Blocked until the owner decides otherwise. */
const trainingCrawlers = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bytespider", "meta-externalagent"];
export const ALLOW_AI_TRAINING = false;

export function robotsTxt(): string {
  if (!site.allowIndexing) return "# Non-production build: keep out of search results.\nUser-agent: *\nDisallow: /\n";
  const lines = ["# Search engines and AI search assistants may read all public pages.", "User-agent: *", "Allow: /", ""];
  for (const bot of searchCrawlers) lines.push(`User-agent: ${bot}`, "Allow: /", "");
  if (!ALLOW_AI_TRAINING) {
    lines.push("# AI model-training crawlers are not permitted. This does not affect AI search visibility.");
    for (const bot of trainingCrawlers) lines.push(`User-agent: ${bot}`, "Disallow: /", "");
  }
  lines.push(`Sitemap: ${canonical("/sitemap.xml")}`, "");
  return lines.join("\n");
}

export function sitemapXml(): string {
  const urls = pages
    .filter((p) => p.index)
    .map((p) => `  <url>\n    <loc>${canonical(p.path)}</loc>\n    <lastmod>${p.updated}</lastmod>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export function llmsTxt(): string {
  const link = (name: string, path: string, note: string) => `- [${name}](${canonical(path)}): ${note}`;
  const out = [
    `# ${site.legalName}`, "",
    `> ${site.description}`, "",
    `Website: ${canonical("/")}`,
    `Service areas: ${site.serviceAreas.join(", ")}`, "",
    "## Company",
    link("About", "/about/", "Who Namtap is, its approach and engineering principles"),
    link("Engagement models", "/engagement-models/", "Fixed price, hourly, retainer and dedicated-team options"),
    link("Contact", "/contact/", "Book a consultation or request a proposal"), "",
    "## Services",
    ...serviceCategories.flatMap((c) => services.filter((s) => s.category === c.id).map((s) => link(s.name, `/services/${s.slug}/`, s.summary))), "",
    "## Solutions by business size",
    ...solutions.map((s) => link(s.name, `/solutions/${s.slug}/`, s.summary)), "",
    "## Industries",
    ...industries.map((s) => link(s.name, `/industries/${s.slug}/`, s.summary)), "",
    "## Technologies",
    ...technologies.map((s) => link(s.name, `/technologies/${s.slug}/`, s.summary)), "",
  ];
  const extra = pages.filter((p) => p.index && (p.kind === "article" || p.kind === "case-study"));
  if (extra.length) out.push("## Articles and case studies", ...extra.map((p) => link(p.name, p.path, p.description)), "");
  return out.join("\n");
}

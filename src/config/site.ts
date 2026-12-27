/**
 * Single source of truth for company identity, contact details and SEO defaults.
 * Leave a value empty until the owner has verified it: empty values are hidden
 * everywhere (pages, footer, structured data) instead of showing placeholders.
 */
import { emailIdentities } from "../../supabase/functions/_shared/email-identities";

const env = import.meta.env;

/** The production address. A host that serves the site elsewhere (e.g. a GitHub Pages preview) sets VITE_SITE_URL. */
export const PRODUCTION_URL = "https://www.namtap.com";
const url = ((env.VITE_SITE_URL as string | undefined) || PRODUCTION_URL).replace(/\/+$/, "");

export const site = {
  legalName: "Namtap Consultancy Inc.",
  brandName: "Namtap",
  url,
  locale: "en-CA",
  language: "en",
  defaultTitle: "IT Consulting & Software Development | Namtap Consultancy Inc.",
  defaultDescription:
    "Namtap Consultancy Inc. is a Canadian IT consulting and software development company helping startups, small businesses and enterprises design, build, integrate and modernize their technology.",
  description:
    "Namtap Consultancy Inc. is a Canadian technology consulting and software engineering company. It helps organizations of every size design, build, modernize and scale their technology through custom software development, IT consulting, AI and automation, cloud solutions, system integration and digital transformation.",
  logo: "brand/namtap-logo-light.webp",
  logoOnDark: "brand/namtap-logo-dark.webp",
  ogImage: "og-image.jpg",
  /** Verified contact details. Empty = not shown. The public contact address is the sales inbox. */
  email: emailIdentities.sales.address as string,
  /** Official company email identities (addresses only, no credentials). */
  emails: emailIdentities,
  phone: "+1 (905) 325-6696",
  address: { street: "", locality: "", region: "", postalCode: "", country: "Canada", countryCode: "CA" },
  /** Regions the company has confirmed it serves. */
  serviceAreas: ["Canada"],
  /** Official profiles only. Empty = no link is rendered. */
  social: { linkedin: "", github: "", clutch: "", goodfirms: "", googleBusiness: "" } as Record<string, string>,
  verification: {
    google: (env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined) ?? "",
    bing: (env.VITE_BING_SITE_VERIFICATION as string | undefined) ?? "",
  },
  analytics: { ga4MeasurementId: (env.VITE_GA_MEASUREMENT_ID as string | undefined) ?? "" },
  /** Non-production builds set VITE_ALLOW_INDEXING=false so they stay out of search results. */
  allowIndexing: env.VITE_ALLOW_INDEXING !== "false",
  /** Enquiry endpoint: the submit-lead function of the connected Supabase project. */
  leadEndpoint: `${env.VITE_SUPABASE_URL}/functions/v1/submit-lead`,
  publishableKey: env.VITE_SUPABASE_PUBLISHABLE_KEY as string,
};

const base = (env.BASE_URL as string).replace(/\/+$/, "");

/** URL of a file in /public, respecting the deployment base path. */
export const asset = (file: string) => `${base}/${file.replace(/^\/+/, "")}`;

/** Canonical URL of a route path such as "/services/". Absolute when the production address is known. */
export const canonical = (path: string) => (site.url ? `${site.url}${path}` : `${base}${path}`);

/** Absolute URL of a public file, or "" when the production address is not known yet. */
export const absoluteAsset = (file: string) => (site.url ? `${site.url}/${file}` : "");

export const socialLinks = () =>
  Object.entries(site.social).filter(([, href]) => href) as [string, string][];

import type { CaseStudy } from "./types";

/**
 * Case studies are published only after the owner (and the client, when identifiable)
 * has approved them. Add entries with status "draft" and switch to "published" on approval.
 * Published entries appear on /case-studies/, in the navigation and in the sitemap automatically.
 */
export const caseStudies: CaseStudy[] = [];

export const publishedCaseStudies = () => caseStudies.filter((c) => c.status === "published");
export const getCaseStudy = (slug: string) => publishedCaseStudies().find((c) => c.slug === slug);

export type Faq = { q: string; a: string };

export type ServiceCategoryId = "consulting" | "software" | "ai" | "cloud" | "integration" | "web" | "support";

export type Service = {
  slug: string;
  category: ServiceCategoryId;
  name: string;
  seoTitle: string;
  description: string;
  h1: string;
  summary: string;
  definition: string;
  value: string;
  covers: string[];
  problems: string[];
  audience: string[];
  deliverables: string[];
  technologies: string[];
  considerations: string[];
  security: string;
  pricing: string;
  faqs: Faq[];
  relatedServices: string[];
  relatedIndustries: string[];
  relatedTech: string[];
  updated: string;
};

export type Technology = {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  h1: string;
  summary: string;
  what: string;
  useCases: string[];
  architecture: string[];
  integration: string;
  scalability: string;
  security: string;
  maintenance: string;
  faqs: Faq[];
  relatedServices: string[];
  updated: string;
};

export type Industry = {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  h1: string;
  summary: string;
  intro: string;
  challenges: string[];
  solutions: { title: string; text: string }[];
  integrations: string[];
  reporting: string;
  privacy: string;
  faqs: Faq[];
  relatedServices: string[];
  updated: string;
};

export type Solution = {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  h1: string;
  summary: string;
  intro: string;
  priorities: { title: string; text: string }[];
  gettingStarted: string[];
  engagement: string;
  faqs: Faq[];
  relatedServices: string[];
  updated: string;
};

export type ContentStatus = "draft" | "published" | "archived";

export type Article = {
  slug: string;
  status: ContentStatus;
  title: string;
  description: string;
  category: string;
  author: string;
  published?: string;
  updated?: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedServices: string[];
};

export type CaseStudy = {
  slug: string;
  status: ContentStatus;
  kind: "client" | "internal" | "demonstration" | "prototype";
  title: string;
  description: string;
  client: string;
  industry: string;
  problem: string;
  objective: string;
  approach: string[];
  stack: string[];
  outcome: string[];
  relatedServices: string[];
  published?: string;
  updated?: string;
};

import type { Article } from "./types";

/**
 * Knowledge-centre articles. Only status "published" articles are routed, linked,
 * indexable and listed in the sitemap. Drafts stay here for editorial review.
 * The editorial backlog is in docs/CONTENT_BACKLOG.md.
 */
export const articles: Article[] = [];

export const publishedArticles = () =>
  articles.filter((a) => a.status === "published").sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));
export const getArticle = (slug: string) => publishedArticles().find((a) => a.slug === slug);

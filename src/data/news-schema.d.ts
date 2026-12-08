import type { z } from "zod";

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  link: string;
  source: string;
}

export const NewsItemSchema: z.ZodType<NewsItem>;

export interface PublishedNewsItem extends NewsItem {
  reviewedAt: string;
  status: "anuncio" | "orientacion" | "norma-con-transicion" | "norma";
}
export const PublishedNewsItemSchema: z.ZodType<PublishedNewsItem>;

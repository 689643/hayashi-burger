import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { menu } from "@/data/menu";
import { news } from "@/data/news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();
  const pages = ["", "/about", "/menu", "/quality", "/gallery", "/news", "/shop", "/contact", "/privacy"].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const items = menu.map((m) => ({ url: `${base}/menu/${m.slug}`, lastModified: now, priority: 0.6 }));
  const posts = news.map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: new Date(n.date), priority: 0.5 }));
  return [...pages, ...items, ...posts];
}

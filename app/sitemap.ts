import type { MetadataRoute } from "next";

const BASE = "https://myenum.in";

/* lastModified is the date the page's content last changed. Update it by hand when you edit
   a page; a timestamp that changes on every request tells crawlers nothing. */
const ROUTES: { path: string; lastModified: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", lastModified: "2026-12-05", priority: 1.0, changeFrequency: "weekly" },
  { path: "/product", lastModified: "2026-12-05", priority: 0.9, changeFrequency: "weekly" },
  { path: "/services", lastModified: "2026-12-05", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact", lastModified: "2026-12-05", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", lastModified: "2026-12-05", priority: 0.8, changeFrequency: "monthly" },
  { path: "/partnership", lastModified: "2026-12-05", priority: 0.8, changeFrequency: "monthly" },
  { path: "/uk", lastModified: "2026-12-05", priority: 0.7, changeFrequency: "monthly" },
  { path: "/germany", lastModified: "2026-12-05", priority: 0.7, changeFrequency: "monthly" },
  { path: "/careers", lastModified: "2026-12-05", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy", lastModified: "2026-12-05", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", lastModified: "2026-12-05", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}

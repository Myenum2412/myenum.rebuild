import type { MetadataRoute } from "next";

const BASE = "https://myenum.in";

/* lastModified is the date the page's content last changed. Update it by hand when you edit
   a page; a timestamp that changes on every request tells crawlers nothing. */
const ROUTES: { path: string; lastModified: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", lastModified: "2026-12-06", priority: 1.0, changeFrequency: "weekly" },
  { path: "/services", lastModified: "2026-12-06", priority: 0.9, changeFrequency: "weekly" },
  { path: "/product", lastModified: "2026-12-06", priority: 0.9, changeFrequency: "weekly" },
  { path: "/partnership", lastModified: "2026-12-06", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", lastModified: "2026-12-06", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", lastModified: "2026-12-06", priority: 0.8, changeFrequency: "monthly" },
  { path: "/careers", lastModified: "2026-12-06", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", lastModified: "2026-12-06", priority: 0.8, changeFrequency: "weekly" },
  { path: "/privacy", lastModified: "2026-12-06", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", lastModified: "2026-12-06", priority: 0.3, changeFrequency: "yearly" },
];

/* Blog routes are populated by the staticParams of each blog page section.
   We list the highest-value blog posts here with explicit priorities. */
const BLOG_ROUTES: { path: string; lastModified: string; priority: number; changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"] }[] = [
  { path: "/blog/custom-software-development-india", lastModified: "2026-12-06", priority: 0.85, changeFrequency: "monthly" },
  { path: "/blog/clinic-management-software-india", lastModified: "2026-12-06", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog/best-clinic-management-software-india", lastModified: "2026-12-06", priority: 0.75, changeFrequency: "monthly" },
  { path: "/blog/dental-clinic-management-software", lastModified: "2026-12-06", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/best-dental-software-india", lastModified: "2026-12-06", priority: 0.65, changeFrequency: "monthly" },
  { path: "/blog/digital-transformation-consulting-india", lastModified: "2026-12-06", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/erp-software-growing-companies", lastModified: "2026-12-06", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/crm-software-small-business", lastModified: "2026-12-06", priority: 0.65, changeFrequency: "monthly" },
  { path: "/blog/website-development-company-india", lastModified: "2026-12-06", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/mobile-app-development-guide", lastModified: "2026-12-06", priority: 0.65, changeFrequency: "monthly" },
  { path: "/blog/ai-software-development-business", lastModified: "2026-12-06", priority: 0.65, changeFrequency: "monthly" },
  { path: "/blog/saas-development-company-india", lastModified: "2026-12-06", priority: 0.65, changeFrequency: "monthly" },
  { path: "/blog/ecommerce-software-small-business", lastModified: "2026-12-06", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/business-automation-software-india", lastModified: "2026-12-06", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog/hr-management-software-india", lastModified: "2026-12-06", priority: 0.55, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ROUTES.map((r) => ({
    url: `${BASE}${r.path === "" ? "" : r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const blogRoutes = BLOG_ROUTES.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  return [...staticRoutes, ...blogRoutes];
}

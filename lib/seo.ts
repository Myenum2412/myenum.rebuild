import type { Metadata } from "next";

const SITE = "https://myenum.in";

/* absolute canonical URLs */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = `${SITE}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "MyEnum",
      url,
      title,
      description,
      images: [{ url: "/iconc.webp", width: 500, height: 500, alt: "MyEnum" }],
    },
    twitter: { card: "summary", title, description },
  };
}

export function breadcrumbJsonLd(items: { name: string; href?: string }[]): string {
  const listItems = items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    ...(item.href ? { item: item.href } : {}),
  }));
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: listItems,
  });
}

export function faqJsonLd(items: [string, string][]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  });
}

export function blogJsonLd(post: {
  slug: string;
  title: string;
  description: string;
  published: string;
  modified?: string;
  imageSlug?: string;
  imageAlt?: string;
  authorName?: string;
  category?: string;
}): string {
  const url = `${SITE}/blog/${post.slug}`;
  const image = post.imageSlug
    ? [
        {
          "@type": "ImageObject",
          url: `${SITE}/images/${post.imageSlug}.webp`,
          caption: post.imageAlt || post.title,
        },
      ]
    : undefined;

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    datePublished: post.published,
    dateModified: post.modified || post.published,
    image,
    author: {
      "@type": "Organization",
      name: post.authorName || "MyEnum",
      url: SITE,
    },
    publisher: {
      "@id": `${SITE}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(post.category ? { articleSection: post.category } : {}),
  });
}

export function ga4Config(): string {
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX');
`.trim();
}

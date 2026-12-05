import type { Metadata } from "next";

/* Page-level metadata. Next replaces the layout's openGraph object instead of merging it,
   so each page sets its own title, description, URL and image here; without this every
   page shared on social apps (and read by some AI crawlers) shows the home page's text. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "MyEnum",
      url: path,
      title,
      description,
      images: [{ url: "/iconc.webp", width: 500, height: 500, alt: "MyEnum" }],
    },
    twitter: { card: "summary", title, description },
  };
}

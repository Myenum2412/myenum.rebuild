import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS, type BlogPost } from "@/lib/blogs";
import { pageMeta, breadcrumbJsonLd, faqJsonLd, blogJsonLd } from "@/lib/seo";
import { Arrow, MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    ...pageMeta(`/blog/${post.slug}`, post.title, post.description),
    keywords: [post.focusKeyword, ...post.secondaryKeywords, ...post.longTailKeywords],
  };
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ]);
  const faqLd = faqJsonLd(post.faqs);
  const articleLd = blogJsonLd(post);

  const related = post.relatedSlugs
    ?.map((s) => BLOG_POSTS.find((p) => p.slug === s))
    .filter(Boolean) as BlogPost[] | undefined;

  const toc = post.h2s.map((h) => ({ id: slugify(h), label: h }));

  // inject ids into h2s in the HTML body for TOC links
  let body = post.body;
  for (const h of post.h2s) {
    const id = slugify(h);
    const re = new RegExp(`<h2([^>]*)>${h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</h2>`);
    body = body.replace(re, `<h2$1 id="${id}">${h}</h2>`);
  }

  return (
    <main id="top" className="bn-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleLd }} />

      <section className="bn-card is-dark bn-blog-hero" aria-labelledby="post-h">
        <div className="bn-blog-hero__copy">
          <Link className="bn-blog-back" href="/blog">
            <span aria-hidden="true">←</span> All articles
          </Link>
          <div className="bn-blog-meta">
            <span className="bn-blog-pill bn-blog-pill--acc">{post.category}</span>
            <span className="bn-blog-meta__txt">{post.readingTime}</span>
            <span className="bn-blog-meta__txt">
              {new Date(post.published).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
            </span>
          </div>
          <h1 id="post-h">{post.h1}</h1>
          <p className="bn-muted bn-blog-hero__lead">{post.description}</p>
          <div className="bn-btns">
            <a className="bn-btn bn-btn--acc bn-btn--lg" href={post.cta.href}>{post.cta.label}<Arrow /></a>
            <a className="bn-btn bn-btn--line bn-btn--lg" href="/contact">Talk to our team</a>
          </div>
        </div>
      </section>

      <div className="bn-blog-layout">
        <article className="bn-card bn-blog-article">
          <div className="bn-blog-rich" dangerouslySetInnerHTML={{ __html: body }} />
        </article>

        <aside className="bn-blog-side">
          {toc.length > 0 && (
            <div className="bn-card bn-blog-toc">
              <p className="bn-blog-side__label">On this page</p>
              <ol className="bn-blog-toc__list">
                {toc.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>
                      <span className="bn-blog-toc__n">{String(i + 1).padStart(2, "0")}</span>
                      {t.label}
                    </a>
                  </li>
                ))}
                {post.faqs.length > 0 && (
                  <li>
                    <a href="#faq">
                      <span className="bn-blog-toc__n">{String(toc.length + 1).padStart(2, "0")}</span>
                      Frequently asked questions
                    </a>
                  </li>
                )}
              </ol>
            </div>
          )}

          <div className="bn-card is-dark bn-blog-cta">
            <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />MyEnum</span>
            <h3 className="bn-blog-cta__title">Ready to move forward?</h3>
            <p className="bn-muted">If this guide helped, let us walk you through options tailored to your business.</p>
            <a className="bn-btn bn-btn--acc" href={MAIN_HREF}>
              {MAIN_ACTION} <Arrow />
            </a>
            <a className="bn-blog-cta__link" href="/services">Explore services</a>
          </div>
        </aside>
      </div>

      {post.faqs.length > 0 && (
        <section className="bn-card is-dark" id="faq" aria-labelledby="faq-h">
          <div className="bn-head">
            <div className="bn-head__t">
              <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />FAQ</span>
              <h2 id="faq-h">Frequently asked questions</h2>
            </div>
          </div>
          <div className="bn-faq">
            {post.faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {related && related.length > 0 && (
        <section className="bn-card" aria-labelledby="related-h">
          <div className="bn-head">
            <div className="bn-head__t">
              <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />More guides</span>
              <h2 id="related-h">Keep reading</h2>
            </div>
            <Link className="bn-btn bn-btn--line" href="/blog">All articles</Link>
          </div>
          <ul className="bn-blog-grid bn-blog-grid--3">
            {related.map((r, i) => (
              <li key={r.slug}>
                <Link className="bn-blog-card" href={`/blog/${r.slug}`}>
                  <div className="bn-blog-card__top">
                    <span className="bn-blog-card__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="bn-blog-pill">{r.category}</span>
                  </div>
                  <h3 className="bn-blog-card__title">{r.title}</h3>
                  <p className="bn-blog-card__desc">{r.description}</p>
                  <div className="bn-blog-card__foot">
                    <span className="bn-blog-meta__txt">{r.readingTime}</span>
                    <span className="bn-blog-card__go">Read the guide</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

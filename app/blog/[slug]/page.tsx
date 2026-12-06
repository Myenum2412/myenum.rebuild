import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS, type BlogPost } from "@/lib/blogs";
import { pageMeta, breadcrumbJsonLd, faqJsonLd, blogJsonLd } from "@/lib/seo";
import { Block, Faq } from "@/components/site/Pair";
import { Arrow } from "@/components/site/Arrow";
import { MAIN_ACTION, MAIN_HREF } from "@/components/site/Arrow";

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

  return (
    <main id="top" className="bn-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleLd }} />

      <section className="hero bn-hero bn-hero--blog" aria-labelledby={`${post.slug}-h`}>
        <div className="bn-hero__copy">
          <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />{post.category}</span>
          <h1 id={`${post.slug}-h`}>{post.h1}</h1>
          <p className="bn-hero__lead">{post.description}</p>
          <div className="bn-btns">
            <a className="bn-btn bn-btn--acc bn-btn--lg" href={post.cta.href}>{post.cta.label}<Arrow /></a>
            <a className="bn-btn bn-btn--line bn-btn--lg" href="/contact">Talk to our team</a>
          </div>
          <p className="bn-meta">
            <span>{post.readingTime}</span>
            <span>{new Date(post.published).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</span>
          </p>
        </div>
      </section>

      <article className="bn-article">
        <div className="bn-article__body" dangerouslySetInnerHTML={{ __html: post.body }} />

        <aside className="bn-cta">
          <h2>Ready to move forward?</h2>
          <p>If this guide helped you think about your next software project, let us walk you through options tailored to your business.</p>
          <div className="bn-btns">
            <a className="bn-btn bn-btn--acc" href={MAIN_HREF}>{MAIN_ACTION}<Arrow /></a>
            <a className="bn-btn bn-btn--line" href={`/services`}>Explore services</a>
          </div>
        </aside>

        {post.faqs.length > 0 && (
          <Block id="faq" title="Frequently asked questions">
            <Faq items={post.faqs} />
          </Block>
        )}

        {related && related.length > 0 && (
          <Block id="related" title="Related articles">
            <ul className="bn-list bn-list--blog">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>
                    <span className="bn-list__name">{p.title}<small>{p.category} · {p.readingTime}</small></span>
                    <span className="bn-list__end">Read &rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </article>
    </main>
  );
}

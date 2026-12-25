import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blogs";
import { Arrow } from "@/components/site/Arrow";

export const metadata: Metadata = {
  ...pageMeta("/blog", "Blog | MyEnum Software Insights and Technology Guides",
    "Insights on custom software development, clinic management software, digital transformation, SaaS, mobile apps and enterprise technology from MyEnum."),
};

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <main id="top" className="bn-main">
      <section className="bn-card is-dark bn-blog-hero" aria-labelledby="blog-h">
        <div className="bn-blog-hero__copy">
          <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />MyEnum blog</span>
          <h1 id="blog-h">Insights on software, products and digital growth</h1>
          <p className="bn-muted bn-blog-hero__lead">
            Guides, buying advice and engineering notes for business leaders, clinic owners and
            teams building digital products.
          </p>
          <div className="bn-btns">
            <a className="bn-btn bn-btn--acc bn-btn--lg" href="/services">Explore our services <Arrow /></a>
            <a className="bn-btn bn-btn--line bn-btn--lg" href="/contact">Talk to our team</a>
          </div>
        </div>
        <div className="bn-blog-hero__aside">
          <div className="bn-blog-stat">
            <b>{BLOG_POSTS.length}</b>
            <span>articles</span>
          </div>
          <p className="bn-muted">Practical guides on software, clinics and growth.</p>
        </div>
      </section>

      {featured && (
        <section className="bn-card is-acc bn-blog-feature" aria-labelledby="feat-h">
          <div className="bn-blog-feature__copy">
            <div className="bn-blog-meta">
              <span className="bn-blog-pill bn-blog-pill--ink">{featured.category}</span>
              <span className="bn-blog-meta__txt">{featured.readingTime}</span>
            </div>
            <p className="bn-blog-kicker">Featured guide</p>
            <h2 id="feat-h" className="bn-blog-feature__title">{featured.title}</h2>
            <p className="bn-blog-feature__lead">{featured.description}</p>
            <Link className="bn-btn bn-btn--ink" href={`/blog/${featured.slug}`}>
              Read the guide <Arrow />
            </Link>
          </div>
          <div className="bn-blog-feature__art" aria-hidden="true">
            <span className="bn-blog-feature__num">01</span>
          </div>
        </section>
      )}

      <section className="bn-card" aria-labelledby="all-guides-h">
        <div className="bn-head">
          <div className="bn-head__t">
            <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />All articles</span>
            <h2 id="all-guides-h">Everything we&apos;ve written</h2>
            <p className="bn-muted">Clear, practical guides for business and clinic software decisions.</p>
          </div>
        </div>

        <ul className="bn-blog-grid">
          {BLOG_POSTS.map((post, i) => (
            <li key={post.slug}>
              <Link className="bn-blog-card" href={`/blog/${post.slug}`}>
                <div className="bn-blog-card__top">
                  <span className="bn-blog-card__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="bn-blog-pill">{post.category}</span>
                </div>
                <h3 className="bn-blog-card__title">{post.title}</h3>
                <p className="bn-blog-card__desc">{post.description}</p>
                <div className="bn-blog-card__foot">
                  <span className="bn-blog-meta__txt">{post.readingTime}</span>
                  <span className="bn-blog-card__go">Read the guide</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BLOG_POSTS } from "@/lib/blogs";

export const metadata: Metadata = {
  ...pageMeta("/blog", "Blog | MyEnum Software Insights and Technology Guides",
    "Insights on custom software development, clinic management software, digital transformation, SaaS, mobile apps and enterprise technology from MyEnum."),
};

export default function BlogIndexPage() {
  const featured = BLOG_POSTS.slice(0, 3);
  const rest = BLOG_POSTS.slice(3);

  return (
    <main id="top" className="bn-main">
      <section className="hero bn-hero" aria-labelledby="blog-hero-h">
        <div className="bn-hero__copy">
          <span className="bn-badge"><span className="bn-dot" aria-hidden="true" />Blog</span>
          <h1 id="blog-hero-h">Insights on software, products and digital growth</h1>
          <p className="bn-hero__lead">Guides, buying advice and engineering notes for business leaders evaluating software, clinic owners modernising their practice, and teams building digital products.</p>
          <div className="bn-btns">
            <a className="bn-btn bn-btn--acc bn-btn--lg" href="/services">Explore our services</a>
            <a className="bn-btn bn-btn--line bn-btn--lg" href="/contact">Talk to our team</a>
          </div>
        </div>
        <div className="bn-visual" role="group" aria-label="Blog articles">
          <div className="bn-grid">
            {featured.map((post) => (
              <a key={post.slug} className="bn-cardx bn-cardx--blog" href={`/blog/${post.slug}`}>
                <span className="bn-cardx__chip">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
                <span className="bn-cardx__go">{post.readingTime} &rarr;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bn-card" id="all-posts" aria-label="All blog posts">
        <div className="bn-head">
          <h2>All articles</h2>
        </div>
        <ul className="bn-list bn-list--blog">
          {rest.map((post) => (
            <li key={post.slug}>
              <a href={`/blog/${post.slug}`}>
                <span className="bn-list__name">{post.title}<small>{post.category} · {post.readingTime}</small></span>
                <span className="bn-list__end">{post.intent === "commercial" || post.intent === "transactional" ? "Commercial" : "Guide"} &rarr;</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

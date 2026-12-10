import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PageShell from "@/components/PageShell";
import Ticker from "@/components/Ticker";
import { PageCTA, PageHero } from "@/components/PageKit";
import { POSTS, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — Techiedoods",
  description:
    "Field notes on shipping software, designing handoffs, evaluating AI features, and keeping infrastructure boring.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const featured = POSTS.find((post) => post.featured) ?? POSTS[0];
  const rest = POSTS.filter((post) => post.slug !== featured.slug);

  return (
    <PageShell>
      <PageHero
        eyebrow="Blog / Field notes"
        title={
          <>
            Notes from
            <br />{" "}
            <em>the build.</em>
          </>
        }
        lede="Practical writing about shipping software, designing handoffs, and keeping AI features honest. No growth hacks; just what we learned after the demo."
      />

      <Ticker
        label="Topics"
        items={["Delivery", "AI", "Cloud", "Automation", "Web", "Careers"]}
      />

      <section className="p-section">
        <div className="p-section-inner">
          <p className="p-kicker">Featured</p>
          <Link className="featured" href={`/blog/${featured.slug}`}>
            <div className="featured-copy">
              <div className="post-meta">
                <span>{featured.category}</span>
                <span>{formatDate(featured.date)}</span>
                <span>{featured.read}</span>
              </div>
              <h2>{featured.title}</h2>
              <p className="p-body">{featured.excerpt}</p>
              <span className="p-textlink">
                Read the note
                <Arrow />
              </span>
            </div>
            <div className="featured-art" aria-hidden="true" data-reveal-art>
              <span className="featured-art-label">01 / Delivery</span>
              <span className="featured-art-mark">→</span>
              <span className="featured-art-line" />
            </div>
          </Link>
        </div>
      </section>

      <section className="p-section">
        <div className="p-section-inner">
          <div className="p-section-head p-section-head--compact">
            <div>
              <p className="p-kicker">All notes</p>
              <h2 className="p-h2">Read by problem.</h2>
            </div>
            <p className="p-body">
              Every note comes from a real engagement pattern: a decision that was hard, a
              failure that was useful, or a shortcut that turned out to be expensive.
            </p>
          </div>

          <div className="post-grid">
            {rest.map((post) => (
              <Link className="post-card" href={`/blog/${post.slug}`} key={post.slug}>
                <div className="post-meta">
                  <span>{post.category}</span>
                  <span>{formatDate(post.date)}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="post-read">
                  {post.read} read
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        kicker="Have a harder question?"
        title={
          <>
            Bring it to
            <br />{" "}
            the work.
          </>
        }
        body="We like problems that do not fit a template. Send the brief, the constraint, or the thing your last team could not untangle."
      />
    </PageShell>
  );
}

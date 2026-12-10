import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import PageShell from "@/components/PageShell";
import { PageCTA } from "@/components/PageKit";
import { POSTS, formatDate, getPost } from "@/lib/posts";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return { title: "Note not found — Techiedoods" };

  return {
    title: `${post.title} — Techiedoods`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const more = POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <PageShell>
      <article className="post">
        <header className="post-header">
          <div className="post-header-inner">
            <Link className="post-back" href="/blog">
              ← All notes
            </Link>
            <div className="post-meta">
              <span>{post.category}</span>
              <span>{formatDate(post.date)}</span>
              <span>{post.read} read</span>
            </div>
            <h1>{post.title}</h1>
            <p className="post-excerpt">{post.excerpt}</p>
          </div>
        </header>

        <div className="post-body">
          {post.blocks.map((block, index) => {
            if (block.type === "h2") {
              return <h2 key={index}>{block.text}</h2>;
            }
            if (block.type === "quote") {
              return <blockquote key={index}>{block.text}</blockquote>;
            }
            if (block.type === "list") {
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={index}>{block.text}</p>;
          })}
        </div>

        <footer className="post-foot">
          <div className="post-foot-inner">
            <p className="p-kicker">More notes</p>
            <div className="post-more">
              {more.map((item) => (
                <Link href={`/blog/${item.slug}`} key={item.slug}>
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                  <Arrow />
                </Link>
              ))}
            </div>
          </div>
        </footer>
      </article>

      <PageCTA
        kicker="Work with us"
        title={
          <>
            Put the note
            <br />{" "}
            into practice.
          </>
        }
        body="If your project has a version of this problem, send us the shape of it. We will tell you how we would approach it."
      />
    </PageShell>
  );
}

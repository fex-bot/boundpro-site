import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/MDXComponents";
import { JsonLd } from "@/components/JsonLd";
import { getPost, getRelatedPosts, listPosts } from "@/lib/blog";
import { breadcrumbLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return listPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      tags: post.tags,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, 3);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.tags?.join(", ") || undefined,
    author: { "@type": "Organization", name: post.author ?? "BoundPro" },
    publisher: {
      "@type": "Organization",
      name: "BoundPro",
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/images/logo-icon.svg` },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    url: `${siteConfig.url}/blog/${post.slug}`,
  };

  const crumbs = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <article className="blog-post container">
      <JsonLd data={articleLd} />
      <JsonLd data={crumbs} />
      <header>
        <Link href="/blog" className="blog-back">
          ← All posts
        </Link>
        <h1>{post.title}</h1>
        <div className="blog-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.author ? <> · {post.author}</> : null}
          <> · {post.readingTime} min read</>
          {post.updated && post.updated !== post.date ? (
            <> · Updated {formatDate(post.updated)}</>
          ) : null}
        </div>
        {post.tags && post.tags.length > 0 ? (
          <ul className="blog-tags" aria-label="Topics">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </header>

      {post.takeaways && post.takeaways.length > 0 ? (
        <aside className="blog-takeaways" aria-label="Key takeaways">
          <h2>Key takeaways</h2>
          <ul>
            {post.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
      ) : null}

      <div className="blog-prose">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>

      <aside className="blog-cta">
        <div>
          <h2>See BoundPro on your own bound book.</h2>
          <p>Modern, ATF-compliant bound book software for FFLs. 14-day free trial — no credit card, free migration from any competitor.</p>
        </div>
        <div className="blog-cta-actions">
          <a href="https://app.boundpro.app/signup" className="btn btn-amber btn-lg">
            Start free trial
          </a>
          <Link href="/pricing" className="btn btn-secondary btn-lg">
            View pricing →
          </Link>
        </div>
      </aside>

      {related.length > 0 ? (
        <section className="blog-related" aria-label="Related posts">
          <h2>Keep reading</h2>
          <div className="blog-related-grid">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="blog-related-card">
                <div className="blog-meta">
                  <time dateTime={r.date}>{formatDate(r.date)}</time>
                  <> · {r.readingTime} min read</>
                </div>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}

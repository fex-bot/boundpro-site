import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/blog");

export type PostFrontmatter = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  author?: string;
  tags?: string[];
  takeaways?: string[];
  draft?: boolean;
};

export type PostMeta = Omit<PostFrontmatter, "takeaways"> & {
  slug: string;
  readingTime: number;
};

export type Post = PostMeta & {
  takeaways?: string[];
  content: string;
};

function computeReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function readPostFile(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as PostFrontmatter;
  if (!fm.title || !fm.description || !fm.date) {
    throw new Error(`Post ${slug} is missing required frontmatter (title, description, date)`);
  }
  return {
    slug,
    title: fm.title,
    description: fm.description,
    date: String(fm.date),
    updated: fm.updated ? String(fm.updated) : undefined,
    author: fm.author,
    tags: fm.tags ?? [],
    takeaways: fm.takeaways ?? [],
    draft: Boolean(fm.draft),
    readingTime: computeReadingTime(content),
    content,
  };
}

function includeDrafts() {
  return process.env.NODE_ENV !== "production";
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getPost(slug: string): Post | null {
  const post = readPostFile(slug);
  if (!post) return null;
  if (post.draft && !includeDrafts()) return null;
  return post;
}

export function listPosts(): PostMeta[] {
  return getAllSlugs()
    .map((slug) => readPostFile(slug))
    .filter((p): p is Post => p !== null)
    .filter((p) => includeDrafts() || !p.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
      date: post.date,
      updated: post.updated,
      author: post.author,
      tags: post.tags,
      draft: post.draft,
      readingTime: post.readingTime,
    }));
}

/** Posts most related to `slug`, ranked by shared tags, then recency. */
export function getRelatedPosts(slug: string, limit = 3): PostMeta[] {
  const current = readPostFile(slug);
  if (!current) return [];
  const currentTags = new Set(current.tags ?? []);

  return listPosts()
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      shared: (p.tags ?? []).filter((t) => currentTags.has(t)).length,
    }))
    .sort((a, b) => {
      if (b.shared !== a.shared) return b.shared - a.shared;
      return new Date(b.post.date).getTime() - new Date(a.post.date).getTime();
    })
    .slice(0, limit)
    .map((r) => r.post);
}

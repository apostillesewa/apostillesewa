// Public blog reads from src/content/blogs/*.md.
// Only titles and summaries go into the shared bundle (see vite-plugin-blog-meta.ts).
// Each article body is a separate chunk that loads when that article is opened.
// Admin writes still go through src/lib/github-blog.functions.ts (Octokit).

import { normalizePost, type BlogPost } from "./blog-frontmatter";
import { BLOG_REDIRECTS } from "./redirects";

const META = import.meta.glob("../content/blogs/*.md", {
  query: "?meta",
  import: "default",
  eager: true,
}) as Record<string, Omit<BlogPost, "body">>;

const BODIES = import.meta.glob("../content/blogs/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

/** Every post, drafts included, for the admin list. */
export function listAllPostsBundled() {
  return Object.values(META)
    .filter((p) => !BLOG_REDIRECTS[p.slug])
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function listPublishedPostsBundled() {
  return Object.values(META)
    .filter((p) => p.status === "published" && !BLOG_REDIRECTS[p.slug])
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export async function getPublishedPostBundled(slug: string): Promise<BlogPost | null> {
  const load = BODIES[`../content/blogs/${slug}.md`];
  if (!load) return null;
  const p = normalizePost(slug, await load());
  return p.status === "published" ? p : null;
}

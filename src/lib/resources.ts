import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  ResourceCategory,
  ResourceMeta,
  ResourcePost,
} from "@/data/resourcesMeta";

export {
  resourceCategories,
  type ResourceCategory,
  type ResourceMeta,
  type ResourcePost,
} from "@/data/resourcesMeta";

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "resources");

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 210));
  return `${minutes} min read`;
}

export function getAllResources(): ResourceMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.(mdx|md)$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_DIR, filename), "utf8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title || slug),
      excerpt: String(data.excerpt || ""),
      category: (data.category || "Hardware Development") as Exclude<
        ResourceCategory,
        "All"
      >,
      date: String(data.date || "2026-01-01"),
      readingTime: String(data.readingTime || estimateReadingTime(content)),
      thumbnail: String(data.thumbnail || "/images/hero-pcb.jpg"),
      thumbnailAlt: String(data.thumbnailAlt || data.title || "Engineering article"),
      author: String(data.author || "Cirvix Labs Engineering"),
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getResourceBySlug(slug: string): ResourcePost | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const mdxPath = path.join(CONTENT_DIR, `${safeSlug}.mdx`);
  const mdPath = path.join(CONTENT_DIR, `${safeSlug}.md`);
  const targetPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
    ? mdPath
    : null;

  if (!targetPath) return null;

  const raw = fs.readFileSync(targetPath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug: safeSlug,
    title: String(data.title || safeSlug),
    excerpt: String(data.excerpt || ""),
    category: (data.category || "Hardware Development") as Exclude<
      ResourceCategory,
      "All"
    >,
    date: String(data.date || "2026-01-01"),
    readingTime: String(data.readingTime || estimateReadingTime(content)),
    thumbnail: String(data.thumbnail || "/images/hero-pcb.jpg"),
    thumbnailAlt: String(data.thumbnailAlt || data.title || "Engineering article"),
    author: String(data.author || "Cirvix Labs Engineering"),
    content,
  };
}

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  formatPostDate,
  type BlogHeading,
  type BlogPost,
  type BlogPostFrontmatter,
  type BlogPostMeta,
} from "@/lib/blog-shared";

export {
  formatPostDate,
  type BlogHeading,
  type BlogPost,
  type BlogPostFrontmatter,
  type BlogPostMeta,
};

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "posts");
const WORDS_PER_MINUTE = 200;

function normalizeDateInput(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    return value.trim();
  }
  return "";
}

function validateFrontmatter(
  rawData: Record<string, unknown>,
  slug: string,
): BlogPostFrontmatter {
  const title =
    typeof rawData.title === "string" ? rawData.title.trim() : "";
  if (!title) {
    throw new Error(`Invalid frontmatter in "${slug}.mdx": missing "title".`);
  }

  const publishedAt = normalizeDateInput(rawData.publishedAt);
  if (!publishedAt || Number.isNaN(Date.parse(publishedAt))) {
    throw new Error(
      `Invalid frontmatter in "${slug}.mdx": invalid "publishedAt" date.`,
    );
  }

  const summary =
    typeof rawData.summary === "string" ? rawData.summary.trim() : "";
  if (!summary) {
    throw new Error(`Invalid frontmatter in "${slug}.mdx": missing "summary".`);
  }

  if (!Array.isArray(rawData.tags)) {
    throw new Error(
      `Invalid frontmatter in "${slug}.mdx": "tags" must be an array of strings.`,
    );
  }
  const tags = rawData.tags
    .map((tag) => (typeof tag === "string" ? tag.trim() : ""))
    .filter(Boolean);
  if (tags.length === 0) {
    throw new Error(
      `Invalid frontmatter in "${slug}.mdx": "tags" must contain at least one tag.`,
    );
  }

  if (typeof rawData.published !== "boolean") {
    throw new Error(
      `Invalid frontmatter in "${slug}.mdx": "published" must be a boolean.`,
    );
  }

  return {
    title,
    publishedAt,
    summary,
    tags,
    published: rawData.published,
  };
}

function calculateReadingTime(content: string): {
  readingTimeMinutes: number;
  readingTimeText: string;
} {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return {
    readingTimeMinutes,
    readingTimeText: `${readingTimeMinutes} min read`,
  };
}

function cleanHeadingText(rawText: string): string {
  return rawText
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_~]/g, "")
    .trim();
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/**
 * Extracts h2 and h3 headings outside fenced code blocks for table-of-contents navigation.
 */
export function extractHeadings(content: string): BlogHeading[] {
  const lines = content.split(/\r?\n/);
  const headings: BlogHeading[] = [];
  const slugCounts = new Map<string, number>();
  let fenceMarker: string | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = /^(```|~~~)/.exec(trimmed);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fenceMarker === null) {
        fenceMarker = marker;
      } else if (fenceMarker === marker) {
        fenceMarker = null;
      }
      continue;
    }

    if (fenceMarker !== null) {
      continue;
    }

    const headingMatch = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(trimmed);
    if (!headingMatch) {
      continue;
    }

    const level = headingMatch[1].length as 2 | 3;
    const text = cleanHeadingText(headingMatch[2]);
    if (!text) {
      continue;
    }

    const baseSlug = slugifyHeading(text) || "section";
    const count = (slugCounts.get(baseSlug) ?? 0) + 1;
    slugCounts.set(baseSlug, count);
    const slug = count === 1 ? baseSlug : `${baseSlug}-${count}`;

    headings.push({ level, text, slug });
  }

  return headings;
}

function parsePostFile(filePath: string, slug: string): BlogPost {
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  const frontmatter = validateFrontmatter(
    data as Record<string, unknown>,
    slug,
  );
  const { readingTimeMinutes, readingTimeText } = calculateReadingTime(content);
  const headings = extractHeadings(content);

  return {
    slug,
    ...frontmatter,
    readingTimeMinutes,
    readingTimeText,
    headings,
    content,
  };
}

/**
 * Reads all published MDX posts from disk, validates frontmatter,
 * computes reading time and headings, and sorts newest-first.
 */
export function getAllPosts(
  postsDirectory: string = POSTS_DIRECTORY,
): BlogPostMeta[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const entries = fs
    .readdirSync(postsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"));

  const posts: BlogPostMeta[] = [];

  for (const entry of entries) {
    const slug = entry.name.replace(/\.mdx$/, "");
    const fullPath = path.join(postsDirectory, entry.name);
    const { content: _content, ...meta } = parsePostFile(fullPath, slug);

    if (meta.published) {
      posts.push(meta);
    }
  }

  return posts.sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
}

/**
 * Returns a single published post by slug, or null if missing or unpublished.
 */
export function getPostBySlug(
  slug: string,
  postsDirectory: string = POSTS_DIRECTORY,
): BlogPost | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return null;
  }

  const filePath = path.join(postsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const post = parsePostFile(filePath, slug);
  return post.published ? post : null;
}

/**
 * Returns slugs for all published posts (used for static route generation).
 */
export function getAllPostSlugs(
  postsDirectory: string = POSTS_DIRECTORY,
): string[] {
  return getAllPosts(postsDirectory).map((post) => post.slug);
}

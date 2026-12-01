export interface BlogHeading {
  level: 2 | 3;
  text: string;
  slug: string;
}

export interface BlogPostFrontmatter {
  title: string;
  publishedAt: string;
  summary: string;
  tags: string[];
  published: boolean;
}

export interface BlogPostMeta extends BlogPostFrontmatter {
  slug: string;
  readingTimeMinutes: number;
  readingTimeText: string;
  headings: BlogHeading[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) deterministically in UTC for display.
 */
export function formatPostDate(publishedAt: string): string {
  const date = new Date(publishedAt);
  if (Number.isNaN(date.getTime())) {
    return publishedAt;
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

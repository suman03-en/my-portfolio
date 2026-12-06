"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog-shared";

interface BlogFilterListProps {
  posts: BlogPostMeta[];
}

const ALL_TAG = "All";

export function BlogFilterList({ posts }: BlogFilterListProps) {
  const [selectedTag, setSelectedTag] = useState<string>(ALL_TAG);

  const tags = useMemo(() => {
    const unique = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags) {
        unique.add(tag);
      }
    }
    return [ALL_TAG, ...Array.from(unique)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedTag === ALL_TAG) {
      return posts;
    }
    return posts.filter((post) => post.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="flex flex-wrap items-center justify-center gap-1 sm:justify-start"
        >
          {tags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTag(tag)}
                className={`inline-flex min-h-11 items-center rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? "bg-white/[0.08] font-medium text-emerald-300"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="font-mono text-xs text-zinc-500">
          {filteredPosts.length}{" "}
          {filteredPosts.length === 1 ? "article" : "articles"}
        </p>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="py-8 text-sm text-zinc-400">
          No published articles found for tag &ldquo;{selectedTag}&rdquo;.
        </p>
      ) : (
        <ul className="divide-y divide-white/[0.08]">
          {filteredPosts.map((post) => (
            <li key={post.slug} className="py-6 first:pt-2">
              <article className="grid gap-2 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 sm:flex-col sm:items-start sm:gap-0.5">
                  <time dateTime={post.publishedAt}>
                    {formatPostDate(post.publishedAt)}
                  </time>
                  <span aria-hidden="true" className="sm:hidden">
                    ·
                  </span>
                  <span>{post.readingTimeText}</span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-lg font-medium tracking-tight text-zinc-100 sm:text-xl">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-emerald-300"
                    >
                      <span>{post.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                      />
                    </Link>
                  </h2>

                  <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                    {post.summary}
                  </p>

                  <ul className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5 font-mono text-xs text-zinc-500">
                    {post.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

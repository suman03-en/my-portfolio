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
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="flex flex-wrap items-center justify-center gap-2 sm:justify-start"
        >
          {tags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTag(tag)}
                className={
                  isSelected
                    ? "inline-flex min-h-11 items-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors"
                    : "inline-flex min-h-11 items-center rounded-lg border border-white/[0.08] bg-[#111113] px-3.5 py-2 font-mono text-xs text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
                }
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
        <p className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 text-sm text-zinc-400">
          No published articles found for tag &ldquo;{selectedTag}&rdquo;.
        </p>
      ) : (
        <ul className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
          {filteredPosts.map((post) => (
            <li key={post.slug} className="py-7">
              <article className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
                  <time dateTime={post.publishedAt}>
                    {formatPostDate(post.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTimeText}</span>
                </div>

                <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-emerald-300"
                  >
                    <span>{post.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                    />
                  </Link>
                </h2>

                <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {post.summary}
                </p>

                <ul className="flex flex-wrap gap-2 pt-1">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-[#111113] px-2.5 py-0.5 font-mono text-xs text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

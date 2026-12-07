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

  function handleTagSelect(tag: string) {
    setSelectedTag((current) =>
      current === tag && tag !== ALL_TAG ? ALL_TAG : tag,
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-[#161614]/10 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter posts by tag"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {tags.map((tag) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleTagSelect(tag)}
                className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors duration-200 ${
                  isSelected
                    ? "border-[#1B4332] bg-[#1B4332] text-[#F7F5F0]"
                    : "border-[#161614]/12 bg-[#EFECE5]/80 text-[#2D2C28] hover:border-[#1B4332]/45 hover:text-[#161614]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="font-mono text-xs text-[#4A4943]">
          {filteredPosts.length}{" "}
          {filteredPosts.length === 1 ? "article" : "articles"}
        </p>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="py-8 text-sm text-[#4A4943]">
          No published articles found for tag &ldquo;{selectedTag}&rdquo;.
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <li
              key={post.slug}
              className="rounded-2xl border border-[#161614]/12 bg-[#FAF8F4] p-5 transition-colors duration-200 hover:border-[#1B4332]/40 sm:p-6"
            >
              <article className="flex h-full flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#4A4943]">
                    <time dateTime={post.publishedAt}>
                      {formatPostDate(post.publishedAt)}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTimeText}</span>
                  </div>

                  <h2 className="font-serif text-2xl font-normal leading-snug tracking-tight text-[#161614] sm:text-[1.65rem]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-[#1B4332]"
                    >
                      <span>{post.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#4A4943] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1B4332]"
                      />
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-[#4A4943]">
                    {post.summary}
                  </p>
                </div>

                <ul
                  aria-label={`${post.title} tags`}
                  className="flex flex-wrap gap-2 pt-1 font-mono text-xs"
                >
                  {post.tags.map((tag) => {
                    const isActive = selectedTag === tag;
                    return (
                      <li key={tag}>
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => handleTagSelect(tag)}
                          className={`inline-flex min-h-8 cursor-pointer items-center rounded-md border px-2.5 py-1 font-medium transition-colors duration-200 ${
                            isActive
                              ? "border-[#1B4332] bg-[#1B4332] text-[#F7F5F0]"
                              : "border-[#161614]/12 bg-[#EFECE5]/80 text-[#2D2C28] hover:border-[#1B4332]/45 hover:text-[#1B4332]"
                          }`}
                        >
                          {tag}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

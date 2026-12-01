import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog-shared";

interface LatestWritingProps {
  posts: BlogPostMeta[];
}

/**
 * Home page preview section surfacing the most recent engineering blog articles
 * with direct links to each post and the full /blog index.
 */
export function LatestWriting({ posts }: LatestWritingProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="mx-auto max-w-4xl border-t border-white/[0.08] px-6 py-14 sm:py-16"
    >
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            Technical Notes
          </p>
          <h2
            id="writing-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
          >
            Latest Writing
          </h2>
        </div>

        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
        >
          <span>View all posts</span>
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-400" />
        </Link>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <article className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111113] p-5 transition-colors hover:border-white/20">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-400">
                  <time dateTime={post.publishedAt}>
                    {formatPostDate(post.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTimeText}</span>
                </div>

                <h3 className="text-base font-semibold leading-snug tracking-tight text-zinc-100">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group inline-flex items-start gap-1.5 transition-colors hover:text-emerald-300"
                  >
                    <span>{post.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                    />
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-zinc-400">
                  {post.summary}
                </p>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}

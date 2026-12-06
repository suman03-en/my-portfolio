import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog-shared";

interface LatestWritingProps {
  posts: BlogPostMeta[];
}

export function LatestWriting({ posts }: LatestWritingProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="mx-auto max-w-4xl scroll-mt-24 border-t border-white/[0.08] px-4 py-10 sm:px-6 sm:py-16"
    >
      <Reveal className="grid gap-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-white/[0.06] pb-4 text-left md:flex md:flex-col md:items-start md:gap-3 md:border-b-0 md:pb-0">
          <h2
            id="writing-heading"
            className="col-start-1 row-start-1 font-mono text-xs font-medium uppercase tracking-widest text-zinc-400"
          >
            Latest Writing
          </h2>
          <p className="col-span-2 row-start-2 max-w-sm text-xs leading-relaxed text-zinc-500">
            Notes on backend engineering, databases, and low-level systems.
          </p>
          <div className="col-start-2 row-start-1 justify-self-end md:pt-1">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-1.5 text-xs text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
            >
              <span>View all posts</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <ul className="space-y-3 md:space-y-0 md:divide-y md:divide-white/[0.08]">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-5 md:first:pt-0 md:last:pb-0"
            >
              <article className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-500">
                  <time dateTime={post.publishedAt}>
                    {formatPostDate(post.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTimeText}</span>
                </div>

                <h3 className="text-base font-medium leading-snug tracking-tight text-zinc-100">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-emerald-300 md:min-h-0 md:items-baseline"
                  >
                    <span>{post.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                    />
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-zinc-400">
                  {post.summary}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

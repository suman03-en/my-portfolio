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
      className="scroll-mt-24"
    >
      <Reveal className="space-y-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-2 border-b border-[#161614]/12 pb-4 text-left">
          <div className="col-start-1 row-start-1 space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1B4332]">
              04 · Notes &amp; Essays
            </p>
            <h2
              id="writing-heading"
              className="font-serif text-3xl font-normal tracking-tight text-[#161614] sm:text-4xl"
            >
              Latest Writing
            </h2>
          </div>

          <p className="col-span-2 row-start-2 max-w-[65ch] text-sm leading-relaxed text-[#4A4943]">
            Notes on backend engineering, databases, and low-level systems.
          </p>

          <div className="col-start-2 row-start-1 justify-self-end">
            <Link
              href="/blog"
              className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-medium text-[#1B4332] underline decoration-[#1B4332]/35 underline-offset-4 transition-colors hover:text-[#143326] hover:decoration-[#1B4332]"
            >
              <span>View all posts</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="rounded-2xl border border-[#161614]/12 bg-[#FAF8F4] p-5 transition-colors duration-200 hover:border-[#1B4332]/40 sm:p-6"
            >
              <article className="flex h-full flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#4A4943]">
                    <time dateTime={post.publishedAt}>
                      {formatPostDate(post.publishedAt)}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTimeText}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal leading-snug tracking-tight text-[#161614]">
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
                  </h3>

                  <p className="text-sm leading-relaxed text-[#4A4943]">
                    {post.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
                  {post.tags.slice(0, 3).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-[#161614]/10 bg-[#EFECE5]/80 px-2.5 py-0.5 text-[#2D2C28]"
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

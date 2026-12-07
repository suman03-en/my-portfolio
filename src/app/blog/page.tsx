import type { Metadata } from "next";
import { BlogFilterList } from "@/components/BlogFilterList";
import { PROFILE } from "@/data/portfolio";
import { getAllPosts } from "@/lib/blog";

const BLOG_DESCRIPTION = `Technical writing by ${PROFILE.name} on backend systems, HTTP parsers, Django Channels, WebSockets, and databases.`;

export const metadata: Metadata = {
  title: "Blog",
  description: BLOG_DESCRIPTION,
  openGraph: {
    title: `Blog | ${PROFILE.name}`,
    description: BLOG_DESCRIPTION,
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-10 border-b border-[#161614]/12 pb-8 text-left">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1B4332]">
          Engineering Notes
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#161614] sm:text-5xl">
          Writing
        </h1>
        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#4A4943] sm:text-base">
          Deep dives into low-level networking, backend architecture, and lessons
          from building systems from scratch.
        </p>
      </div>

      <BlogFilterList posts={posts} />
    </div>
  );
}

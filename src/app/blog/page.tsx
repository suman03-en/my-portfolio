import type { Metadata } from "next";
import { BlogFilterList } from "@/components/BlogFilterList";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical writing by Suman Phuyal on backend systems, HTTP parsers, Django Channels, WebSockets, and databases.",
  openGraph: {
    title: "Blog | Suman Phuyal",
    description:
      "Technical writing by Suman Phuyal on backend systems, HTTP parsers, Django Channels, WebSockets, and databases.",
    type: "website",
  },
};

/**
 * Blog index route (/blog) displaying published technical articles with tag filtering.
 */
export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <div className="mb-10 space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          Engineering Notes
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Writing
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Deep dives into low-level networking, backend architecture, and lessons
          from building systems from scratch.
        </p>
      </div>

      <BlogFilterList posts={posts} />
    </div>
  );
}

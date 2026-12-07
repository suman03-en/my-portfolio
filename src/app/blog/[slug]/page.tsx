import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { createHighlighter } from "shiki";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import type { ComponentPropsWithoutRef } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import {
  MobileTableOfContents,
  TableOfContents,
} from "@/components/TableOfContents";
import { PROFILE } from "@/data/portfolio";
import {
  formatPostDate,
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      {...props}
      className="mt-12 mb-4 scroll-mt-24 border-b border-[#161614]/12 pb-2 font-serif text-3xl font-normal tracking-tight text-[#161614]"
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      {...props}
      className="mt-8 mb-3 scroll-mt-24 font-sans text-lg font-semibold tracking-tight text-[#161614]"
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      {...props}
      className="my-5 text-[15px] leading-7 text-[#2D2C28] sm:text-base sm:leading-7"
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul {...props} className="my-5 list-disc space-y-2 pl-6 text-[#2D2C28]" />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      {...props}
      className="my-5 list-decimal space-y-2 pl-6 text-[#2D2C28]"
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li {...props} className="leading-7" />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      {...props}
      className="font-medium text-[#1B4332] underline decoration-[#1B4332]/40 underline-offset-4 transition-colors hover:text-[#143326] hover:decoration-[#1B4332]"
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      {...props}
      className="my-6 rounded-r-xl border-l-2 border-[#1B4332] bg-[#EFECE5]/75 py-3 pr-4 pl-4 italic text-[#52514B]"
    />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong {...props} className="font-semibold text-[#161614]" />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => <CodeBlock {...props} />,
  code: (
    props: ComponentPropsWithoutRef<"code"> & {
      "data-theme"?: string;
      "data-language"?: string;
    },
  ) => {
    if ("data-theme" in props || "data-language" in props) {
      return <code {...props} />;
    }
    return (
      <code
        {...props}
        className="rounded border border-[#161614]/12 bg-[#EFECE5] px-1.5 py-0.5 font-mono text-[0.875em] text-[#1B4332]"
      />
    );
  },
};

let cachedHighlighterPromise: ReturnType<typeof createHighlighter> | null = null;

function getSharedHighlighter(
  options: Parameters<typeof createHighlighter>[0],
) {
  if (!cachedHighlighterPromise) {
    cachedHighlighterPromise = createHighlighter({
      ...options,
      engine: createJavaScriptRegexEngine({ forgiving: true }),
    });
  }
  return cachedHighlighterPromise;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [PROFILE.name],
      tags: post.tags,
      url: `/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        rehypePlugins: [
          rehypeSlug,
          [
            rehypePrettyCode,
            {
              theme: "github-dark-default",
              keepBackground: false,
              getHighlighter: getSharedHighlighter,
            },
          ],
        ],
      },
    },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="mb-6 sm:mb-8">
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-medium text-[#4A4943] transition-colors hover:text-[#1B4332]"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to blog</span>
        </Link>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12">
        <article className="min-w-0 max-w-[65ch]">
          <header className="space-y-4 border-b border-[#161614]/12 pb-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#4A4943]">
              <time dateTime={post.publishedAt}>
                {formatPostDate(post.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readingTimeText}</span>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#161614] sm:text-5xl">
              {post.title}
            </h1>

            <p className="text-base leading-relaxed text-[#4A4943]">
              {post.summary}
            </p>

            <ul className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-[#161614]/12 bg-[#EFECE5] px-2.5 py-0.5 text-[#1B4332]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <MobileTableOfContents headings={post.headings} />

          <div className="mt-8 max-w-none">{content}</div>
        </article>

        <TableOfContents headings={post.headings} />
      </div>
    </div>
  );
}

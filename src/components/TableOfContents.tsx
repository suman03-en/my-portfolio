import type { BlogHeading } from "@/lib/blog-shared";

interface TableOfContentsProps {
  headings: BlogHeading[];
}

/**
 * Sticky desktop Table of Contents anchored to article h2/h3 heading IDs.
 */
export function TableOfContents({ headings }: TableOfContentsProps) {
  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="hidden lg:block">
      <nav
        aria-label="Table of contents"
        className="sticky top-24 space-y-3 border-l border-white/[0.08] pl-4"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          On this page
        </p>
        <ul className="space-y-2 text-xs">
          {headings.map((heading) => (
            <li
              key={heading.slug}
              className={heading.level === 3 ? "pl-3" : undefined}
            >
              <a
                href={`#${heading.slug}`}
                className="block leading-relaxed text-zinc-400 transition-colors hover:text-zinc-100"
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

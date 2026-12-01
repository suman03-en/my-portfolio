"use client";

import { useEffect, useState } from "react";
import type { BlogHeading } from "@/lib/blog-shared";

interface TableOfContentsProps {
  headings: BlogHeading[];
}

/**
 * Sticky desktop "On this page" Table of Contents anchored to article h2/h3
 * headings, highlighting whichever section is currently active in the viewport.
 */
export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeSlug, setActiveSlug] = useState<string>(
    headings[0]?.slug ?? "",
  );

  useEffect(() => {
    if (headings.length === 0) {
      return;
    }

    const elements = headings
      .map((heading) => document.getElementById(heading.slug))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleSlugs = new Set<string>();

    const updateFromScroll = () => {
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (reachedBottom) {
        setActiveSlug(headings[headings.length - 1].slug);
        return;
      }

      if (visibleSlugs.size > 0) {
        const firstVisible = headings.find((h) => visibleSlugs.has(h.slug));
        if (firstVisible) {
          setActiveSlug(firstVisible.slug);
          return;
        }
      }

      let passedSlug = headings[0].slug;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= 140) {
          passedSlug = el.id;
        } else {
          break;
        }
      }
      setActiveSlug(passedSlug);
    };

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              visibleSlugs.add(entry.target.id);
            } else {
              visibleSlugs.delete(entry.target.id);
            }
          }
          updateFromScroll();
        },
        {
          rootMargin: "-80px 0px -65% 0px",
          threshold: 0,
        },
      );

      for (const el of elements) {
        observer.observe(el);
      }

      window.addEventListener("scroll", updateFromScroll, { passive: true });
      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", updateFromScroll);
      };
    }

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateFromScroll);
  }, [headings]);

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
          {headings.map((heading) => {
            const isActive = activeSlug === heading.slug;

            return (
              <li
                key={heading.slug}
                className={heading.level === 3 ? "pl-3" : undefined}
              >
                <a
                  href={`#${heading.slug}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSlug(heading.slug)}
                  className={`block border-l-2 -ml-[17px] pl-[15px] leading-relaxed transition-colors ${
                    heading.level === 3 ? "-ml-[29px] pl-[27px]" : ""
                  } ${
                    isActive
                      ? "border-emerald-400 font-medium text-zinc-50"
                      : "border-transparent text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogHeading } from "@/lib/blog-shared";

interface TableOfContentsProps {
  headings: BlogHeading[];
}

function useActiveHeading(headings: BlogHeading[]) {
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

  return { activeSlug, setActiveSlug };
}

function TocLinks({
  headings,
  activeSlug,
  onSelect,
  variant,
}: {
  headings: BlogHeading[];
  activeSlug: string;
  onSelect: (slug: string) => void;
  variant: "desktop" | "mobile";
}) {
  return (
    <ul className="space-y-2 text-xs">
      {headings.map((heading) => {
        const isActive = activeSlug === heading.slug;

        if (variant === "mobile") {
          return (
            <li
              key={heading.slug}
              className={heading.level === 3 ? "pl-3" : undefined}
            >
              <a
                href={`#${heading.slug}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => onSelect(heading.slug)}
                className={`flex min-h-10 items-center rounded-md px-2 py-1 leading-relaxed transition-colors ${
                  isActive
                    ? "bg-[#1B4332]/12 font-medium text-[#1B4332]"
                    : "text-[#4A4943] hover:bg-[#EFECE5] hover:text-[#161614]"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        }

        return (
          <li
            key={heading.slug}
            className={heading.level === 3 ? "pl-3" : undefined}
          >
            <a
              href={`#${heading.slug}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => onSelect(heading.slug)}
              className={`block border-l-2 -ml-[17px] pl-[15px] leading-relaxed transition-colors ${
                heading.level === 3 ? "-ml-[29px] pl-[27px]" : ""
              } ${
                isActive
                  ? "border-[#1B4332] font-medium text-[#161614]"
                  : "border-transparent text-[#4A4943] hover:text-[#161614]"
              }`}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function MobileTableOfContents({ headings }: TableOfContentsProps) {
  const { activeSlug, setActiveSlug } = useActiveHeading(headings);

  if (headings.length === 0) {
    return null;
  }

  return (
    <details className="disclosure group mt-6 rounded-xl border border-[#161614]/12 bg-[#FAF8F4] lg:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-[#161614] [&::-webkit-details-marker]:hidden">
        <span>On this page</span>
        <ChevronDown
          aria-hidden="true"
          className="h-4 w-4 text-[#1B4332] transition-transform group-open:rotate-180"
        />
      </summary>
      <nav
        aria-label="On this page"
        className="border-t border-[#161614]/10 px-3 py-3"
      >
        <TocLinks
          headings={headings}
          activeSlug={activeSlug}
          onSelect={setActiveSlug}
          variant="mobile"
        />
      </nav>
    </details>
  );
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const { activeSlug, setActiveSlug } = useActiveHeading(headings);

  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="hidden lg:block">
      <nav
        aria-label="Table of contents"
        className="sticky top-24 space-y-3 border-l border-[#161614]/12 pl-4"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[#1B4332]">
          On this page
        </p>
        <TocLinks
          headings={headings}
          activeSlug={activeSlug}
          onSelect={setActiveSlug}
          variant="desktop"
        />
      </nav>
    </aside>
  );
}

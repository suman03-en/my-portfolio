import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const FOOTER_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/blog" },
] as const;

/**
 * Minimalist site footer with verified copyright attribution and quick links.
 */
export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 {PROFILE.name} — Crafted with creativity and code.</p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4">
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center transition-colors hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={PROFILE.resumeHref}
            download
            className="inline-flex min-h-11 items-center transition-colors hover:text-zinc-100"
          >
            Resume
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center transition-colors hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center transition-colors hover:text-zinc-100"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

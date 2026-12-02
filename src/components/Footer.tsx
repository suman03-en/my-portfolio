import Link from "next/link";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 {PROFILE.name} — Crafted with creativity and code.</p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center transition-colors hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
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

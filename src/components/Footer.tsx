import Link from "next/link";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#161614]/12 bg-[#EFECE5]/50 py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-center text-xs text-[#4A4943] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:text-left">
        <p>&copy; 2026 {PROFILE.name} — Crafted with creativity and code.</p>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-4 sm:justify-end"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center font-medium transition-colors hover:text-[#1B4332]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-medium transition-colors hover:text-[#1B4332]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-medium transition-colors hover:text-[#1B4332]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

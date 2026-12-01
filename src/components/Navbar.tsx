"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

/**
 * Minimalist sticky top navigation bar with brand mark, Home, and Blog links.
 */
export function Navbar() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto max-w-4xl px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 min-w-11 items-center rounded-md px-1 font-mono text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white"
          >
            <span>{PROFILE.initials}</span>
            <span className="sr-only"> — {PROFILE.name}</span>
          </Link>

          <ul className="flex items-center gap-2 text-sm">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-md px-3 transition-colors ${
                      isActive
                        ? "bg-white/[0.06] font-medium text-zinc-100"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}

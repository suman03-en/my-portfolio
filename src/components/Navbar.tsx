"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="sticky top-3 z-50 mx-auto max-w-4xl px-4 sm:px-6">
      <nav
        aria-label="Primary"
        className="rounded-full border border-white/[0.1] bg-[#0d0d10]/85 px-2.5 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full pl-1.5 pr-3 text-zinc-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] font-mono text-xs font-semibold tracking-tight text-zinc-100 transition-colors group-hover:border-white/30 group-hover:bg-white/[0.1]">
              {PROFILE.initials}
            </span>
            <span className="hidden font-mono text-xs font-medium tracking-tight text-zinc-300 transition-colors group-hover:text-white sm:inline">
              {PROFILE.name}
            </span>
            <span className="sr-only sm:hidden"> — {PROFILE.name}</span>
          </Link>

          <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 text-sm">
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
                    className="inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 aria-[current=page]:bg-zinc-100 aria-[current=page]:font-medium aria-[current=page]:text-zinc-950 aria-[current=page]:shadow-sm"
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-600"
                      />
                    ) : null}
                    <span>{item.label}</span>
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { VersionSwitcher } from "@/components/VersionSwitcher";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const pathname = usePathname() ?? "/";

  function handleSameRouteHomeClick() {
    if (pathname !== "/" || typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <header className="sticky top-[max(0.75rem,env(safe-area-inset-top))] z-50 mx-auto max-w-4xl px-4 sm:px-6">
      <div className="flex items-center justify-between gap-2 rounded-full border border-white/[0.1] bg-[#0d0d10]/85 px-2.5 py-1.5 shadow-lg shadow-black/40 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="flex flex-1 items-center justify-between gap-2 sm:gap-4"
        >
          <Link
            href="/"
            onClick={handleSameRouteHomeClick}
            className="group inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1 text-zinc-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] font-mono text-xs font-semibold tracking-tight text-zinc-100 transition-colors group-hover:border-white/30 group-hover:bg-white/[0.1]">
              {PROFILE.initials}
            </span>
            <span className="sr-only"> — {PROFILE.name}</span>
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
                    onClick={
                      item.href === "/" ? handleSameRouteHomeClick : undefined
                    }
                    aria-current={isActive ? "page" : undefined}
                    className="inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 py-1.5 text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 aria-[current=page]:bg-zinc-100 aria-[current=page]:font-medium aria-[current=page]:text-zinc-950 aria-[current=page]:shadow-sm sm:px-4"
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
        </nav>

        <VersionSwitcher currentVersion="v2" />
      </div>
    </header>
  );
}

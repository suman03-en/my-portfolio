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
    <header className="sticky top-0 z-50 border-b border-[#161614]/12 bg-[#F7F5F0]/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6">
        <nav
          aria-label="Primary"
          className="flex flex-1 items-center justify-between gap-2 sm:gap-4"
        >
          <Link
            href="/"
            onClick={handleSameRouteHomeClick}
            className="group inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[#161614]/15 bg-[#EFECE5] px-2.5 font-mono text-xs font-semibold tracking-wider text-[#161614] transition-colors duration-200 hover:border-[#1B4332]/45 hover:bg-[#1B4332] hover:text-[#F7F5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
          >
            <span>{PROFILE.initials}</span>
            <span className="sr-only"> — {PROFILE.name}</span>
          </Link>

          <ul className="flex items-center gap-1 rounded-full border border-[#161614]/12 bg-[#EFECE5]/80 p-1 text-sm">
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
                    className="inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 py-1.5 font-medium text-[#52514B] transition-colors hover:text-[#161614] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] aria-[current=page]:bg-[#1B4332] aria-[current=page]:text-[#F7F5F0] sm:px-4"
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#F7F5F0]"
                      />
                    ) : null}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <VersionSwitcher currentVersion="v3" />
      </div>
    </header>
  );
}

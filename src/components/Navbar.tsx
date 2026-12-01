"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

const MOBILE_MENU_ID = "mobile-nav-menu";

/**
 * Sticky minimalist top navigation bar with responsive mobile menu toggle,
 * section anchors, Blog route, and Resume download action.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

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

          <div className="hidden items-center gap-6 md:flex">
            <ul className="flex items-center gap-5 text-sm text-zinc-400">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center transition-colors hover:text-zinc-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={PROFILE.resumeHref}
              download
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#111113] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
            >
              <Download aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>

          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/[0.08] bg-[#111113] text-zinc-200 transition-colors hover:border-white/20 hover:text-white md:hidden"
          >
            {isOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>

        {isOpen ? (
          <div
            id={MOBILE_MENU_ID}
            className="mt-3 border-t border-white/[0.08] pt-3 pb-2 md:hidden"
          >
            <ul className="flex flex-col gap-1 text-sm text-zinc-300">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex min-h-11 items-center rounded-md px-2 transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={PROFILE.resumeHref}
                  download
                  onClick={() => setIsOpen(false)}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-white/[0.08] bg-[#111113] px-3 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-white/20 hover:text-white"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>Resume</span>
                </a>
              </li>
            </ul>
          </div>
        ) : null}
      </nav>
    </header>
  );
}

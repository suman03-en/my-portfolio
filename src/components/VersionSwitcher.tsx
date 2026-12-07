"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Home, Layers } from "lucide-react";
import {
  MAIN_SITE_URL,
  SITE_VERSIONS,
  type SiteVersion,
} from "@/data/portfolio";

interface VersionSwitcherProps {
  currentVersion: SiteVersion["id"];
}

export function VersionSwitcher({ currentVersion }: VersionSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const active =
    SITE_VERSIONS.find((version) => version.id === currentVersion) ??
    SITE_VERSIONS[0];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Portfolio version: ${active.label} — ${active.title}. Switch version`}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#161614]/15 bg-[#EFECE5] px-3 py-1 font-mono text-xs font-medium text-[#161614] transition-colors duration-200 hover:border-[#1B4332]/45 hover:text-[#1B4332] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
      >
        <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[#1B4332]" />
        <span>
          <span className="hidden text-[#4A4943] sm:inline">Versions · </span>
          {active.label}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-[#4A4943] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          role="group"
          aria-label="Portfolio versions"
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-[#161614]/15 bg-[#FAF8F4] p-1.5 shadow-lg shadow-[#161614]/10"
        >
          <p className="px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#4A4943]">
            Switch Version
          </p>
          <ul className="space-y-1">
            {SITE_VERSIONS.map((version) => {
              const isCurrent = version.id === currentVersion;
              return (
                <li key={version.id}>
                  <a
                    href={version.url}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-2.5 py-2 transition-colors duration-150 ${
                      isCurrent
                        ? "bg-[#1B4332] text-[#F7F5F0]"
                        : "text-[#161614] hover:bg-[#EFECE5]"
                    }`}
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="font-mono text-xs font-semibold">
                        {version.label}
                      </span>
                      <span
                        className={`truncate text-[11px] ${
                          isCurrent ? "text-[#F7F5F0]/85" : "text-[#4A4943]"
                        }`}
                      >
                        {version.title}
                      </span>
                    </span>
                    {isCurrent ? (
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0"
                      />
                    ) : (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#4A4943]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-1.5 border-t border-[#161614]/10 pt-1.5">
            <a
              href={MAIN_SITE_URL}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-[#1B4332] transition-colors duration-150 hover:bg-[#EFECE5]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Home aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span className="flex min-w-0 flex-col">
                  <span className="text-xs font-semibold">
                    Return to main site
                  </span>
                  <span className="truncate font-mono text-[10px] text-[#4A4943]">
                    sumanphuyal.com.np
                  </span>
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-[#4A4943]"
              />
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}

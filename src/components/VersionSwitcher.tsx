"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Home } from "lucide-react";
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
    SITE_VERSIONS[1];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Portfolio version: ${active.label} — ${active.title}. Switch version`}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] px-3 py-1 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
      >
        <span>{active.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          role="group"
          aria-label="Portfolio versions"
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-white/[0.12] bg-[#111114]/95 p-1.5 shadow-2xl shadow-black/70 backdrop-blur-md"
        >
          <p className="px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-500">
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
                    className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-2.5 py-2 transition-colors ${
                      isCurrent
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "text-zinc-200 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span className="flex min-w-0 flex-col">
                      <span className="font-mono text-xs font-semibold">
                        {version.label}
                      </span>
                      <span
                        className={`truncate text-[11px] ${
                          isCurrent ? "text-emerald-200/80" : "text-zinc-400"
                        }`}
                      >
                        {version.title}
                      </span>
                    </span>
                    {isCurrent ? (
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                      />
                    ) : (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-zinc-500"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-1.5 border-t border-white/[0.08] pt-1.5">
            <a
              href={MAIN_SITE_URL}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-emerald-300 transition-colors hover:bg-white/[0.06]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Home aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span className="flex min-w-0 flex-col">
                  <span className="text-xs font-semibold">
                    Return to main site
                  </span>
                  <span className="truncate font-mono text-[10px] text-zinc-400">
                    sumanphuyal.com.np
                  </span>
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-zinc-500"
              />
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}

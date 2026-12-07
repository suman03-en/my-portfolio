"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function ContactSection() {
  const { copyState, statusMessage, copy } = useCopyToClipboard();

  async function handleCopyEmail() {
    await copy(PROFILE.email, {
      successMessage: "Email address copied to clipboard.",
      errorMessage: "Copy failed. Please use the Contact me button.",
    });
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24"
    >
      <Reveal className="rounded-2xl border border-[#161614]/12 bg-[#EFECE5]/75 p-5 sm:p-7">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5 text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1B4332]">
              05 · Correspondence
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-3xl font-normal tracking-tight text-[#161614] sm:text-4xl"
            >
              Get in touch
            </h2>
            <p className="max-w-[65ch] text-sm leading-relaxed text-[#4A4943]">
              Backend engineering, systems architecture, and collaborations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2 font-mono text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#143326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Contact me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              data-copied={copyState === "copied" ? "" : undefined}
              data-failed={copyState === "error" ? "" : undefined}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#161614]/15 bg-[#FAF8F4] px-4 py-2 font-mono text-xs font-medium text-[#161614] transition-colors hover:border-[#1B4332]/45 hover:text-[#1B4332] data-[copied]:border-[#1B4332] data-[copied]:text-[#1B4332] data-[failed]:border-red-700/50 data-[failed]:text-red-800"
            >
              {copyState === "copied" ? (
                <>
                  <Check
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#1B4332]"
                  />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-3.5 w-3.5 text-[#52514B]" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <span
              role="status"
              aria-live="polite"
              className={
                copyState === "error"
                  ? "col-span-2 text-xs text-red-800 sm:col-span-1"
                  : "sr-only"
              }
            >
              {statusMessage}
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#161614]/10 pt-4 sm:flex sm:items-center sm:gap-6">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#161614]/12 bg-[#FAF8F4] px-4 text-sm font-medium text-[#3D3C37] transition-colors hover:border-[#1B4332]/40 hover:text-[#1B4332] sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0"
          >
            <span>LinkedIn</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1B4332]"
            />
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#161614]/12 bg-[#FAF8F4] px-4 text-sm font-medium text-[#3D3C37] transition-colors hover:border-[#1B4332]/40 hover:text-[#1B4332] sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0"
          >
            <span>GitHub</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1B4332]"
            />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

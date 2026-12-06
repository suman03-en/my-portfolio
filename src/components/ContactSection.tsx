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
      className="mx-auto max-w-4xl border-t border-white/[0.08] px-4 py-10 sm:px-6 sm:py-16"
    >
      <Reveal className="grid gap-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <div className="space-y-2 border-b border-white/[0.06] pb-4 text-left md:space-y-3 md:border-b-0 md:pb-0">
          <h2
            id="contact-heading"
            className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400"
          >
            Get in touch
          </h2>
          <p className="max-w-sm text-xs leading-relaxed text-zinc-500">
            Backend engineering, systems architecture, and collaborations.
          </p>
        </div>

        <div className="space-y-3 md:space-y-0 md:divide-y md:divide-white/[0.08]">
          <div className="flex flex-col gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pb-5">
            <div className="min-w-0 space-y-0.5 text-left">
              <p className="font-mono text-xs text-zinc-500">Direct</p>
              <p className="text-sm font-medium text-zinc-200">
                Open your email client or copy address
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 font-mono text-xs font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:rounded-md"
              >
                <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Contact me</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                data-copied={copyState === "copied" ? "" : undefined}
                data-failed={copyState === "error" ? "" : undefined}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/[0.1] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white/25 hover:text-white data-[copied]:border-emerald-500/40 data-[copied]:text-emerald-300 data-[failed]:border-rose-500/40 data-[failed]:text-rose-300 sm:rounded-md"
              >
                {copyState === "copied" ? (
                  <>
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-emerald-400"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="h-3.5 w-3.5 text-zinc-400" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <span
                role="status"
                aria-live="polite"
                className={
                  copyState === "error"
                    ? "col-span-2 text-xs text-rose-300 sm:col-span-1"
                    : "sr-only"
                }
              >
                {statusMessage}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 md:gap-4 md:pt-4">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:text-white md:justify-start md:rounded-none md:border-0 md:bg-transparent md:px-0"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:text-white md:justify-start md:rounded-none md:border-0 md:bg-transparent md:px-0"
            >
              <span>GitHub</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function ContactSection() {
  const { copyState, statusMessage, copy } = useCopyToClipboard();

  async function handleCopyEmail() {
    await copy(PROFILE.email, {
      successMessage: `Copied ${PROFILE.email} to clipboard.`,
      errorMessage: `Copy failed. Use the email link for ${PROFILE.email}.`,
    });
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-4xl border-t border-white/[0.08] px-6 py-12 sm:py-16"
    >
      <Reveal className="grid gap-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <div className="space-y-3 text-center md:text-left">
          <h2
            id="contact-heading"
            className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400"
          >
            Get in touch
          </h2>
          <p className="mx-auto max-w-xs text-xs leading-relaxed text-zinc-500 md:mx-0">
            Backend engineering, systems architecture, and collaborations.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="min-w-0 space-y-0.5">
              <p className="font-mono text-xs text-zinc-500">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-100 underline decoration-white/20 underline-offset-4 transition-colors hover:text-emerald-300 hover:decoration-emerald-400/50"
              >
                <span className="truncate">{PROFILE.email}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-zinc-100 px-4 py-2 font-mono text-xs font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
              >
                <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Contact me</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                data-copied={copyState === "copied" ? "" : undefined}
                data-failed={copyState === "error" ? "" : undefined}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/[0.1] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white/25 hover:text-white data-[copied]:border-emerald-500/40 data-[copied]:text-emerald-300 data-[failed]:border-rose-500/40 data-[failed]:text-rose-300"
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
                  copyState === "error" ? "text-xs text-rose-300" : "sr-only"
                }
              >
                {statusMessage}
              </span>
            </div>
          </div>

          <div className="grid gap-3 pt-4 sm:grid-cols-3">
            <a
              href={`tel:${PROFILE.phone}`}
              className="group inline-flex min-h-11 items-center justify-between gap-2 text-sm text-zinc-300 transition-colors hover:text-white sm:justify-start"
            >
              <span>{PROFILE.phone}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center justify-between gap-2 text-sm text-zinc-300 transition-colors hover:text-white sm:justify-start"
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
              className="group inline-flex min-h-11 items-center justify-between gap-2 text-sm text-zinc-300 transition-colors hover:text-white sm:justify-start"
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

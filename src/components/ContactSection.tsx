"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

type CopyState = "idle" | "copied" | "error";

const RESET_DELAY_MS = 2200;

/**
 * Frictionless Contact section (#contact) featuring a one-click Copy Email
 * button with accessible live-region feedback alongside direct Email, Phone,
 * LinkedIn, and GitHub links.
 */
export function ContactSection() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastMessageRef = useRef("");

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function announceStatus(nextState: Exclude<CopyState, "idle">, baseMessage: string) {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    // Append NBSP on repeated identical announcements so screen readers re-announce.
    const nextMessage =
      baseMessage === lastMessageRef.current ? `${baseMessage}\u00A0` : baseMessage;
    lastMessageRef.current = nextMessage;

    setCopyState(nextState);
    setStatusMessage(nextMessage);

    resetTimerRef.current = setTimeout(() => {
      setCopyState("idle");
      setStatusMessage("");
    }, RESET_DELAY_MS);
  }

  async function handleCopyEmail() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(PROFILE.email);
      announceStatus("copied", `Copied ${PROFILE.email} to clipboard.`);
    } catch {
      announceStatus(
        "error",
        `Copy failed. Use the email link for ${PROFILE.email}.`,
      );
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto max-w-4xl border-t border-white/[0.08] px-6 py-20 sm:py-24"
    >
      <Reveal>
        <div className="space-y-8">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
          >
            Get in touch
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Available for backend engineering roles, internships, and technical
            collaborations. Reach out directly via email, phone, or social
            profiles.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111113] p-4 sm:col-span-2">
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-emerald-300"
              >
                <Mail aria-hidden="true" className="h-4 w-4 text-zinc-400" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-copied={copyState === "copied" ? "" : undefined}
                data-failed={copyState === "error" ? "" : undefined}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#09090b] px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-white/25 hover:text-white data-[copied]:border-emerald-500/40 data-[copied]:text-emerald-300 data-[failed]:border-rose-500/40 data-[failed]:text-rose-300"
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
                    ? "text-xs text-rose-300"
                    : "sr-only"
                }
              >
                {statusMessage}
              </span>
            </div>
          </div>

          <a
            href={`tel:${PROFILE.phone}`}
            className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-colors hover:border-white/20"
          >
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Phone
              </p>
              <p className="flex items-center gap-2 text-sm font-medium text-zinc-100">
                <Phone aria-hidden="true" className="h-4 w-4 text-zinc-400" />
                <span>{PROFILE.phone}</span>
              </p>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-zinc-500"
            />
          </a>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#111113] p-4 text-sm font-medium text-zinc-100 transition-colors hover:border-white/20 hover:text-white"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-zinc-400"
              />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#111113] p-4 text-sm font-medium text-zinc-100 transition-colors hover:border-white/20 hover:text-white"
            >
              <span>GitHub</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-zinc-400"
              />
            </a>
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
}

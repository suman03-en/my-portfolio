import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

/**
 * Compact typography-first Hero section introducing Suman Phuyal,
 * his availability status, framed portrait, verified profile links, and resume download CTA.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="mx-auto max-w-4xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <Reveal className="flex flex-col-reverse items-start justify-between gap-10 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111113] px-3 py-1 text-xs text-zinc-300">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-400"
            />
            <span>
              {PROFILE.availability} · {PROFILE.location}
            </span>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              {PROFILE.role}
            </p>
            <h1
              id="hero-heading"
              className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl"
            >
              {PROFILE.name}
            </h1>
          </div>

          <p className="text-lg font-medium text-zinc-200 sm:text-xl">
            {PROFILE.tagline}
          </p>

          <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={PROFILE.resumeHref}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
            >
              <span>GitHub</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-400"
              />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-400"
              />
            </a>
          </div>

          <p className="font-mono text-xs text-zinc-500">
            Currently exploring:{" "}
            <span className="text-zinc-300">
              {PROFILE.currentlyExploring.label}
            </span>
          </p>
        </div>

        <div className="shrink-0">
          <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113] sm:h-44 sm:w-44">
            <Image
              src={PROFILE.portraitSrc}
              alt={PROFILE.portraitAlt}
              width={176}
              height={176}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

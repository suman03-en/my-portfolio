import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

/**
 * Compact typography-first Hero section introducing Suman Phuyal,
 * his availability status, framed portrait, profile links, and single understated Resume link.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="mx-auto max-w-4xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20"
    >
      <Reveal className="flex flex-col-reverse items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111113] px-3 py-1 text-xs text-zinc-300">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-400"
            />
            <span>
              {PROFILE.availability} · {PROFILE.location}
            </span>
          </div>

          <div className="space-y-1.5">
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

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3.5 py-2 text-sm text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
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
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3.5 py-2 text-sm text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-400"
              />
            </a>

            <a
              href={PROFILE.resumeHref}
              download
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <FileText aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>

          <p className="font-mono text-xs text-zinc-500">
            Currently exploring:{" "}
            <span className="text-zinc-300">
              {PROFILE.currentlyExploring.label}
            </span>
          </p>
        </div>

        <div className="shrink-0 self-center sm:self-auto">
          <div className="relative h-60 w-48 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#18181c] to-[#111113] sm:h-72 sm:w-56 md:h-80 md:w-64">
            <Image
              src={PROFILE.portraitSrc}
              alt={PROFILE.portraitAlt}
              width={256}
              height={320}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

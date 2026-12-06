import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="hero"
      className="mx-auto max-w-4xl px-6 pt-12 pb-12 sm:pt-20 sm:pb-16"
    >
      <Reveal className="flex flex-col-reverse items-center justify-between gap-8 text-center sm:flex-row sm:items-center sm:gap-12 sm:text-left">
        <div className="min-w-0 flex-1 space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-xs text-zinc-400">
              {PROFILE.role} · {PROFILE.location}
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

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-zinc-400 sm:mx-0 sm:text-base">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-sm sm:justify-start">
            <Link
              href="#projects"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-2 font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <span>Explore Work</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
            >
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-500" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
            >
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-500" />
            </a>

            <a
              href={PROFILE.resumeHref}
              download
              className="inline-flex min-h-11 items-center gap-1.5 text-zinc-400 underline decoration-white/15 underline-offset-4 transition-colors hover:text-zinc-100 hover:decoration-white/50"
            >
              <FileText aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>

          <p className="font-mono text-xs text-zinc-500">
            Currently exploring{" "}
            <span className="text-zinc-300">{PROFILE.currentlyExploring}</span>
          </p>
        </div>

        <div className="shrink-0 self-center sm:self-auto">
          <div className="relative rounded-2xl border border-white/[0.12] bg-zinc-950/80 p-2.5 shadow-2xl shadow-black/50 ring-1 ring-white/[0.04]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1.5 -top-1.5 h-5 w-5 rounded-tl-xl border-l-2 border-t-2 border-emerald-400/50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-white/25"
            />
            <div className="relative h-56 w-44 overflow-hidden rounded-xl border border-white/[0.14] bg-gradient-to-b from-zinc-900 to-[#09090b] sm:h-72 sm:w-56">
              <Image
                src={PROFILE.portraitSrc}
                alt={PROFILE.portraitAlt}
                width={224}
                height={288}
                priority
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

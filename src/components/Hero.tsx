import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="hero"
      className="mx-auto max-w-4xl px-4 pt-7 pb-10 sm:px-6 sm:pt-20 sm:pb-16"
    >
      <Reveal className="flex flex-col-reverse items-center justify-between gap-6 text-center sm:flex-row sm:items-center sm:gap-12 sm:text-left">
        <div className="w-full min-w-0 flex-1 space-y-4 sm:space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-xs text-zinc-400">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(2rem,8.5vw,2.75rem)] font-semibold tracking-tight text-zinc-50 sm:text-5xl"
            >
              {PROFILE.name}
            </h1>
          </div>

          <p className="text-base font-medium text-zinc-200 sm:text-xl">
            {PROFILE.tagline}
          </p>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-zinc-400 sm:mx-0 sm:text-base">
            {PROFILE.summary}
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1 text-sm sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 font-medium text-zinc-950 transition-colors hover:bg-white sm:rounded-md"
            >
              <span>Explore Work</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>

            <a
              href={PROFILE.resumeHref}
              download
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3.5 py-2 text-zinc-200 transition-colors hover:border-white/25 hover:text-white sm:order-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-zinc-400 sm:underline sm:decoration-white/15 sm:underline-offset-4 sm:hover:text-zinc-100 sm:hover:decoration-white/50"
            >
              <FileText aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 text-zinc-300 transition-colors hover:border-white/20 hover:text-white sm:order-2 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:underline sm:decoration-white/20 sm:underline-offset-4 sm:hover:decoration-white/60"
            >
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-500" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 text-zinc-300 transition-colors hover:border-white/20 hover:text-white sm:order-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:underline sm:decoration-white/20 sm:underline-offset-4 sm:hover:decoration-white/60"
            >
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-500" />
            </a>
          </div>

          <p className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 font-mono text-xs text-zinc-500 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
            Currently exploring{" "}
            <span className="text-zinc-300">{PROFILE.currentlyExploring}</span>
          </p>
        </div>

        <div className="shrink-0 self-center sm:self-auto">
          <div className="relative rounded-2xl border border-white/[0.12] bg-zinc-950/80 p-2 shadow-2xl shadow-black/50 ring-1 ring-white/[0.04] sm:p-2.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1.5 -top-1.5 h-5 w-5 rounded-tl-xl border-l-2 border-t-2 border-emerald-400/50"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-white/25"
            />
            <div className="relative h-40 w-32 overflow-hidden rounded-xl border border-white/[0.14] bg-gradient-to-b from-zinc-900 to-[#09090b] sm:h-72 sm:w-56">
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

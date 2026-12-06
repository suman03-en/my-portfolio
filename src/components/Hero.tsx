import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, MapPin, Terminal } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

const HERO_SIGNALS = [
  { label: "Internship", value: "ITtogether.com.au · 6 mo" },
  { label: "Core Stack", value: "Python · Django · PostgreSQL · Redis" },
  { label: "Recognition", value: "IEEE CASS Winner · 89% Topper" },
] as const;

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="bg-blueprint-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-3xl" />
        <div className="absolute top-28 right-0 h-64 w-64 rounded-full bg-cyan-500/[0.05] blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-6 pt-12 pb-14 sm:pt-20 sm:pb-16">
        <Reveal className="space-y-10">
          <div className="flex flex-col-reverse items-center justify-between gap-8 text-center sm:flex-row sm:items-center sm:gap-10 sm:text-left">
            <div className="min-w-0 flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#111113]/90 px-3 py-1 font-mono text-xs text-zinc-300 backdrop-blur-sm">
                <MapPin
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-emerald-400"
                />
                <span>{PROFILE.location}</span>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-400/90">
                  {PROFILE.role}
                </p>
                <h1
                  id="hero-heading"
                  className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-6xl sm:leading-[1.05]"
                >
                  {PROFILE.name}
                </h1>
              </div>

              <p className="bg-gradient-to-r from-emerald-300 via-cyan-200 to-zinc-100 bg-clip-text text-lg font-medium text-transparent sm:text-xl">
                {PROFILE.tagline}
              </p>

              <p className="mx-auto max-w-xl text-sm leading-relaxed text-zinc-400 sm:mx-0 sm:text-base">
                {PROFILE.summary}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 sm:justify-start">
                <Link
                  href="#projects"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
                >
                  <span>Explore Work</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111113] px-3.5 py-2 text-sm text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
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
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111113] px-3.5 py-2 text-sm text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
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

              <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
                <Terminal
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-emerald-400/80"
                />
                <span>
                  Currently exploring:{" "}
                  <span className="text-zinc-200">
                    {PROFILE.currentlyExploring}
                  </span>
                </span>
              </div>
            </div>

            <div className="shrink-0 self-center sm:self-auto">
              <div className="group relative rounded-2xl border border-white/[0.1] bg-[#111113] p-2 shadow-2xl shadow-black/60">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-cyan-500/10 to-transparent opacity-70 blur-xl transition-opacity group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-emerald-400/60"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-emerald-400/60"
                />

                <div className="relative h-60 w-48 overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-b from-[#1a1a22] via-[#131318] to-[#09090b] sm:h-72 sm:w-56 md:h-80 md:w-64">
                  <Image
                    src={PROFILE.portraitSrc}
                    alt={PROFILE.portraitAlt}
                    width={256}
                    height={320}
                    priority
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="mt-2 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  <span>IOE Thapathali</span>
                  <span className="text-emerald-400/80">sys://backend</span>
                </div>
              </div>
            </div>
          </div>

          <dl className="grid gap-3 rounded-xl border border-white/[0.08] bg-[#111113]/80 p-4 backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-white/[0.08]">
            {HERO_SIGNALS.map((signal) => (
              <div
                key={signal.label}
                className="space-y-1 text-center sm:px-4 sm:first:pl-1 sm:last:pr-1 sm:text-left"
              >
                <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {signal.label}
                </dt>
                <dd className="text-xs font-medium text-zinc-200 sm:text-sm">
                  {signal.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

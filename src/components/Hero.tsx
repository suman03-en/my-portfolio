import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-heading">
      <Reveal className="space-y-4">
        <div className="flex items-center gap-4 text-left sm:gap-5 lg:flex-col lg:items-start">
          <div className="shrink-0">
            <div className="relative rounded-2xl border border-[#161614]/15 bg-[#EFECE5] p-1.5 shadow-sm sm:p-2">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-1.5 -top-1.5 h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-[#1B4332]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-[#161614]/35"
              />
              <div className="relative h-24 w-20 overflow-hidden rounded-xl border border-[#161614]/12 bg-[#E5E1D8] sm:h-32 sm:w-28 lg:h-52 lg:w-44">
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

          <div className="min-w-0 space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A4943] sm:text-[11px] sm:tracking-[0.14em]">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <h1
              id="hero-heading"
              className="font-serif text-[clamp(1.9rem,6.8vw,2.6rem)] font-normal leading-[1.02] tracking-tight text-[#161614] lg:text-[2.85rem]"
            >
              {PROFILE.name}
            </h1>
          </div>
        </div>

        <div className="w-full min-w-0 space-y-3.5 text-left">
          <p className="font-serif text-lg italic leading-snug text-[#1B4332] sm:text-[1.35rem]">
            {PROFILE.tagline}
          </p>

          <p className="max-w-[65ch] text-sm leading-relaxed text-[#4A4943]">
            {PROFILE.summary}
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1 text-sm">
            <Link
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[#1B4332] px-4 py-2 font-medium text-[#F7F5F0] transition-colors duration-200 hover:bg-[#143326]"
            >
              <span>Explore Work</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>

            <a
              href={PROFILE.resumeHref}
              download
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-[#161614]/18 bg-[#FAF8F4] px-3.5 py-2 font-medium text-[#161614] transition-colors duration-200 hover:border-[#1B4332]/50 hover:text-[#1B4332]"
            >
              <FileText aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-[#161614]/15 bg-[#EFECE5]/75 px-3 text-xs font-medium text-[#2D2C28] transition-colors duration-200 hover:border-[#1B4332]/45 hover:text-[#1B4332]"
            >
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-75" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-[#161614]/15 bg-[#EFECE5]/75 px-3 text-xs font-medium text-[#2D2C28] transition-colors duration-200 hover:border-[#1B4332]/45 hover:text-[#1B4332]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-75" />
            </a>
          </div>

          <p className="rounded-lg border border-[#161614]/12 bg-[#EFECE5]/80 px-3.5 py-2.5 font-mono text-xs text-[#4A4943]">
            Currently exploring{" "}
            <span className="font-medium text-[#1B4332]">
              {PROFILE.currentlyExploring}
            </span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}

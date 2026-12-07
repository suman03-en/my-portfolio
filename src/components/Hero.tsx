import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-heading">
      <Reveal className="flex flex-col items-center space-y-4 text-center lg:items-start lg:text-left">
        <div className="shrink-0">
          <div className="relative h-24 w-24 rounded-full border border-[#161614]/15 bg-[#EFECE5] p-1 shadow-sm sm:h-28 sm:w-28 lg:h-auto lg:w-auto lg:rounded-2xl lg:p-2">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1.5 -top-1.5 hidden h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-[#1B4332] lg:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -right-1.5 hidden h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-[#161614]/35 lg:block"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-[#161614]/10 bg-[#E5E1D8] lg:h-52 lg:w-44 lg:rounded-xl lg:border-[#161614]/12">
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

        <div className="w-full min-w-0 space-y-3.5">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A4943] lg:tracking-[0.14em]">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                {" · "}
              </span>
              <span className="mt-0.5 block text-[#5E5C54] sm:mt-0 sm:inline">
                {PROFILE.location}
              </span>
            </p>
            <h1
              id="hero-heading"
              className="font-serif text-[clamp(2.15rem,9vw,2.75rem)] font-normal leading-[1.04] tracking-tight text-[#161614] lg:text-[2.85rem]"
            >
              {PROFILE.name}
            </h1>
          </div>

          <p className="font-serif text-lg italic leading-snug text-[#1B4332] sm:text-[1.35rem]">
            {PROFILE.tagline}
          </p>

          <p className="mx-auto max-w-[34ch] text-[13.5px] leading-relaxed text-[#4A4943] sm:max-w-[44ch] sm:text-sm lg:mx-0 lg:max-w-[65ch]">
            {PROFILE.summary}
          </p>

          <div className="mx-auto grid w-full max-w-xs grid-cols-2 gap-2.5 pt-1.5 text-sm lg:mx-0 lg:max-w-none lg:pt-1">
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

            <div className="col-span-2 flex items-center justify-center gap-6 pt-0.5 text-xs font-medium text-[#2D2C28] lg:grid lg:grid-cols-2 lg:gap-2.5 lg:pt-0">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center justify-center gap-1 underline decoration-[#161614]/25 underline-offset-4 transition-colors duration-200 hover:text-[#1B4332] hover:decoration-[#1B4332]"
              >
                <span>GitHub</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-75" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center justify-center gap-1 underline decoration-[#161614]/25 underline-offset-4 transition-colors duration-200 hover:text-[#1B4332] hover:decoration-[#1B4332]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-75" />
              </a>
            </div>
          </div>

          <p className="inline-flex items-center justify-center gap-2 pt-0.5 font-mono text-xs text-[#4A4943] lg:w-full lg:justify-start lg:rounded-lg lg:border lg:border-[#161614]/12 lg:bg-[#EFECE5]/80 lg:px-3.5 lg:py-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B4332] lg:hidden"
            />
            <span>
              Currently exploring{" "}
              <span className="font-medium text-[#1B4332]">
                {PROFILE.currentlyExploring}
              </span>
            </span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}

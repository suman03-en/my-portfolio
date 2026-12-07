import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-heading">
      <Reveal className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
        <div className="shrink-0">
          <div className="relative rounded-2xl border border-[#161614]/15 bg-[#EFECE5] p-2 shadow-sm">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1.5 -top-1.5 h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-[#1B4332]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-[#161614]/35"
            />
            <div className="relative h-40 w-32 overflow-hidden rounded-xl border border-[#161614]/12 bg-[#E5E1D8] sm:h-48 sm:w-40 lg:h-52 lg:w-44">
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

        <div className="w-full min-w-0 space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A4943]">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <h1
              id="hero-heading"
              className="font-serif text-[clamp(2.35rem,9vw,3rem)] font-normal leading-[1.02] tracking-tight text-[#161614] lg:text-[2.85rem]"
            >
              {PROFILE.name}
            </h1>
          </div>

          <p className="font-serif text-xl italic leading-snug text-[#1B4332] sm:text-[1.35rem]">
            {PROFILE.tagline}
          </p>

          <p className="mx-auto max-w-[65ch] text-sm leading-relaxed text-[#4A4943] lg:mx-0">
            {PROFILE.summary}
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1 text-sm lg:flex lg:flex-wrap lg:items-center lg:gap-2.5">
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
              className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-[#161614]/15 bg-[#EFECE5]/75 px-3 text-xs font-medium text-[#2D2C28] transition-colors duration-200 hover:border-[#1B4332]/45 hover:text-[#1B4332] lg:border-0 lg:bg-transparent lg:px-1.5 lg:underline lg:decoration-[#161614]/30 lg:underline-offset-4"
            >
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-75" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-1 rounded-lg border border-[#161614]/15 bg-[#EFECE5]/75 px-3 text-xs font-medium text-[#2D2C28] transition-colors duration-200 hover:border-[#1B4332]/45 hover:text-[#1B4332] lg:border-0 lg:bg-transparent lg:px-1.5 lg:underline lg:decoration-[#161614]/30 lg:underline-offset-4"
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

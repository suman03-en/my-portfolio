import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24">
      <Reveal className="space-y-6">
        <SectionHeader
          eyebrow="02 · Selected Systems"
          title="Projects"
          description="Backend systems, real-time messaging, and protocol internals."
          action={
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-mono text-xs font-medium text-[#1B4332] underline decoration-[#1B4332]/35 underline-offset-4 transition-colors hover:text-[#143326] hover:decoration-[#1B4332]"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          }
        />

        <ul className="grid gap-4 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <li
              key={project.slug}
              className="flex flex-col gap-3.5 rounded-2xl border border-[#161614]/12 bg-[#FAF8F4] p-5 transition-colors duration-200 hover:border-[#1B4332]/40 sm:p-6"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-normal tracking-tight text-[#161614]">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#4A4943]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[#1B4332]/25 bg-[#1B4332]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#1B4332] transition-colors hover:border-[#1B4332]/50 hover:bg-[#1B4332]/15"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#1B4332]"
                        />
                        <span>Live</span>
                        <span className="sr-only"> — {project.title}</span>
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                      </a>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          project.status.tone === "archive"
                            ? "border-[#161614]/12 bg-[#EFECE5] text-[#4A4943]"
                            : "border-[#1B4332]/25 bg-[#1B4332]/10 text-[#1B4332]"
                        }`}
                      >
                        {project.status.tone !== "archive" ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#1B4332]"
                          />
                        ) : null}
                        <span>{project.status.label}</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#4A4943]">
                  {project.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 font-mono text-[11px]">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-[#161614]/10 bg-[#EFECE5]/80 px-2.5 py-0.5 text-[#2D2C28]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <details className="disclosure group mt-auto border-t border-[#161614]/10 pt-2">
                  <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-mono text-xs font-medium text-[#2D2C28] transition-colors hover:text-[#1B4332] [&::-webkit-details-marker]:hidden">
                    <ChevronRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[#1B4332] transition-transform duration-200 group-open:rotate-90"
                    />
                    <span>Architecture notes</span>
                  </summary>

                  <ul className="mt-2 space-y-1.5 border-l-2 border-[#1B4332]/35 pl-3 text-xs leading-relaxed text-[#4A4943]">
                    {project.architectureHighlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </details>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

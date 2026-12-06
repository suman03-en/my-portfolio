import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-4 py-10 sm:px-6 sm:py-16"
    >
      <Reveal className="grid gap-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <SectionHeader
          title="Projects"
          description="Backend systems, real-time messaging, and protocol internals."
          action={
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-xs text-zinc-400 underline decoration-white/20 underline-offset-4 transition-colors hover:text-zinc-100 hover:decoration-white/50"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          }
        />

        <ul className="space-y-3 md:space-y-0 md:divide-y md:divide-white/[0.08]">
          {PROJECTS.map((project) => (
            <li
              key={project.slug}
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-5 md:first:pt-0 md:last:pb-0"
            >
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1.5 sm:items-baseline">
                <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2.5">
                  <h3 className="text-base font-medium tracking-tight text-zinc-100">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-zinc-500">
                    {project.subtitle}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[11px] sm:rounded-none sm:border-0 sm:p-0 sm:text-xs ${
                      project.status.tone === "archive"
                        ? "border-white/[0.08] text-zinc-500"
                        : "border-emerald-500/25 bg-emerald-500/5 text-emerald-400 sm:bg-transparent"
                    }`}
                  >
                    {project.status.tone !== "archive" ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      />
                    ) : null}
                    <span>{project.status.label}</span>
                  </span>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 font-mono text-xs text-zinc-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                    >
                      <span>Live</span>
                      <span className="sr-only"> — {project.title}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:mt-1.5">
                {project.description}
              </p>

              <p className="mt-2.5 font-mono text-xs leading-relaxed text-zinc-500">
                {project.tags.join(" · ")}
              </p>

              <details className="disclosure group mt-2.5 border-t border-white/[0.06] pt-2 md:mt-2 md:border-t-0 md:pt-0">
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-200 [&::-webkit-details-marker]:hidden">
                  <ChevronRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 group-open:rotate-90"
                  />
                  <span>Architecture notes</span>
                </summary>

                <ul className="mt-2 space-y-1.5 border-l border-white/[0.08] pl-3.5 text-xs leading-relaxed text-zinc-400">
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

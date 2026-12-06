import { ArrowUpRight, Layers, Webhook } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  PROFILE,
  PROJECTS,
  type ProjectStatusTone,
} from "@/data/portfolio";

const EMERALD_TONE_STYLE = {
  badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
  showDot: true,
};

const STATUS_TONE_STYLES: Record<
  ProjectStatusTone,
  { badge: string; showDot: boolean }
> = {
  live: EMERALD_TONE_STYLE,
  active: EMERALD_TONE_STYLE,
  archive: {
    badge: "border-white/[0.08] bg-[#09090b] text-zinc-400",
    showDot: false,
  },
};

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-14 sm:py-16"
    >
      <Reveal className="scroll-reveal">
        <SectionHeader
          index="02"
          eyebrow="Selected Work"
          title="Projects"
          description="Backend-focused systems emphasizing API design, real-time messaging, relational modeling, and protocol fundamentals."
          action={
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111113] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:text-white"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-400"
              />
            </a>
          }
        />

        <ul className="grid gap-4 md:grid-cols-3">
          {PROJECTS.map((project) => {
            const toneStyle = STATUS_TONE_STYLES[project.status.tone];

            return (
              <li
                key={project.slug}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#111113] p-5 transition-all duration-200 hover:border-emerald-500/30 hover:bg-[#141418] ${
                  project.featured ? "md:col-span-3 md:p-6" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                />

                <div
                  className={
                    project.featured
                      ? "grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-start"
                      : undefined
                  }
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] bg-[#09090b] text-emerald-400">
                            {project.featured ? (
                              <Webhook aria-hidden="true" className="h-3.5 w-3.5" />
                            ) : (
                              <Layers aria-hidden="true" className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <h3 className="text-base font-semibold tracking-tight text-zinc-100 sm:text-lg">
                            {project.title}
                          </h3>
                        </div>
                        <p className="font-mono text-xs text-zinc-400">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${toneStyle.badge}`}
                        >
                          {toneStyle.showDot ? (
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
                            className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-white/15 bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
                          >
                            <span>Live</span>
                            <span className="sr-only"> — {project.title}</span>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                      {project.description}
                    </p>
                  </div>

                  <div
                    className={`space-y-2 border-t border-white/[0.06] pt-4 ${
                      project.featured
                        ? "md:rounded-lg md:border md:border-white/[0.06] md:bg-[#09090b]/80 md:p-4"
                        : "mt-4"
                    }`}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Backend Architecture
                    </p>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-zinc-400">
                      {project.architectureHighlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/80"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <ul
                  aria-label={`${project.title} stack`}
                  className="mt-5 flex flex-wrap gap-1.5"
                >
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

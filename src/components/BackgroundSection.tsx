import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ACHIEVEMENTS,
  EDUCATION,
  SKILL_CLUSTERS,
} from "@/data/portfolio";

/**
 * Consolidated Background section pairing Honors & Achievements, Technical Skills,
 * and Education into a single calm, scannable layout on Home (/).
 */
export function BackgroundSection() {
  return (
    <section
      id="background"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-14 sm:py-16"
    >
      <Reveal>
        <SectionHeader
          index="03"
          eyebrow="Credentials & Toolkit"
          title="Background"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div id="achievements" className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Honors &amp; Achievements
              </h3>
              <ul className="space-y-2.5">
                {ACHIEVEMENTS.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-colors hover:border-white/[0.16]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                          <Award aria-hidden="true" className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <h4 className="text-sm font-semibold tracking-tight text-zinc-100">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            {item.detail}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex shrink-0 items-center rounded-md border border-white/[0.08] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                        {item.year}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div id="education" className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
                Education
              </h3>
              <ul className="space-y-2.5">
                {EDUCATION.map((item) => (
                  <li
                    key={item.degree}
                    className="rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-colors hover:border-white/[0.16]"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#09090b] text-zinc-400">
                          <GraduationCap
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          />
                        </span>
                        <div>
                          <h4 className="text-sm font-semibold tracking-tight text-zinc-100">
                            {item.degree}
                          </h4>
                          <p className="mt-0.5 text-xs text-zinc-300">
                            {item.institution}
                          </p>
                          <p className="mt-0.5 text-[11px] text-zinc-500">
                            {item.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 sm:flex-col sm:items-end">
                        <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                          {item.period}
                        </span>
                        {item.detail ? (
                          <span className="inline-flex items-center rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                            {item.detail}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="skills" className="space-y-3 lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              Technical Skills
            </h3>
            <ul className="space-y-2.5">
              {SKILL_CLUSTERS.map((cluster) => (
                <li
                  key={cluster.index}
                  className="rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-colors hover:border-white/[0.16]"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-emerald-400">
                      {cluster.index}
                    </span>
                    <h4 className="text-sm font-semibold tracking-tight text-zinc-100">
                      {cluster.category}
                    </h4>
                  </div>

                  <ul
                    aria-label={`${cluster.category} skills`}
                    className="mt-2.5 flex flex-wrap gap-1.5"
                  >
                    {cluster.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

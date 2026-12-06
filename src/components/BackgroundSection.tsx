import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ACHIEVEMENTS, EDUCATION, SKILL_CLUSTERS } from "@/data/portfolio";

export function BackgroundSection() {
  return (
    <section
      id="background"
      className="mx-auto max-w-4xl scroll-mt-24 border-t border-white/[0.08] px-4 py-10 sm:px-6 sm:py-16"
    >
      <Reveal className="grid gap-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <SectionHeader
          title="Background"
          description="Honors, formal education, and technical toolkit."
        />

        <div className="space-y-8 sm:space-y-10">
          <div id="achievements" className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Honors &amp; Achievements
            </h3>
            <ul className="space-y-2.5 sm:space-y-0 sm:divide-y sm:divide-white/[0.08]">
              {ACHIEVEMENTS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-3.5 sm:first:pt-0 sm:last:pb-0"
                >
                  <div>
                    <h4 className="text-sm font-medium text-zinc-100">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-xs sm:text-zinc-500">
                    {item.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div id="education" className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Education
            </h3>
            <ul className="space-y-2.5 sm:space-y-0 sm:divide-y sm:divide-white/[0.08]">
              {EDUCATION.map((item) => (
                <li
                  key={item.degree}
                  className="flex flex-col gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-3.5 sm:first:pt-0 sm:last:pb-0"
                >
                  <div>
                    <h4 className="text-sm font-medium text-zinc-100">
                      {item.degree}
                    </h4>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {item.institution} ·{" "}
                      <span className="text-zinc-500">{item.location}</span>
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 sm:flex-col sm:items-end sm:gap-0.5">
                    <span>{item.period}</span>
                    {item.detail ? (
                      <span className="text-emerald-400/90">{item.detail}</span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div id="skills" className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Technical Skills
            </h3>
            <ul className="space-y-2.5 sm:space-y-0 sm:divide-y sm:divide-white/[0.08]">
              {SKILL_CLUSTERS.map((cluster) => (
                <li
                  key={cluster.index}
                  className="grid gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-3 sm:first:pt-0 sm:last:pb-0"
                >
                  <h4 className="font-mono text-xs font-medium text-zinc-400">
                    {cluster.category}
                  </h4>
                  <ul
                    aria-label={`${cluster.category} skills`}
                    className="flex flex-wrap gap-1.5 sm:gap-x-3 sm:gap-y-1"
                  >
                    {cluster.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:font-sans sm:text-sm"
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

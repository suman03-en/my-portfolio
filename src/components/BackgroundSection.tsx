import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ACHIEVEMENTS, EDUCATION, SKILL_CLUSTERS } from "@/data/portfolio";

export function BackgroundSection() {
  return (
    <section
      id="background"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-12 sm:py-16"
    >
      <Reveal className="grid gap-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <SectionHeader
          title="Background"
          description="Honors, formal education, and technical toolkit."
        />

        <div className="space-y-10">
          <div id="achievements" className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Honors &amp; Achievements
            </h3>
            <ul className="divide-y divide-white/[0.08]">
              {ACHIEVEMENTS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <div>
                    <h4 className="text-sm font-medium text-zinc-100">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-zinc-500">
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
            <ul className="divide-y divide-white/[0.08]">
              {EDUCATION.map((item) => (
                <li
                  key={item.degree}
                  className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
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
                  <div className="flex shrink-0 items-center gap-2.5 font-mono text-xs text-zinc-500 sm:flex-col sm:items-end sm:gap-0.5">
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
            <ul className="divide-y divide-white/[0.08]">
              {SKILL_CLUSTERS.map((cluster) => (
                <li
                  key={cluster.index}
                  className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                >
                  <h4 className="font-mono text-xs font-medium text-zinc-400">
                    {cluster.category}
                  </h4>
                  <ul
                    aria-label={`${cluster.category} skills`}
                    className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-200"
                  >
                    {cluster.items.map((skill) => (
                      <li key={skill}>{skill}</li>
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

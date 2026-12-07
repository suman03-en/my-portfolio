import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ACHIEVEMENTS, EDUCATION, SKILL_CLUSTERS } from "@/data/portfolio";

export function BackgroundSection() {
  return (
    <section id="background" className="scroll-mt-24">
      <Reveal className="space-y-6">
        <SectionHeader
          eyebrow="03 · Credentials & Stack"
          title="Background"
          description="Honors, formal education, and technical toolkit."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <div id="achievements" className="space-y-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A4943]">
              Honors &amp; Achievements
            </h3>
            <ul className="space-y-3">
              {ACHIEVEMENTS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-2 rounded-xl border border-[#161614]/12 bg-[#FAF8F4] p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm font-semibold text-[#161614]">
                      {item.title}
                    </h4>
                    <span className="inline-flex shrink-0 rounded-full border border-[#161614]/12 bg-[#EFECE5] px-2.5 py-0.5 font-mono text-[11px] text-[#4A4943]">
                      {item.year}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A4943]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div id="education" className="space-y-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A4943]">
              Education
            </h3>
            <ul className="space-y-3">
              {EDUCATION.map((item) => (
                <li
                  key={item.degree}
                  className="flex flex-col gap-1.5 rounded-xl border border-[#161614]/12 bg-[#FAF8F4] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#161614]">
                      {item.degree}
                    </h4>
                    <span className="font-mono text-[11px] text-[#4A4943]">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#2D2C28]">
                    {item.institution} ·{" "}
                    <span className="text-[#4A4943]">{item.location}</span>
                  </p>
                  {item.detail ? (
                    <p className="font-mono text-[11px] font-medium text-[#1B4332]">
                      {item.detail}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="skills" className="space-y-3">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A4943]">
            Technical Skills
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {SKILL_CLUSTERS.map((cluster) => (
              <li
                key={cluster.index}
                className="space-y-3 rounded-xl border border-[#161614]/12 bg-[#FAF8F4] p-4 sm:p-5"
              >
                <h4 className="font-mono text-xs font-semibold text-[#1B4332]">
                  {cluster.category}
                </h4>
                <ul
                  aria-label={`${cluster.category} skills`}
                  className="flex flex-wrap gap-2"
                >
                  {cluster.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[#161614]/12 bg-[#EFECE5]/80 px-2.5 py-1 font-mono text-xs text-[#2D2C28]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

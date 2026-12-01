import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EDUCATION } from "@/data/portfolio";

/**
 * Education history section displaying academic degrees, institutions, dates, and CGPAs.
 */
export function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-16 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="06"
          eyebrow="Academic Background"
          title="Education"
          description="Formal engineering and science education in Nepal."
        />

      <ul className="space-y-4">
        {EDUCATION.map((item) => (
          <li
            key={item.degree}
            className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 transition-colors hover:border-white/[0.16]"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <h3 className="text-base font-semibold tracking-tight text-zinc-100 sm:text-lg">
                  {item.degree}
                </h3>
                <p className="text-sm font-medium text-zinc-300">
                  {item.institution}
                </p>
                <p className="text-xs text-zinc-500">
                  <span>{item.location}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-400">
                  {item.period}
                </span>
                {item.detail ? (
                  <span className="inline-flex items-center rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                    {item.detail}
                  </span>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EXPERIENCES } from "@/data/portfolio";

/**
 * Experience timeline section displaying internship and self-driven backend milestones.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-16 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="02"
          eyebrow="Track Record"
          title="Experience"
          description="Practical backend engineering across production Django APIs, database modeling, and low-level networking."
        />

      <ul className="space-y-6">
        {EXPERIENCES.map((item) => (
          <li
            key={item.index}
            className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 transition-colors hover:border-white/[0.16]"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-emerald-400">
                    {item.index}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
                    {item.role}
                  </h3>
                </div>
                <p className="text-sm font-medium text-zinc-300">
                  {item.company}
                  {item.location ? (
                    <span className="text-zinc-500"> · {item.location}</span>
                  ) : null}
                </p>
              </div>

              <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-white/[0.08] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-400">
                {item.period}
              </span>
            </div>

            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
              {item.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <ul
              aria-label={`${item.role} technologies`}
              className="mt-5 flex flex-wrap gap-2"
            >
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-white/[0.08] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}

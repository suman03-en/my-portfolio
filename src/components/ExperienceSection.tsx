import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-14 sm:py-16"
    >
      <Reveal className="scroll-reveal">
        <SectionHeader
          index="01"
          eyebrow="Track Record"
          title="Experience"
        />

        <ul className="grid gap-4 md:grid-cols-2">
          {EXPERIENCES.map((item, idx) => (
            <li
              key={item.index}
              className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#111113] p-5 transition-colors hover:border-white/[0.16] ${
                idx === 0 ? "border-l-2 border-l-emerald-400/70" : ""
              }`}
            >
              <div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-zinc-100">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-zinc-300">
                      {item.company}
                      {item.location ? (
                        <span className="text-zinc-500"> · {item.location}</span>
                      ) : null}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center rounded-md border border-white/[0.08] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-zinc-400">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-600"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ul
                aria-label={`${item.role} technologies`}
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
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

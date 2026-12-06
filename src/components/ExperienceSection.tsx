import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-4xl scroll-mt-24 border-t border-white/[0.08] px-4 py-10 sm:px-6 sm:py-16"
    >
      <Reveal className="grid gap-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <SectionHeader title="Experience" />

        <ul className="space-y-3 md:space-y-0 md:divide-y md:divide-white/[0.08]">
          {EXPERIENCES.map((item) => (
            <li
              key={item.index}
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-5 md:first:pt-0 md:last:pb-0"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-base font-medium tracking-tight text-zinc-100">
                    {item.role}
                  </h3>
                  <p className="text-sm text-zinc-300">
                    {item.company}
                    {item.location ? (
                      <span className="text-zinc-500"> · {item.location}</span>
                    ) : null}
                  </p>
                </div>

                <span className="inline-flex w-fit rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-xs sm:text-zinc-500">
                  {item.period}
                </span>
              </div>

              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-400 sm:space-y-1.5">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-600"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-500 sm:mt-2.5">
                {item.tags.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-12 sm:py-16"
    >
      <Reveal className="grid gap-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
        <SectionHeader title="Experience" />

        <ul className="divide-y divide-white/[0.08]">
          {EXPERIENCES.map((item) => (
            <li key={item.index} className="py-5 first:pt-0 last:pb-0">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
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

                <span className="font-mono text-xs text-zinc-500">
                  {item.period}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-400">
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

              <p className="mt-2.5 font-mono text-xs text-zinc-500">
                {item.tags.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

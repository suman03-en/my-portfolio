import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24">
      <Reveal className="space-y-6">
        <SectionHeader eyebrow="01 · Timeline" title="Experience" />

        <ul className="space-y-4">
          {EXPERIENCES.map((item) => (
            <li
              key={item.index}
              className="space-y-4 rounded-2xl border border-[#161614]/12 bg-[#FAF8F4] p-5 transition-colors duration-200 hover:border-[#1B4332]/35 sm:p-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-[#161614]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#2D2C28]">
                    {item.company}
                    {item.location ? (
                      <span className="font-normal text-[#4A4943]">
                        {" "}
                        · {item.location}
                      </span>
                    ) : null}
                  </p>
                </div>

                <span className="inline-flex w-fit shrink-0 rounded-full border border-[#161614]/12 bg-[#EFECE5] px-3 py-1 font-mono text-[11px] font-medium text-[#4A4943]">
                  {item.period}
                </span>
              </div>

              <ul className="space-y-2 text-sm leading-relaxed text-[#4A4943]">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B4332]"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-2 font-mono text-[11px]">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-[#161614]/10 bg-[#EFECE5]/80 px-2.5 py-1 text-[#2D2C28]"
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

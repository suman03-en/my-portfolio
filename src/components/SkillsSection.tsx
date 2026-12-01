import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SKILL_CLUSTERS } from "@/data/portfolio";

/**
 * Technical Skills section organized by engineering domain without noisy animations.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-16 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="05"
          eyebrow="Toolkit"
          title="Technical Skills"
          description="Core languages, backend frameworks, infrastructure tools, and data libraries."
        />

      <ul className="grid gap-4 sm:grid-cols-2">
        {SKILL_CLUSTERS.map((cluster) => (
          <li
            key={cluster.index}
            className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 transition-colors hover:border-white/[0.16]"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-emerald-400">
                {cluster.index}
              </span>
              <h3 className="text-base font-semibold tracking-tight text-zinc-100">
                {cluster.category}
              </h3>
            </div>

            <ul
              aria-label={`${cluster.category} skills`}
              className="mt-4 flex flex-wrap gap-2"
            >
              {cluster.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-white/[0.08] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {skill}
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

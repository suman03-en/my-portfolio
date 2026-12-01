import { Award } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ACHIEVEMENTS } from "@/data/portfolio";

/**
 * Honors & Achievements section highlighting academic merit awards.
 */
export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-16 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="04"
          eyebrow="Recognition"
          title="Honors & Achievements"
          description="Academic distinctions and merit scholarships awarded during undergraduate and secondary studies."
        />

      <ul className="grid gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((item) => (
          <li
            key={item.title}
            className="rounded-xl border border-white/[0.08] bg-[#111113] p-6 transition-colors hover:border-white/[0.16]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                  <Award aria-hidden="true" className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold tracking-tight text-zinc-100">
                  {item.title}
                </h3>
              </div>

              <span className="inline-flex shrink-0 items-center rounded-md border border-white/[0.08] bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-400">
                {item.year}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {item.detail}
            </p>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}

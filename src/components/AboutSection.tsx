import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE } from "@/data/portfolio";

/**
 * Concise About & Engineering Focus section anchoring /#about navigation.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-4xl scroll-mt-20 border-t border-white/[0.08] px-6 py-16 sm:py-20"
    >
      <Reveal>
        <SectionHeader
          index="01"
          eyebrow="Engineering Focus"
          title="About"
          description={PROFILE.summary}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Current Exploration
            </p>
            <p className="mt-2 text-base font-medium text-zinc-100">
              {PROFILE.currentlyExploring.label}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">
              {PROFILE.currentlyExploring.detail}
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#111113] p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Core Discipline
            </p>
            <p className="mt-2 text-base font-medium text-zinc-100">
              {PROFILE.coreDiscipline.label}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">
              {PROFILE.coreDiscipline.detail}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

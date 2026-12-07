import type { Metadata } from "next";
import { BackgroundSection } from "@/components/BackgroundSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { LatestWriting } from "@/components/LatestWriting";
import { ProjectsSection } from "@/components/ProjectsSection";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const DOSSIER_INDEX = [
  { id: "experience", num: "01", label: "Experience" },
  { id: "projects", num: "02", label: "Projects" },
  { id: "background", num: "03", label: "Background" },
  { id: "writing", num: "04", label: "Writing" },
  { id: "contact", num: "05", label: "Contact" },
] as const;

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl px-5 py-7 sm:px-6 sm:py-9 lg:grid lg:grid-cols-[21rem_minmax(0,1fr)] lg:items-start lg:gap-14 lg:py-12">
      <aside className="lg:sticky lg:top-24">
        <Hero />

        <div className="mt-6 hidden border-t border-[#161614]/12 pt-5 lg:block">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A4943]">
            Dossier Index
          </p>
          <ol className="space-y-1 font-mono text-xs tabular-nums">
            {DOSSIER_INDEX.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="group flex min-h-10 items-center justify-between rounded-md px-2.5 py-1.5 text-[#4A4943] transition-colors duration-200 hover:bg-[#EFECE5] hover:text-[#1B4332]"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-[11px] font-medium text-[#4A4943] group-hover:text-[#1B4332]">
                      {item.num}
                    </span>
                    <span className="font-sans text-[13px] font-medium">
                      {item.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-4 bg-[#161614]/20 transition-all duration-200 group-hover:w-6 group-hover:bg-[#1B4332]"
                  />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </aside>

      <div className="mt-9 min-w-0 space-y-10 border-t border-[#161614]/12 pt-8 sm:mt-10 sm:space-y-12 sm:pt-10 lg:mt-0 lg:space-y-16 lg:border-t-0 lg:border-l lg:border-[#161614]/12 lg:pl-14 lg:pt-0">
        <ExperienceSection />
        <ProjectsSection />
        <BackgroundSection />
        <LatestWriting posts={latestPosts} />
        <ContactSection />
      </div>
    </div>
  );
}

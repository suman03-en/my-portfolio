import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Hero } from "@/components/Hero";
import { LatestWriting } from "@/components/LatestWriting";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

/**
 * Portfolio home page route (/).
 */
export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <>
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <AchievementsSection />
      <LatestWriting posts={latestPosts} />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}

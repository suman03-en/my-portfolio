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

/**
 * Portfolio home page route (/).
 */
export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <>
      <Hero />
      <ExperienceSection />
      <ProjectsSection />
      <BackgroundSection />
      <LatestWriting posts={latestPosts} />
      <ContactSection />
    </>
  );
}

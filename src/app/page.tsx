import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

/**
 * Portfolio home page route (/).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ContactSection />
    </>
  );
}

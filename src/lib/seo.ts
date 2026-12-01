import type { Metadata } from "next";
import { PROFILE } from "@/data/portfolio";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

/**
 * Shared root SEO and OpenGraph metadata defaults inherited across `/`, `/blog`,
 * and `/blog/[slug]`.
 */
export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} | Backend Developer`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  keywords: [
    "Suman Phuyal",
    "Backend Developer",
    "Python",
    "Django",
    "Django Channels",
    "PostgreSQL",
    "Redis",
    "ECE Engineer",
    "IOE Thapathali Campus",
    "Kathmandu",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  openGraph: {
    title: `${PROFILE.name} | Backend Developer`,
    description: PROFILE.summary,
    type: "website",
    locale: "en_US",
    siteName: PROFILE.name,
    url: "/",
    images: [
      {
        url: PROFILE.portraitSrc,
        width: 800,
        height: 800,
        alt: PROFILE.portraitAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | Backend Developer`,
    description: PROFILE.summary,
    images: [PROFILE.portraitSrc],
  },
  robots: {
    index: true,
    follow: true,
  },
};

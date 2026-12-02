import type { Metadata } from "next";
import { PROFILE } from "@/data/portfolio";

function resolveSiteUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      return new URL(candidate);
    } catch {
      // Ignore malformed environment overrides and fall through safely.
    }
  }

  return new URL("http://localhost:3000");
}

export const ROOT_METADATA: Metadata = {
  metadataBase: resolveSiteUrl(),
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

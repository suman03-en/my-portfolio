import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "@/components/Navbar";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} | Backend Developer`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  openGraph: {
    title: `${PROFILE.name} | Backend Developer`,
    description: PROFILE.summary,
    type: "website",
    locale: "en_US",
  },
};

/**
 * Root application layout configuring Geist fonts, dark minimalist theme,
 * skip link, primary navigation, and page footer.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#09090b] font-sans text-zinc-100 antialiased selection:bg-emerald-500/20 selection:text-emerald-200">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <footer className="border-t border-white/[0.08] py-8">
          <div className="mx-auto max-w-4xl px-6 text-xs text-zinc-500">
            <p>&copy; 2026 {PROFILE.name}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

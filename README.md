# Suman Phuyal — Portfolio & Technical Blog (v2)

Personal engineering portfolio and Git-backed MDX blog built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **Geist** fonts, and **Shiki** syntax highlighting, configured for zero-config deployment on Vercel's free Hobby tier.

## Branches

- `main` / `v2`: Next.js App Router + Tailwind + MDX blog portfolio (current)
- `v1`: Previous static HTML/CSS/JS portfolio

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npx tsc --noEmit
npm test
npm run build
```

## Authoring Blog Posts

Add an `.mdx` file under `content/posts/` with frontmatter (`title`, `publishedAt`, `summary`, `tags`, `published: true`). Posts are statically prerendered at build time via `generateStaticParams`.

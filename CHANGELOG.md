# Changelog

## 2026-04-20

- Scaffolded Next.js 16.2.4 + React 19.2 + Tailwind 4 + TypeScript (via `create-next-app`, `src/` layout, App Router, ESLint)
- Initialized shadcn/ui with defaults (Next.js template, base-nova preset, slate tokens, CSS variables theme)
- Added shadcn components: `button`, `card`, `separator`, `badge`
- Installed `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx` and wired `next.config.ts` for `.md`/`.mdx` page extensions
- Created `src/mdx-components.tsx` (required for App Router MDX)
- Built shared `SiteNav` and `SiteFooter` components; flipped root layout to dark mode default + monospace body
- Wrote homepage (`/`) with hero, proof strip, three doors, featured systems, selected work, Substack teaser
- Wrote `/about` and `/contact`
- Built `ComingSoon` component and placeholder pages for `/work`, `/systems`, `/loanos`, `/writing`
- Seeded `CONTEXT.md`, `CHANGELOG.md`, `DECISIONS.md`, `TODO.md`, `ARCHITECTURE.md`
- Created public GitHub repo `AStyer8345/astyer-site`, pushed initial commit
- Linked Vercel project `astyer-site`, deployed to `astyer-site.vercel.app`

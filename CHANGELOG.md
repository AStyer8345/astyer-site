# Changelog

## 2026-04-20 (Phase 2 — batch 3, finish)

- Wrote final 3 system deep-dives:
  - LoanOS Email Automation Dashboard
  - Weekly Rate Update
  - Claude Skills Catalog (with sample-skills table)
- All 7 `/systems` entries now published — gallery is fully populated
- Replaced default Next.js favicon with custom terminal-prompt SVG (`src/app/icon.svg`) — black square, white `$_` glyph
- Added programmatic OG image (`src/app/opengraph-image.tsx`) at 1200×630 using Geist Mono Bold fetched from the Vercel Geist GitHub repo at build time. Renders the hero copy in the same terminal aesthetic.
- Total static routes: 19 (up from 15)

## 2026-04-20 (Phase 2 — batch 2)

- Removed OTL Fitness from `/work` (per Adam — nothing built there yet)
- Wrote case studies: **Adobe Creek Retreat** + **Styer Mortgage** (both published)
- Wrote system deep-dives: **Contract Received**, **Arive → Supabase Sync**, **Inbound Email Parser** (all published)
- `/work` now has 3 published case studies (1 placeholder removed)
- `/systems` now has 4 published deep-dives (out of 7 total)
- Total static routes: 15 (up from 10)

## 2026-04-20 (Phase 2 — batch 1)

- Built full `/loanos` product page: hero, three pillars (Contacts, Pipeline, Drip Campaigns), screenshot placeholder, house rules, fit check, waitlist CTA
- Installed `rss-parser`; wired Substack RSS integration with 1-hour `revalidate` and graceful empty-state fallback
  - Created `src/lib/substack.ts` (feed fetcher + date formatter)
  - Created `src/components/substack-feed.tsx` (server component)
  - Homepage now shows last 3 Substack posts (or fallback link)
  - `/writing` now renders the full feed instead of placeholder
- Built `/work` gallery + first case study (Rancho Moonrise). Data-driven from `src/lib/work.ts`. Unpublished entries show "writing in progress" badge and are non-clickable.
- Built `/systems` gallery + first deep-dive (Daily Briefing). Data-driven from `src/lib/systems.ts`. Same published/unpublished treatment as /work.
- Flagged: `astyer.substack.com` redirects to a dead profile — feed may need to point at `playwithheart.substack.com` instead. Awaiting Adam's confirmation.

## 2026-04-20 (Phase 1)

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

# Architecture

Technical reference. Stack, file layout, conventions.

## Stack

| Layer | Tech | Version |
|-------|------|---------|
| Framework | Next.js (App Router) | 16.2.4 |
| UI | React | 19.2.4 |
| Styling | Tailwind CSS | 4.x |
| Components | shadcn/ui | CLI v3 (base-nova preset) |
| Content | MDX via `@next/mdx` | current |
| Fonts | Geist Sans + Geist Mono | via `next/font/google` |
| Deploy | Vercel | `astyer-site.vercel.app` |
| Repo | GitHub | `AStyer8345/astyer-site` (public) |

## Directory layout

```
astyer-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx          Root layout: dark mode, fonts, nav, footer
│   │   ├── page.tsx            Homepage
│   │   ├── globals.css         Tailwind + shadcn theme tokens
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── work/page.tsx       Placeholder (Phase 2: grid + MDX cases)
│   │   ├── systems/page.tsx    Placeholder (Phase 2: gallery + MDX)
│   │   ├── loanos/page.tsx     Placeholder (Phase 2: product page)
│   │   └── writing/page.tsx    Placeholder (Phase 2: Substack feed)
│   ├── components/
│   │   ├── site-nav.tsx        Sticky top nav with terminal-prompt lockup
│   │   ├── site-footer.tsx     Three-column footer
│   │   ├── coming-soon.tsx     Shared placeholder for unbuilt pages
│   │   └── ui/                 shadcn components (button, card, separator, badge)
│   ├── lib/utils.ts            shadcn's `cn` helper
│   └── mdx-components.tsx      Required for App Router MDX
├── content/                    (Phase 2) MDX case studies + system deep-dives
├── public/                     (Phase 2) Screenshots live here
├── next.config.ts              MDX wiring
├── components.json             shadcn config
├── CLAUDE.md → AGENTS.md       Next.js 16 guardrails for AI agents
├── CONTEXT.md                  Session state (replace each session)
├── CHANGELOG.md                What shipped, dated (append-only)
├── DECISIONS.md                Why we built it this way
├── TODO.md                     Now / Next / Backlog
└── ARCHITECTURE.md             This file
```

## Routing map

| Path | Purpose |
|------|---------|
| `/` | Homepage — hero, proof strip, three doors, featured systems, selected work, Substack teaser |
| `/work` | Consulting case studies index (Phase 1: placeholder) |
| `/work/[slug]` | Individual MDX case study (Phase 2) |
| `/systems` | Live systems gallery (Phase 1: placeholder) |
| `/systems/[slug]` | System deep-dive (Phase 2) |
| `/loanos` | LoanOS product page (Phase 1: placeholder) |
| `/writing` | Substack feed + essays (Phase 1: placeholder) |
| `/about` | Story, values, what I'm building |
| `/contact` | Calendly + email |

## Design tokens

Dark mode is default. Light mode is defined but not toggle-able yet.

Color tokens live in `src/app/globals.css` (OKLCH values) — `--background`, `--foreground`, `--muted-foreground`, `--border`, `--card`, etc. Always reference via Tailwind utilities (`bg-background`, `text-muted-foreground`) — never hex values.

Font variables:
- `--font-sans` = Geist Sans (body when overridden, long-form reading)
- `--font-mono` = Geist Mono (default body, nav, UI chrome, headings)

Typography hierarchy:
- `text-5xl` / `text-6xl` — hero h1
- `text-2xl` — section h2
- `text-base` — body paragraph
- `text-sm` — UI labels, body in cards
- `text-xs` — `// comment-style` kickers, nav, footer

## Conventions

- **Server components by default.** No `'use client'` anywhere in Phase 1 — the whole site renders on the server.
- **`text-balance` on headlines** for visual rag control.
- **Terminal-prompt affordances** (`$`, `//`, `~/adam-styer`) signal the workshop aesthetic — use sparingly so they stay meaningful.
- **Quote marks escape as `&apos;`** in JSX (ESLint enforces).

## Screenshots needed (Phase 2)

The `/systems` gallery is the site's moat. Capture these before Phase 2 build:

| System | What to capture |
|--------|-----------------|
| Daily Briefing | HTML output + the n8n/cron trigger |
| Contract Received | Claude skill code + example drafted email |
| Arive → Supabase sync | n8n workflow graph (both flows) |
| Inbound email parser | End-to-end flow diagram + Supabase log row |
| LoanOS Email Automation Dashboard | Dashboard UI screenshot |
| Weekly Rate Update | Rendered page + teaser email |
| Claude skills catalog | Grid of skill names / file tree |

Recommended: 16:9 PNGs at ~1920×1080, saved into `public/systems/[slug].png`.

## Deployment

- `git push origin main` → Vercel auto-deploys
- Preview URLs for every branch
- Prod URL: `astyer-site.vercel.app` (custom domain TBD)
- No env vars required for Phase 1

## Gotchas

- **HTTPS git clone fails on Adam's GitHub** — always use SSH (`git@github.com:AStyer8345/astyer-site.git`)
- **`NODE_ENV=production` in shell** skips devDependencies — use `npm install --include=dev` if it bites
- **`mdx-components.tsx` is required** with App Router + `@next/mdx` — missing it silently breaks MDX
- **Next.js 16 middleware renamed to proxy** — not used here, but remember for future
- **React 19 requires** `useMDXComponents` export from `mdx-components.tsx` to be a named export (not default)

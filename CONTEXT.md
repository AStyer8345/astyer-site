# astyer-site — Current Context

**Last updated:** 2026-04-20
**Status:** Phase 1 homepage shipped. Deployed to Vercel. Live at astyer-site.vercel.app.

## What this is

Adam Styer's personal portfolio site — the public face of Adam the **builder/operator**, separate from styermortgage.com (Adam the loan officer).

Positioning: **operator's workshop, not a design portfolio.** I am not a designer or a career engineer. I'm an entrepreneur who ships working systems.

Three audiences served by one homepage:
1. Small business operators considering AI consulting
2. Mortgage brokers considering LoanOS
3. Peers / readers who want to follow the thinking

## Stack

- Next.js 16.2.4 (App Router, React 19.2)
- Tailwind CSS 4
- shadcn/ui (slate base, Button / Card / Separator / Badge installed)
- MDX via `@next/mdx` (for Phase 2 case studies + system deep-dives)
- Deployed on Vercel (project: `astyer-site`)
- Repo: `AStyer8345/astyer-site` (public, SSH)

## Session rules

- **Dark mode default, no toggle yet.** Monospace-forward typography.
- **Real screenshots over illustrations.** Phase 1 ships with `[screenshot placeholder]` tiles — Phase 2 swaps in real images.
- **No hero videos, no parallax, no animated gradients.** Dense over airy.
- **Copy voice:** short punchy sentences, conversational, no corporate tone, no hustle-bro.
- **File references:** full content to paste or GitHub URL. Never just a path.

## What's live right now

- `/` homepage — hero, proof strip, three doors, featured systems (placeholders), selected work, Substack teaser
- `/about` — story + values + what I'm building
- `/contact` — Calendly + email
- `/work`, `/systems`, `/loanos`, `/writing` — placeholder ComingSoon pages

## Active blockers

- Need real screenshots for `/systems` gallery and homepage Featured Systems section (Phase 2)
- Substack RSS integration not wired yet (Phase 2)

## What Phase 2 needs (next session)

See `TODO.md` for the full list. Priorities:
1. Capture screenshots: n8n workflow graphs (Daily Briefing, Contract Received, Arive sync, Inbound email), LoanOS dashboard, a Claude skill code snippet
2. Build `/systems` gallery grid + MDX deep-dive pages
3. Build `/work` case studies (Rancho Moonrise, OTL Fitness, Styer Mortgage first)
4. `/loanos` product page
5. Substack RSS integration on homepage + `/writing`

## Don't touch without asking

- The "operator's workshop" positioning — decided and load-bearing
- The three-doors homepage structure — routing three audiences in <5 seconds is the whole job
- Monospace + dark mode default — this is the identity, not a style preference

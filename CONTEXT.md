# astyer-site — Current Context

**Last updated:** 2026-04-20 (end of Phase 2, batch 1)
**Status:** Live at astyer-site.vercel.app. Phase 2 first batch shipped.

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
- shadcn/ui (base-nova preset, Button / Card / Separator / Badge installed)
- MDX via `@next/mdx` (ready, not yet in use — case studies and system deep-dives are TSX for now)
- `rss-parser` for Substack feed
- Deployed on Vercel (project: `astyer-site`)
- Repo: `AStyer8345/astyer-site` (public, SSH, auto-deploys on push to main)

## Session rules

- **Dark mode default, no toggle yet.** Monospace-forward typography.
- **Real screenshots over illustrations.** Placeholder tiles ship until real screenshots are captured.
- **No hero videos, no parallax, no animated gradients.** Dense over airy.
- **Copy voice:** short punchy sentences, conversational, no corporate tone, no hustle-bro.
- **Published gating:** `/work` and `/systems` show all entries, but only `published: true` ones are clickable. Unpublished get a visibly-honest "writing in progress" / "deep-dive in progress" badge.

## What's live right now

- `/` homepage — hero, proof strip, three doors, featured systems (placeholder screenshots), selected work, Substack teaser (live feed)
- `/about` — full
- `/contact` — Calendly + email
- `/loanos` — full product page (three pillars, rules, fit check, waitlist)
- `/writing` — full Substack feed page
- `/work` — gallery of 4 case studies (1 published: Rancho Moonrise)
- `/systems` — gallery of 7 systems (1 published: Daily Briefing)

## Active blockers / open questions

- **Substack URL:** `astyer.substack.com` redirects to a dead profile. Live publication appears to be `playwithheart.substack.com` ("Playing With Heart"). Feed URL needs Adam's confirmation — single constant at top of `src/lib/substack.ts`.
- **Screenshots:** Still needed for Phase 2 final polish. Full list in `ARCHITECTURE.md`.

## What's next (Phase 2 batch 2)

Priority order:
1. Confirm + fix Substack feed URL
2. Write remaining case studies: OTL Fitness, Adobe Creek Retreat, Styer Mortgage (in that order)
3. Write remaining system deep-dives: Contract Received, Arive → Supabase sync, Inbound Email Parser (prioritize these three — they're the most differentiated)
4. Capture screenshots and swap placeholders
5. Favicon + OG image (generate with `next/og` — reuse mono aesthetic)

## Don't touch without asking

- The "operator's workshop" positioning — decided and load-bearing
- The three-doors homepage structure
- Monospace + dark mode default
- The published/unpublished badge pattern on /work and /systems — it's doing real work as an honesty signal

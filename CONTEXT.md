# astyer-site — Current Context

**Last updated:** 2026-04-20 (Phase 2 complete)
**Status:** Live at astyer-site.vercel.app. 19 static routes deployed. All Phase 2 content + favicon + OG image shipped.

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
- `/work` — gallery of 3 case studies (all 3 published: Rancho Moonrise, Adobe Creek Retreat, Styer Mortgage). OTL Fitness removed at Adam's direction.
- `/systems` — gallery of 7 systems, **all published** (Daily Briefing, Contract Received, Arive → Supabase Sync, Inbound Email Parser, LoanOS Email Automation Dashboard, Weekly Rate Update, Claude Skills Catalog)
- Custom favicon (`src/app/icon.svg`) and programmatic OG image (`src/app/opengraph-image.tsx`) — both in the terminal-prompt aesthetic

## Active blockers / open questions

- **Substack URL:** `astyer.substack.com` redirects to a dead profile. Live publication appears to be `playwithheart.substack.com` ("Playing With Heart"). Feed URL needs Adam's confirmation — single constant at top of `src/lib/substack.ts`.
- **Screenshots:** Still needed for Phase 2 final polish. Full list in `ARCHITECTURE.md`.

## What's next (Phase 3 candidates)

Phase 2 is complete. The site is feature-shipped. What remains is content polish + optional enhancements:

1. **Substack URL** — still pointing at the broken `astyer.substack.com`. One-line fix in `src/lib/substack.ts:3` once Adam confirms the right URL (likely `playwithheart.substack.com`).
2. **Screenshot swap** — replace the `[screenshot placeholder]` tiles on homepage Featured Systems, /loanos dashboard preview, and every system deep-dive hero tile. Full capture list in `ARCHITECTURE.md`.
3. **Custom domain** — TBD, Adam will pick when ready.
4. **Vercel Analytics** — flip on via dashboard.
5. **Optional Phase 3 ideas:** `/now` page (Derek Sivers style), search across case studies + systems, light-mode toggle (only if requested).

## Don't touch without asking

- The "operator's workshop" positioning — decided and load-bearing
- The three-doors homepage structure
- Monospace + dark mode default
- The published/unpublished badge pattern on /work and /systems — it's doing real work as an honesty signal

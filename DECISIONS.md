# Decisions

One entry per decision. Chose / Over / Why / Context.

---

## Start on Next.js 16, not 14

**Chose:** Next.js 16.2.4 (App Router, React 19.2)
**Over:** Next.js 14 (to match LoanOS)
**Why:** Greenfield project in April 2026. Starting on 16 avoids a migration later, and nothing in the site spec requires 14. The "operator's workshop" positioning is version-agnostic.
**Date:** 2026-04-20

## Public GitHub repo

**Chose:** Public `AStyer8345/astyer-site`
**Over:** Private
**Why:** Whole point of the site is showing the work. Repo visibility reinforces the "open workshop" positioning. No secrets live in this codebase.
**Date:** 2026-04-20

## shadcn/ui for plumbing, custom for identity

**Chose:** shadcn/ui for Button, Card, Separator, Badge, form primitives. Custom components for hero, nav, footer, three-doors, systems gallery, case studies.
**Over:** All-custom (too slow) or all-shadcn (too generic).
**Why:** Shadcn's defaults are ubiquitous on the internet. Using its visuals for surfaces the user actually looks at would flatten the site's identity. Using it for boring structural primitives still saves days of work without costing differentiation.
**Date:** 2026-04-20

## Dark mode default, no toggle

**Chose:** Dark mode hardcoded on `<html class="dark">`
**Over:** Light default, or system-synced with toggle
**Why:** The site should feel like a developer tool / dashboard. Dark is the default in that aesthetic. A toggle is complexity for no user benefit until someone asks. Will add if/when it matters.
**Date:** 2026-04-20

## Monospace body, not just headings

**Chose:** `font-mono` applied to `<body>`, Geist Mono throughout
**Over:** Mono for headings, sans for body (the usual dev-portfolio pattern)
**Why:** Full-mono reinforces the "workshop" identity beyond headings. Slightly harder to read for long-form, but case studies and essays will override with `font-sans` where long-form lives.
**Date:** 2026-04-20

## Placeholder tiles for screenshots in Phase 1

**Chose:** Ship homepage with `[screenshot placeholder]` tiles for Featured Systems
**Over:** Delay Phase 1 homepage until real screenshots are ready
**Why:** Adam doesn't have screenshots captured yet. Shipping with placeholders gets the positioning + architecture live, and Phase 2 swaps in real images. The tiles are visibly honest about their own state (no fake gradients pretending to be content).
**Date:** 2026-04-20

## Substack RSS deferred to Phase 2

**Chose:** Homepage + `/writing` link out to `astyer.substack.com` for now
**Over:** Scaffold RSS parser in Phase 1
**Why:** RSS parsing is real work (feed fetch + MDX rendering + caching). Not worth delaying Phase 1 launch. Phase 2 wires it properly.
**Date:** 2026-04-20

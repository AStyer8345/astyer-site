# TODO

## Now

- [ ] **Confirm Substack URL** — `astyer.substack.com` redirects to a dead profile. Live pub is likely `playwithheart.substack.com`. Once Adam confirms, update `FEED_URL` in `src/lib/substack.ts`.
- [ ] Capture Phase 2 screenshots (full list in `ARCHITECTURE.md`)

## Next (Phase 2 batch 2)

- [ ] Write remaining case studies (`src/app/work/[slug]/page.tsx`):
  - [ ] OTL Fitness
  - [ ] Adobe Creek Retreat
  - [ ] Styer Mortgage
- [ ] Write remaining system deep-dives (`src/app/systems/[slug]/page.tsx`):
  - [ ] Contract Received
  - [ ] Arive → Supabase sync
  - [ ] Inbound Email Parser
  - [ ] LoanOS Email Automation Dashboard
  - [ ] Weekly Rate Update
  - [ ] Claude Skills Catalog
- [ ] Swap `[screenshot placeholder]` tiles for real images once captured (homepage Featured Systems, /systems gallery, each system deep-dive, /loanos dashboard preview)
- [ ] Favicon + OG image (generate with `next/og` — reuse the terminal-prompt aesthetic)

## Backlog

- [ ] Custom domain (TBD — Adam will pick)
- [ ] Light-mode toggle (only if requested — not a priority)
- [ ] Vercel Analytics (flip on via dashboard)
- [ ] Contact form with server action (currently just a `mailto:` — upgrade if volume justifies)
- [ ] `/now` page (what I'm working on this month — Derek Sivers style)
- [ ] RSS feed for any original writing hosted on-site
- [ ] Testimonials section (only if/when Adam says they're ready — don't add empty)
- [ ] Search (over case studies + systems once there's enough content)
- [ ] Consider migrating long-form case study / system deep-dive content to MDX (infra is already wired) once there are 5+ pieces

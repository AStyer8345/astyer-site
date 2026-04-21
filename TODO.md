# TODO

## Now

- [ ] **Confirm Substack URL** — `astyer.substack.com` redirects to a dead profile. Live pub is likely `playwithheart.substack.com`. Once Adam confirms, update `FEED_URL` in `src/lib/substack.ts`.
- [ ] **Capture Phase 2 screenshots** and swap the `[screenshot placeholder]` tiles. Full list in `ARCHITECTURE.md`. Save into `public/systems/[slug].png` (16:9, ~1920×1080).

## Next

- [ ] Custom domain — Adam picks, then `vercel domains add` + DNS
- [ ] Vercel Analytics — flip on via dashboard, no code change needed
- [ ] Plausible or similar privacy-preserving analytics (alternative to Vercel Analytics)

## Backlog

- [ ] `/now` page (what I'm working on this month — Derek Sivers style)
- [ ] Search across case studies + systems
- [ ] Light-mode toggle (only if requested — not a priority)
- [ ] Contact form with server action (currently just `mailto:` — upgrade if volume justifies)
- [ ] RSS feed for any original writing hosted on-site
- [ ] Testimonials section (only if/when Adam says they're ready — don't add empty)
- [ ] Consider migrating long-form case study / system deep-dive content to MDX (infra is wired) — not necessary today, but worth revisiting if any deep-dive needs interactive components or embedded code/diagrams

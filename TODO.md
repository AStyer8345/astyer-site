# TODO

## Now

- [ ] Capture Phase 2 screenshots (see list in ARCHITECTURE.md — "Screenshots needed")
- [ ] Confirm initial Vercel deploy renders correctly at `astyer-site.vercel.app`
- [ ] Point any inbound traffic sources (Substack bio, email signature) at new URL once happy

## Next (Phase 2)

- [ ] `/systems` — replace placeholder with real gallery grid. 4-6 systems with real screenshots.
- [ ] `/systems/[slug]` — MDX deep-dive pages for each featured system. Problem / Architecture / Stack / Why it matters.
- [ ] `/work` — replace placeholder with real case study cards.
- [ ] `/work/[slug]` — MDX case studies for Rancho Moonrise, OTL Fitness, Adobe Creek Retreat, Styer Mortgage, LoanOS.
- [ ] `/loanos` — full product page with screenshots, three pillars, waitlist CTA.
- [ ] Substack RSS integration — fetch last 3 posts on homepage, full feed on `/writing`. Cache appropriately.
- [ ] Replace homepage Featured Systems placeholders with real screenshot images.
- [ ] Favicon + OG image (generate with `next/og` — reuse mono aesthetic).

## Backlog

- [ ] Custom domain (TBD — Adam will pick)
- [ ] Light-mode toggle (only if requested — not a priority)
- [ ] Analytics (Vercel Analytics is free — flip on via dashboard)
- [ ] Contact form with server action (currently just a `mailto:` — upgrade if volume justifies)
- [ ] `/now` page (what I'm working on this month — Derek Sivers style)
- [ ] RSS feed for any original writing hosted on-site
- [ ] Testimonials section (only if/when Adam says they're ready — don't add empty)
- [ ] Search (over case studies + systems once there's enough content)

export type CaseStudy = {
  slug: string;
  name: string;
  kicker: string;
  blurb: string;
  stack: string[];
  published: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "rancho-moonrise",
    name: "Rancho Moonrise",
    kicker: "venue ops + SEO engine",
    blurb:
      "An active wedding venue in Manor, TX. Built the website, the booking operations, and the weekly SEO + social engine. Running on autopilot now.",
    stack: ["Next.js", "n8n", "GBP API", "Claude skills"],
    published: true,
  },
  {
    slug: "adobe-creek-retreat",
    name: "Adobe Creek Retreat",
    kicker: "STR booking operations",
    blurb:
      "Family short-term rental on 25 acres in Fredericksburg, TX. My wife hosts; I built the booking + guest ops stack underneath. Rancho pattern, adapted for STR.",
    stack: ["Next.js", "n8n", "Claude skills"],
    published: true,
  },
  {
    slug: "styer-mortgage",
    name: "Styer Mortgage",
    kicker: "hand-rolled website",
    blurb:
      "My own mortgage brokerage site. Custom HTML/CSS/JS, built with Claude Code, replacing a WordPress install that was slow and plugin-bloated.",
    stack: ["HTML/CSS/JS", "Netlify", "Claude Code"],
    published: true,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

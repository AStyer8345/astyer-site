export type System = {
  slug: string;
  name: string;
  stack: string;
  metric: string;
  blurb: string;
  published: boolean;
};

export const systems: System[] = [
  {
    slug: "daily-briefing",
    name: "Daily Briefing",
    stack: "Claude · n8n · Supabase",
    metric: "Runs 6am · 4 repos",
    blurb:
      "Every morning an HTML briefing auto-generates from 4 repos plus a GOALS file. I open the laptop, it's already waiting.",
    published: true,
  },
  {
    slug: "contract-received",
    name: "Contract Received",
    stack: "Claude skill · Outlook · Zapier",
    metric: "~3 min per contract",
    blurb:
      "Paste an executed purchase contract. Out comes the reply-all email, the Salesforce updates, and a task list.",
    published: false,
  },
  {
    slug: "arive-supabase-sync",
    name: "Arive → Supabase Sync",
    stack: "n8n · Webhooks · Postgres",
    metric: "New loan + status streams",
    blurb:
      "Two workflows mirror every loan and status change from the LOS into Supabase, so LoanOS can run its own world.",
    published: false,
  },
  {
    slug: "inbound-email-parser",
    name: "Inbound Email Parser",
    stack: "Cloudflare · Postmark · Claude · Supabase",
    metric: "~40 emails / week",
    blurb:
      "Any email to my domain lands in a pipeline that classifies, summarizes, logs, and routes it before I even see it.",
    published: false,
  },
  {
    slug: "loanos-email-automation",
    name: "LoanOS Email Automation Dashboard",
    stack: "Next.js · Supabase · n8n",
    metric: "Drip + one-off sends",
    blurb:
      "The control surface for every automated email LoanOS sends — drip campaigns, one-off nudges, suppressions, logs.",
    published: false,
  },
  {
    slug: "weekly-rate-update",
    name: "Weekly Rate Update",
    stack: "Claude skill · Mailchimp · static site",
    metric: "Text + email + landing page",
    blurb:
      "Paste mortgage rates. Out comes a teaser email, a full landing page on the website, and a text-ready version for realtors.",
    published: false,
  },
  {
    slug: "claude-skills-catalog",
    name: "Claude Skills Catalog",
    stack: "Claude skills · GitHub",
    metric: "15+ skills in production",
    blurb:
      "A public repo of every Claude skill I use to run the business. New ones ship as the patterns stabilize.",
    published: false,
  },
];

export function getSystem(slug: string): System | undefined {
  return systems.find((s) => s.slug === slug);
}

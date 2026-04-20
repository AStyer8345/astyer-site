import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const proofStrip = [
  { name: "Styer Mortgage", note: "custom site, replaced WordPress" },
  { name: "Rancho Moonrise", note: "venue ops + SEO" },
  { name: "Adobe Creek Retreat", note: "STR booking systems" },
  { name: "OTL Fitness", note: "AI operating system" },
  { name: "LoanOS", note: "CRM for mortgage brokers" },
];

const doors = [
  {
    label: "The Work",
    href: "/work",
    blurb:
      "Consulting. I build AI operating systems for small businesses — the kind of stuff that used to take an admin team.",
    prompt: "$ ls ./work",
  },
  {
    label: "The Product",
    href: "/loanos",
    blurb:
      "LoanOS. A CRM built for mortgage brokers who want to run their business, not get buried by it.",
    prompt: "$ cat ./loanos/README",
  },
  {
    label: "The Thinking",
    href: "/writing",
    blurb:
      "Essays on Substack. Faith, systems, failure, scale — written the way I talk.",
    prompt: "$ tail -f ./writing",
  },
];

const featuredSystems = [
  {
    slug: "daily-briefing",
    name: "Daily Briefing",
    stack: "Claude · n8n · Supabase",
    metric: "Runs 6am · 4 repos",
    blurb:
      "Every morning an HTML briefing auto-generates from 4 repos plus a GOALS file. I open the laptop, it's already waiting.",
  },
  {
    slug: "contract-received",
    name: "Contract Received",
    stack: "Claude skill · Outlook · Zapier",
    metric: "~3 min per contract",
    blurb:
      "Paste an executed purchase contract. Out comes the reply-all email, the Salesforce updates, and a task list.",
  },
  {
    slug: "arive-sync",
    name: "Arive → Supabase Sync",
    stack: "n8n · Webhooks · Postgres",
    metric: "New loan + status streams",
    blurb:
      "Two workflows mirror every loan and status change from the LOS into Supabase, so LoanOS can run its own world.",
  },
  {
    slug: "inbound-email-parser",
    name: "Inbound Email Parser",
    stack: "Cloudflare · Postmark · Claude · Supabase",
    metric: "~40 emails / week",
    blurb:
      "Any email to my domain lands in a pipeline that classifies, summarizes, logs, and routes it before I even see it.",
  },
];

const selectedCases = [
  {
    slug: "rancho-moonrise",
    name: "Rancho Moonrise",
    kicker: "venue ops + SEO",
    blurb:
      "Built a site, a booking system, and an SEO + social engine for a wedding venue in Manor, TX. Now running on autopilot.",
  },
  {
    slug: "otl-fitness",
    name: "OTL Fitness",
    kicker: "AI operating system",
    blurb:
      "Replaced a gym owner's admin workload with a stack of Claude skills, n8n workflows, and a custom dashboard.",
  },
  {
    slug: "styer-mortgage",
    name: "Styer Mortgage",
    kicker: "hand-rolled site",
    blurb:
      "Custom HTML/CSS/JS, built with Claude Code, replacing a WordPress site that was slow and full of plugins.",
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-24">
        <div className="text-xs text-muted-foreground mb-6 font-mono">
          <span className="text-foreground">~/adam-styer</span>
          <span> $ </span>
          <span>whoami</span>
        </div>
        <h1 className="font-mono text-4xl md:text-6xl leading-[1.05] tracking-tight text-balance">
          I replaced my admin team
          <br />
          with AI.
          <br />
          <span className="text-muted-foreground">
            Now I help other operators
            <br />
            do the same.
          </span>
        </h1>
        <p className="mt-8 font-mono text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
          Mortgage broker by trade. Systems builder by obsession.
          <br />
          Here&apos;s what I&apos;m building and how it works.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/systems"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            See the systems →
          </Link>
          <Link
            href="/contact"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Book a call
          </Link>
        </div>
      </section>

      <Separator />

      {/* PROOF STRIP */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="text-xs text-muted-foreground mb-4 font-mono">
          // shipped, running in production
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-5 gap-4 font-mono text-sm">
          {proofStrip.map((item) => (
            <li
              key={item.name}
              className="border border-border/60 rounded-md px-3 py-3 bg-card/40"
            >
              <div className="text-foreground">{item.name}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {item.note}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      {/* THREE DOORS */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-mono text-2xl mb-2">Pick a door.</h2>
        <p className="font-mono text-sm text-muted-foreground mb-10">
          Depending on why you&apos;re here, one of these is for you.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {doors.map((door) => (
            <Link
              key={door.href}
              href={door.href}
              className="group block border border-border/60 rounded-lg p-6 bg-card/40 hover:bg-card/80 hover:border-border transition"
            >
              <div className="font-mono text-xs text-muted-foreground mb-4">
                {door.prompt}
              </div>
              <div className="font-mono text-lg text-foreground mb-3 group-hover:underline underline-offset-4">
                {door.label} →
              </div>
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                {door.blurb}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Separator />

      {/* FEATURED SYSTEMS */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="font-mono text-2xl mb-2">Featured systems</h2>
            <p className="font-mono text-sm text-muted-foreground max-w-xl">
              Real automations running in my business right now. Not demos.
            </p>
          </div>
          <Link
            href="/systems"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition"
          >
            see all systems →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {featuredSystems.map((sys) => (
            <Card
              key={sys.slug}
              className="bg-card/40 border-border/60 p-0 overflow-hidden"
            >
              <div className="aspect-[16/9] bg-muted/30 border-b border-border/60 grid place-items-center relative">
                <div className="font-mono text-xs text-muted-foreground">
                  [screenshot placeholder]
                </div>
                <div className="absolute top-3 left-3 font-mono text-[10px] text-muted-foreground border border-border/60 rounded px-2 py-0.5 bg-background/60">
                  {sys.stack}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-mono text-base">{sys.name}</div>
                  <div className="font-mono text-[10px] text-muted-foreground">
                    {sys.metric}
                  </div>
                </div>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  {sys.blurb}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* SELECTED CASE STUDIES */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="font-mono text-2xl mb-2">Selected work</h2>
            <p className="font-mono text-sm text-muted-foreground max-w-xl">
              Small businesses I&apos;ve built systems for.
            </p>
          </div>
          <Link
            href="/work"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition"
          >
            see all work →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {selectedCases.map((cs) => (
            <Link
              key={cs.slug}
              href="/work"
              className="group block border border-border/60 rounded-lg p-6 bg-card/40 hover:bg-card/80 hover:border-border transition"
            >
              <div className="font-mono text-xs text-muted-foreground mb-2">
                // {cs.kicker}
              </div>
              <div className="font-mono text-base text-foreground mb-2 group-hover:underline underline-offset-4">
                {cs.name} →
              </div>
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                {cs.blurb}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Separator />

      {/* WRITING TEASER */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="font-mono text-2xl mb-2">From Substack</h2>
            <p className="font-mono text-sm text-muted-foreground max-w-xl">
              Thinking out loud. New essays when I have something worth saying.
            </p>
          </div>
          <a
            href="https://astyer.substack.com"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition"
          >
            subscribe →
          </a>
        </div>
        <div className="border border-border/60 rounded-lg p-6 bg-card/40 font-mono text-sm text-muted-foreground">
          <div className="text-xs text-muted-foreground mb-2">
            // feed wiring in progress
          </div>
          <p className="leading-relaxed">
            RSS integration ships in Phase 2. In the meantime, head over to{" "}
            <a
              href="https://astyer.substack.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              astyer.substack.com
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

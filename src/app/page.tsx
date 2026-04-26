import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const proofStrip = [
  "Styer Mortgage",
  "LoanOS",
  "Rancho Moonrise",
  "Adobe Creek Retreat",
  "Client Ops",
];

const pattern = [
  {
    step: "01",
    name: "Audit",
    blurb:
      "Sit with the operator, watch the day, list every recurring task. The point is finding the load-bearing manual work.",
  },
  {
    step: "02",
    name: "Plan",
    blurb:
      "One page. What gets automated, what stays human, what we measure to know it's working. Nothing fancy.",
  },
  {
    step: "03",
    name: "Metrics baseline",
    blurb:
      "Capture the before — emails per week, hours on admin, time to respond, missed follow-ups. Without this, AI is theater.",
  },
  {
    step: "04",
    name: "Operating agents",
    blurb:
      "Ship Claude skills, n8n workflows, and small dashboards that actually run the work. Not demos. Production.",
  },
];

const featuredProof = [
  {
    name: "LoanOS",
    kind: "Product",
    href: "/loanos",
    blurb:
      "A CRM built by a working broker, for brokers. Three pillars: contacts, pipeline, drip. First external tenant onboarding now.",
    chips: ["Next.js", "Supabase", "n8n"],
  },
  {
    name: "Styer Mortgage",
    kind: "Own business",
    href: "/work/styer-mortgage",
    blurb:
      "Replaced an admin team with Claude skills, n8n workflows, and Supabase logs. The proof site for everything else.",
    chips: ["Claude skills", "n8n", "Supabase"],
  },
  {
    name: "Rancho Moonrise",
    kind: "Venue ops",
    href: "/work/rancho-moonrise",
    blurb:
      "Built the website, the booking ops, and the SEO + social engine for a wedding venue in Manor, TX. Running on autopilot.",
    chips: ["Next.js", "n8n", "GBP API"],
  },
  {
    name: "Adobe Creek Retreat",
    kind: "STR ops",
    href: "/work/adobe-creek-retreat",
    blurb:
      "Family STR on 25 acres in Fredericksburg. The Rancho pattern, adapted for short-term rental booking + guest ops.",
    chips: ["Next.js", "n8n", "Claude skills"],
  },
];

const featuredSystems = [
  {
    name: "Daily Briefing",
    slug: "daily-briefing",
    input: "4 repos + GOALS.md",
    process: "n8n → Claude → HTML",
    output: "Morning brief at a fixed URL, 6am",
  },
  {
    name: "Contract Received",
    slug: "contract-received",
    input: "Executed purchase contract",
    process: "Claude skill → Outlook → Salesforce",
    output: "Reply-all email + tasks in ~3 min",
  },
  {
    name: "Arive → Supabase Sync",
    slug: "arive-supabase-sync",
    input: "Arive webhooks (loan + status)",
    process: "n8n workflows",
    output: "Mirrored Postgres LoanOS reads from",
  },
  {
    name: "Inbound Email Parser",
    slug: "inbound-email-parser",
    input: "Anything sent to my domain",
    process: "Cloudflare → Postmark → Claude",
    output: "Classified, summarized, logged in Supabase",
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-20">
        <div className="font-mono text-xs uppercase tracking-widest text-accent mb-6">
          Operator · Builder · Broker
        </div>
        <h1 className="text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance">
          AI operating systems
          <br />
          <span className="text-muted-foreground">
            for small business operators.
          </span>
        </h1>
        <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          I&apos;m Adam Styer. Mortgage broker since 2017. I built the system in
          my own business first — Claude skills, n8n workflows, Supabase logs —
          then applied the same pattern to venues, short-term rentals, and a
          CRM product called LoanOS.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Book a 15-minute call
          </Link>
          <Link
            href="/work"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            See the work
          </Link>
        </div>
      </section>

      {/* PROOF STRIP */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-5xl px-6 py-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            Built / running
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {proofStrip.map((name) => (
              <li key={name} className="text-foreground/80">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* THE PATTERN */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
          The pattern
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          How an operating system gets built.
        </h2>
        <p className="text-base text-muted-foreground max-w-2xl mb-12 leading-relaxed">
          Same shape every time. The stack changes per business; the sequence
          doesn&apos;t.
        </p>
        <ol className="grid gap-4 md:grid-cols-4">
          {pattern.map((p) => (
            <li
              key={p.step}
              className="border border-border rounded-lg bg-card p-5"
            >
              <div className="font-mono text-xs text-accent mb-3">
                {p.step}
              </div>
              <div className="text-base font-medium mb-2">{p.name}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {p.blurb}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* FEATURED PROOF */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
              Proof
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Where the pattern is running.
            </h2>
          </div>
          <Link
            href="/work"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            All work →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {featuredProof.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group block border border-border rounded-lg bg-card p-6 hover:border-foreground/30 transition"
            >
              <div className="font-mono text-xs text-muted-foreground mb-3">
                {item.kind}
              </div>
              <div className="text-xl font-medium mb-3 group-hover:underline underline-offset-4 decoration-accent">
                {item.name}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {item.blurb}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.chips.map((c) => (
                  <span
                    key={c}
                    className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground border border-border rounded px-2 py-0.5"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SYSTEMS — proof artifacts */}
      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
                Systems
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                A few that run my business.
              </h2>
              <p className="text-base text-muted-foreground max-w-2xl mt-3 leading-relaxed">
                Each is a real automation — production, not a demo.
                Input → system → output.
              </p>
            </div>
            <Link
              href="/systems"
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              All systems →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {featuredSystems.map((s) => (
              <Link
                key={s.slug}
                href={`/systems/${s.slug}`}
                className="group block border border-border rounded-lg bg-background p-6 hover:border-foreground/30 transition"
              >
                <div className="text-base font-medium mb-4 group-hover:underline underline-offset-4 decoration-accent">
                  {s.name}
                </div>
                <dl className="space-y-2 text-sm">
                  <div className="flex gap-3">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-20 shrink-0 pt-0.5">
                      Input
                    </dt>
                    <dd className="text-foreground/90">{s.input}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-20 shrink-0 pt-0.5">
                      System
                    </dt>
                    <dd className="text-foreground/90">{s.process}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-20 shrink-0 pt-0.5">
                      Output
                    </dt>
                    <dd className="text-foreground/90">{s.output}</dd>
                  </div>
                </dl>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-5">
          Want this for your business?
        </h2>
        <p className="text-base text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8">
          If you&apos;re an operator, broker, or owner wondering where AI
          actually fits in your day — book a short call. No pitch, just a
          conversation about what you&apos;re trying to solve.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/contact"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Book a 15-minute call
          </Link>
          <a
            href="mailto:adam@styermortgage.com"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            adam@styermortgage.com
          </a>
        </div>
      </section>
    </div>
  );
}
